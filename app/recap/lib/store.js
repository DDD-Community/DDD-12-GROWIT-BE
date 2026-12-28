// 운영은 Growit PostgreSQL, 로컬 단위 테스트는 .data/ 파일 저장소를 사용해요.
// 방 하나는 여러 키로 나눠 저장해요. 여럿이 동시에 답해도 서로 덮어쓰지 않게요.
//   room1:<방>          방 정보(이름, 주기, 모임 시간, 방장)
//   room1:<방>:mem      참여자 (필드 = 참여자 id)
//   room1:<방>:ans      답 (필드 = "<카드>:<참여자>")
//   room1:<방>:rev      방장이 먼저 연 카드 (필드 = 카드 번호)
//   room1:<방>:proud    "뿌듯해요"를 누른 사람
//   room1:<방>:recap    방 친구들에게 올린 내 Recap (필드 = 참여자 id, 값 = { job: 영상 번호, at, yearLine, song })
//   room1:<방>:rpush    Recap 공개 알림을 받을 기기 (필드 = 참여자 id, 값 = { endpoint })
//   room1:reveals       공개 시간을 기다리는 방 (필드 = 방, 값 = 공개 시간) — 정기 확인(/api/push?check=1)이 시간이 된 방에 알림을 보내요
//   room1:<방>:ph:<카드>:<참여자>  사진 한 장 (작게 줄인 data URL)
// 방이 쓰일 때마다 방의 모든 키(방 정보·목록·사진)의 만료를 함께 60일로 늘려요. 일부만 먼저 지워지지 않게요.
import { createPostgresStore } from "./postgres.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const db = createPostgresStore();
export const oauthDatabase = db;

export const storeMode = db ? "postgres" : process.env.RECAP_REQUIRE_DATABASE === "1" ? "missing" : "local";
export async function databaseReady() {
  if (!db) return false;
  await db.ready();
  return true;
}
export const pruneExpired = () => db?.pruneExpired();

export const KEEP_DAYS = 60;
const TTL = KEEP_DAYS * 86400;
// 공개 날(meetAt)은 90일 뒤까지 잡을 수 있어요. 아무도 안 들어와도 공개 날 + 30일까지는 남게, 보관 기간을 공개 날에 맞춰 늘려요
export const AFTER_REVEAL_DAYS = 30;
export function keepSec(room, now = Date.now()) {
  const at = room && room.meetAt ? Date.parse(room.meetAt) : NaN;
  if (Number.isNaN(at)) return TTL;
  return Math.max(TTL, Math.ceil((at - now) / 1000) + AFTER_REVEAL_DAYS * 86400);
}
const P = "room1:";

export class StoreMissingError extends Error {
  constructor() { super("회고 방 저장소가 연결되지 않았어요."); }
}
function need() { if (storeMode === "missing") throw new StoreMissingError(); }
/* ---------- 로컬 개발용 파일 저장소 ---------- */
const DEV_FILE = process.env.RECAP_DEV_STORE_FILE || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".data", "store.json");
let dev = null;
function devLoad() {
  if (!dev) { try { dev = JSON.parse(fs.readFileSync(DEV_FILE, "utf8")); } catch { dev = { kv: {}, hash: {}, counters: {}, events: {} }; } }
  return dev;
}
function devSave() { fs.mkdirSync(path.dirname(DEV_FILE), { recursive: true }); fs.writeFileSync(DEV_FILE, JSON.stringify(dev)); }

/* ---------- 방 정보 ---------- */
export async function getRoom(id) {
  need();
  return db ? await db.get(P + id) : devLoad().kv[P + id] || null;
}
// photos: 방에 있는 사진 필드("<카드>:<참여자>"). 공개 날을 늦춰 보관이 늘면 사진도 같이 늘려요(안 주면 사진은 예전 만료일에 먼저 지워져요)
export async function putRoom(id, room, photos = []) {
  need();
  if (db) {
    const ex = keepSec(room);
    await db.set(P + id, room, { ex });
    if (ex > TTL) await touchRoom(id, photos); // 공개 날이 멀면 방 안 목록 · 사진도 같이 늘려요
    return;
  }
  devLoad().kv[P + id] = room; devSave();
}
// 방 정보를 고쳐 써요. change(지금 방) → 새 방. 읽은 사이에 다른 요청이 방을 바꿨으면 다시 읽어서 다시 해요(서로 덮어쓰지 않게).
// 방이 없으면 null, 다 되면 새 방을 돌려줘요. photos 는 putRoom 과 같아요
export async function updateRoom(id, change, photos = []) {
  need();
  if (!db) { // 로컬 파일: 읽기와 쓰기 사이에 await 가 없어서 다른 요청이 끼어들지 못해요
    const cur = devLoad().kv[P + id];
    if (!cur) return null;
    const next = change(structuredClone(cur));
    devLoad().kv[P + id] = next; devSave();
    return next;
  }
  for (let i = 0; i < 5; i++) {
    const cur = await getRoom(id);
    if (!cur) return null;
    const next = change(structuredClone(cur)); // 콜백이 받은 방을 고쳐도 비교할 원래 값은 그대로
    const ex = keepSec(next);
    if (!(await db.compareReplace(P + id, cur, next, ex))) continue;
    if (ex > TTL) await touchRoom(id, photos);
    return next;
  }
  throw new Error("방 정보가 계속 바뀌어서 저장하지 못했어요.");
}
// 방 정보와 방 안 목록(kinds)을 한 번에 읽어요 → { room, [kind]: {...} }, 방이 없으면 null
export async function roomWith(id, kinds) {
  need();
  const keys = kinds.map((kind) => `${P}${id}:${kind}`);
  let room, lists;
  if (db) {
    const got = await db.getMany([P + id, ...keys]);
    room = got[P + id]?.[""] ?? null;
    lists = keys.map((key) => got[key] || {});
  } else {
    const d = devLoad();
    room = d.kv[P + id] || null;
    lists = keys.map((key) => ({ ...(d.hash[key] || {}) }));
  }
  return room ? { room, ...Object.fromEntries(kinds.map((kind, i) => [kind, lists[i]])) } : null;
}
// 이미 있는 방이면 false (방 아이디가 겹치지 않게)
export async function createRoom(id, room, member) {
  need();
  if (db && member) return db.initializeRoom(P + id, room, keepSec(room), `${P}${id}:mem`, member.id, member, REVEAL_KEY);
  if (db) return (await db.set(P + id, room, { ex: keepSec(room), nx: true })) === "OK";
  const d = devLoad();
  if (d.kv[P + id]) return false;
  d.kv[P + id] = room;
  if (member) {
    (d.hash[`${P}${id}:mem`] ||= {})[member.id] = member;
    if (room.meetAt) (d.hash[REVEAL_KEY] ||= {})[id] = room.meetAt;
  }
  devSave();
  return true;
}

/* ---------- 방 안의 목록 (참여자, 답, 먼저 연 카드, 뿌듯해요) ---------- */
export async function hset(id, kind, field, value) {
  need();
  const key = `${P}${id}:${kind}`;
  if (db) {
    await db.hset(key, { [field]: value });
    await touchRoom(id);
    return;
  }
  const d = devLoad();
  (d.hash[key] ||= {})[field] = value; devSave();
}
export async function hdel(id, kind, field) {
  need();
  const key = `${P}${id}:${kind}`;
  if (db) return void (await db.hdel(key, field));
  const d = devLoad();
  if (d.hash[key]) { delete d.hash[key][field]; devSave(); }
}
// 방 정보와 모든 목록, 그리고 photos 에 든 사진("<카드>:<참여자>")의 만료를 한 번에 늘려요.
// 공개 날에 맞춰 더 길게 잡아 둔 방은 줄이지 않아요(방 열쇠에 남은 시간과 60일 중 긴 쪽).
// 새 만료(ex)보다 짧은 행(만료가 없는 새 행 포함)만 ex + 하루(TOUCH_SLACK)로 고쳐요. 요청마다 방 전체 행을 UPDATE 하지 않고(하루 한 번쯤),
// 목록 · 사진이 방보다 먼저 지워지지도 않아요. 그래서 보관은 60~61일이에요.
// 로컬 파일 저장소에는 만료가 없어서 아무것도 안 해요.
const TOUCH_SLACK = 86400;
export const ROOM_KINDS = ["mem", "ans", "rev", "proud", "recap", "rpush", "note", "rq"];
export async function touchRoom(id, photos = []) {
  need();
  if (!db) return;
  const left = Number(await db.ttl(P + id)) || 0;
  const ex = Math.max(TTL, left);
  const keys = [P + id, ...ROOM_KINDS.map((kind) => `${P}${id}:${kind}`),
    ...photos.map((field) => `${P}${id}:ph:${field}`)];
  // 방 행도 늘어나는 차례(하루 한 번쯤)면 방 행의 새 만료보다 짧은 행을 모두 같이 늘려요. 막 60일로 쓴 사진도 방보다 먼저 지워지지 않게
  // 아니면 방 행보다 짧은 행만. 60초: ex 는 방 행의 남은 시간(올림)이라, 방 행 자신이 매번 걸리지 않게
  await db.expireMany(keys, ex + TOUCH_SLACK, left < ex - 60 ? ex + TOUCH_SLACK : ex - 60);
}
export async function hall(id, kind) {
  need();
  const key = `${P}${id}:${kind}`;
  if (db) return db.hgetall(key);
  return { ...(devLoad().hash[key] || {}) };
}
export async function hlen(id, kind) {
  need();
  const key = `${P}${id}:${kind}`;
  return db ? await db.hlen(key) : Object.keys(devLoad().hash[key] || {}).length;
}

/* ---------- 사진 ---------- */
export async function putPhoto(id, card, member, dataUrl) {
  need();
  const key = `${P}${id}:ph:${card}:${member}`;
  if (db) {
    if (dataUrl) await db.set(key, dataUrl, { ex: Math.max(TTL, Number(await db.ttl(P + id)) || 0) }); else await db.del(key); // 방이 남는 만큼 사진도
    return;
  }
  const d = devLoad();
  if (dataUrl) d.kv[key] = dataUrl; else delete d.kv[key];
  devSave();
}
export async function getPhoto(id, card, member) {
  need();
  const key = `${P}${id}:ph:${card}:${member}`;
  return db ? await db.get(key) : devLoad().kv[key] || null;
}

/* ---------- 횟수 제한과 이벤트 수 ---------- */
export async function bump(key, ttlSec = 86400) {
  need();
  if (db) return db.increment(`${P}rl:${key}`, "", 1, ttlSec);
  // 로컬도 Redis 처럼 ttlSec 가 지나면 다시 0부터 세요(예전엔 영영 쌓여서, 하루 한도에 한 번 닿으면 로컬에서 계속 429 였어요)
  const d = devLoad(), now = Date.now(), c = d.counters[key];
  const cur = c && typeof c === "object" && c.until > now ? c : { n: 0, until: now + ttlSec * 1000 };
  cur.n += 1; d.counters[key] = cur; devSave();
  return cur.n;
}
/** bump 로 센 수를 늘리지 않고 읽기만 해요(없거나 지났으면 0) */
export async function peek(key) {
  need();
  if (db) return Number(await db.get(`${P}rl:${key}`)) || 0;
  const c = devLoad().counters[key];
  return c && typeof c === "object" && c.until > Date.now() ? c.n | 0 : 0;
}
export async function countEvent(day, name) {
  need();
  if (db) { await db.hincrby(`${P}events:${day}`, name, 1); await db.expire(`${P}events:${day}`, 120 * 86400); return; }
  const d = devLoad(); d.events[day] = d.events[day] || {}; d.events[day][name] = (d.events[day][name] || 0) + 1; devSave();
}

// 이용률 집계(api/stats.js). Postgres 에서만 세요
export async function usageStats() {
  if (!db) throw new StoreMissingError();
  return db.usageStats();
}

/* ---------- 파티 방에서의 자리 (1초쯤마다 주고받는 위치·행동) ---------- */
// 오래 남길 값이 아니라서, 로컬에서는 파일에 쓰지 않고 메모리에만 둬요. Redis 에서는 마지막으로 쓴 뒤 10분쯤 지나면 지워져요.
const mem = new Map();
export async function presSet(id, member, state) {
  need();
  if (db) return db.hset(`${P}${id}:pres`, { [member]: state }, 600);
  if (!mem.has(id)) mem.set(id, {});
  mem.get(id)[member] = state;
}
export async function presAll(id) {
  need();
  if (db) return db.hgetall(`${P}${id}:pres`);
  return { ...(mem.get(id) || {}) };
}

/* ---------- 웹 푸시: 만드는 중인 릴스마다 "완성되면 알려 줄 기기" ---------- */
// room1:push  (필드 = 영상 번호, 값 = { sub, at }) — 알림을 보내거나 하루가 지나면 지워요
const PUSH_KEY = `${P}push`;
export async function pushPut(jobId, sub) {
  need();
  const v = { sub, at: Date.now() };
  if (db) return db.hset(PUSH_KEY, { [jobId]: v }, 2 * 86400);
  const d = devLoad(); d.hash[PUSH_KEY] = { ...(d.hash[PUSH_KEY] || {}), [jobId]: v }; devSave();
}
export async function pushGet(jobId) {
  need();
  return db ? await db.hget(PUSH_KEY, jobId) : (devLoad().hash[PUSH_KEY] || {})[jobId] || null;
}
export async function pushAll() {
  need();
  if (db) return db.hgetall(PUSH_KEY);
  return { ...(devLoad().hash[PUSH_KEY] || {}) };
}
// 지운 개수(0 또는 1)를 돌려줘요: 동시에 불려도 1을 받은 한 요청만 알림을 보내게요
export async function pushDel(jobId) {
  need();
  if (db) return Number(await db.hdel(PUSH_KEY, jobId)) || 0;
  const d = devLoad(); if (!d.hash[PUSH_KEY] || !(jobId in d.hash[PUSH_KEY])) return 0;
  delete d.hash[PUSH_KEY][jobId]; devSave(); return 1;
}

/* ---------- Recap 공개 시간을 기다리는 방(정기 확인이 시간 된 방에 푸시) ---------- */
const REVEAL_KEY = `${P}reveals`;
export async function revealSet(roomId, at) {
  need();
  if (!at) return revealDel(roomId);
  if (db) return db.hset(REVEAL_KEY, { [roomId]: at }, Math.max(TTL, Math.ceil((Date.parse(at) - Date.now()) / 1000) + AFTER_REVEAL_DAYS * 86400));
  const d = devLoad(); d.hash[REVEAL_KEY] = { ...(d.hash[REVEAL_KEY] || {}), [roomId]: at }; devSave();
}
export async function revealAll() {
  need();
  if (db) return db.hgetall(REVEAL_KEY);
  return { ...(devLoad().hash[REVEAL_KEY] || {}) };
}
export async function revealDel(roomId) {
  need();
  if (db) return void (await db.hdel(REVEAL_KEY, roomId));
  const d = devLoad(); if (d.hash[REVEAL_KEY]) { delete d.hash[REVEAL_KEY][roomId]; devSave(); }
}
