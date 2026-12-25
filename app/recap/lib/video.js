// 준석님 영상 서버와 이야기하는 부분. api/video.js(내 영상)와 api/room.js(방 친구가 올린 Recap)가 같이 써요.
// 서버 주소와 팀 로그인은 환경 변수에만 있어요(VIDEO_API_BASE, VIDEO_API_AUTH). 브라우저에는 절대 보내지 않아요.
import { send, clip } from "./http.js";
import { b2Config, b2DownloadVideoRange } from "./b2.js";

export const ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const CHUNK = 3.5 * 1024 * 1024;

// 주소를 붙여 넣을 때 섞인 공백·줄바꿈·끝의 / 는 떼요
export const env = () => ({ base: (process.env.VIDEO_API_BASE || "").replace(/\s+/g, "").replace(/\/+$/, ""), auth: process.env.VIDEO_API_AUTH || "" });
// 로그용: 주소에서 호스트 이름만(로그인 정보는 남기지 않아요)
export const hostOf = (base) => { try { return new URL(base).host; } catch { return `잘못된 주소(${String(base).slice(0, 12)}…)`; } };

// 영상 서버 AI가 쓴 2027 운세(사주 한 줄을 보냈을 때만). 없거나 모양이 다르면 null
export function fortuneOf(f) {
  if (!f || typeof f !== "object") return null;
  const title = clip(f.title, 40), text = clip(f.text, 240);
  if (!title || !text) return null;
  const m = Number(f.luckyMonth);
  return { title, text, luckyMonth: Number.isInteger(m) && m >= 1 && m <= 12 ? m : null, luckyColor: clip(f.luckyColor, 12), tip: clip(f.tip, 60) };
}

// 상태 응답에서 화면에 필요한 것만 골라요(곡 목록·내부 경로는 빼요)
// 영상 안 장면 시작 시각(초). 영상 서버가 준 값을 0.1초 단위 · 오름차순 · 20개까지(방에 올릴 때도 20개까지라서). 없거나 이상하면 null → 스토리가 어림해요
export function chaptersOf(v) {
  if (!Array.isArray(v)) return null;
  const out = v.slice(0, 20).map(Number).filter((t) => Number.isFinite(t) && t >= 0 && t < 600).map((t) => Math.round(t * 10) / 10).sort((a, b) => a - b);
  return out.length > 1 ? out : null;
}

const photoNo = (v) => (Number.isInteger(v) && v >= 0 ? v : null); // 장면 그림 번호. 예전 영상 서버는 주지 않아요(null)

export function pickStatus(st) {
  const s = st && typeof st === "object" ? st : {};
  const r = s.result && typeof s.result === "object" ? s.result : null;
  const music = s.music && typeof s.music === "object" ? s.music : {};
  return {
    stage: typeof s.stage === "string" ? s.stage : "unknown",
    error: s.error ? String(s.error).slice(0, 200) : null,
    queue: Number.isFinite(s.queue) ? s.queue : null,
    scenes: s.scenes && typeof s.scenes === "object" ? { done: s.scenes.done | 0, failed: s.scenes.failed | 0, pending: s.scenes.pending | 0 } : null,
    chapters: chaptersOf(s.chapters), // 탭 한 번에 영상 안 다음 장면으로(story.js videoStarts)
    music: { bgm: music.bgm || null, track: music.bgmTrack ? { title: clip(music.bgmTrack.title, 80), artist: clip(music.bgmTrack.artist, 40) } : null, error: music.error ? String(music.error).slice(0, 200) : null },
    // 영상 서버 #28~#30: 장면마다 그로롱의 한마디(mascotLine) · 음악 한 줄(musicLine) · 코드가 센 사실로 쓴 그로롱의 관찰(observations, 「숫자로 본 2026」)
    result: r ? {
      yearLine: clip(r.yearLine, 120), outro: clip(r.outro, 120), musicLine: clip(r.musicLine, 120),
      observations: (Array.isArray(r.observations) ? r.observations : []).map((x) => clip(x, 120)).filter(Boolean).slice(0, 6),
      scenes: (Array.isArray(r.scenes) ? r.scenes : []).slice(0, 20).map((x) => ({ photo: photoNo(x.photo), month: x.month | 0, line: clip(x.line, 80), action: clip(x.action, 80), mascotLine: clip(x.mascotLine, 80) })),
      sceneOfYear: photoNo(r.sceneOfYear),
      fortune: fortuneOf(r.fortune),
    } : null,
  };
}

// MP4 조각 범위: 영상 서버가 Range 를 지원하면 206, 아니면 전체(200)를 받아 잘라요
export function sliceRange(part, total) {
  const start = part * CHUNK;
  if (!Number.isInteger(part) || part < 0 || (total != null && start >= total)) return null;
  const end = total != null ? Math.min(total, start + CHUNK) - 1 : start + CHUNK - 1;
  return { start, end };
}

// UND_ERR_CONNECT_TIMEOUT: 연결·TLS 악수가 10초 안에 안 끝났어요(요청은 아직 안 보냈어요)
const UNSENT_CODES = new Set(["ECONNREFUSED", "ENOTFOUND", "EAI_AGAIN", "EHOSTUNREACH", "ENETUNREACH", "UND_ERR_CONNECT_TIMEOUT"]);
// 영상 서버에 물어봐요. 제한 시간은 본문을 다 받을 때까지예요(머리글만 빨리 오고 본문이 늦어도 그로잇 BE 30초 안에 답하게)
// 요청이 영상 서버에 가지 않은 게 확실할 때(unsent)만 남은 시간 안에 한 번 더 보내요. 보냈을 수도 있는 실패는 작업이 두 번 생길 수 있어 다시 보내지 않아요.
// 2026-12-21 Funnel 입구 IP 두 개 중 하나가 TLS 에서 멈춘 적이 있어요. 다시 연결할 때 DNS 가 다른 IP 를 줄 수 있어요.
// shortcut: 다시 보낼 때 다른 IP 를 고르지는 않아요(DNS 순서에 맡겨요), 같은 IP 로 또 실패하는 게 로그에 보이면 lookup 을 직접 돌리는 연결로 바꿔요
export async function upstream(path, init = {}, timeoutMs = 23000) {
  const deadline = Date.now() + timeoutMs;
  const u = await upstreamOnce(path, init, timeoutMs);
  const left = deadline - Date.now();
  if (!u.down || !u.unsent || left < 1000) return u;
  console.error("video: 연결 실패, 한 번 더 시도", "남은 ms=" + left);
  return upstreamOnce(path, init, left);
}

async function upstreamOnce(path, init, timeoutMs) {
  const { base, auth } = env();
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(base + path, { ...init, redirect: "error", signal: ctl.signal, headers: { ...(init.headers || {}), Authorization: "Basic " + Buffer.from(auth).toString("base64") } });
    // 530 · 1033 은 Cloudflare 터널이 꺼져 영상 서버까지 가지 못한 거예요(unsent). 502 · 503 은 서버가 받았는지 알 수 없어요
    if ([502, 503, 530, 1033].includes(r.status)) return { down: true, status: r.status, unsent: [530, 1033].includes(r.status) };
    if (r.status === 401) { console.error("video: upstream 401 (VIDEO_API_AUTH 확인)"); return { fail: "영상 서버 로그인 설정이 맞지 않아요." }; }
    const body = await r.arrayBuffer();
    return { r: new Response(body.byteLength ? body : null, { status: r.status, headers: r.headers }) };
  } catch (e) {
    // fetch failed 만으로는 이유를 몰라서, 원인 코드(ENOTFOUND = 주소 오타 · ECONNREFUSED · 인증서 등)와 호스트를 같이 남겨요
    const c = e && e.cause;
    const timeout = !!(e && e.name === "AbortError");
    console.error("video:", timeout ? "시간 초과" : e && e.message, c ? (c.code || c.message || "") : "", "host=" + hostOf(base));
    // unsent: 연결을 맺기 전에 실패해서 요청이 영상 서버에 가지 않은 게 확실해요. 시간 초과 · 연결이 중간에 끊긴 경우는
    // 영상 서버가 이미 작업을 만들었을 수 있어서 unsent 가 아니에요
    const code = String((c && c.code) || "");
    const unsent = !timeout && (UNSENT_CODES.has(code) || /CERT|SELF_SIGNED/.test(code));
    return { down: true, timeout, unsent };
  } finally {
    clearTimeout(timer);
  }
}

// 완성 영상(또는 곡 전체)의 한 조각을 응답으로 넘겨요. 3.5MB 씩(Vercel 응답 한도 4.5MB 때문에 나눠요)
export async function pipePart(res, id, part, file = "", deadlineMs = 20000) {
  const DOWN = "영상 서버에 지금 연결할 수 없어요. 잠시 뒤 다시 해 주세요.";
  const want = sliceRange(part, null);
  if (!want) return send(res, 400, { error: "조각 번호가 올바르지 않아요." });
  const bgm = file === "bgm";
  let directMs = 23000; // 영상 서버에서 바로 받을 때 쓸 시간
  let instead = null; // B2 대신 받는 중이면 { version: 처음 본 B2 번호, deadline }
  if (!bgm) {
    // Spring 프록시의 전체 27초 제한보다 먼저 종료하고, 남은 시간은 모든 네트워크 호출이 공유한다.
    const deadline = Date.now() + deadlineMs;
    let version = null;
    try {
      if (b2Config()) {
        const signal = AbortSignal.timeout(deadlineMs);
        const remaining = () => Math.max(1, deadline - Date.now());
        // 상태 확인은 기존 영상의 이전과 재생성 중인 영상을 구분한다. 본문은 B2 에서 받고, 안 될 때만 터널로 받는다.
        const state = await upstream(`/api/v1/videos/${id}`, {}, remaining());
        if (state.down) return send(res, 503, { error: DOWN, code: "down" });
        if (state.fail) return send(res, 502, { error: state.fail });
        if (state.r.status === 404) return send(res, 404, { error: "영상을 찾지 못했어요." });
        if (!state.r.ok) return send(res, 502, { error: "영상 상태를 확인하지 못했어요." });
        const status = await state.r.json().catch(() => ({}));
        version = status.b2FileId ?? null;
        if (status.stage === "ready" && !status.b2FileId) throw new Error("영상이 B2 에 없음(영상 서버의 B2 설정 확인)"); // 완성 파일은 영상 서버에 있어요
        if (status.stage !== "ready" || typeof status.b2FileId !== "string") return send(res, 503, { error: "영상을 준비하고 있어요. 잠시 뒤 다시 봐 주세요.", code: "preparing" });
        const chunk = await b2DownloadVideoRange(`videos/${id}.mp4`, want.start, want.end, { signal });
        if (!chunk) return send(res, 404, { error: "저장된 영상을 찾지 못했어요." });
        if (chunk.fileId !== status.b2FileId) return send(res, 503, { error: "영상이 바뀌어 다시 준비하고 있어요.", code: "preparing" });
        if (signal.aborted) return send(res, 503, { error: DOWN, code: "down" });
        const checked = await upstream(`/api/v1/videos/${id}`, {}, remaining());
        if (!checked.r || !checked.r.ok) return send(res, 503, { error: DOWN, code: "down" });
        const latest = await checked.r.json().catch(() => ({}));
        if (latest.stage !== "ready" || latest.b2FileId !== status.b2FileId) return send(res, 503, { error: "영상이 바뀌어 다시 준비하고 있어요.", code: "preparing" });
        res.statusCode = 200;
        res.setHeader("Content-Type", "video/mp4");
        res.setHeader("Cache-Control", "private, no-store");
        res.setHeader("X-Total", String(chunk.total));
        return res.end(chunk.body);
      }
    } catch (error) {
      if (error?.status === 404) return send(res, 404, { error: "저장된 영상을 찾지 못했어요." });
      if (error?.status === 416) return send(res, 416, { error: "영상 끝을 지났어요." });
      // B2 가 안 되면(설정 빠짐 · 하루 한도 · 장애) 완성 파일을 가진 영상 서버에서 바로 받아요
      directMs = deadline - Date.now();
      instead = { version, deadline };
      console.error("video: B2 대신 영상 서버에서 받기", error?.message, "남은 ms=" + directMs);
      if (directMs < 3000) return send(res, 503, { error: "영상 저장소에 연결할 수 없어요. 잠시 뒤 다시 해 주세요.", code: "down" });
    }
  }
  const u = await upstream(`/api/v1/videos/${id}/${bgm ? "bgm" : "mp4"}`, { headers: { Range: `bytes=${want.start}-${want.end}` } }, directMs);
  if (u.down) return send(res, 503, { error: DOWN, code: "down" });
  if (u.fail) return send(res, 502, { error: u.fail });
  if (!u.r.ok) return send(res, u.r.status === 404 ? 404 : 502, { error: bgm ? "곡을 받지 못했어요." : "영상을 받지 못했어요." });
  if (u.r.status === 202) return send(res, 503, { error: "영상을 준비하고 있어요. 잠시 뒤 다시 봐 주세요.", code: "preparing" }); // 그 사이 다시 만들기 시작했어요(본문은 영상이 아니에요)
  let buf = Buffer.from(await u.r.arrayBuffer()), total;
  if (instead) { // 조각을 받는 동안 다시 만들기 시작했으면 이전 영상을 내보내지 않아요(위 B2 경로와 같은 확인)
    const checked = await upstream(`/api/v1/videos/${id}`, {}, Math.max(1, instead.deadline - Date.now()));
    if (!checked.r || !checked.r.ok) return send(res, 503, { error: DOWN, code: "down" });
    const latest = await checked.r.json().catch(() => ({}));
    if (latest.stage !== "ready" || (latest.b2FileId ?? null) !== instead.version) return send(res, 503, { error: "영상이 바뀌어 다시 준비하고 있어요.", code: "preparing" });
  }
  if (u.r.status === 206) {
    total = Number(String(u.r.headers.get("content-range") || "").split("/")[1]) || null;
  } else { // Range 를 무시하고 전체를 줬어요
    total = buf.length;
    const r = sliceRange(part, total);
    if (!r) return send(res, 416, { error: "영상 끝을 지났어요." });
    buf = buf.subarray(r.start, r.end + 1);
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", bgm ? "audio/mpeg" : "video/mp4");
  res.setHeader("Cache-Control", "private, no-store");
  if (total) res.setHeader("X-Total", String(total));
  res.end(buf);
}
