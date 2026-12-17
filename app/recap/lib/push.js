// 웹 푸시 보내기(VAPID). 외부 라이브러리 없이 node:crypto 로 서명만 해요.
// 알림 내용(payload)은 보내지 않아요 — 서비스 워커(public/sw.js)가 정해 둔 글로 알림을 띄워요.
// 그래서 암호화가 필요 없고, 푸시 서버에는 "깨워 줘" 신호만 가요(사진·답 같은 내 데이터는 전혀 안 가요).
// 환경 변수: VAPID_PUBLIC_KEY · VAPID_PRIVATE_KEY (npm run vapid 로 만들어요), VAPID_SUBJECT(선택, https://앱주소 또는 mailto:)
import crypto from "node:crypto";

const b64u = (buf) => Buffer.from(buf).toString("base64url");
export const vapidKeys = () => ({ pub: process.env.VAPID_PUBLIC_KEY || "", priv: process.env.VAPID_PRIVATE_KEY || "" });
export const pushOn = () => { const k = vapidKeys(); return !!(k.pub && k.priv); };

// 새 키 한 쌍(공개 65바이트 · 비밀 32바이트, base64url)
export function generateVapid() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const jwk = privateKey.export({ format: "jwk" });
  const pub = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, "base64url"), Buffer.from(jwk.y, "base64url")]);
  return { pub: b64u(pub), priv: jwk.d, publicKey };
}

function privateKeyObject(pub, priv) {
  const p = Buffer.from(pub, "base64url");
  if (p.length !== 65 || p[0] !== 4) throw new Error("VAPID_PUBLIC_KEY 모양이 맞지 않아요.");
  return crypto.createPrivateKey({ key: { kty: "EC", crv: "P-256", d: priv, x: b64u(p.subarray(1, 33)), y: b64u(p.subarray(33)) }, format: "jwk" });
}

// 푸시 서버(엔드포인트의 origin)에 보여 줄 VAPID 토큰
export function vapidAuth(endpoint, { pub, priv } = vapidKeys(), subject = process.env.VAPID_SUBJECT, now = Date.now()) {
  const aud = new URL(endpoint).origin;
  const sub = subject || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://growit.app");
  const head = b64u(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const body = b64u(JSON.stringify({ aud, exp: Math.floor(now / 1000) + 12 * 3600, sub }));
  const sig = crypto.sign("sha256", Buffer.from(`${head}.${body}`), { key: privateKeyObject(pub, priv), dsaEncoding: "ieee-p1363" });
  return `vapid t=${head}.${body}.${b64u(sig)}, k=${pub}`;
}

// 받아도 되는 푸시 서버만(엉뚱한 주소로 요청을 보내지 않게)
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^web\.push\.apple\.com$/, /\.notify\.windows\.com$/, /^android\.googleapis\.com$/];
export function okSubscription(sub) {
  if (!sub || typeof sub !== "object" || typeof sub.endpoint !== "string" || sub.endpoint.length > 1000) return false;
  try { const u = new URL(sub.endpoint); return u.protocol === "https:" && PUSH_HOSTS.some((re) => re.test(u.hostname)); } catch { return false; }
}

// 푸시 서버 한 곳이 답을 안 해도 정기 확인(크론) 전체가 멈추지 않게, 한 건마다 제한 시간을 둬요
export const PUSH_TIMEOUT_MS = 5000;

// items 를 n 개씩 동시에 처리해요(한 건씩 기다리면 느리고, 한꺼번에 보내면 DB · 푸시 서버가 몰려요)
export async function eachLimit(items, n, fn) {
  let i = 0;
  const worker = async () => { while (i < items.length) await fn(items[i++]); };
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker));
}

// 보내기. { ok } | { gone }(구독이 사라졌어요 → 지우면 돼요) | { fail }
export async function sendPush(sub, { ttl = 24 * 3600, topic = "recap", timeoutMs = PUSH_TIMEOUT_MS } = {}) {
  if (!pushOn() || !okSubscription(sub)) return { fail: "off" };
  try {
    const r = await fetch(sub.endpoint, { method: "POST", signal: AbortSignal.timeout(timeoutMs), headers: { Authorization: vapidAuth(sub.endpoint), TTL: String(ttl), Urgency: "high", Topic: topic, "Content-Length": "0" } });
    if (r.status === 404 || r.status === 410) return { gone: true };
    if (!r.ok) { console.error("push:", r.status, (await r.text().catch(() => "")).slice(0, 200)); return { fail: r.status }; }
    return { ok: true };
  } catch (e) {
    const slow = e && (e.name === "TimeoutError" || e.name === "AbortError");
    console.error("push:", slow ? "시간 초과" : e && e.message);
    return { fail: slow ? "timeout" : "network" };
  }
}
