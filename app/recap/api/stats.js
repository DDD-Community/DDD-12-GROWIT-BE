// 이용률 집계. 합계만 돌려주고 별명 · 답 · 방 번호는 내보내지 않아요.
// 지금 보관 중인 방만 세요. 방은 마지막 활동 뒤 60일쯤 지나면 지워져서 지난 날의 수가 줄어들 수 있어요.
//   GET /api/stats   Authorization: Bearer <RECAP_STATS_SECRET>
import { createHash, timingSafeEqual } from "node:crypto";
import { usageStats } from "../lib/store.js";
import { allow, send } from "../lib/http.js";

const hash = (s) => createHash("sha256").update(s).digest(); // 길이가 달라도 비교할 수 있게
const pct = (part, all) => (all ? Math.round((part / all) * 1000) / 10 : 0);

export default async function handler(req, res) {
  if (!allow(req, res, ["GET"])) return;
  const secret = process.env.RECAP_STATS_SECRET;
  if (!secret || !timingSafeEqual(hash(req.headers.authorization || ""), hash(`Bearer ${secret}`))) return send(res, 401, { error: "권한이 없어요." });
  const { usage, events } = await usageStats();
  const rows = usage.map(({ is_total, day, rooms, members, answered, shared }) => ({
    is_total, day, rooms, members, answered, answeredPct: pct(answered, members), shared, sharedPct: pct(shared, members),
  }));
  const strip = ({ is_total, ...row }) => row;
  const { day, ...total } = strip(rows.find((r) => r.is_total));
  send(res, 200, { total, days: rows.filter((r) => !r.is_total).map(strip), events });
}
