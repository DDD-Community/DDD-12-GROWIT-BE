import test from "node:test";
import assert from "node:assert/strict";
import { countPeople } from "../api/stats.js";

test("countPeople: 단서가 겹치면 한 사람, 없으면 따로 세요", () => {
  const keys = (s) => s;
  assert.equal(countPeople([], keys), 0);
  assert.equal(countPeople([[], [null], ["a"]], keys), 3);
  assert.equal(countPeople([["a"], ["a", null], ["b"]], keys), 2);
  assert.equal(countPeople([["a"], ["b"], ["c"], ["a", "b"]], keys), 2); // 나중에 온 자리가 앞의 두 사람을 이어요
});
