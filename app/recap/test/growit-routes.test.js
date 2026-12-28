import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { generateVapid } from "../lib/push.js";

test("room credentials, renderer proxy and browser push are wired to the service", async (t) => {
  const tmp = await mkdtemp(path.join(tmpdir(), "growit-recap-test-"));
  const videoId = "2aa65ebc-60ba-42fb-a404-cffd608ddcf0";
  const callback = "https://api.grow-it.me/externals/recap/push?done=";
  let rendererForm = "";
  const worker = http.createServer(async (req, res) => {
    assert.equal(req.headers.authorization, "Basic " + Buffer.from("tester:local-only").toString("base64"));
    if (req.method === "POST") {
      for await (const chunk of req) rendererForm += chunk.toString();
      res.end(JSON.stringify({ id: videoId, ownerToken: "local-owner-token" }));
    } else if (req.url.endsWith("/00000000-0000-4000-8000-000000000000")) {
      res.writeHead(404).end("{}"); // 만들기 전 확인: 없는 영상 번호라 404 가 정상이에요
    } else {
      res.end(JSON.stringify({ stage: "ready" }));
    }
  }).listen(0, "127.0.0.1");
  await once(worker, "listening");

  const portHolder = http.createServer().listen(0, "127.0.0.1");
  await once(portHolder, "listening");
  const port = portHolder.address().port;
  await new Promise((resolve) => portHolder.close(resolve));
  const vapid = generateVapid();
  const db = process.env.RECAP_TEST_DATABASE_URL;
  const jdbc = db && new URL(db);
  const jdbcUser = jdbc && decodeURIComponent(jdbc.username);
  const jdbcPassword = jdbc && (decodeURIComponent(jdbc.password) || "local-fixture-password");
  if (jdbc) {
    jdbc.username = "";
    jdbc.password = "";
  }
  const env = {
    ...process.env,
    RECAP_REQUIRE_DATABASE: db ? "1" : "0",
    RECAP_DATABASE_URL: "",
    SPRING_DATASOURCE_URL: jdbc ? "jdbc:" + jdbc.href : "",
    SPRING_DATASOURCE_USERNAME: jdbcUser || "",
    SPRING_DATASOURCE_PASSWORD: jdbcPassword || "",
    RECAP_DEV_STORE_FILE: path.join(tmp, "store.json"),
    RECAP_PORT: String(port),
    RECAP_PUBLIC_API_ORIGIN: "https://api.grow-it.me",
    VIDEO_API_BASE: "http://127.0.0.1:" + worker.address().port,
    VIDEO_API_AUTH: "tester:local-only",
    VIDEO_TEAM_CODE: "local-team",
    CRON_SECRET: "local-scheduler",
    RECAP_STATS_SECRET: "local-stats",
    RECAP_GOOGLE_CLIENT_ID: "test-client",
    RECAP_GOOGLE_CLIENT_SECRET: "test-secret",
    RECAP_INTEGRATION_KEY: "ab".repeat(32),
    VAPID_PUBLIC_KEY: vapid.pub,
    VAPID_PRIVATE_KEY: vapid.priv,
  };
  const server = spawn(process.execPath, ["--import", "./test/fixtures/google-calendar.js", "server.js"], {
    env, stdio: "inherit",
  });
  t.after(async () => {
    const exited = once(server, "exit");
    server.kill();
    await exited;
    worker.close();
    await rm(tmp, { recursive: true, force: true });
  });

  const call = (route, options) => fetch("http://127.0.0.1:" + port + "/api/" + route, options);
  let health;
  for (let i = 0; i < 40 && !health; i++) {
    health = await call("health").catch(() => null);
    if (!health) await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.ok(health);
  assert.deepEqual(await health.json(), { room: true, video: true, webPush: true });
  // Spring 이 쉬는 동안 끊긴 연결을 다시 쓰면 POST 가 503 이 돼요. 응답마다 연결을 닫는지 봐요
  assert.equal(health.headers.get("connection"), "close");

  const post = (route, data, headers = {}) => call(route, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(data),
  });
  const created = await post("room", { action: "create", name: "Recap QA room", nick: "QA host" });
  assert.equal(created.status, 200);
  const { roomId, memberId, key } = await created.json();
  const preview = await (await call("room?id=" + roomId)).json();
  assert.ok(preview.preview);
  const room = await (await call("room?id=" + roomId, {
    headers: { "X-Member": memberId, "X-Key": key },
  })).json();
  assert.equal(room.room.name, "Recap QA room");
  assert.equal(room.me.id, memberId);

  const photo = "data:image/jpeg;base64,/9j/2Q==";
  const video = { name: "QA", recap: "https://music.youtube.com/playlist?list=TestAlbum", photos: [photo, photo, photo] };
  assert.equal((await post("video", video)).status, 403);
  const noDevice = await post("video", video, { "X-Team-Code": "local-team" });
  assert.equal(noDevice.status, 400);
  assert.equal((await noDevice.json()).code, "device");
  const device = "7d9f4c1e-3a52-4b86-9c07-1e5d2f8a6b43";
  const result = await post("video?device=" + device, video, { "X-Team-Code": "local-team" });
  assert.equal(result.status, 202, await result.clone().text());
  assert.equal((await result.json()).id, videoId);
  assert.ok(rendererForm.includes(callback));
  assert.equal((await (await call("video?quota=1&device=" + device)).json()).used, 1);
  const status = await call("video?id=" + videoId, { headers: { "X-Team-Code": "local-team" } });
  assert.equal((await status.json()).stage, "ready");

  assert.equal((await (await call("push")).json()).key, vapid.pub);
  assert.equal((await call("push?check=1")).status, 401);
  assert.equal((await call("push?check=1", { headers: { Authorization: "Bearer local-scheduler" } })).status, 200);

  assert.equal((await call("stats")).status, 401);
  assert.equal((await call("stats", { headers: { Authorization: "Bearer local-scheduler" } })).status, 401); // 알림용 비밀 값으로는 못 봐요
  const stats = await call("stats", { headers: { Authorization: "Bearer local-stats" } });
  assert.equal(stats.status, db ? 200 : 503);
  if (db) {
    const text = await stats.text();
    const { total } = JSON.parse(text);
    assert.ok(total.members >= 1);
    assert.deepEqual(Object.keys(total), ["rooms", "members", "wrote", "wrotePct", "shared", "sharedPct"]); // 합계만 내보내요
    for (const secret of ["QA host", "Recap QA room", roomId, memberId]) assert.ok(!text.includes(secret));
  }

  if (db) {
    const connection = "http://127.0.0.1:" + port + "/externals/recap/integrations/calendar/";
    const blocked = await fetch(connection + "start", { method: "POST", headers: { Origin: "https://example.org" } });
    assert.equal(blocked.status, 403);
    const flow = await fetch(connection + "start", { method: "POST", headers: { Origin: "https://grow-it.me" } });
    assert.equal(flow.status, 200);
    const sessionCookie = flow.headers.get("set-cookie");
    assert.match(sessionCookie, /^__Host-growit-recap-calendar=/);
    assert.match(sessionCookie, /HttpOnly; SameSite=Lax/);
    const google = new URL((await flow.json()).url);
    assert.equal(google.searchParams.get("code_challenge_method"), "S256");
    assert.equal(google.searchParams.get("redirect_uri"), "https://api.grow-it.me/externals/recap/integrations/calendar/callback");
    const callbackUrl = connection + "callback?error=access_denied&state=" + google.searchParams.get("state");
    assert.equal((await fetch(callbackUrl, { redirect: "manual" })).status, 400);
    const options = { headers: { Cookie: sessionCookie.split(";")[0] }, redirect: "manual" };
    const callback = await fetch(callbackUrl, options);
    assert.equal(callback.status, 303);
    assert.equal(callback.headers.get("location"), "https://grow-it.me/recap/connections/index.html#calendar=cancelled");
    assert.equal((await fetch(callbackUrl, options)).status, 400);

    const ownerHeaders = { ...options.headers, Origin: "https://grow-it.me" };
    const retry = await fetch(connection + "start", { method: "POST", headers: ownerHeaders });
    assert.equal(retry.status, 200);
    const state = new URL((await retry.json()).url).searchParams.get("state");
    const authorized = await fetch(connection + "callback?code=fixture-code&state=" + state, options);
    assert.equal(authorized.status, 303);
    assert.equal(authorized.headers.get("location"), "https://grow-it.me/recap/connections/index.html#calendar=finished");
    const calendarStatus = async (headers) => (await (await fetch(connection + "status", { headers })).json()).status;
    assert.equal(await calendarStatus(ownerHeaders), "connected");
    assert.equal(await calendarStatus(undefined), "not_connected");

    const events = await fetch(connection + "events?from=2026-12-01T00:00:00Z&to=2026-12-31T00:00:00Z", options);
    assert.equal(events.status, 200);
    assert.deepEqual(await events.json(), {
      items: [{ id: "event-1", title: "QA 일정", start: "2026-12-11", end: "2026-12-12", allDay: true }],
      nextCursor: null,
    });
    const disconnected = await fetch(connection + "disconnect", { method: "POST", headers: ownerHeaders });
    assert.equal(disconnected.status, 200);
    assert.match(disconnected.headers.get("set-cookie"), /Max-Age=0/);
    assert.equal(await calendarStatus(ownerHeaders), "not_connected");
  }
});
