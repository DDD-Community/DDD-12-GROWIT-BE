// 음악 앱 결산 캡처를 AI 로 읽어 곡 목록을 돌려줘요(lib/music-shot.js). 캡처는 저장하지 않아요.
//   POST /api/shot { image: data URL } → { tracks:[{title, artist}], total, artists, app, title } | { error }
import { readJson, send, allow, clientIp } from "../lib/http.js";
import { bump } from "../lib/store.js";
import { readMusicShot, SHOT_MAX_BYTES } from "../lib/music-shot.js";

export const SHOT_PER_DAY = 20; // 한 사람(IP)이 하루에 읽힐 수 있는 캡처 수(AI 비용이 들어서요)

export default async function handler(req, res) {
  if (!allow(req, res, ["POST"])) return;
  const body = await readJson(req, Math.ceil(SHOT_MAX_BYTES * 1.4) + 1024);
  if (!body || typeof body.image !== "string") return send(res, 400, { error: "캡처를 읽지 못했어요. 다른 캡처로 해 주세요." });
  let n;
  try { n = await bump("shot:" + clientIp(req)); }
  catch { return send(res, 503, { error: "지금은 캡처를 읽을 수 없어요. 리캡 링크로 불러와 주세요." }); } // 횟수를 못 세면 AI 비용이 무제한이 되니 막아요
  if (n > SHOT_PER_DAY) return send(res, 429, { error: "오늘은 캡처를 너무 많이 읽었어요. 내일 다시 해 주세요." });
  const out = await readMusicShot(body.image);
  send(res, out.status, out.body);
}
