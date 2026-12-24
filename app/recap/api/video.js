// 그로롱 릴스(영상) 만들기: 브라우저 대신 준석님 영상 서버를 불러 주는 중계예요.
// 서버 주소와 팀 로그인은 환경 변수에만 있어요(VIDEO_API_BASE, VIDEO_API_AUTH). 브라우저에는 절대 보내지 않아요.
//   POST /api/video?device=…  { name, recap, songs:[{title,artist}], photos:[data URL], months, stories, word, weather, next, answers:[{label,value}], bgmTrack:{title,artist}, cards:[{month,label,value}], saju, showPhotos } → { id, ownerToken }
//   DELETE /api/video          { id, ownerToken } → 옛 영상 지우기(다시 만든 뒤 안 쓰는 영상). ownerToken 은 만든 기기에만 남아 있어서, 방 친구가 영상 번호를 알아도 못 지워요
//   GET  /api/video?id=…       → 만드는 단계(stage)와 결과 글
//   GET  /api/video?id=…&part=n → 완성 MP4 를 3.5MB 조각으로(Vercel 응답 크기 한도 4.5MB 때문에 나눠 받아요)
//   GET  /api/video?id=…&part=n&file=bgm → 영상에 깐 곡 전체(mp3)를 같은 방식으로. 스토리 BGM 을 처음부터 끝까지 한 곡으로 틀 때 써요
//        (영상 서버에 /api/v1/videos/{id}/bgm 이 있어야 해요. 없으면 404 → 앱은 영상 소리로 대신해요)
//   GET  /api/video?id=…&scene=n → 사진 번호 n 으로 그린 그로롱 장면(JPG). 마지막 장 「공유하기」 폴라로이드에 써요
// 영상 BGM이 유튜브 원곡이라 내부 확인용이에요. 받은 영상은 저장하지 않고 그대로 넘겨요.
import { readJson, send, allow, query, clientIp, clip, today } from "../lib/http.js";
import { bump, peek, StoreMissingError } from "../lib/store.js";
import { cleanAnswers, REELS_PER_DAY } from "../public/js/video-input.js";
import { MAX_PHOTOS } from "../public/js/photo-sum.js";
import { flushPush } from "./push.js";
import { ID_RE, CHUNK, env, fortuneOf, pickStatus, sliceRange, upstream, pipePart } from "../lib/video.js";
export { ID_RE, CHUNK, fortuneOf, pickStatus, sliceRange };

export const RECAP_RE = /^https:\/\/(open\.spotify\.com|spotify\.link|(music\.|www\.|m\.)?youtube\.com|youtu\.be)\//;
const MIN_PHOTOS = 3, MAX_PHOTO_BYTES = 3 * 1024 * 1024; // 최대 장수는 앱과 같은 MAX_PHOTOS(public/js/photo-sum.js)
const MAX_BODY = 4_400_000; // Vercel 요청 한도(4.5MB) 안쪽
const PER_DAY = REELS_PER_DAY; // 한 기기가 하루에 만들 수 있는 영상 수. 준석님 PC의 AI 구독으로 돌아서 막아 둬요
// 기기 번호는 앱이 ?device= 로 보내요(public/js/device-id.js). IP 로 세면 같은 와이파이를 쓰는 사람들이 횟수를 같이 써서, IP 로는 막지 않아요
// shortcut: 번호를 바꿔 가며 직접 부르면 막지 못해요, 그런 요청이 보이면 로그인(#27)이나 서비스 전체 하루 상한을 넣어요
const NO_DEVICE = { error: "앱이 업데이트됐어요. 화면을 새로고침한 뒤 다시 해 주세요.", code: "device" };
// 눈송이 1회권: 홈에서 눈송이 SNOW_GOAL 개를 잡으면 받아요. 하루 한도를 다 쓴 뒤에 한 장씩 써요
// 받기는 하루 SNOW_PER_DAY 장까지(눈송이는 폰에서만 세서, 서버는 받는 수로만 막아요) · 받은 1회권은 TICKET_DAYS 일 동안 남아요
export const SNOW_PER_DAY = 1, TICKET_DAYS = 30;
const TICKET_TTL = TICKET_DAYS * 86400;
/** 남은 1회권 수: 받은 수(vtk) - 쓴 수(vtku) */
// 1회권은 받은 날마다 따로 세요(vtk:<device>:<날짜> 받은 수 · vtku:<device>:<날짜> 쓴 수, 둘 다 TICKET_DAYS 일 뒤 사라져요).
// 한 키로 모아 세면 처음 받은 날부터 30일 뒤 통째로 사라지고, 받은 수 · 쓴 수 키가 따로 만료돼 남은 수가 어긋났어요.
// 날짜는 TICKET_DAYS+1 개를 봐요: 31일 전 밤에 받은 표도 키가 살아 있는 동안(받은 시각부터 30일)은 세요
const ticketDays = () => Array.from({ length: TICKET_DAYS + 1 }, (_, i) => new Date(Date.now() + 9 * 3600e3 - i * 86400e3).toISOString().slice(0, 10)).reverse(); // 오래된 날부터
async function ticketRows(device) {
  // used = 쓴 기록 - 경쟁에서 져서 못 쓴 기록(vtkx). 진 기록을 빼지 않으면 그 뒤 돌려받은 표가 상쇄돼 사라져요
  return Promise.all(ticketDays().map(async (d) => {
    const x = await peek(`vtkx:${device}:${d}`);
    return { d, x, got: await peek(`vtk:${device}:${d}`), used: (await peek(`vtku:${device}:${d}`)) - x };
  }));
}
export async function ticketsLeft(device) { return (await ticketRows(device)).reduce((s, r) => s + Math.max(0, r.got - r.used), 0); }
/** 가장 오래된 1회권 한 장을 써요. 동시에 두 요청이 같은 표를 노리면 늦은 쪽은 다음 표로 넘어가요. 못 쓰면 false */
export async function useTicket(device) {
  for (const r of await ticketRows(device)) {
    if (r.got <= r.used) continue;
    if ((await bump(`vtku:${device}:${r.d}`, TICKET_TTL)) - r.x <= r.got) return true;
    await bump(`vtkx:${device}:${r.d}`, TICKET_TTL); // 다른 요청이 먼저 썼어요: 이 기록은 쓴 것으로 치지 않아요
  }
  return false;
}

// 앱이 보낸 값을 영상 서버가 받는 칸으로 바꿔요. 잘못된 값이면 { error }
export function toForm(body) {
  if (!body || typeof body !== "object") return { error: "보낸 내용을 읽지 못했어요." };
  const name = clip(body.name, 20) || "나";
  const photos = Array.isArray(body.photos) ? body.photos : [];
  if (photos.length < MIN_PHOTOS || photos.length > MAX_PHOTOS) return { error: `사진은 ${MIN_PHOTOS}~${MAX_PHOTOS}장이 필요해요.` };
  const blobs = [];
  for (const p of photos) {
    const m = typeof p === "string" && p.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return { error: "사진은 JPEG만 보낼 수 있어요." };
    const buf = Buffer.from(m[1], "base64");
    if (!buf.length || buf.length > MAX_PHOTO_BYTES) return { error: "사진 한 장이 너무 커요." };
    blobs.push(buf);
  }
  const recap = typeof body.recap === "string" ? body.recap.trim() : "";
  if (recap && (!RECAP_RE.test(recap) || recap.length > 500)) return { error: "리캡 링크를 알아보지 못했어요." };
  const list = (v) => (Array.isArray(v) ? v.slice(0, blobs.length) : []);
  const months = blobs.map((_, i) => { const n = Number(list(body.months)[i]); return Number.isInteger(n) && n >= 1 && n <= 12 ? n : null; });
  const stories = blobs.map((_, i) => clip(list(body.stories)[i], 40));

  const form = new FormData();
  form.append("name", name);
  form.append("count", String(blobs.length));
  blobs.forEach((b, i) => form.append(`photo_${i}`, new Blob([b], { type: "image/jpeg" }), `photo_${i}.jpg`));
  if (recap) form.append("recap", recap);
  // 리캡 링크가 없을 때 결산 캡처에서 읽은 곡 [{ title, artist }] (영상 서버가 링크 대신 이 목록으로 BGM 을 받아요)
  const songs = !recap && Array.isArray(body.songs) ? body.songs.slice(0, 10).map((t) => ({ title: clip(t && t.title, 80), artist: clip(t && t.artist, 40) })).filter((t) => t.title) : [];
  if (songs.length) form.append("songs", JSON.stringify(songs));
  if (months.some((x) => x !== null)) form.append("months", JSON.stringify(months));
  if (stories.some(Boolean)) form.append("stories", JSON.stringify(stories));
  for (const k of ["word", "weather", "next"]) { const v = clip(body[k], 80); if (v) form.append(k, v); }
  // 그 밖의 답(5개 질문 등) { label, value } 목록. 영상 서버가 이 칸을 읽기 전까지는 그냥 무시돼요
  const answers = cleanAnswers(body.answers);
  if (answers.length) form.append("answers", JSON.stringify(answers));
  // 사진 없는 달에 끼울 글 카드 [{ month(1~12|null), label, value }]. 영상 서버가 글 카드로 그려 주기 전까지는 무시돼요
  const cards = (Array.isArray(body.cards) ? body.cards : []).slice(0, 12).map((c) => {
    const m = Number(c && c.month);
    return { month: Number.isInteger(m) && m >= 1 && m <= 12 ? m : null, label: clip(c && c.label, 20), value: clip(c && c.value, 80) };
  }).filter((c) => c.label && c.value);
  if (cards.length) form.append("cards", JSON.stringify(cards));
  // 사용자가 고른 BGM 곡 { title, artist }. 영상 서버가 리캡 곡 목록에서 이 곡을 먼저 받게(아직은 무시돼요)
  const bt = body.bgmTrack && typeof body.bgmTrack === "object" ? { title: clip(body.bgmTrack.title, 80), artist: clip(body.bgmTrack.artist, 40) } : null;
  if (bt && bt.title) form.append("bgmTrack", JSON.stringify(bt));
  // 사주 여덟 글자 한 줄(생일은 앱이 보내지 않아요). 영상 서버 AI가 2027 운세를 써요. 한글·한자·괄호·가운뎃점만 받아요
  const saju = clip(body.saju, 120);
  if (saju && /^[가-힣\u4e00-\u9fff()·\s]+$/u.test(saju)) form.append("saju", saju);
  // 실제 사진 → 그로롱 재연(영상 서버 #29). 사용자가 켰을 때(true)만 보내요. 안 보내면 그림만 나와요
  if (body.showPhotos === true) form.append("showPhotos", "true");
  return { form, count: blobs.length };
}

// 영상 하나의 단계만 물어요(웹 푸시가 완성을 확인할 때 써요). "ready" | "failed" | "gone"(없음) | 그 밖의 단계 | null(물어보지 못함)
// timeoutMs: 정기 확인은 짧게 물어요(못 물은 건 다음 확인 때 다시 물어요)
export async function videoStage(id, timeoutMs) {
  const { base, auth } = env();
  if (!base || !auth || !ID_RE.test(id || "")) return null;
  const u = await upstream(`/api/v1/videos/${id}`, {}, timeoutMs);
  if (!u.r) return null;
  if (u.r.status === 404) return "gone";
  if (!u.r.ok) return null;
  const st = await u.r.json().catch(() => ({}));
  return typeof st.stage === "string" ? st.stage : null;
}
// 영상 서버가 완성 때 불러 줄 주소(준석님 서버가 callback 칸을 읽게 되면). 내 컴퓨터(localhost)에서는 못 부르니 안 보내요
// 영상이 다 되면 영상 서버가 부를 주소. 그로잇 BE는 RECAP_PUBLIC_API_ORIGIN(https)으로 정해 두고, 없으면 들어온 주소로 만들어요
export function callbackUrl(req) {
  const origin = process.env.RECAP_PUBLIC_API_ORIGIN;
  if (origin) {
    const url = new URL("/externals/recap/push", origin);
    return url.protocol === "https:" ? url.href + "?done=" : "";
  }
  if (!req) return "";
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "");
  if (!host || /^(localhost|127\.|\[::1\])/.test(host)) return "";
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0];
  return `${proto}://${host}/api/push?done=`;
}
// 만들기 전 확인: 전용 주소가 없어서 없는 영상 번호를 물어요. 영상 서버는 로그인 확인 뒤 DB 를 찾아보고 404 를 줘요(scripts/set-video-base.mjs 와 같은 방법)
const NO_VIDEO = "/api/v1/videos/00000000-0000-4000-8000-000000000000";
const MAKE_MS = 23000, PROBE_MS = 5000; // MAKE_MS: 확인 + 만들기 요청을 합친 시간. 그로잇 BE(Lambda)는 30초 안에 답해야 해요
const DOWN = "영상 서버에 지금 연결할 수 없어요. 잠시 뒤 다시 해 주세요.";
export const TOKEN_RE = /^[\x21-\x7e]{8,200}$/; // 영상 서버가 정한 모양을 몰라서 넓게: 공백 없는 글자 8~200자
// 영상 서버 DELETE 응답 → 앱에 돌려줄 값. 404(이미 없음)도 지운 것으로 봐요.
//   409 = 아직 만드는 중(끝난 뒤 다시) · 500 = 파일 정리 실패(한 번 더 부르면 정리되고 404) · 403 = 토큰이 없거나 틀림(다시 해도 안 돼요)
export function deleteResult(status) {
  if (status === 200 || status === 404) return { status: 200, body: { deleted: true } };
  if (status === 403) return { status: 403, body: { error: "이 영상을 지울 수 있는 기기가 아니에요.", code: "token" } };
  if (status === 409) return { status: 409, body: { error: "영상을 아직 만드는 중이에요. 끝난 뒤 다시 지워요.", code: "busy" } };
  return { status: 502, body: { error: `영상을 지우지 못했어요 (${status}).`, code: "retry" } };
}

export default async function handler(req, res) {
  if (!allow(req, res, ["GET", "POST", "DELETE"])) return;
  // 오늘 만든 수(만들기 버튼의 n/3). 영상 서버가 꺼져 있어도 알려 줘요. 세는 단위는 만들 때와 같은 기기 · 24시간이에요
  const device = String(query(req).device || ""), known = ID_RE.test(device);
  if (req.method === "GET" && query(req).quota !== undefined) {
    if (!known) return send(res, 200, { used: null, max: PER_DAY, tickets: 0 });
    try { return send(res, 200, { used: Math.min(await peek("video:" + device), PER_DAY), max: PER_DAY, tickets: await ticketsLeft(device) }); }
    catch { return send(res, 200, { used: null, max: PER_DAY, tickets: 0 }); }
  }
  // 눈송이를 다 모았어요 → 1회권 한 장(영상 서버가 꺼져 있어도 받아 둘 수 있어요)
  if (req.method === "POST" && query(req).snow !== undefined) {
    if (!known) return send(res, 400, NO_DEVICE);
    try {
      // 받기 제한은 한국 날짜로 세요(폰도 날짜로 기억해요)
      if ((await bump(`snowtk:${device}:${today()}`, 2 * 86400)) > SNOW_PER_DAY) return send(res, 429, { error: "1회권은 하루에 한 장까지 받을 수 있어요. 내일 또 모아 주세요.", tickets: await ticketsLeft(device) });
      await bump(`vtk:${device}:${today()}`, TICKET_TTL);
      return send(res, 200, { ok: true, tickets: await ticketsLeft(device) });
    } catch (e) { if (e instanceof StoreMissingError) return send(res, 503, { error: e.message }); throw e; }
  }
  const { base, auth } = env();
  if (!base || !auth) return send(res, 503, { error: "영상 서버가 아직 연결되지 않았어요.", code: "off" });
  const code = process.env.VIDEO_TEAM_CODE; // 넣어 두면 팀 코드를 아는 사람만 만들 수 있어요
  if (code && req.headers["x-team-code"] !== code) return send(res, 403, { error: "팀 코드가 필요해요.", code: "team" });

  if (req.method === "POST") {
    if (!known) return send(res, 400, NO_DEVICE);
    const out = toForm(await readJson(req, MAX_BODY)); // 요청이 틀렸으면 횟수 · 1회권을 쓰기 전에 돌려보내요
    if (out.error) return send(res, 400, { error: out.error });
    const deadline = Date.now() + MAKE_MS;
    let alive = await upstream(NO_VIDEO, {}, PROBE_MS); // 꺼져 있으면 횟수 · 1회권을 쓰기 전에 돌려보내요
    // 연결이 TLS 에서 멈춘 것일 수 있어서(lib/video.js upstream 의 12/21 사고) 새 연결로 한 번 더 물어요. 조회라서 다시 보내도 영상이 두 번 생기지 않아요
    if (alive.timeout) alive = await upstream(NO_VIDEO, {}, PROBE_MS);
    if (alive.fail) return send(res, 502, { error: alive.fail });
    if (alive.down || alive.r.status !== 404) return send(res, 503, { error: DOWN, code: "down" });
    let ticket = false; // 하루 한도를 다 썼으면 눈송이 1회권을 한 장 써요. 영상 서버에 보내기 전에 써서, 동시 요청이 한 장으로 여러 번 통과하지 않게
    try {
      if ((await bump("video:" + device)) > PER_DAY) {
        if (!(await useTicket(device))) return send(res, 429, { error: `영상은 하루 ${PER_DAY}번까지 만들 수 있어요. 내일 다시 하거나, 홈에서 눈송이를 모아 1회권을 받아 주세요.` });
        ticket = true;
      }
    }
    catch (e) { if (e instanceof StoreMissingError) return send(res, 503, { error: e.message }); throw e; } // 저장소가 없으면 횟수 제한 없이 만들 수 있으니 막아요
    // 영상 서버가 못 받았으면 돌려줘요. 쓴 1회권은 그 표를, 하루 횟수는 1회권 한 장으로 오늘 날짜에 돌려줘요
    // (쓴 수를 줄이는 저장소 함수가 없어서 받은 수를 늘려요. 하루 횟수 키는 처음 쓴 때부터 24시간이라, 따로 세면 만료가 어긋나요).
    // sure: 영상 서버가 받지 않은 게 확실할 때(연결을 맺지 못함 · 터널 꺼짐 · 로그인 거절 · 오류 응답). 시간 초과나 연결이 중간에 끊긴 경우는
    // 작업이 이미 만들어졌을 수 있어서 하루 횟수는 돌려주지 않아요
    // (그때도 1회권은 돌려줘요: 표는 하루 한 장만 받아 수가 적어요). 작업이 생겼는지는 영상 서버가 같은 요청을 한 번만 받는 장치가 있어야 알 수 있어요
    const refund = (sure) => (ticket || sure ? bump(`vtk:${device}:${today()}`, TICKET_TTL).catch(() => {}) : null);
    const cb = callbackUrl(req);
    if (cb) out.form.append("callback", cb); // 완성되면 영상 서버가 cb + 영상 번호로 POST 해 줘요(growit-recap src/lib/callback.ts)
    const left = deadline - Date.now(); // 확인과 횟수 저장에 쓴 만큼 줄여요
    if (left < 1000) { await refund(true); return send(res, 503, { error: DOWN, code: "down" }); } // 보내지 않았으니 돌려줘요
    const u = await upstream("/api/v1/videos", { method: "POST", body: out.form }, left);
    if (u.down) { await refund(!!u.unsent); return send(res, 503, { error: DOWN, code: "down" }); }
    if (u.fail) { await refund(true); return send(res, 502, { error: u.fail }); }
    const data = await u.r.json().catch(() => ({}));
    if (!u.r.ok || !ID_RE.test(String(data.id || ""))) { await refund(!u.r.ok); return send(res, 502, { error: (data && data.error) || `영상 만들기 요청이 거절됐어요 (${u.r.status}).` }); }
    return send(res, 202, { id: String(data.id), ...(typeof data.ownerToken === "string" && TOKEN_RE.test(data.ownerToken) ? { ownerToken: data.ownerToken } : {}) });
  }

  if (req.method === "DELETE") {
    const body = (await readJson(req, 4096)) || {};
    const id = String(body.id || ""), token = typeof body.ownerToken === "string" ? body.ownerToken : "";
    if (!ID_RE.test(id)) return send(res, 400, { error: "영상 번호가 올바르지 않아요." });
    if (!TOKEN_RE.test(token)) return send(res, 400, { error: "지울 수 있는 값이 없어요.", code: "token" });
    try { if ((await bump("vdel:" + clientIp(req), 3600)) > 60) return send(res, 429, { error: "잠시 뒤 다시 해 주세요." }); }
    catch (e) { if (e instanceof StoreMissingError) return send(res, 503, { error: e.message }); throw e; } // 저장소가 없으면 횟수 제한 없이 만들 수 있으니 막아요
    const u = await upstream(`/api/v1/videos/${id}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ownerToken: token }) });
    if (u.down) return send(res, 503, { error: DOWN, code: "down" });
    if (u.fail) return send(res, 502, { error: u.fail });
    const out = deleteResult(u.r.status);
    return send(res, out.status, out.body);
  }

  const q = query(req);
  if (!ID_RE.test(q.id || "")) return send(res, 400, { error: "영상 번호가 올바르지 않아요." });
  if (q.scene !== undefined) {
    if (!/^\d{1,2}$/.test(q.scene)) return send(res, 400, { error: "장면 번호가 올바르지 않아요." });
    const u = await upstream(`/api/recaps/${q.id}/scenes/${q.scene}`);
    if (u.down) return send(res, 503, { error: DOWN, code: "down" });
    if (u.fail) return send(res, 502, { error: u.fail });
    if (u.r.status === 404) return send(res, 404, { error: "이 장면 그림은 없어요." });
    if (!u.r.ok || u.r.headers.get("content-type") !== "image/jpeg") return send(res, 502, { error: "장면 그림을 받지 못했어요." });
    const body = Buffer.from(await u.r.arrayBuffer());
    if (body.length > MAX_BODY) return send(res, 502, { error: "장면 그림이 너무 커요." }); // 응답 한도도 4.5MB 예요
    res.statusCode = 200;
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "private, max-age=86400");
    return res.end(body);
  }
  if (q.part === undefined) {
    const u = await upstream(`/api/v1/videos/${q.id}`);
    if (u.down) return send(res, 503, { error: DOWN, code: "down" });
    if (u.fail) return send(res, 502, { error: u.fail });
    if (u.r.status === 404) return send(res, 404, { error: "영상을 찾지 못했어요. 영상 서버가 다시 켜졌다면 새로 만들어 주세요." });
    const st = pickStatus(await u.r.json().catch(() => ({})));
    if (st.stage === "ready") await flushPush(q.id).catch(() => {}); // 기다리던 기기가 있으면 푸시(한 번만)
    return send(res, u.r.ok ? 200 : 502, st);
  }
  return pipePart(res, q.id, Number(q.part), q.file === "bgm" ? "bgm" : "");
}
