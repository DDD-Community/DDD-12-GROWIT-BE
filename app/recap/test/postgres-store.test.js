// 실제 PostgreSQL 에서 저장소 쿼리를 확인해요. RECAP_TEST_DATABASE_URL 이 있을 때만 돌아요(CI 에는 DB 가 없어서 건너뛰어요).
//   docker run -d --rm --name recap-pg -e POSTGRES_PASSWORD=pw -p 55432:5432 postgres:16-alpine
//   RECAP_TEST_DATABASE_URL=postgresql://postgres:pw@localhost:55432/postgres npm test
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import pg from "pg";

const url = process.env.RECAP_TEST_DATABASE_URL;
const skip = url ? false : "RECAP_TEST_DATABASE_URL 이 없어요";
if (url) process.env.RECAP_DATABASE_URL = url;
const store = url ? await import("../lib/store.js") : null;
const raw = url ? new pg.Client({ connectionString: url }) : null;
if (raw) { await raw.connect(); await store.databaseReady(); }
test.after(() => raw?.end());

const newId = () => "t" + crypto.randomBytes(5).toString("hex");
const roomOf = (id, extra = {}) => ({ id, name: "시험 방", cadence: "day", meetAt: null, createdAt: new Date().toISOString(), hostId: "h1", ...extra });
// 방의 행마다 (행 판, 남은 초)
async function rows(id) {
  const { rows } = await raw.query(
    `SELECT entry_key || '|' || field AS k, xmin::text AS v, ceil(extract(epoch FROM expires_at - now()))::integer AS ttl
     FROM recap_storage WHERE entry_key = $1 OR entry_key LIKE $2 ORDER BY 1`, ["room1:" + id, "room1:" + id + ":%"]);
  return Object.fromEntries(rows.map((r) => [r.k, r]));
}

test("roomWith: 방 정보와 목록을 쿼리 한 번에, 지난 행은 빼고", { skip }, async () => {
  const id = newId();
  assert.equal(await store.roomWith(id, ["mem"]), null);
  await store.createRoom(id, roomOf(id), { id: "h1", name: "방장" });
  await store.hset(id, "ans", "0:h1", { text: "안녕" });
  await raw.query(`INSERT INTO recap_storage VALUES ($1, 'old', '"x"', now() - interval '1 second')`, [`room1:${id}:ans`]);
  const d = await store.roomWith(id, ["mem", "ans", "rq"]);
  assert.equal(d.room.id, id);
  assert.deepEqual(d.mem, { h1: { id: "h1", name: "방장" } });
  assert.deepEqual(d.ans, { "0:h1": { text: "안녕" } });
  assert.deepEqual(d.rq, {});
});

test("updateRoom: 동시에 다른 칸을 고쳐도 서로 덮어쓰지 않아요", { skip }, async () => {
  const id = newId();
  assert.equal(await store.updateRoom(id, (r) => r), null);
  await store.createRoom(id, roomOf(id));
  await Promise.all([
    store.updateRoom(id, (r) => ({ ...r, partyOpen: true })),
    store.updateRoom(id, (r) => ({ ...r, revealPushedAt: "2026-12-16T00:00:00.000Z" })),
    store.updateRoom(id, (r) => ({ ...r, inviteV: 123 })),
  ]);
  const room = await store.getRoom(id);
  assert.equal(room.partyOpen, true);
  assert.equal(room.revealPushedAt, "2026-12-16T00:00:00.000Z");
  assert.equal(room.inviteV, 123);
  // 공개 날이 멀면 만료도 공개 날 + 30일로, 방 안 목록도 같이 늘려요
  const meetAt = new Date(Date.now() + 80 * 86400e3).toISOString();
  await store.hset(id, "mem", "h1", { id: "h1" });
  await store.updateRoom(id, (r) => ({ ...r, meetAt }));
  const r = await rows(id);
  assert.ok(r[`room1:${id}|`].ttl > 109 * 86400);
  assert.ok(r[`room1:${id}:mem|h1`].ttl > 109 * 86400);
});

test("compareReplace: 값이 다르면 바꾸지 않고 0", { skip }, async () => {
  const db = store.oauthDatabase, key = "room1:" + newId();
  await db.set(key, { a: 1 }, { ex: 60 });
  assert.equal(await db.compareReplace(key, { a: 2 }, { a: 3 }), 0);
  assert.equal(await db.compareReplace(key, { a: 1 }, { a: 3 }), 1);
  assert.deepEqual(await db.get(key), { a: 3 });
  assert.ok((await db.ttl(key)) <= 60); // ttl 을 안 주면 만료는 그대로
});

test("touchRoom: 만료가 넉넉하면 다시 쓰지 않고, 만료가 없거나 가까운 행만 늘려요", { skip }, async () => {
  const id = newId();
  await store.createRoom(id, roomOf(id), { id: "h1", name: "방장" });
  await store.hset(id, "ans", "0:h1", { text: "a" }); // 새 행(만료 없음)은 hset 안 touchRoom 이 바로 잡아요
  const first = await rows(id);
  for (const r of Object.values(first)) assert.ok(r.ttl >= first[`room1:${id}|`].ttl - 1, JSON.stringify(first)); // 목록이 방보다 먼저 지워지지 않아요
  await store.touchRoom(id);
  await store.hset(id, "ans", "1:h1", { text: "b" });
  const second = await rows(id);
  for (const k of Object.keys(first)) assert.equal(second[k].v, first[k].v, k + " 은 다시 쓰지 않아요");
  assert.ok(second[`room1:${id}:ans|1:h1`].ttl > 59 * 86400);
  // 60일보다 조금이라도 짧아진 행은 늘려요. 방 정보만 다시 써도(putRoom) 목록이 방보다 먼저 지워지지 않아요
  await raw.query(`UPDATE recap_storage SET expires_at = now() + interval '59 days 12 hours' WHERE entry_key = $1 OR entry_key = $2`, [`room1:${id}`, `room1:${id}:mem`]);
  await store.touchRoom(id);
  await store.putRoom(id, await store.getRoom(id));
  const third = await rows(id);
  assert.ok(third[`room1:${id}:mem|h1`].ttl >= third[`room1:${id}|`].ttl, JSON.stringify(third));
});

test("touchRoom: 방 행을 하루 여유로 늘릴 때는 막 60일로 쓴 행도 같이 늘려요", { skip }, async () => {
  const id = newId();
  await store.createRoom(id, roomOf(id), { id: "h1", name: "방장" });
  // 방 행은 하루 넘게 안 늘어 60일보다 짧고, 사진 행은 방금 60일로 썼어요(60초 안쪽 차이)
  await raw.query(`UPDATE recap_storage SET expires_at = now() + interval '58 days' WHERE entry_key LIKE $1 OR entry_key = $2`, [`room1:${id}:%`, `room1:${id}`]);
  await raw.query(`INSERT INTO recap_storage VALUES ($1, '', '"p"', now() + interval '60 days' - interval '30 seconds')`, [`room1:${id}:ph:0:h1`]);
  await store.touchRoom(id, ["0:h1"]);
  const r = await rows(id);
  for (const [k, v] of Object.entries(r)) assert.ok(v.ttl >= r[`room1:${id}|`].ttl, k + " 이 방보다 먼저 지워져요 " + JSON.stringify(r));
});

test("usageStats: 들어온 날(한국 날짜)별로 참여자 · 편지 쓴 사람 · Recap 올린 사람을 한 번씩만 세요", { skip }, async () => {
  const before = (await store.usageStats()).usage.find((r) => r.is_total);
  const id = newId(), day = "2001-01-02"; // 다른 시험과 겹치지 않는 날
  await store.createRoom(id, roomOf(id), { id: "h1", joinedAt: "2001-01-01T15:00:00.000Z" }); // 한국은 1월 2일 0시
  await store.hset(id, "mem", "m2", { id: "m2", name: "둘째", joinedAt: "2001-01-02T14:59:59.000Z" });
  await store.hset(id, "rq", "0:h1", { text: "a" });
  await store.hset(id, "rq", "1:h1", { text: "b" }); // 두 통을 써도 한 사람
  await store.hset(id, "rq", "0:_sum", { text: "정리" }); // 편지 정리는 사람이 아니에요
  await store.hset(id, "ans", "0:m2", { text: "c" }); // 숨긴 카드 답은 세지 않아요
  await store.hset(id, "recap", "m2", { job: "job-" + id });
  await store.hset(id, "rpush", "m2", { endpoint: "https://push.test/" + id });
  await store.countEvent(day, "room_join");
  await raw.query(`INSERT INTO recap_storage VALUES ($1, 'old', '{"joinedAt":"2001-01-02T01:00:00Z"}', now() - interval '1 second')`, [`room1:${id}:mem`]);
  const gone = newId(); // 방 행이 먼저 만료되고 참여자 행만 하루쯤 더 남은 방은 세지 않아요
  await store.createRoom(gone, roomOf(gone), { id: "h1", joinedAt: "2001-01-02T01:00:00.000Z" });
  await raw.query("UPDATE recap_storage SET expires_at = now() - interval '1 second' WHERE entry_key = $1", [`room1:${gone}`]);
  try {
    const { usage, seats, events } = await store.usageStats();
    assert.deepEqual(usage.find((r) => r.day === day), { is_total: false, day, rooms: 1, members: 2, wrote: 1, shared: 1 });
    const total = usage.find((r) => r.is_total);
    assert.equal(total.rooms, before.rooms + 1);
    assert.equal(total.members, before.members + 2);
    assert.equal(events[day].room_join, 1);
    assert.equal(seats.length, total.members);
    assert.deepEqual(seats.find((s) => s.job === "job-" + id), { name: "둘째", job: "job-" + id, endpoint: "https://push.test/" + id });
  } finally {
    await raw.query("DELETE FROM recap_storage WHERE entry_key LIKE $1 OR entry_key LIKE $2 OR entry_key = $3", [`room1:${id}%`, `room1:${gone}%`, `room1:events:${day}`]);
  }
});
