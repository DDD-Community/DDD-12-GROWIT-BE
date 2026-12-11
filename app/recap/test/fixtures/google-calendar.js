import assert from "node:assert/strict";

const fetchUnmocked = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(input);
  if (url.href === "https://oauth2.googleapis.com/token") {
    assert.equal(init.body.get("grant_type"), "authorization_code");
    assert.equal(init.body.get("code"), "fixture-code");
    assert.match(init.body.get("code_verifier"), /^[\w-]{43}$/);
    return Response.json({
      access_token: "fixture-access",
      refresh_token: "fixture-refresh",
      expires_in: 3600,
      scope: "https://www.googleapis.com/auth/calendar.events.owned.readonly",
    });
  }
  if (url.pathname === "/calendar/v3/calendars/primary/events") {
    assert.equal(init.headers.Authorization, "Bearer fixture-access");
    assert.equal(url.searchParams.get("timeMin"), "2026-12-01T00:00:00.000Z");
    assert.equal(url.searchParams.get("timeMax"), "2026-12-31T00:00:00.000Z");
    return Response.json({
      items: [{ id: "event-1", summary: "QA 일정", start: { date: "2026-12-11" }, end: { date: "2026-12-12" } }],
    });
  }
  if (url.href === "https://oauth2.googleapis.com/revoke") {
    assert.equal(init.body.get("token"), "fixture-refresh");
    return new Response(null, { status: 200 });
  }
  return fetchUnmocked(input, init);
};
