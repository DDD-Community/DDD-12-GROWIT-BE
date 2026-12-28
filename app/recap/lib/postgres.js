import { readFileSync } from "node:fs";
import pg from "pg";

const live = "(expires_at IS NULL OR expires_at > now())";
const expiry = "(now() + make_interval(secs => $4::double precision))";

export function createPostgresStore() {
  const jdbc = process.env.SPRING_DATASOURCE_URL;
  const explicitUrl = process.env.RECAP_DATABASE_URL;
  const connectionString = explicitUrl || jdbc?.replace(/^jdbc:/, "");
  if (!connectionString?.startsWith("postgresql://")) return null;

  const url = new URL(connectionString);
  if (!explicitUrl) {
    const user = process.env.SPRING_DATASOURCE_USERNAME;
    const password = process.env.SPRING_DATASOURCE_PASSWORD;
    if (!user || !password) return null;
    // pg parses connectionString after the other Pool options. Put the JDBC
    // credentials in that URL so its empty user/password cannot override them.
    url.username = encodeURIComponent(user);
    url.password = encodeURIComponent(password);
  }

  const pool = new pg.Pool({
    connectionString: url.href,
    ...(process.env.RECAP_RDS_CA && url.hostname.endsWith(".rds.amazonaws.com")
      ? { ssl: { ca: readFileSync(process.env.RECAP_RDS_CA, "utf8") } }
      : {}),
    connectionTimeoutMillis: 3000,
    idleTimeoutMillis: 10000,
    max: 2,
  });
  pool.on("error", (err) => console.error("Recap idle database connection failed:", err.code));

  let initialization;
  async function initialize() {
    const schema = readFileSync(new URL("../schema.sql", import.meta.url), "utf8");
    const connection = await pool.connect();
    try {
      await connection.query("BEGIN");
      await connection.query("SELECT pg_advisory_xact_lock(735184201)");
      await connection.query(schema);
      await connection.query("COMMIT");
    } catch (error) {
      await connection.query("ROLLBACK");
      throw error;
    } finally {
      connection.release();
    }
  }

  async function ensureSchema() {
    initialization ??= initialize().catch((error) => {
      initialization = undefined;
      throw error;
    });
    await initialization;
  }

  const query = async (sql, args) => {
    await ensureSchema();
    return pool.query(sql, args);
  };
  const read = async (key, field) => (
    await query(`SELECT value FROM recap_storage WHERE entry_key = $1 AND field = $2 AND ${live}`, [key, field])
  ).rows[0]?.value ?? null;

  const write = (key, field, value, ttl, onlyIfAbsent = false, executor = pool) => executor.query(
    `INSERT INTO recap_storage AS current (entry_key, field, value, expires_at)
     VALUES ($1, $2, $3::jsonb, ${expiry})
     ON CONFLICT (entry_key, field) DO UPDATE SET value = excluded.value,
       expires_at = CASE WHEN $4 IS NULL AND current.expires_at > now()
         THEN current.expires_at ELSE excluded.expires_at END${onlyIfAbsent ? " WHERE current.expires_at <= now()" : ""}`,
    [key, field, JSON.stringify(value), ttl ?? null],
  );

  const increment = async (key, field, change, ttl = null) => (
    await query(
      `INSERT INTO recap_storage AS current (entry_key, field, value, expires_at)
       VALUES ($1, $2, to_jsonb($3::bigint), ${expiry})
       ON CONFLICT (entry_key, field) DO UPDATE
       SET value = to_jsonb($3::bigint + CASE WHEN current.expires_at <= now()
         THEN 0 ELSE (current.value #>> '{}')::bigint END),
         expires_at = CASE WHEN current.expires_at <= now()
         THEN excluded.expires_at ELSE current.expires_at END
       RETURNING value`,
      [key, field, change, ttl],
    )
  ).rows[0].value;

  return {
    async ready() {
      await query("SELECT 1 FROM recap_storage LIMIT 1");
    },
    async initializeRoom(roomKey, room, ttl, memberKey, memberId, member, revealKey) {
      await ensureSchema();
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const { rowCount } = await write(roomKey, "", room, ttl, true, client);
        if (rowCount) {
          await write(memberKey, memberId, member, ttl, false, client);
          if (room.meetAt) await write(revealKey, room.id, room.meetAt, ttl, false, client);
        }
        await client.query("COMMIT");
        return Boolean(rowCount);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    },
    get: (key) => read(key, ""),
    async set(key, value, { ex, nx } = {}) {
      const { rowCount } = await write(key, "", value, ex, nx);
      return rowCount ? "OK" : null;
    },
    async takeOwned(key, owner) {
      const { rows } = await query(
        `DELETE FROM recap_storage WHERE entry_key = $1 AND field = ''
         AND value->>'owner' = $2 AND ${live} RETURNING value`,
        [key, owner],
      );
      return rows[0]?.value;
    },
    // 지금 값이 previous 일 때만 바꿔요. 바꾼 행 수(0 또는 1)를 돌려줘요. ttl 을 주면 만료도 그만큼으로 다시 잡아요
    async compareReplace(key, previous, value, ttl) {
      const { rowCount } = await query(
        `UPDATE recap_storage SET value = $3::jsonb${ttl ? ", expires_at = now() + make_interval(secs => $4::double precision)" : ""}
         WHERE entry_key = $1 AND field = '' AND value = $2::jsonb AND ${live}`,
        [key, JSON.stringify(previous), JSON.stringify(value), ...(ttl ? [ttl] : [])],
      );
      return rowCount;
    },
    del: (key) => query("DELETE FROM recap_storage WHERE entry_key = $1", [key]),
    hget: read,
    // 여러 키를 쿼리 한 번에 → { [key]: { [field]: value } } (없는 키는 빠져요)
    async getMany(keys) {
      const { rows } = await query(`SELECT entry_key, field, value FROM recap_storage WHERE entry_key = ANY($1::text[]) AND ${live}`, [keys]);
      const out = {};
      for (const { entry_key: key, field, value } of rows) (out[key] ||= {})[field] = value;
      return out;
    },
    async hgetall(key) {
      const { rows } = await query(`SELECT field, value FROM recap_storage WHERE entry_key = $1 AND ${live}`, [key]);
      return Object.fromEntries(rows.map(({ field, value }) => [field, value]));
    },
    async hlen(key) {
      const { rows } = await query(`SELECT count(*)::integer AS count FROM recap_storage WHERE entry_key = $1 AND ${live}`, [key]);
      return rows[0].count;
    },
    async hset(key, entries, ttl) {
      for (const [field, value] of Object.entries(entries)) await write(key, field, value, ttl);
    },
    async hdel(key, field) {
      const result = await query(`DELETE FROM recap_storage WHERE entry_key = $1 AND field = $2 AND ${live}`, [key, field]);
      return result.rowCount;
    },
    increment,
    hincrby: (key, field, amount) => increment(key, field, amount),
    async ttl(key) {
      const { rows } = await query(
        "SELECT ceil(extract(epoch FROM expires_at - now()))::integer AS ttl FROM recap_storage WHERE entry_key = $1 AND field = ''",
        [key],
      );
      return rows[0]?.ttl ?? -1;
    },
    expire(key, seconds) {
      return this.expireMany([key], seconds);
    },
    // belowSec 를 주면 만료가 그보다 가까운 행(또는 만료가 없는 행)만 고쳐요. 넉넉히 남은 행은 다시 쓰지 않아요
    expireMany(keys, seconds, belowSec) {
      const only = belowSec == null ? "" : " AND (expires_at IS NULL OR expires_at < now() + make_interval(secs => $3::double precision))";
      return query(
        `UPDATE recap_storage SET expires_at = now() + make_interval(secs => $2)
         WHERE entry_key = ANY($1::text[]) AND ${live}${only}`,
        belowSec == null ? [keys, seconds] : [keys, seconds, belowSec],
      );
    },
    // 방에 들어온 날(한국 날짜)별 참여자 · 편지 쓴 사람 · Recap 올린 사람 수와 전체 합계(is_total), 날짜별 이벤트 수.
    // seats 는 같은 사람을 묶는 단서(별명 · 영상 번호 · 알림 주소)예요. 밖으로 내보내지 말고 수를 셀 때만 써요
    async usageStats() {
      const mem = `mem AS (
          SELECT split_part(entry_key, ':', 2) AS room, field AS member, value->>'name' AS name,
                 to_char((value->>'joinedAt')::timestamptz AT TIME ZONE 'Asia/Seoul', 'YYYY-MM-DD') AS day
          FROM recap_storage AS seat WHERE entry_key LIKE 'room1:%:mem' AND ${live}
            AND EXISTS (SELECT 1 FROM recap_storage WHERE entry_key = 'room1:' || split_part(seat.entry_key, ':', 2) AND field = '' AND ${live})
        ), rec AS (
          SELECT split_part(entry_key, ':', 2) AS room, field AS member, value->>'job' AS job
          FROM recap_storage WHERE entry_key LIKE 'room1:%:recap' AND ${live}
        )`;
      const { rows: usage } = await query(`
        WITH ${mem}, letter AS (
          SELECT DISTINCT split_part(entry_key, ':', 2) AS room, split_part(field, ':', 2) AS member
          FROM recap_storage WHERE entry_key LIKE 'room1:%:rq' AND ${live}
        )
        SELECT grouping(day) = 1 AS is_total, day, count(DISTINCT room)::integer AS rooms, count(*)::integer AS members,
               count(letter.member)::integer AS wrote, count(rec.member)::integer AS shared
        FROM mem LEFT JOIN letter USING (room, member) LEFT JOIN rec USING (room, member)
        GROUP BY GROUPING SETS ((day), ()) ORDER BY is_total, day`);
      const { rows: seats } = await query(`
        WITH ${mem}, push AS (
          SELECT split_part(entry_key, ':', 2) AS room, field AS member, value->>'endpoint' AS endpoint
          FROM recap_storage WHERE entry_key LIKE 'room1:%:rpush' AND ${live}
        )
        SELECT name, job, endpoint FROM mem LEFT JOIN rec USING (room, member) LEFT JOIN push USING (room, member)`);
      const { rows } = await query(
        `SELECT split_part(entry_key, ':', 3) AS day, field, value FROM recap_storage
         WHERE entry_key LIKE 'room1:events:%' AND ${live} ORDER BY 1, 2`,
      );
      const events = {};
      for (const { day, field, value } of rows) (events[day] ||= {})[field] = Number(value);
      return { usage, seats, events };
    },
    async pruneExpired() {
      await query(
        `DELETE FROM recap_storage WHERE (entry_key, field) IN
         (SELECT entry_key, field FROM recap_storage WHERE expires_at <= now()
          ORDER BY expires_at LIMIT 1000 FOR UPDATE SKIP LOCKED)`,
      );
    },
  };
}
