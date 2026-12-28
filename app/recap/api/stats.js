// 이용률 집계. 합계만 돌려주고 별명 · 답 · 방 번호는 내보내지 않아요.
// 지금 보관 중인 방만 세요. 방은 마지막 활동 뒤 60일쯤 지나면 지워져서 지난 날의 수가 줄어들 수 있어요.
//   GET /api/stats   Authorization: Bearer <RECAP_STATS_SECRET>
import { createHash, timingSafeEqual } from "node:crypto";
import { usageStats } from "../lib/store.js";
import { allow, send } from "../lib/http.js";

const hash = (s) => createHash("sha256").update(s).digest(); // 길이가 달라도 비교할 수 있게
// 단서(keysOf)가 하나라도 겹치는 자리는 한 사람으로 묶어 몇 명인지 세요. 단서가 없는 자리는 따로 한 사람이에요
export function countPeople(seats, keysOf) {
  const parent = seats.map((_, i) => i), first = new Map(); // first: 단서 → 처음 나온 자리
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  let people = seats.length;
  seats.forEach((seat, i) => {
    for (const key of keysOf(seat).filter(Boolean)) {
      if (!first.has(key)) { first.set(key, i); continue; }
      const a = find(i), b = find(first.get(key));
      if (a !== b) { parent[a] = b; people--; }
    }
  });
  return people;
}
const deviceKeys = (s) => [s.job && "job:" + s.job, s.endpoint && "push:" + s.endpoint];
const nameKeys = (s) => [...deviceKeys(s), s.name && "name:" + s.name.trim().toLowerCase()];
const pct = (part, all) => (all ? Math.round((part / all) * 1000) / 10 : 0);

export default async function handler(req, res) {
  if (!allow(req, res, ["GET"])) return;
  const secret = process.env.RECAP_STATS_SECRET;
  if (!secret || !timingSafeEqual(hash(req.headers.authorization || ""), hash(`Bearer ${secret}`))) return send(res, 401, { error: "권한이 없어요." });
  const { usage, seats, events } = await usageStats();
  const rows = usage.map(({ is_total, day, rooms, members, wrote, shared }) => ({
    is_total, day, rooms, members, wrote, wrotePct: pct(wrote, members), shared, sharedPct: pct(shared, members),
  }));
  const strip = ({ is_total, ...row }) => row;
  const { day, ...total } = strip(rows.find((r) => r.is_total));
  // 가입이 없어 정확한 인원은 몰라요. sameDevice: 같은 영상 · 같은 알림 기기만 묶은 수, sameName: 별명이 같은 자리까지 묶은 수
  const people = { sameDevice: countPeople(seats, deviceKeys), sameName: countPeople(seats, nameKeys) };
  send(res, 200, { total: { ...total, people }, days: rows.filter((r) => !r.is_total).map(strip), events });
}
