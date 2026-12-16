import test from "node:test";
import assert from "node:assert/strict";
import { ROOM_QS, rqToday, rqView, cleanRqText, rqSumSig, rqSumLetters } from "../lib/room-q.js";
import { ROOM_KINDS } from "../lib/store.js";
import { rqReply, cleanReply, REPLY_MAX, rqSummary, SUM_MAX } from "../lib/rq-reply.js";

const room = { id: "r1", createdAt: "2026-12-09T05:00:00Z" }; // 한국 시간 12/9 14시에 만든 방
const members = { a: { name: "다원" }, b: { name: "준석" }, c: { name: "광진" } };

test("rqToday: 한국 시간 자정마다 한 질문씩 열리고, 다 열리면 마지막에서 멈춰요", () => {
  assert.equal(rqToday(room, Date.parse("2026-12-09T14:59:00Z")), 0); // 12/9 23:59 KST
  assert.equal(rqToday(room, Date.parse("2026-12-09T15:00:00Z")), 1); // 12/10 00:00 KST
  assert.equal(rqToday(room, Date.parse("2027-03-01T00:00:00Z")), ROOM_QS.length - 1);
  assert.ok(ROOM_KINDS.includes("rq"));
});

test("rqView: 친구 편지는 공개 전까지 봉인, 공개 뒤에는 나만 보기 편지만 빼고 다 보여요", () => {
  const now = Date.parse("2026-12-10T03:00:00Z"); // 이틀째 → 질문 0, 1
  const rq = { "1:b": { text: "여행" }, "1:c": { text: "힘든 말", onlyMe: true }, "0:a": { text: "회사 옮긴 것", reply: { text: "멋져요", by: "tpl" } }, "0:b": { text: "운동" } };
  const forA = rqView(room, rq, members, "a", now);
  assert.equal(forA.today, 1);
  assert.equal(forA.open, false);
  assert.deepEqual(forA.list.map((x) => x.i), [1, 0]); // 오늘 질문이 먼저
  assert.equal(forA.list[0].mine, null);
  assert.equal(forA.list[0].count, 1); // 몇 통 왔는지는 보여요 · c 의 나만 보기 편지는 안 세요(있다는 것도 안 드러나게)
  assert.equal(forA.list[0].answers, null);
  assert.equal(forA.list[1].answers, null); // 내가 답했어도 공개 전에는 봉인
  assert.deepEqual(forA.list[1].mine, { text: "회사 옮긴 것", onlyMe: false, reply: null }); // 편지마다 오던 답장은 안 보여요(공개 뒤 모두의 정리로 바뀜)
  const openA = rqView(room, rq, members, "a", now, true);
  assert.equal(openA.open, true);
  assert.deepEqual(openA.list[1].answers, [{ id: "b", name: "준석", text: "운동" }]);
  assert.deepEqual(openA.list[0].answers, [{ id: "b", name: "준석", text: "여행" }]); // 안 답한 질문도 공개 뒤엔 보여요 · c 의 나만 보기는 빠져요
  const forB = rqView(room, rq, members, "b", now, true);
  assert.deepEqual(forB.list[0].answers, []);
  assert.equal(forB.list[0].mine.reply, null);
});

test("모두의 편지 정리: 공개 뒤 두 통부터, 편지가 바뀌면 예전 정리는 안 보여요", () => {
  const now = Date.parse("2026-12-10T03:00:00Z");
  const rq = { "0:a": { text: "회사 옮긴 것" }, "0:b": { text: "운동" }, "0:c": { text: "힘든 말", onlyMe: true }, "1:b": { text: "여행" } };
  const got = rqSumLetters(rq, members, 0);
  assert.deepEqual(got.map((x) => x.id), ["a", "b"]); // 나만 보기는 정리에 안 넣어요
  rq["0:_sum"] = { text: "다들 새 출발을 했네요", sig: rqSumSig(got) };
  const sealed = rqView(room, rq, members, "a", now, false).list[1];
  assert.equal(sealed.summary, null); // 공개 전엔 안 보여요
  assert.equal(sealed.canSum, false);
  const open = rqView(room, rq, members, "a", now, true);
  assert.equal(open.list[1].summary, "다들 새 출발을 했네요");
  assert.equal(open.list[1].canSum, true);
  assert.equal(open.list[0].canSum, false); // 한 통뿐이면 정리 안 해요
  rq["0:b"] = { text: "운동 시작" }; // 누가 고쳐 쓰면 예전 정리는 버려요
  assert.equal(rqView(room, rq, members, "a", now, true).list[1].summary, null);
  assert.equal(Object.keys(rq).filter((k) => k.endsWith(":_sum")).length, 1);
  assert.ok(!rqView(room, rq, members, "a", now, true).list[1].answers.some((x) => x.id === "_sum"));
});

test("rqSummary: 키가 없으면 미리 써 둔 정리", async () => {
  const key = process.env.ANTHROPIC_API_KEY; delete process.env.ANTHROPIC_API_KEY;
  try {
    const r = await rqSummary({ q: ROOM_QS[0], letters: [{ name: "다원", text: "회사 옮긴 것" }, { name: "준석", text: "운동" }] });
    assert.equal(r.by, "tpl");
    assert.ok(r.text.includes("2통") && r.text.includes("회사 옮긴 것") && r.text.length <= SUM_MAX);
  } finally { if (key !== undefined) process.env.ANTHROPIC_API_KEY = key; }
});

test("rqReply: 키가 없으면 미리 써 둔 답장, 힘든 편지는 상담 안내 답장", async () => {
  const key = process.env.ANTHROPIC_API_KEY; delete process.env.ANTHROPIC_API_KEY;
  try {
    const t = await rqReply({ q: ROOM_QS[0], text: "친구들이랑 제주도 간 날 진짜 많이 웃었어", name: "다원" });
    assert.equal(t.by, "tpl");
    assert.ok(t.text.includes("친구들이랑 제주도 간 날 진짜 많이 웃었어"));
    const c = await rqReply({ q: ROOM_QS[0], text: "그냥 사라지고 싶어", name: "다원", crisis: true });
    assert.equal(c.by, "care");
    assert.ok(c.text.includes("1393"));
  } finally { if (key !== undefined) process.env.ANTHROPIC_API_KEY = key; }
});

test("cleanReply: 머리말 · 서명 · 감싼 따옴표를 떼고 길이를 맞춰요", () => {
  assert.equal(cleanReply("To. 다원\n\"편지 고마워요.\"\nFrom. 그로롱"), "편지 고마워요.");
  assert.ok(cleanReply("가 ".repeat(400)).length <= REPLY_MAX);
});

test("cleanRqText: 앞뒤 공백 · 긴 글 자르기", () => {
  assert.equal(cleanRqText("  안녕\r\n\n\n\n잘 지내  "), "안녕\n\n잘 지내");
  assert.equal(cleanRqText("가".repeat(300)).length, 200);
});

test("rqView: 나만 보기 편지는 쓴 사람에게만 몇 통에 들어가요", () => {
  const now = Date.parse("2026-12-09T06:00:00Z");
  const rq = { "0:a": { text: "운동" }, "0:c": { text: "힘든 말", onlyMe: true } };
  assert.equal(rqView(room, rq, members, "c", now).list[0].count, 2); // 내 나만 보기는 나한테는 세요
  assert.equal(rqView(room, rq, members, "a", now).list[0].count, 1);
  assert.equal(rqView(room, rq, members, "b", now).list[0].count, 1); // 아직 안 쓴 친구도 1통으로 봐요
  assert.equal(rqView(room, rq, members, "b", now, true).list[0].answers.length, 1);
});

test("공개 날을 늦추면 사진 보관도 늘려요", async () => {
  const fs = await import("node:fs");
  const api = fs.readFileSync(new URL("../api/room.js", import.meta.url), "utf8");
  assert.match(api, /(putRoom\(id, rebase\(data\.room, next, now\)|updateRoom\(id, \(cur\) => rebase\(cur, next, now\)), photoFields\(data\)\)/); // 사본을 옮기기 전(putRoom) · 뒤(updateRoom) 모두
  const store = fs.readFileSync(new URL("../lib/store.js", import.meta.url), "utf8");
  assert.match(store, /if \(ex > TTL\) await touchRoom\(id, photos\)/);
});
