// 회고 방 API 하나로 다 해요.
// GET  /api/room?id=<방>                      들어오기 전 미리보기 (방 이름, 참여자 이름)
// GET  /api/room?id=<방>  + 참여자 헤더          방 상태 (볼 수 있는 답만)
// GET  /api/room?id=<방>&credits=<참여자>        엔딩 크레딧 대본
// GET  /api/room?id=<방>&photo=<카드>&of=<참여자> 사진 한 장
// GET  /api/room?id=<방>&party=1                 파티 방(열렸을 때만): 참여자와 소품 목록
// GET  /api/room?id=<방>&recap=<참여자>&part=n[&file=bgm]  방 친구가 올린 Recap 영상(또는 곡)의 한 조각. 이 방 참여자만, 친구 것은 공개 뒤에만
// GET  /api/room?id=<방>&town=1                  Recap 마을(Recap이 공개된 뒤에만): 사람과 집 꾸미기 값 · 방명록
// POST /api/room { action: create | join | answer | reveal | look | rename | proud | party_open | party_sync | town_sync | town_note | status | saju | settings | recap_share | recap_unshare | recap_open | push_room | push_room_off | vibe, ... }
// 참여자 확인: 헤더 X-Member(참여자 id), X-Key(참여자 비밀 키). 키는 서버에 해시로만 남겨요.
import crypto from "node:crypto";
import { getRoom, updateRoom, roomWith, createRoom, hset, hdel, hall, putPhoto, touchRoom, getPhoto, bump, presSet, presAll, revealSet, revealDel, StoreMissingError } from "../lib/store.js";
import { okSubscription } from "../lib/push.js";
import { revealPush } from "../lib/reveal.js";
import { CARD_COUNT, CADENCE, MAX_MEMBERS, SPARE_CARDS, lookOf, hatOf, isOpen, rebase, roomView, creditsScript, canViewCredits, canSeePhoto, partyState, partyProps } from "../lib/rules.js";
import { readJson, send, query, clientIp, allow, clip } from "../lib/http.js";
import { ID_RE as VIDEO_ID_RE, env as videoEnv, upstream, pickStatus, pipePart } from "../lib/video.js";
import { cleanVibe } from "../public/js/team-vibe.js";
import { SHARE_TYPES } from "../public/js/story-data.js";
import { townHouses, traitsOf, cleanNote, TOWN_HALF, TOWN_ACTS } from "../lib/town.js";
import { cleanSaju } from "../public/js/saju-match.js";
import { ROOM_QS, rqToday, rqView, cleanRqText, rqSumSig, rqSumLetters, RQ_SUM_MIN } from "../lib/room-q.js";
import { careReply, rqSummary } from "../lib/rq-reply.js";
import { ogFor, injectOg, originOf, FALLBACK_IMG, MAX_INVITE, INVITE_RE } from "../lib/invite.js";

const ID_RE = /^[A-Za-z0-9_-]{8,24}$/;
const KEY_RE = /^[A-Za-z0-9_-]{24,64}$/;
const PHOTO_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const MAX_PHOTO = 450_000;
// 힘든 마음이 담긴 문장은 친구들에게 보이지 않게 하고, 쓴 사람에게만 도움 안내를 보여 줘요.
// 띄어쓰기를 지운 글에서 찾아요("죽 고 싶 다"도 잡히게). 놓치는 말이 있을 수 있어서, 쓴 사람이 직접 "나만 보기"도 고를 수 있어요.
export const CRISIS = /(죽고(만)?싶|죽어버리고싶|죽어야겠|죽을까봐|자살|극단적(?:인)?(?:선택|생각)|사라지고싶|사라져버리고싶|없어지고싶|세상에서없어|자해|손목을?긋|살기싫|살고싶지않|살이유가없|살아갈이유가없|사는게의미없|목숨을?끊|삶을끝|생을마감|뛰어내리고싶|뛰어내릴까|목을매|유서|suicide|killmyself)/i;
export const isCrisis = (text) => CRISIS.test(String(text || "").replace(/\s+/g, ""));

const newId = (n = 10) => crypto.randomBytes(n).toString("base64url").slice(0, n + 2);
const hash = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");

async function load(id) {
  const d = await roomWith(id, ["mem", "ans", "rev", "proud", "recap", "rpush", "rq"]); // 저장소에 한 번만 물어요
  if (!d) return null;
  return { room: d.room, members: d.mem, answers: d.ans, rev: d.rev, proud: d.proud, recaps: d.recap, rpush: d.rpush, rq: d.rq };
}
// Recap 공개: 방장이 정한 시간(meetAt)이 되거나 방장이 「지금 모두 공개」를 누르면 모두의 Recap이 한꺼번에 열려요.
// 그 전에는 각자 올려 둘 수만 있고, 친구 영상은 못 받아요(내 것만 볼 수 있어요)
// Recap 공개: 방장이 정한 공개 시간이 지났고 + 방 사람 모두가 Recap을 올렸을 때 열려요(시간이 지나도 다 안 올렸으면 기다려요).
//   한 번 열리면(recapOpen · 공개 알림을 보낸 때 revealPushedAt) 누가 내려도 다시 잠기지 않아요
//   → { at, open, up: 올린 사람 수, n: 방 사람 수, waiting: 시간은 지났는데 다 안 올려서 기다리는 중 }
export function recapReveal(room, now, members = null, recaps = null) {
  const at = room.meetAt || null;
  const n = members ? Object.keys(members).length : 0;
  const up = members ? recapList(members, recaps).length : 0;
  const time = !!at && now >= Date.parse(at);
  const open = !!room.recapOpen || !!room.revealPushedAt || (time && n > 0 && up >= n);
  return { at, open, up, n, waiting: !open && time };
}
// 방장이 지금 열 수 있나요: 모두 올렸으면 언제든, 공개 시간이 지났으면 「무시하고 열기」(force)로 안 올린 사람이 있어도 열어요
//   → null(열 수 있어요) | 막는 이유 글
export function openBlock(rv, force = false) {
  if (rv.open || rv.up >= rv.n) return null;
  if (force && rv.waiting) return null;
  return rv.waiting ? `아직 ${rv.n - rv.up}명이 Recap을 올리지 않았어요. 기다리지 않으려면 「무시하고 열기」를 눌러 주세요.`
    : `아직 ${rv.n - rv.up}명이 Recap을 올리지 않았어요. 모두 올리면 공개할 수 있어요. 공개 시간이 지나면 기다리지 않고 열 수도 있어요.`;
}
// 방 친구들이 올린 Recap 목록(최근에 올린 순). 영상 번호(job)는 빼고 보내요 — 영상은 이 방을 거쳐서만 받아요.
// 아직 공개 전이면(lockFor = 보는 사람 id) 친구 것은 올렸다는 것만 알려 주고 올해 문장·곡은 공개 때까지 숨겨요
export function recapList(members, recaps, lockFor = null) {
  return Object.entries(recaps || {}).filter(([m, r]) => members[m] && r && r.job)
    .map(([m, r]) => (lockFor && m !== lockFor
      ? { id: m, name: members[m].name, at: r.at || null, locked: true }
      : { id: m, name: members[m].name, at: r.at || null, yearLine: clip(r.yearLine, 120), song: clip(r.song, 130), story: r.story && r.story.length ? r.storyV || 1 : 0 }))
    .sort((a, b) => String(b.at).localeCompare(String(a.at)));
}
// 방에 올리는 내 Recap 스토리(story-data.js shareStory 결과)를 한 번 더 걸러요.
// 정한 장만 · 글은 300자까지 · 사진(src)이나 주소처럼 보이는 글은 빼고 · 생일(운세 장 born · pillars)은 지워요.
// 힘든 마음이 담긴 글이 있는 장은 친구들에게 보이지 않게 빼요(마무리 장은 글만 지워요). 이름은 이 방 별명으로 바꿔요
const URLISH = /^(data:|blob:|https?:)/i;
function walk(v, depth) {
  if (typeof v === "string") return URLISH.test(v) ? undefined : clip(v, 300);
  if (typeof v === "number") return Number.isFinite(v) ? v : undefined;
  if (typeof v === "boolean" || v === null) return v;
  if (depth > 4 || typeof v !== "object") return undefined;
  if (Array.isArray(v)) return v.slice(0, 20).map((x) => walk(x, depth + 1)).filter((x) => x !== undefined);
  const o = {};
  for (const [k, x] of Object.entries(v).slice(0, 24)) {
    if (["src", "srcs", "url", "born", "pillars"].includes(k)) continue;
    const y = walk(x, depth + 1);
    if (y !== undefined) o[clip(k, 20)] = y;
  }
  return o;
}
const texts = (v) => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(texts) : []);
export function cleanStory(pages, name) {
  if (!Array.isArray(pages)) return null;
  const out = [];
  for (const raw of pages.slice(0, 16)) {
    if (!raw || !SHARE_TYPES.includes(raw.type)) continue;
    let p = walk(raw, 0);
    if (texts(p).some(isCrisis)) {
      if (p.type !== "outro") continue;
      p = { type: "outro", kicker: "", title: "2026의 주인공", facts: [], yearLine: "", outro: "" };
    }
    if (["intro", "outro", "praise"].includes(p.type)) p.name = name;
    if (p.type === "outro") p.kicker = `2026년의 ${name}`;
    if (p.type === "year") { p.rows = (p.rows || []).map((r) => ({ ...r, srcs: [] })); if (!p.rows.length) continue; }
    out.push(p);
  }
  if (!out.length || JSON.stringify(out).length > 24000) return null;
  return out;
}
// 영상 서버 상태 → 방에 올릴 값. 다 만든 영상만 올릴 수 있어요. { error, status } 또는 { value }
export function recapEntry(job, st, now) {
  if (!st || st.stage !== "ready") return { error: "아직 다 만들어지지 않은 Recap이에요.", status: 409 };
  const t = st.music && st.music.track;
  return { value: { job, at: new Date(now).toISOString(), yearLine: (st.result && st.result.yearLine) || "", song: t && t.title ? `${t.title}${t.artist ? " · " + t.artist : ""}` : "" } };
}
const VIDEO_DOWN = "영상 서버에 지금 연결할 수 없어요. 잠시 뒤 다시 해 주세요.";
function who(req, data) {
  const m = String(req.headers["x-member"] || "");
  const k = String(req.headers["x-key"] || "");
  const me = data.members[m];
  return me && KEY_RE.test(k) && me.keyHash === hash(k) ? m : null;
}
const nick = (s) => clip(s, 12);
// 막 들어온 memberId 가 자리를 넘쳤거나(full) 먼저 들어온 사람과 별명이 겹치는지(same). 들어온 순서는 (joinedAt, id) 로 정해요.
export function joinClash(members, memberId, max) {
  const list = Object.values(members).sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)) || String(a.id).localeCompare(String(b.id)));
  const at = list.findIndex((m) => m.id === memberId);
  if (at < 0) return null;
  if (at >= max) return "full";
  return list.slice(0, at).some((m) => m.name === list[at].name) ? "same" : null;
}

// 사진이 걸린 답("<카드>:<참여자>") 목록
const photoFields = (data) => [...Object.entries(data.answers).filter(([, a]) => a && a.photo).map(([f]) => f), ...(data.room.inviteV ? ["inv:og", `inv:og${data.room.inviteV}`] : [])]; // 초대장 그림도 방과 같이 살려요(판마다 칸이 달라요. "inv:og" 는 판 번호 없이 올렸던 예전 방)

export default async function handler(req, res) {
  if (!allow(req, res, ["GET", "POST"])) return;
  try {
    if (req.method === "GET") return await get(req, res);
    return await post(req, res);
  } catch (e) {
    if (e instanceof StoreMissingError) return send(res, 503, { error: e.message });
    console.error("room:", e);
    send(res, 500, { error: "잠시 문제가 생겼어요. 다시 시도해 주세요." });
  }
}

async function get(req, res) {
  const q = query(req);
  if (q.og !== undefined) return await inviteHtml(req, res, q.id); // 미리보기 봇이 /r/<방> 을 열었을 때(vercel.json)
  if (!ID_RE.test(q.id || "")) return send(res, 400, { error: "방 주소가 올바르지 않아요." });
  const data = await load(q.id);
  if (q.invite !== undefined) return await inviteImage(res, q.id, data, q.invite); // 초대장 그림(누구나: 링크를 가진 사람이 보는 미리보기)
  if (!data) return send(res, 404, { error: "방을 찾지 못했어요. 만든 지 60일이 지났거나 주소가 잘못됐어요." });
  const now = Date.now();
  const me = who(req, data);
  if (!me) {
    const names = Object.values(data.members).sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt))).map((m) => m.name);
    return send(res, 200, { preview: { id: data.room.id, name: data.room.name, members: names, full: names.length >= MAX_MEMBERS, meetAt: data.room.meetAt || null, cadence: data.room.cadence } });
  }
  if (q.credits) {
    if (!data.members[q.credits] || !canViewCredits(data.room, data.answers, me, q.credits, now)) return send(res, 403, { error: "아직 볼 수 없는 크레딧이에요." });
    return send(res, 200, { credits: creditsScript(data, q.credits, me, now) });
  }
  if (q.photo !== undefined) {
    const i = Number(q.photo);
    if (!Number.isInteger(i) || i < 0 || i >= CARD_COUNT || !data.members[q.of]) return send(res, 400, { error: "잘못된 요청이에요." });
    const ids = Object.keys(data.members);
    if (!canSeePhoto(data.room, ids, data.answers, data.rev, i, q.of, me, now)) return send(res, 403, { error: "볼 수 없는 사진이에요." });
    return send(res, 200, { data: await getPhoto(q.id, i, q.of) });
  }
  if (q.party !== undefined) {
    const ids = Object.keys(data.members);
    const st = partyState(data.room, ids, data.answers, now);
    if (!st.open) return send(res, 403, { error: "파티 방은 아직 열리지 않았어요.", party: st });
    const list = Object.values(data.members).sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)));
    return send(res, 200, {
      party: st, room: { id: data.room.id, name: data.room.name },
      me: { id: me, name: data.members[me].name, look: lookOf(data.members[me].look), hat: hatOf(data.members[me].hat) },
      members: list.map((m) => ({ id: m.id, name: m.name, look: lookOf(m.look), hat: hatOf(m.hat) })),
      props: partyProps(data, me, now),
    });
  }
  if (q.town !== undefined) { // Recap 마을: 공개된 방에서만 열려요
    if (!recapReveal(data.room, now, data.members, data.recaps).open) return send(res, 403, { error: "Recap이 공개되면 마을이 열려요." });
    const list = Object.values(data.members).sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)));
    return send(res, 200, {
      room: { id: data.room.id, name: data.room.name },
      me: { id: me, name: data.members[me].name, look: lookOf(data.members[me].look), hat: hatOf(data.members[me].hat) },
      members: list.map((m) => ({ id: m.id, name: m.name, look: lookOf(m.look), hat: hatOf(m.hat) })),
      houses: townHouses(data.members, data.recaps, await hall(q.id, "note")),
    });
  }
  if (q.recap !== undefined) {
    const r = data.members[q.recap] && data.recaps[q.recap];
    if (!r || !VIDEO_ID_RE.test(r.job || "")) return send(res, 404, { error: "올린 Recap이 없어요. 내렸을 수 있어요." });
    if (q.recap !== me && !recapReveal(data.room, now, data.members, data.recaps).open) return send(res, 403, { error: "공개 시간이 되고 모두 Recap을 올리면 함께 열려요." });
    if (q.story !== undefined) return send(res, 200, { story: r.story || null });
    if ((await bump("rcv:" + clientIp(req))) > 3000) return send(res, 429, { error: "잠시 뒤 다시 봐 주세요." });
    return pipePart(res, r.job, Number(q.part), q.file === "bgm" ? "bgm" : "");
  }
  const reveal = recapReveal(data.room, now, data.members, data.recaps);
  const recaps = recapList(data.members, data.recaps, reveal.open ? null : me);
  // 공개 조건(시간 + 모두 올림)이 채워진 뒤 처음 방을 연 사람이 알림을 켜 둔 친구들에게 공개 알림을 보내요(정기 확인 /api/push?check=1 도 보내요). 한 방에 한 번만
  if (reveal.open && !data.room.revealPushedAt) await revealPush(data.room, { except: me, count: recaps.length, now }).catch((e) => console.error("reveal push:", e && e.message));
  send(res, 200, { ...roomView(data, me, now), rq: rqView(data.room, data.rq, data.members, me, now, reveal.open), recaps, recapReveal: reveal, revealPush: { on: !!(data.rpush || {})[me] }, traits: reveal.open ? traitsOf(data.members, data.recaps) : null }); // traits: 사주 궁합 「서로 돕는 법」(공개 뒤에만)
}

/* ---------- 초대 링크 미리보기 ---------- */
// 방마다 제목 · 설명 · 초대장 그림을 바꾼 index.html. 방이 없거나 못 읽으면 기본 미리보기 그대로
async function inviteHtml(req, res, id) {
  const origin = originOf(req);
  // index.html 을 받아 올 곳: 정해 둔 주소(RECAP_SITE_ORIGIN)나, 플랫폼이 Host 헤더를 덮어써 주는 Vercel 에서만 들어온 주소.
  // 그 밖(터널 · 다른 호스트)에서 요청 헤더로 고르면 서버가 남이 고른 주소로 요청을 보내게 돼요
  const site = process.env.RECAP_SITE_ORIGIN || (process.env.VERCEL ? origin : null);
  let html = "";
  if (site) { try { const r = await fetch(site + "/index.html", { signal: AbortSignal.timeout(3000), redirect: "error" }); if (r.ok) html = await r.text(); } catch { /* 아래 작은 문서로 */ } }
  let og = null;
  if (origin && ID_RE.test(id || "")) {
    const room = await getRoom(id).catch(() => null);
    if (room) {
      const host = room.hostId ? (await hall(id, "mem").catch(() => ({})))[room.hostId] : null;
      og = ogFor(origin, room, host && host.name);
    }
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300");
  res.setHeader("Vary", "User-Agent"); // 같은 /r/<방> 을 사람은 앱으로, 봇은 이 문서로 받아요
  res.end(og ? injectOg(html, og) : html || injectOg("", ogFor(origin || "", null, "")));
}
async function inviteImage(res, id, data, v) {
  // 그림은 판(inviteV)마다 다른 칸(inv:og<판>)에 있어요. 판 번호와 그림이 늘 짝이 맞아서, 지금 판 그림은 오래 둬도 돼요.
  // 판 칸이 없으면 판 번호 없이 한 칸(inv:og)에 올렸던 예전 방이에요: 그 그림을 짧게만 둬요(판 번호와 짝이 맞는지 알 수 없어요)
  const cur = data && data.room.inviteV ? String(data.room.inviteV) : "";
  const exact = cur ? await getPhoto(id, "inv", `og${cur}`) : null;
  const url = exact || (cur ? await getPhoto(id, "inv", "og") : null);
  if (!url || !INVITE_RE.test(url)) { res.statusCode = 302; res.setHeader("Location", FALLBACK_IMG); res.setHeader("Cache-Control", "public, max-age=300"); return res.end(); }
  res.statusCode = 200;
  res.setHeader("Content-Type", "image/jpeg");
  res.setHeader("Cache-Control", exact && String(v) === cur ? "public, max-age=31536000, immutable" : "public, max-age=300");
  res.end(Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));
}

const num = (v, lo, hi) => (typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v * 100) / 100)) : 0);
const ACTS = ["", "cheers", "dance", "pop", "gift"];

async function post(req, res) {
  const body = await readJson(req, 640 * 1024);
  if (!body) return send(res, 400, { error: "보낸 내용이 너무 크거나 형식이 맞지 않아요." });
  const ip = clientIp(req);
  const now = Date.now();

  if (body.action === "create") {
    if ((await bump("create:" + ip)) > 20) return send(res, 429, { error: "오늘은 방을 더 만들 수 없어요. 내일 다시 해 주세요." });
    const name = clip(body.name, 20), me = nick(body.nick);
    if (!name || !me) return send(res, 400, { error: "방 이름과 내 별명을 적어 주세요." });
    const cadence = Object.hasOwn(CADENCE, body.cadence) ? body.cadence : "day";
    let meetAt = null;
    if (body.meetAt) {
      const ms = Date.parse(body.meetAt);
      if (Number.isNaN(ms) || ms < now + 10 * 60e3 || ms > now + 90 * 86400e3) return send(res, 400, { error: "모임 시간은 10분 뒤부터 90일 안으로 정해 주세요." });
      meetAt = new Date(ms).toISOString();
    }
    const id = newId(10), memberId = newId(10), key = newId(30);
    const room = { id, name, cadence, meetAt, createdAt: new Date(now).toISOString(), hostId: memberId };
    const member = { id: memberId, name: me, look: lookOf(body.look), keyHash: hash(key), joinedAt: room.createdAt };
    if (!(await createRoom(id, room, member))) return send(res, 409, { error: "다시 한 번 눌러 주세요." });
    return send(res, 200, { roomId: id, memberId, key });
  }

  if (!ID_RE.test(body.roomId || "")) return send(res, 400, { error: "방 주소가 올바르지 않아요." });

  // 파티 방: 내 자리·행동을 알리고 다른 사람들의 자리를 받아요. 1초쯤마다 불리니까 방 전체를 읽지 않고 참여자 목록만 읽어요.
  if (body.action === "party_sync") {
    // 참여자와 자리를 같이 읽어요(차례로 세 번 묻지 않게). 내 자리는 어차피 빼고 돌려줘서, 내가 쓰기 전에 읽어도 돼요
    const [members, all] = await Promise.all([hall(body.roomId, "mem"), presAll(body.roomId)]);
    const me = who(req, { members });
    if (!me) return send(res, 401, { error: "이 방 참여자로 확인되지 않았어요." });
    await presSet(body.roomId, me, { x: num(body.x, -6, 6), z: num(body.z, -5, 5), ry: num(body.ry, -7, 7), act: ACTS.includes(body.act) ? body.act : "", actAt: num(body.actAt, 0, 9e15), at: now });
    const others = Object.entries(all).filter(([k, v]) => k !== me && v && now - v.at < 8000 && members[k])
      .map(([k, v]) => ({ id: k, x: v.x, z: v.z, ry: v.ry, act: v.act, actAt: v.actAt, look: lookOf(members[k].look), hat: hatOf(members[k].hat) }));
    return send(res, 200, { others, now });
  }

  if (body.action === "town_sync") { // Recap 마을: 내 자리를 보내고 친구들 자리를 받아요(파티 방과 따로 둬요)
    const key = body.roomId + ":town";
    const [members, all] = await Promise.all([hall(body.roomId, "mem"), presAll(key)]); // party_sync 처럼 같이 읽어요
    const me = who(req, { members });
    if (!me) return send(res, 401, { error: "이 방 참여자로 확인되지 않았어요." });
    // in = 들어가 있는 집(그 집 주인 id, 밖이면 ""). 집 안에서는 x · z 가 그 집 방 안 자리예요
    const inside = typeof body.in === "string" && members[body.in] ? body.in : "";
    await presSet(key, me, { x: num(body.x, -TOWN_HALF, TOWN_HALF), z: num(body.z, -TOWN_HALF, TOWN_HALF), ry: num(body.ry, -7, 7), act: TOWN_ACTS.includes(body.act) ? body.act : "", actAt: num(body.actAt, 0, 9e15), to: typeof body.to === "string" && body.to !== me && members[body.to] ? body.to : "", in: inside, at: now }); // to = 리액션을 보낸 친구(가까이 있는 친구에게)
    const others = Object.entries(all).filter(([k, v]) => k !== me && v && now - v.at < 8000 && members[k])
      .map(([k, v]) => ({ id: k, x: v.x, z: v.z, ry: v.ry, act: v.act, actAt: v.actAt, to: v.to || "", in: v.in || "", look: lookOf(members[k].look), hat: hatOf(members[k].hat) }));
    return send(res, 200, { others, now });
  }

  const data = await load(body.roomId);
  if (!data) return send(res, 404, { error: "방을 찾지 못했어요." });
  const id = body.roomId;

  if (body.action === "town_note") { // Recap 마을 방명록: 친구 집 앞에 한 줄(집마다 하나, 다시 쓰면 바뀌고 비우면 지워져요)
    const me = who(req, data);
    if (!me) return send(res, 401, { error: "이 방 참여자로 확인되지 않았어요." });
    if (!recapReveal(data.room, now, data.members, data.recaps).open) return send(res, 403, { error: "Recap이 공개되면 마을이 열려요." });
    const to = String(body.to || "");
    if (!data.members[to]) return send(res, 400, { error: "그 친구의 집을 찾지 못했어요." });
    if ((await bump("note:" + me, 3600)) > 60) return send(res, 429, { error: "방명록은 잠시 뒤 다시 남겨 주세요." });
    const text = cleanNote(body.text);
    if (isCrisis(text)) return send(res, 400, { error: "이 글은 방명록에 남길 수 없어요. 힘든 일이 있다면 1393(자살예방상담) · 1577-0199(정신건강상담)에 이야기해 주세요." });
    if (!text) await hdel(id, "note", `${to}:${me}`);
    else await hset(id, "note", `${to}:${me}`, { text, at: new Date(now).toISOString() });
    return send(res, 200, { ok: true, text });
  }

  if (body.action === "join") {
    if ((await bump("join:" + ip)) > 60) return send(res, 429, { error: "잠시 뒤 다시 들어와 주세요." });
    const me = nick(body.nick);
    if (!me) return send(res, 400, { error: "별명을 적어 주세요." });
    const FULL = { error: `이 방은 ${MAX_MEMBERS}명이 다 찼어요.` }, SAME = { error: "이 방에 같은 별명이 있어요. 다른 별명을 적어 주세요." };
    if (Object.keys(data.members).length >= MAX_MEMBERS) return send(res, 409, FULL);
    if (Object.values(data.members).some((m) => m.name === me)) return send(res, 409, SAME);
    const memberId = newId(10), key = newId(30);
    await hset(id, "mem", memberId, { id: memberId, name: me, look: lookOf(body.look), keyHash: hash(key), joinedAt: new Date(now).toISOString() });
    // 여럿이 동시에 들어오면 위 확인을 함께 지나갈 수 있어요. 쓰고 나서 다시 읽어, 늦게 들어온 쪽이 자리를 넘치거나 별명이 겹치면 되돌려요.
    const clash = joinClash(await hall(id, "mem"), memberId, MAX_MEMBERS);
    if (clash) { await hdel(id, "mem", memberId); return send(res, 409, clash === "full" ? FULL : SAME); }
    await touchRoom(id, photoFields(data)); // 새 사람이 들어와 방 보관이 늘면 사진 보관도 같이 늘려요
    return send(res, 200, { roomId: id, memberId, key });
  }

  // 여기부터는 방 참여자만
  const me = who(req, data);
  if (!me) return send(res, 401, { error: "이 방 참여자로 확인되지 않았어요. 초대 링크로 다시 들어와 주세요." });
  // 방이 쓰이는 동안은 사진도 방과 함께 살려 둬요(사진만 먼저 지워지지 않게)
  await touchRoom(id, photoFields(data));

  // 방 질문(썸원처럼) 답하기 · 고치기: { action: "rq", q: 질문 번호, text }
  if (body.action === "rq") {
    if ((await bump("rq:" + ip)) > 200) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const i = Number(body.q);
    if (!Number.isInteger(i) || i < 0 || i >= ROOM_QS.length || i > rqToday(data.room, now)) return send(res, 400, { error: "아직 열리지 않은 질문이에요." });
    const text = cleanRqText(body.text);
    if (!text) return send(res, 400, { error: "답을 한 줄 적어 주세요." });
    const onlyMe = isCrisis(text);
    // 편지 하나하나에는 그로롱이 답장하지 않아요(공개 뒤 모두의 편지를 모아 정리해요: rq_sum).
    //   힘든 마음이 담긴 편지에만 바로 돌봄 답장(상담 전화 안내)을 보내요
    const reply = onlyMe ? { text: careReply((data.members[me] || {}).name), by: "care", at: new Date(now).toISOString() } : null;
    await hset(id, "rq", `${i}:${me}`, { text, onlyMe, at: new Date(now).toISOString(), reply });
    return send(res, 200, { ok: true, onlyMe, reply: reply ? reply.text : null });
  }

  // 모두의 편지 정리: 공개 뒤, 한 질문에 모인 편지(나만 보기 빼고 두 통부터)를 그로롱이 한 통으로 묶어요. 편지가 그대로면 써 둔 걸 돌려줘요
  if (body.action === "rq_sum") {
    if ((await bump("rqsum:" + ip)) > 120) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const i = Number(body.q);
    if (!Number.isInteger(i) || i < 0 || i >= ROOM_QS.length || i > rqToday(data.room, now)) return send(res, 400, { error: "아직 열리지 않은 질문이에요." });
    if (!recapReveal(data.room, now, data.members, data.recaps).open) return send(res, 403, { error: "모임 날 편지가 열리면 정리해 드려요." });
    const got = rqSumLetters(data.rq, data.members, i);
    if (got.length < RQ_SUM_MIN) return send(res, 200, { ok: true, summary: null });
    const sig = rqSumSig(got), prev = (data.rq || {})[`${i}:_sum`];
    if (prev && prev.sig === sig && prev.text) return send(res, 200, { ok: true, summary: prev.text });
    const allowAi = (await bump("rqsumai:" + id)) <= 60; // AI 정리는 방마다 하루 60번까지(넘으면 미리 써 둔 정리)
    const r = await rqSummary({ q: ROOM_QS[i], letters: got.map((x) => ({ name: (data.members[x.id] || {}).name, text: x.a.text })), allowAi });
    await hset(id, "rq", `${i}:_sum`, { text: r.text, by: r.by, sig, at: new Date(now).toISOString() });
    return send(res, 200, { ok: true, summary: r.text });
  }

  if (body.action === "answer") {
    if ((await bump("answer:" + ip)) > 400) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const i = Number(body.card);
    if (!Number.isInteger(i) || i < 0 || i >= CARD_COUNT) return send(res, 400, { error: "잘못된 카드예요." });
    if (!isOpen(data.room, i, now)) return send(res, 409, { error: "아직 열리지 않은 카드예요." });
    const text = String(body.text ?? "").replace(/\r/g, "").trim().slice(0, 500);
    const prev = data.answers[`${i}:${me}`];
    let photo = prev ? !!prev.photo : false;
    if (body.photo === null) photo = false;
    else if (typeof body.photo === "string") {
      if (body.photo.length > MAX_PHOTO || !PHOTO_RE.test(body.photo)) return send(res, 400, { error: "사진을 읽지 못했어요. 다른 사진으로 해 주세요." });
      photo = true;
    }
    if (!text && !photo) return send(res, 400, { error: "글이나 사진 중 하나는 넣어 주세요." });
    const crisis = isCrisis(text), onlyMe = !!body.private;
    // 다른 질문으로 바꿔 답할 수 있어요(친구들에게 한마디·내년의 나에게 카드는 빼고)
    const alt = Number.isInteger(body.alt) && body.alt >= 0 && body.alt < SPARE_CARDS.length && i < 8 ? body.alt : null;
    const field = `${i}:${me}`;
    // 답을 먼저 쓰고 사진을 바꿔요. 사진에서 실패하면 답을 원래대로 되돌려, 답과 사진이 서로 어긋나지 않게 해요.
    await hset(id, "ans", field, { text, photo, ai: !!body.ai, private: crisis || onlyMe, onlyMe, noParty: !!body.noParty, ...(alt !== null ? { alt } : {}), at: new Date(now).toISOString() });
    if (body.photo !== undefined) {
      try { await putPhoto(id, i, me, typeof body.photo === "string" ? body.photo : null); }
      catch (e) { await (prev ? hset(id, "ans", field, prev) : hdel(id, "ans", field)).catch(() => {}); throw e; }
    }
    return send(res, 200, { ok: true, crisis });
  }

  if (body.action === "reveal") {
    if (data.room.hostId !== me) return send(res, 403, { error: "방장만 먼저 열 수 있어요." });
    const i = Number(body.card);
    if (!Number.isInteger(i) || i < 0 || i >= CARD_COUNT || !isOpen(data.room, i, now)) return send(res, 400, { error: "잘못된 카드예요." });
    if (data.room.meetAt) return send(res, 400, { error: "모임 날 모두의 답이 함께 열려요." });
    await hset(id, "rev", String(i), true);
    return send(res, 200, { ok: true });
  }

  // 내 캐릭터 바꾸기
  if (body.action === "look") {
    const m = data.members[me];
    await hset(id, "mem", me, { ...m, look: body.look === undefined ? lookOf(m.look) : lookOf(body.look), hat: body.hat === undefined ? hatOf(m.hat) : hatOf(body.hat) });
    return send(res, 200, { ok: true });
  }

  // 내 방 분위기 올리기: 연말 결산 문답에서 고른 갈래와 사주 오행만(직접 쓴 글 · 생일은 안 받아요). 방 그림이 모두의 분위기로 바뀌어요
  if (body.action === "vibe") {
    if ((await bump("vibe:" + ip)) > 300) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    await hset(id, "mem", me, { ...data.members[me], vibe: cleanVibe(body.vibe) });
    return send(res, 200, { ok: true });
  }

  // 지금 내 상태 한 줄: 회고 방 거실에서 내 캐릭터 위 말풍선으로 보여요(줄바꿈 없이 40자, 비우면 지워요)
  if (body.action === "status") {
    if ((await bump("status:" + me, 3600)) > 60) return send(res, 429, { error: "상태는 잠시 뒤 다시 바꿔 주세요." });
    const text = cleanNote(body.text);
    if (isCrisis(text)) return send(res, 400, { error: "이 글은 상태로 남길 수 없어요. 힘든 일이 있다면 1393(자살예방상담) · 1577-0199(정신건강상담)에 이야기해 주세요." });
    const { status: _old, ...rest } = data.members[me];
    await hset(id, "mem", me, text ? { ...rest, status: { text, at: new Date(now).toISOString() } } : rest);
    return send(res, 200, { ok: true, text });
  }

  // 방 사주 궁합: 내 일간 · 띠 숫자 두 개만 올려요(생일은 안 받아요). saju: null 이면 내려요
  if (body.action === "saju") {
    if ((await bump("saju:" + ip)) > 200) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const v = cleanSaju(body.saju);
    if (body.saju && !v) return send(res, 400, { error: "사주 값을 알아보지 못했어요." });
    const { saju: _old, ...rest } = data.members[me];
    await hset(id, "mem", me, v ? { ...rest, saju: v } : rest);
    return send(res, 200, { ok: true, saju: v });
  }

  // 내 별명 바꾸기(내 정보에서 닉네임을 바꾸면 들어간 방마다 불러요). 같은 방에 같은 별명이 있으면 안 돼요
  if (body.action === "rename") {
    if ((await bump("rename:" + ip)) > 200) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const name = nick(body.nick);
    if (!name) return send(res, 400, { error: "별명을 적어 주세요." });
    if (Object.entries(data.members).some(([k, m]) => k !== me && m.name === name)) return send(res, 409, { error: "이 방에 같은 별명이 있어요." });
    await hset(id, "mem", me, { ...data.members[me], name });
    return send(res, 200, { ok: true, name });
  }

  // 방장이 초대장 그림을 올려요(초대 창을 열 때 폰에서 그려요): { action: "invite_img", image: JPEG data URL }
  if (body.action === "invite_img") {
    if (data.room.hostId !== me) return send(res, 403, { error: "방장만 올릴 수 있어요." });
    if ((await bump("inv:" + ip)) > 60) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const img = typeof body.image === "string" ? body.image : "";
    if (img.length > MAX_INVITE || !INVITE_RE.test(img)) return send(res, 400, { error: "초대장 그림을 알아보지 못했어요." });
    // 판마다 다른 칸에 그림을 먼저 넣고, 그다음 방 정보에 판 번호를 적어요. 한 칸을 덮어쓰면 동시에 올리거나 중간에 실패했을 때
    // 판 번호와 그림이 어긋나, 엉뚱한 그림이 1년 캐시에 남을 수 있었어요. 지난 판 그림은 새 판을 적은 뒤에 지워요(못 지워도 방과 같이 만료돼요)
    // 판 번호는 시각에 무작위 세 자리를 붙여요. 같은 밀리초에 두 요청이 와도 서로 다른 칸을 써서, 한 주소에 다른 그림이 남지 않아요
    const v = now * 1000 + crypto.randomInt(1000);
    await putPhoto(id, "inv", `og${v}`, img);
    let prev = data.room.inviteV; // 지울 지난 판은 실제로 덮어쓴 방 정보에서 읽어요(그사이 다른 요청이 판을 바꿨을 수 있어요)
    await updateRoom(id, (cur) => { prev = cur.inviteV; return { ...cur, inviteV: v }; }, photoFields({ ...data, room: { ...data.room, inviteV: v } }));
    if (prev && String(prev) !== String(v)) await putPhoto(id, "inv", `og${prev}`, null).catch(() => {});
    await putPhoto(id, "inv", "og", null).catch(() => {}); // 예전 방식 한 칸도 정리해요
    return send(res, 200, { ok: true, v });
  }

  // 방장이 파티 방을 먼저 열어요
  // 방장 설정: 질문 주기(cadence)와 모임 시간(meetAt). 이미 열린 카드는 다시 잠기지 않아요
  if (body.action === "settings") {
    if (data.room.hostId !== me) return send(res, 403, { error: "방장만 바꿀 수 있어요." });
    const next = {};
    if (body.cadence !== undefined) {
      if (!Object.hasOwn(CADENCE, body.cadence)) return send(res, 400, { error: "질문 주기를 다시 골라 주세요." });
      next.cadence = body.cadence;
    }
    if (body.meetAt !== undefined) {
      if (body.meetAt === null || body.meetAt === "") next.meetAt = null;
      else {
        const ms = Date.parse(body.meetAt);
        const same = data.room.meetAt && ms === Date.parse(data.room.meetAt);
        if (!same && (Number.isNaN(ms) || ms < now + 10 * 60e3 || ms > now + 90 * 86400e3)) return send(res, 400, { error: "모임 시간은 10분 뒤부터 90일 안으로 정해 주세요." });
        next.meetAt = new Date(ms).toISOString();
      }
    }
    if (!Object.keys(next).length) return send(res, 400, { error: "바꿀 설정이 없어요." });
    const wasOpen = recapReveal(data.room, now, data.members, data.recaps).open;
    if (wasOpen) next.recapOpen = true; // 이미 열린 Recap은 공개 시간을 바꿔도 다시 잠기지 않아요
    await updateRoom(id, (cur) => rebase(cur, next, now), photoFields(data)); // 공개 날을 늦추면 사진 보관도 같이 늘려요
    if (next.meetAt !== undefined && !wasOpen) await revealSet(id, next.meetAt); // 공개 시간을 기다리는 방 목록(정기 확인이 시간 된 방에 알림)
    return send(res, 200, { ok: true });
  }

  if (body.action === "party_open") {
    if (data.room.hostId !== me) return send(res, 403, { error: "방장만 먼저 열 수 있어요." });
    await updateRoom(id, (cur) => ({ ...cur, partyOpen: true }));
    return send(res, 200, { ok: true });
  }

  // 내 Recap 을 이 방 친구들에게 올리기(한 사람에 하나, 다시 올리면 바꿔요). 영상 서버에 다 만든 영상인지 물어보고 올려요
  if (body.action === "recap_share") {
    if ((await bump("recap:" + ip)) > 60) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    const job = String(body.job || "");
    if (!VIDEO_ID_RE.test(job)) return send(res, 400, { error: "Recap 번호가 올바르지 않아요." });
    const { base, auth } = videoEnv();
    if (!base || !auth) return send(res, 503, { error: "영상 서버가 아직 연결되지 않았어요." });
    const u = await upstream(`/api/v1/videos/${job}`);
    if (u.down) return send(res, 503, { error: VIDEO_DOWN });
    if (u.fail) return send(res, 502, { error: u.fail });
    if (u.r.status === 404) return send(res, 404, { error: "영상 서버에서 이 Recap을 찾지 못했어요. Recap을 다시 만들어 주세요." });
    const out = recapEntry(job, pickStatus(await u.r.json().catch(() => ({}))), now);
    if (out.error) return send(res, out.status, { error: out.error });
    const story = cleanStory(body.story, data.members[me].name); // 스토리를 못 만들었으면 영상만 올라가요
    const storyV = Number.isInteger(body.storyV) && body.storyV > 0 && body.storyV < 100 ? body.storyV : 1;
    const value = story ? { ...out.value, story, storyV } : out.value;
    await hset(id, "recap", me, value);
    // 공개 시간이 지났고 이 사람이 마지막으로 올렸으면 지금 열려요 → 알림을 켜 둔 친구들에게 공개 알림
    const rv = recapReveal(data.room, now, data.members, { ...data.recaps, [me]: value });
    if (rv.open && !data.room.revealPushedAt) await revealPush(data.room, { except: me, count: rv.up, now }).catch((e) => console.error("reveal push:", e && e.message));
    return send(res, 200, { ok: true, opened: rv.open });
  }

  // 방장이 모두의 Recap을 지금 열어요: 모두 올렸으면 시간 전에도, 공개 시간이 지났으면 안 올린 사람이 있어도(force · 무시하고 열기)
  if (body.action === "recap_open") {
    if (data.room.hostId !== me) return send(res, 403, { error: "방장만 공개할 수 있어요." });
    const rv = recapReveal(data.room, now, data.members, data.recaps);
    const block = openBlock(rv, body.force === true);
    if (block) return send(res, 409, { error: block });
    const room = (await updateRoom(id, (cur) => ({ ...cur, recapOpen: true }))) || { ...data.room, recapOpen: true };
    const count = recapList(data.members, data.recaps).length;
    const sent = await revealPush(room, { except: me, count, now }).catch((e) => { console.error("reveal push:", e && e.message); return 0; });
    return send(res, 200, { ok: true, sent });
  }

  // 이 방 Recap이 공개되면 이 기기로 알려 줘요(한 사람에 기기 하나, 다시 켜면 바꿔요). 내용 없이 깨우기만 해서 endpoint 만 받아요
  if (body.action === "push_room") {
    if (!okSubscription(body.sub)) return send(res, 400, { error: "이 브라우저의 알림 주소를 알아보지 못했어요." });
    if ((await bump("rpush:" + ip)) > 60) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." });
    await hset(id, "rpush", me, { endpoint: body.sub.endpoint, at: new Date(now).toISOString() });
    return send(res, 200, { ok: true });
  }
  if (body.action === "push_room_off") {
    await hdel(id, "rpush", me);
    return send(res, 200, { ok: true });
  }

  if (body.action === "recap_unshare") {
    await hdel(id, "recap", me);
    return send(res, 200, { ok: true });
  }

  if (body.action === "proud") {
    await hset(id, "proud", me, new Date(now).toISOString());
    return send(res, 200, { ok: true });
  }

  send(res, 400, { error: "알 수 없는 요청이에요." });
}
