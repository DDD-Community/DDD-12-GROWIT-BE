import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { generateVapid, vapidAuth, okSubscription } from "../lib/push.js";

test("vapidAuth: ES256 토큰이 공개 키로 검증돼요", () => {
  const k = generateVapid(); // 테스트 안에서만 쓰는 임시 키(저장하지 않아요)
  const h = vapidAuth("https://fcm.googleapis.com/fcm/send/abc", k, "https://growit.test", 1_800_000_000_000);
  const m = h.match(/^vapid t=([^.]+)\.([^.]+)\.([^,]+), k=(.+)$/);
  assert.ok(m);
  assert.equal(m[4], k.pub);
  const claims = JSON.parse(Buffer.from(m[2], "base64url"));
  assert.deepEqual(claims, { aud: "https://fcm.googleapis.com", exp: 1_800_000_000 + 12 * 3600, sub: "https://growit.test" });
  const ok = crypto.verify("sha256", Buffer.from(`${m[1]}.${m[2]}`), { key: k.publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(m[3], "base64url"));
  assert.ok(ok);
  assert.equal(Buffer.from(k.pub, "base64url").length, 65);
});

test("okSubscription: 알려진 푸시 서버만", () => {
  assert.ok(okSubscription({ endpoint: "https://fcm.googleapis.com/fcm/send/x" }));
  assert.ok(okSubscription({ endpoint: "https://web.push.apple.com/abc" }));
  assert.ok(okSubscription({ endpoint: "https://wns2-par02p.notify.windows.com/w/?token=x" }));
  assert.ok(!okSubscription({ endpoint: "https://evil.example/x" }));
  assert.ok(!okSubscription({ endpoint: "http://fcm.googleapis.com/x" }));
  assert.ok(!okSubscription({ endpoint: "https://169.254.169.254/" }));
  assert.ok(!okSubscription(null));
});

test("api/push: 등록 → 완성 확인 → 한 번만 보내요", async () => {
  const k = generateVapid();
  Object.assign(process.env, { VAPID_PUBLIC_KEY: k.pub, VAPID_PRIVATE_KEY: k.priv, VIDEO_API_BASE: "https://video.test", VIDEO_API_AUTH: "a:b" });
  const id = "1c3648b9-0c51-4781-a4bf-df239f244fc9";
  let stage = "drawing";
  const pushed = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url);
    if (u.startsWith("https://video.test/api/v1/videos/")) return new Response(JSON.stringify({ stage }), { status: 200 });
    if (u.startsWith("https://fcm.googleapis.com/")) { pushed.push(init.headers); return new Response("", { status: 201 }); }
    throw new Error("unexpected " + u);
  };
  try {
    const { default: handler, flushPush } = await import("../api/push.js");
    const call = (method, url, body) => new Promise((resolve) => {
      const res = { statusCode: 0, headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { resolve({ status: this.statusCode, body: JSON.parse(b) }); } };
      handler({ method, url, headers: { "x-forwarded-for": "9.9.9." + Math.floor(Math.random() * 200) }, query: Object.fromEntries(new URL(url, "http://x").searchParams), body }, res);
    });
    assert.equal((await call("GET", "/api/push")).body.key, k.pub);
    assert.equal((await call("POST", "/api/push", { id, sub: { endpoint: "https://evil.example/x" } })).status, 400);
    assert.equal((await call("POST", "/api/push", { id, sub: { endpoint: "https://fcm.googleapis.com/fcm/send/t1", keys: { p256dh: "x", auth: "y" } } })).status, 200);
    assert.equal(pushed.length, 0); // 아직 그리는 중
    assert.equal((await call("POST", `/api/push?done=${id}`, {})).body.sent, false); // callback 이 와도 정말 끝났는지 다시 확인
    stage = "ready";
    assert.equal((await call("POST", `/api/push?done=${id}`, {})).body.sent, true);
    assert.equal(pushed.length, 1);
    assert.match(pushed[0].Authorization, /^vapid t=/);
    assert.equal(pushed[0]["Content-Length"], "0");
    assert.equal(await flushPush(id), false); // 한 번 보낸 건 지워졌어요
    assert.equal(pushed.length, 1);
    // 동시에 두 번 불려도(callback 과 정기 확인이 겹쳐도) 한 번만 보내요
    const { pushPut } = await import("../lib/store.js");
    await pushPut(id, { endpoint: "https://fcm.googleapis.com/fcm/send/t2", keys: { p256dh: "x", auth: "y" } });
    const both = await Promise.all([flushPush(id), flushPush(id)]);
    assert.equal(both.filter(Boolean).length, 1);
    assert.equal(pushed.length, 2);
    assert.equal((await call("GET", "/api/push?check=1")).status, 401);
  } finally {
    globalThis.fetch = realFetch;
    for (const key of ["VAPID_PUBLIC_KEY", "VAPID_PRIVATE_KEY", "VIDEO_API_BASE", "VIDEO_API_AUTH"]) delete process.env[key];
  }
});
