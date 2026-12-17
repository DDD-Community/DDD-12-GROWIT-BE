// 웹 푸시: 나의 recap(릴스)이 완성되면 앱을 닫아 둔 기기에도 알림을 보내요.
//   GET  /api/push                 → { key } 공개 키(없으면 503 code:"off")
//   POST /api/push { id, sub }     → 이 영상이 완성되면 이 기기(sub)에 알려 줘요
//   POST /api/push?done=<영상 번호> → 영상 서버가 완성 때 불러 주는 주소(callback). 정말 완성됐는지 다시 물어보고 보내요
//   GET  /api/push?check=1         → 기다리는 영상을 한 번씩 물어보고 완성된 것만 보내요(Vercel Cron · 외부 스케줄러용, CRON_SECRET 필요)
//                                    공개 시간이 지난 회고 방도 함께 찾아 Recap 공개 알림을 보내요(lib/reveal.js)
//   GET  /api/push?note=<해시>      → 서비스 워커가 깨어나 받아 가는 알림 글들 { notes }(Recap 공개 알림). 한 번 주면 지워요
// 완성 확인은 세 곳에서 해요: ① 영상 서버의 callback ② 정기 확인(check) ③ 앱이 열려 있는 기기가 /api/video 로 단계를 물을 때
// 같은 영상은 보내자마자 지워서 한 번만 알려요. 하루가 지나면 그냥 지워요.
import { readJson, send, allow, query, clientIp } from "../lib/http.js";
import { pushPut, pushGet, pushAll, pushDel, bump, roomWith, revealAll, revealDel, pruneExpired, StoreMissingError } from "../lib/store.js";
import { revealPush, NOTE_RE, noteField } from "../lib/reveal.js";
import { recapReveal, recapList } from "./room.js";
import { pushOn, vapidKeys, okSubscription, sendPush, eachLimit } from "../lib/push.js";
import { ID_RE, videoStage } from "./video.js";

const DAY = 24 * 3600e3;
// 정기 확인은 크론이 28초 안에 답을 받아야 해요(recap-notifications.yml curl --max-time 28).
// 영상 단계는 한 건에 최대 STAGE_TIMEOUT_MS 씩 4건 동시에 묻고, 시작한 지 SWEEP_BUDGET_MS 가 지나면 남은 건 다음 확인(5분 뒤)으로 넘겨요.
// 예산 직전에 시작한 확인(8초) + 완성 푸시(5초)까지 더해도 25초 안이에요
export const STAGE_TIMEOUT_MS = 8000;
export const SWEEP_BUDGET_MS = 12000;
// 영상 완성 알림 글(서비스 워커가 ?note= 로 받아 가요). tag 는 앱이 열려 있을 때 띄우는 알림과 같은 이름이라 겹치지 않아요
export const RECAP_NOTE = { title: "나의 recap이 완성됐어요 🎬", body: "그로롱이 대신 살아 본 내 1년 릴스를 확인해 보세요.", url: "/?reels=1", tag: "growit-recap" };

// 이 영상을 기다리는 기기가 있으면 보내고 지워요(이미 완성된 걸 안 다음에 불러요)
export async function flushPush(id) {
  if (!pushOn()) return false;
  const p = await pushGet(id).catch(() => null);
  if (!p) return false;
  if (!(await pushDel(id))) return false; // 내가 지운 경우에만 보내요(동시에 불려도 한 번). 보내다 실패하면 다시 보내지 않아요(중복보다 낫다고 봐요)
  if (p.sub && p.sub.endpoint) await pushPut(noteField(p.sub.endpoint, "v:" + id), RECAP_NOTE).catch(() => {});
  const r = await sendPush(p.sub);
  return !!r.ok;
}

// 기다리는 영상 전부 한 번씩 확인
export async function sweep(now = Date.now(), budgetMs = SWEEP_BUDGET_MS) {
  const until = Date.now() + budgetMs;
  // 지난 방 지우기가 실패해도 공개 알림 · 영상 알림은 보내요
  try { await pruneExpired(); } catch (e) { console.error("push: prune", e && e.message); }
  const out = { checked: 0, sent: 0, dropped: 0, reveals: 0, later: 0 };
  // 공개 시간이 지난 회고 방부터: 아직 아무도 방을 안 열었어도 알림을 켜 둔 친구들에게 보내요
  // 영상 확인보다 먼저 해요. 영상 서버가 느리면(한 건에 수십 초) 호출 제한 시간 안에 공개 알림까지 못 갈 수 있어서요
  for (const [roomId, at] of Object.entries(await revealAll())) {
    if (now < Date.parse(at)) continue;
    // 예산이 지나면 목록에 둔 채 다음 확인으로(아직 bump 를 안 써서 다음에 보낼 수 있어요). 방 하나는 푸시 5초 × 2묶음까지라 12+10초 안에 끝나요
    if (Date.now() > until) { out.later++; continue; }
    const d = await roomWith(roomId, ["mem", "recap"]);
    const room = d && d.room;
    if (!room || room.revealPushedAt) { await revealDel(roomId); continue; }
    const rv = recapReveal(room, now, d.mem, d.recap);
    if (!rv.open) { if (!rv.waiting) await revealDel(roomId); continue; } // 시간은 지났는데 다 안 올렸으면 목록에 두고 기다려요(마지막 사람이 올릴 때도 보내요)
    out.sent += await revealPush(room, { count: rv.up, now });
    out.reveals++;
  }
  const all = await pushAll(); // 공개 알림이 방금 쌓은 글을 예전 시각으로 보고 지우지 않게, 보낸 다음에 읽어요
  const due = [];
  for (const [id, p] of Object.entries(all)) {
    if (!p || now - (p.at || 0) > DAY) { await pushDel(id); out.dropped++; continue; }
    if (id.startsWith("note:")) continue; // 서비스 워커가 받아 갈 공개 알림 글(하루 지나면 위에서 지워요)
    due.push(id);
  }
  // 순서를 섞어요: 응답 없는 영상이 앞에 몰려 있어도 뒤의 영상이 매번 밀리지 않고, 몇 번의 확인 안에 차례가 와요
  for (let i = due.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [due[i], due[j]] = [due[j], due[i]]; }
  await eachLimit(due, 4, async (id) => {
    if (Date.now() > until) { out.later++; return; }
    out.checked++;
    const stage = await videoStage(id, STAGE_TIMEOUT_MS);
    if (stage === "ready") { if (await flushPush(id)) out.sent++; }
    else if (stage === "failed" || stage === "gone") { await pushDel(id); out.dropped++; }
  });
  return out;
}

export default async function handler(req, res) {
  if (!allow(req, res, ["GET", "POST"])) return;
  if (!pushOn()) return send(res, 503, { error: "웹 푸시가 아직 켜지지 않았어요.", code: "off" });
  const q = query(req);
  try {
    if (req.method === "GET" && q.check) {
      const secret = process.env.CRON_SECRET;
      if (!secret || req.headers.authorization !== `Bearer ${secret}`) return send(res, 401, { error: "권한이 없어요." });
      return send(res, 200, await sweep());
    }
    if (req.method === "GET" && q.note !== undefined) {
      const k = String(q.note || "");
      if (!NOTE_RE.test(k)) return send(res, 400, { error: "잘못된 요청이에요." });
      // 이 기기 글 칸을 모두 찾아 오래된 것부터. "note:<해시>" 한 칸짜리는 배포 전에 남은 예전 글이에요
      // shortcut: 푸시 목록 전체를 읽어요(하루 지나면 지워져 작아요). 기기가 아주 많아지면 HSCAN MATCH 로 바꿔요
      const pre = "note:" + k;
      const mine = Object.entries(await pushAll()).filter(([f, v]) => v && (f === pre || f.startsWith(pre + ":"))).sort((a, b) => (a[1].at || 0) - (b[1].at || 0));
      const notes = [];
      for (const [f, v] of mine) {
        if (!(await pushDel(f))) continue; // 지운 요청만 가져가요: 두 푸시가 동시에 받아 가도 같은 글을 두 번 띄우지 않아요
        notes.push(...(Array.isArray(v.sub) ? v.sub : [v.sub]).filter(Boolean));
      }
      if (!notes.length) return send(res, 404, { error: "알림 글이 없어요." });
      return send(res, 200, { notes, note: notes[0] }); // note = 예전 서비스 워커용
    }
    if (req.method === "GET") return send(res, 200, { key: vapidKeys().pub });

    if (q.done !== undefined) { // 영상 서버 callback: 번호는 주소 끝이나 본문 { id } 로
      const body = (await readJson(req, 4096)) || {};
      const id = String(q.done || body.id || "");
      if (!ID_RE.test(id)) return send(res, 400, { error: "영상 번호가 올바르지 않아요." });
      if ((await bump("pushdone:" + clientIp(req), 3600)) > 300) return send(res, 429, { error: "너무 자주 불렀어요." });
      if (!(await pushGet(id))) return send(res, 200, { ok: true, sent: false });
      const stage = await videoStage(id); // 정말 완성됐는지 영상 서버에 다시 물어봐요(아무나 불러도 거짓 알림이 가지 않게)
      return send(res, 200, { ok: true, sent: stage === "ready" ? await flushPush(id) : false });
    }

    const body = await readJson(req, 4096);
    const id = body && String(body.id || "");
    if (!ID_RE.test(id || "")) return send(res, 400, { error: "영상 번호가 올바르지 않아요." });
    if (!okSubscription(body.sub)) return send(res, 400, { error: "이 브라우저의 알림 주소를 알아보지 못했어요." });
    if ((await bump("pushsub:" + clientIp(req))) > 30) return send(res, 429, { error: "오늘은 더 등록할 수 없어요." });
    const sub = { endpoint: body.sub.endpoint }; // 내용 없이 깨우기만 해서 endpoint 만 있으면 돼요
    await pushPut(id, sub);
    const stage = await videoStage(id); // 등록하는 사이에 이미 끝났으면 바로 보내요
    if (stage === "ready") await flushPush(id);
    return send(res, 200, { ok: true });
  } catch (e) {
    if (e instanceof StoreMissingError) return send(res, 503, { error: e.message });
    throw e;
  }
}
