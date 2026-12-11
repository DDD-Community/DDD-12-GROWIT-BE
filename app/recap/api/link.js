// 붙여 넣은 링크를 서버가 대신 읽어요(브라우저는 다른 사이트를 직접 읽을 수 없어서요).
// 지금은 유튜브 뮤직 리캡 재생목록만. 읽은 결과는 저장하지 않고 바로 돌려줘요.
import { readJson, send, allow, clientIp } from "../lib/http.js";
import { bump } from "../lib/store.js";

export const LINK_PER_DAY = 40; // 한 사람(IP)이 하루에 읽을 수 있는 리캡 링크 수(바깥 사이트를 대신 불러서 넉넉히만 막아요)
import { linkKind, playlistUrl, parseYoutubePlaylist, summarizeTracks } from "../lib/link.js";

export default async function handler(req, res) {
  if (!allow(req, res, ["POST"])) return;
  const body = await readJson(req, 2048);
  const k = linkKind(body && body.url);
  if (!k) return send(res, 400, { error: "링크를 알아보지 못했어요. 주소 전체를 붙여 넣어 주세요." });
  if (k.kind !== "ytmusic") return send(res, 422, { error: "아직은 유튜브 뮤직 리캡 링크만 읽을 수 있어요.", host: k.host });
  if ((await bump("link:" + clientIp(req)).catch(() => 0)) > LINK_PER_DAY) return send(res, 429, { error: "오늘은 링크를 너무 많이 불러왔어요. 내일 다시 해 주세요." });
  const out = await readPlaylist(k.list);
  send(res, out.status, out.body);
}

// 재생목록을 읽어 { status, body } 로 돌려줘요. 시험에서 fetch 와 기다리는 시간을 바꿔 넣을 수 있어요.
export async function readPlaylist(list, { fetchImpl = fetch, timeoutMs = 9000 } = {}) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetchImpl(playlistUrl(list), { signal: ctl.signal, redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36", "Accept-Language": "ko-KR,ko;q=0.9", Cookie: "CONSENT=YES+1; SOCS=CAI" } });
    const parsed = r.ok ? parseYoutubePlaylist(await r.text()) : null;
    if (!parsed || !parsed.tracks.length) return { status: 404, body: { error: "재생목록을 읽지 못했어요. 리캡 재생목록이 '링크가 있는 사용자에게 공개'인지 확인해 주세요." } };
    return { status: 200, body: { kind: "ytmusic", title: parsed.title.slice(0, 80), ...summarizeTracks(parsed.tracks) } };
  } catch (err) {
    console.error("link:", err && err.message);
    return { status: 502, body: { error: ctl.signal.aborted ? "유튜브가 너무 늦게 답해요. 잠시 뒤 다시 해 주세요." : "유튜브에서 답이 없어요. 잠시 뒤 다시 해 주세요." } };
  } finally {
    clearTimeout(timer);
  }
}
