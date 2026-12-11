// Vercel Node 함수와 로컬 개발 서버 양쪽에서 쓰는 작은 도우미들.

export async function readJson(req, maxBody = 256 * 1024) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") return req.body.length > maxBody ? null : safeParse(req.body);
    if (Buffer.isBuffer(req.body)) return req.body.length > maxBody ? null : safeParse(req.body.toString("utf8"));
    if (typeof req.body === "object") return req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBody) return null;
    chunks.push(chunk);
  }
  return chunks.length ? safeParse(Buffer.concat(chunks).toString("utf8")) : {};
}
function safeParse(s) { try { return JSON.parse(s || "{}"); } catch { return null; } }

export function send(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

export function query(req) {
  if (req.query && typeof req.query === "object") return req.query;
  return Object.fromEntries(new URL(req.url || "/", "http://localhost").searchParams);
}

export function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

const growitOrigins = new Set(["https://grow-it.me", "https://dev.grow-it.me"]);
const corsRequestHeaders = "Content-Type, X-Member, X-Key, X-Team-Code";

export function allow(req, res, methods) {
  const origin = req.headers.origin;
  const localGrowit = process.env.RECAP_FE_LOCAL === "1" && origin === "http://localhost:3011";
  const allowedOrigin = growitOrigins.has(origin) || localGrowit;
  res.setHeader("Vary", "Origin");

  if (allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    if (req.method === "OPTIONS" && methods.includes(req.headers["access-control-request-method"])) {
      res.setHeader("Access-Control-Allow-Methods", methods.join(", "));
      res.setHeader("Access-Control-Allow-Headers", corsRequestHeaders);
      res.statusCode = 204;
      res.end();
      return false;
    }
  }

  if (methods.includes(req.method)) return true;
  res.setHeader("Allow", methods.join(", "));
  send(res, 405, { error: "허용되지 않은 요청이에요." });
  return false;
}

export const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 한국 날짜
export const RECAP_ID_RE = /^[A-Za-z0-9_-]{8,32}$/;

// 글자 수 자르기 (한글 기준)
export const clip = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
