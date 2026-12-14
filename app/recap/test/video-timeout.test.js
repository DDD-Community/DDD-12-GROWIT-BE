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
