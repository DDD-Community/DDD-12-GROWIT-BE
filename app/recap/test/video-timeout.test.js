import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { upstream } from "../lib/video.js";

// 머리글은 바로 보내고 본문은 주소에 따라 늦게 끝내는 영상 서버
async function withServer(fn) {
  const server = http.createServer((req, res) => {
    res.writeHead(req.url === "/part" ? 206 : 200, { "Content-Type": "application/json", "Content-Range": "bytes 0-1/9" });
    res.write('{"stage":');
    if (req.url !== "/slow") res.end('"ready"}'); // /slow 는 본문을 끝내지 않아요
  });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const old = { base: process.env.VIDEO_API_BASE, auth: process.env.VIDEO_API_AUTH };
  Object.assign(process.env, { VIDEO_API_BASE: `http://127.0.0.1:${server.address().port}`, VIDEO_API_AUTH: "a:b" });
  try { await fn(); } finally {
    for (const [k, v] of [["VIDEO_API_BASE", old.base], ["VIDEO_API_AUTH", old.auth]]) v === undefined ? delete process.env[k] : (process.env[k] = v);
    server.closeAllConnections();
    await new Promise((ok) => server.close(ok));
  }
}

test("upstream: 머리글만 오고 본문이 늦으면 제한 시간에 끊고 down 으로 알려요", { timeout: 5000 }, async () => {
  await withServer(async () => {
    const t = Date.now();
    const u = await upstream("/slow", {}, 200);
    assert.equal(u.down, true);
    assert.ok(Date.now() - t < 2000);
  });
});

test("upstream: 제때 온 응답은 상태 · 머리글 · 본문을 그대로 돌려줘요", async () => {
  await withServer(async () => {
    const { r } = await upstream("/part", {}, 2000);
    assert.equal(r.status, 206);
    assert.equal(r.headers.get("content-range"), "bytes 0-1/9");
    assert.deepEqual(await r.json(), { stage: "ready" });
  });
});

// fetch 를 잠깐 바꿔 끼워 실패 모양을 흉내 내요
async function withFetch(fake, fn) {
  const old = { fetch: globalThis.fetch, base: process.env.VIDEO_API_BASE, auth: process.env.VIDEO_API_AUTH };
  Object.assign(process.env, { VIDEO_API_BASE: "https://video.test", VIDEO_API_AUTH: "a:b" });
  globalThis.fetch = fake;
  try { await fn(); } finally {
    globalThis.fetch = old.fetch;
    for (const [k, v] of [["VIDEO_API_BASE", old.base], ["VIDEO_API_AUTH", old.auth]]) v === undefined ? delete process.env[k] : (process.env[k] = v);
  }
}
const connectTimeout = () => Object.assign(new TypeError("fetch failed"), { cause: { code: "UND_ERR_CONNECT_TIMEOUT" } });

test("upstream: 연결 단계에서 멈췄으면(요청 안 보냄) 한 번 더 보내요", async () => {
  let calls = 0;
  await withFetch(async () => { if (++calls === 1) throw connectTimeout(); return new Response('{"stage":"ready"}', { status: 200 }); }, async () => {
    const { r } = await upstream("/api/v1/videos", { method: "POST", body: "{}" }, 2000);
    assert.equal(calls, 2);
    assert.deepEqual(await r.json(), { stage: "ready" });
  });
});

test("upstream: 두 번 다 연결 실패면 unsent 로 알려요(이용권 돌려주기용)", async () => {
  let calls = 0;
  await withFetch(async () => { calls++; throw connectTimeout(); }, async () => {
    const u = await upstream("/api/v1/videos", { method: "POST", body: "{}" }, 2000);
    assert.equal(calls, 2);
    assert.equal(u.down, true);
    assert.equal(u.unsent, true);
  });
});

test("upstream: 보낸 뒤 시간 초과는 작업이 두 번 생길 수 있어 다시 보내지 않아요", async () => {
  let calls = 0;
  await withFetch(async () => { calls++; throw Object.assign(new Error("aborted"), { name: "AbortError" }); }, async () => {
    const u = await upstream("/api/v1/videos", { method: "POST", body: "{}" }, 2000);
    assert.equal(calls, 1);
    assert.equal(u.unsent, false);
  });
});

test("upstream: 첫 실패 뒤 남은 시간이 1초보다 적으면 다시 보내지 않아요", async () => {
  let calls = 0;
  await withFetch(async () => { calls++; await new Promise((ok) => setTimeout(ok, 300)); throw connectTimeout(); }, async () => {
    const u = await upstream("/api/v1/videos/x", {}, 1200);
    assert.equal(calls, 1);
    assert.equal(u.unsent, true);
  });
});

test("upstream: Cloudflare 터널이 꺼진 응답(530) 뒤 다시 보내 성공하면 그 응답을 돌려줘요", async () => {
  let calls = 0;
  await withFetch(async () => (++calls === 1 ? new Response(null, { status: 530 }) : new Response('{"stage":"ready"}', { status: 200 })), async () => {
    const { r } = await upstream("/api/v1/videos/x", {}, 2000);
    assert.equal(calls, 2);
    assert.deepEqual(await r.json(), { stage: "ready" });
  });
});
