import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { b2Config, b2UploadVideo, b2DownloadVideoRange, b2DeleteVideo, b2PruneVideo } from "../lib/b2.js";

const name = "videos/123e4567-e89b-12d3-a456-426614174000.mp4";
const keys = ["B2_KEY_ID", "B2_APPLICATION_KEY", "B2_BUCKET_ID", "B2_BUCKET_NAME"];
const original = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
const originalFetch = globalThis.fetch;

function configured() {
  process.env.B2_KEY_ID = "key-id";
  process.env.B2_APPLICATION_KEY = "secret";
  process.env.B2_BUCKET_ID = "bucket-id";
  process.env.B2_BUCKET_NAME = "private-bucket";
}

function auth(apiUrl = "https://api001.backblazeb2.com", downloadUrl = "https://f001.backblazeb2.com") {
  return Response.json({ accountId: "account-id", authorizationToken: "account-token", apiInfo: { storageApi: { apiUrl, downloadUrl } } });
}

function mockFetch(handler) {
  globalThis.fetch = async (url, init) => {
    assert.equal(init.redirect, "error");
    assert.ok(init.signal instanceof AbortSignal);
    return handler(new URL(url), init);
  };
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const key of keys) {
    if (original[key] === undefined) delete process.env[key];
    else process.env[key] = original[key];
  }
});

test("configuration is absent only when all four values are absent", () => {
  for (const key of keys) delete process.env[key];
  assert.equal(b2Config(), null);
  process.env.B2_KEY_ID = "id";
  assert.throws(() => b2Config(), /B2_APPLICATION_KEY.*B2_BUCKET_ID.*B2_BUCKET_NAME/);
});

test("uploads one MP4 with a SHA-1 digest and exact content length", async () => {
  configured();
  const body = Buffer.from("mp4 bytes");
  const calls = [];
  mockFetch((url, init) => {
    calls.push([url, init]);
    if (calls.length === 1) {
      assert.equal(url.href, "https://api.backblazeb2.com/b2api/v4/b2_authorize_account");
      assert.equal(init.headers.Authorization, `Basic ${Buffer.from("key-id:secret").toString("base64")}`);
      return auth();
    }
    if (calls.length === 2) {
      assert.equal(url.pathname, "/b2api/v4/b2_list_buckets");
      assert.deepEqual(JSON.parse(init.body), { accountId: "account-id", bucketId: "bucket-id" });
      return Response.json({ buckets: [{ bucketId: "bucket-id", bucketName: "private-bucket", bucketType: "allPrivate" }] });
    }
    if (calls.length === 3) {
      assert.equal(url.pathname, "/b2api/v4/b2_get_upload_url");
      assert.equal(url.searchParams.get("bucketId"), "bucket-id");
      return Response.json({ uploadUrl: "https://pod-001.backblaze.com/b2api/v4/b2_upload_file/abc", authorizationToken: "upload-token" });
    }
    assert.equal(url.hostname, "pod-001.backblaze.com");
    assert.equal(init.headers.Authorization, "upload-token");
    assert.equal(init.headers["X-Bz-File-Name"], name);
    assert.equal(init.headers["Content-Length"], String(body.length));
    assert.equal(init.headers["X-Bz-Content-Sha1"], createHash("sha1").update(body).digest("hex"));
    assert.deepEqual(init.body, body);
    return Response.json({ fileId: "file-id", fileName: name });
  });
  assert.deepEqual(await b2UploadVideo(name, body), { fileId: "file-id", fileName: name });
  assert.equal(calls.length, 4);
});

test("downloads only the requested range from a private bucket", async () => {
  configured();
  let calls = 0;
  mockFetch((url, init) => {
    calls++;
    if (calls === 1) return auth();
    assert.equal(url.href, `https://f001.backblazeb2.com/file/private-bucket/${name}`);
    assert.equal(init.headers.Authorization, "account-token");
    assert.equal(init.headers.Range, "bytes=3-7");
    return new Response(Buffer.from("abcde"), { status: 206, headers: { "Content-Range": "bytes 3-7/20", "Content-Length": "5", "X-Bz-File-Id": "file-1" } });
  });
  assert.deepEqual(await b2DownloadVideoRange(name, 3, 7), { body: Buffer.from("abcde"), total: 20, start: 3, end: 7, fileId: "file-1" });
});

test("reuses account authorization and refreshes it once after a 401", async () => {
  configured();
  let authorizations = 0;
  let downloads = 0;
  mockFetch((url, init) => {
    if (url.pathname.endsWith("b2_authorize_account")) {
      authorizations++;
      return Response.json({ accountId: "account-id", authorizationToken: `token-${authorizations}`, apiInfo: { storageApi: {
        apiUrl: "https://api001.backblazeb2.com", downloadUrl: "https://f001.backblazeb2.com",
      } } });
    }
    downloads++;
    if (downloads === 2) return new Response(null, { status: 401 });
    assert.equal(init.headers.Authorization, downloads === 3 ? "token-2" : "token-1");
    return new Response(Buffer.from("x"), { status: 206, headers: { "Content-Range": "bytes 0-0/1", "Content-Length": "1", "X-Bz-File-Id": "file-1" } });
  });
  assert.equal((await b2DownloadVideoRange(name, 0, 0)).body.toString(), "x");
  assert.equal((await b2DownloadVideoRange(name, 0, 0)).body.toString(), "x");
  assert.equal(authorizations, 2);
  assert.equal(downloads, 3);
});

test("external signal interrupts a slow authorization request", async () => {
  configured();
  const ctl = new AbortController();
  let reached;
  const started = new Promise((resolve) => { reached = resolve; });
  mockFetch((url, init) => {
    assert.equal(url.pathname, "/b2api/v4/b2_authorize_account");
    assert.equal(init.signal.aborted, false);
    reached();
    return new Promise(() => {});
  });
  const pending = b2DownloadVideoRange(name, 0, 0, { signal: ctl.signal });
  await started;
  ctl.abort();
  await assert.rejects(pending, (error) => /중단/.test(error.message) && !/secret|token/.test(error.message));
});

test("external signal interrupts a slow download request", async () => {
  configured();
  const ctl = new AbortController();
  let reached;
  const started = new Promise((resolve) => { reached = resolve; });
  mockFetch((url, init) => {
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    assert.equal(init.signal.aborted, false);
    reached();
    return new Promise(() => {});
  });
  const pending = b2DownloadVideoRange(name, 0, 0, { signal: ctl.signal });
  await started;
  ctl.abort();
  await assert.rejects(pending, (error) => /중단/.test(error.message) && !/secret|token/.test(error.message));
});

test("external signal interrupts authorization refresh after a 401", async () => {
  configured();
  const ctl = new AbortController();
  let reached;
  const refreshing = new Promise((resolve) => { reached = resolve; });
  let authCalls = 0;
  mockFetch((url) => {
    if (url.pathname.endsWith("b2_authorize_account")) {
      authCalls++;
      if (authCalls === 1) return auth();
      reached();
      return new Promise(() => {});
    }
    return new Response(null, { status: 401 });
  });
  const pending = b2DownloadVideoRange(name, 0, 0, { signal: ctl.signal });
  await refreshing;
  ctl.abort();
  await assert.rejects(pending, (error) => /중단/.test(error.message) && !/secret|token/.test(error.message));
  assert.equal(authCalls, 2);
});

test("external signal interrupts a stalled download body", async () => {
  configured();
  const ctl = new AbortController();
  let reached;
  const started = new Promise((resolve) => { reached = resolve; });
  const stream = new ReadableStream({ pull() { reached(); return new Promise(() => {}); } }, { highWaterMark: 0 });
  mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(stream, {
    status: 206,
    headers: { "Content-Range": "bytes 0-0/1", "Content-Length": "1", "X-Bz-File-Id": "file-1" },
  }));
  const pending = b2DownloadVideoRange(name, 0, 0, { signal: ctl.signal });
  await started;
  ctl.abort();
  await assert.rejects(pending, (error) => /중단/.test(error.message) && !/secret|token/.test(error.message));
});

test("accepts a bounded whole-file 200 and selects the requested part", async () => {
  configured();
  mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(Buffer.from("abcdef"), { status: 200, headers: { "Content-Length": "6", "X-Bz-File-Id": "file-1" } }));
  assert.deepEqual(await b2DownloadVideoRange(name, 0, 10), { body: Buffer.from("abcdef"), total: 6, start: 0, end: 5, fileId: "file-1" });
  assert.deepEqual(await b2DownloadVideoRange(name, 3, 10), { body: Buffer.from("def"), total: 6, start: 3, end: 5, fileId: "file-1" });
  await assert.rejects(b2DownloadVideoRange(name, 6, 10), (error) => error.status === 416);
});

test("rejects invalid names, untrusted URLs, and oversized ranged bodies", async () => {
  configured();
  await assert.rejects(b2UploadVideo("videos/../secret.mp4", Buffer.from("x")), /이름/);
  await assert.rejects(b2DownloadVideoRange(name, 0, 3.5 * 1024 * 1024), /범위/);
  mockFetch(() => auth("https://api.backblazeb2.com.evil.test"));
  await assert.rejects(b2UploadVideo(name, Buffer.from("x")), /주소/);
  mockFetch((url) => {
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    if (url.pathname.endsWith("b2_list_buckets")) return Response.json({ buckets: [{ bucketId: "bucket-id", bucketName: "private-bucket", bucketType: "allPrivate" }] });
    return Response.json({ uploadUrl: "http://pod-001.backblaze.com/upload", authorizationToken: "upload-token" });
  });
  await assert.rejects(b2UploadVideo(name, Buffer.from("x")), /주소/);
  mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(Buffer.alloc(6), { status: 206, headers: { "Content-Range": "bytes 0-4/20", "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 4), /크기/);
});

test("rejects missing, oversized, forged, and inaccurate whole-file lengths", async () => {
  configured();
  const download = (response) => mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : response);
  const bytes = () => new ReadableStream({ pull(controller) { controller.enqueue(Uint8Array.of(1)); controller.close(); } });
  download(new Response(bytes(), { status: 200, headers: { "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 3), /크기/);
  download(new Response(bytes(), { status: 200, headers: { "Content-Length": String(3.5 * 1024 * 1024 + 1), "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 3), /크기/);
  download(new Response(Buffer.from("abc"), { status: 200, headers: { "Content-Range": "bytes 0-2/3", "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 3), /범위 응답/);
  download(new Response(bytes(), { status: 200, headers: { "Content-Length": "2", "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 3), /크기/);
  download(new Response(Buffer.from("abcdef"), { status: 200, headers: { "Content-Length": "5", "X-Bz-File-Id": "file-1" } }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 3), /크기/);
});

test("requires a file ID and returns 416 before reading a large whole-file response", async () => {
  configured();
  mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(Buffer.from("x"), {
    status: 206, headers: { "Content-Range": "bytes 0-0/1", "Content-Length": "1" },
  }));
  await assert.rejects(b2DownloadVideoRange(name, 0, 0), /파일 ID/);
  let reads = 0;
  const stream = new ReadableStream({ pull() { reads++; throw new Error("body was read"); } }, { highWaterMark: 0 });
  const total = 3.5 * 1024 * 1024 + 1;
  mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(stream, {
    status: 200, headers: { "Content-Length": String(total), "X-Bz-File-Id": "file-1" },
  }));
  await assert.rejects(b2DownloadVideoRange(name, total, total), (error) => error.status === 416);
  assert.equal(reads, 0);
});

test("refuses to upload to a public bucket", async () => {
  configured();
  let calls = 0;
  mockFetch((url) => {
    calls++;
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    assert.equal(url.pathname, "/b2api/v4/b2_list_buckets");
    return Response.json({ buckets: [{ bucketId: "bucket-id", bucketName: "private-bucket", bucketType: "allPublic" }] });
  });
  await assert.rejects(b2UploadVideo(name, Buffer.from("x")), /allPrivate/);
  assert.equal(calls, 2);
});

test("preserves HTTP status for missing and out-of-range downloads", async () => {
  configured();
  for (const status of [404, 416]) {
    mockFetch((url) => url.pathname.endsWith("b2_authorize_account") ? auth() : new Response(null, { status }));
    await assert.rejects(b2DownloadVideoRange(name, 0, 0), (error) => error.status === status);
  }
});

test("deletes every version of one exact name across pages", async () => {
  configured();
  const deleted = [];
  mockFetch((url, init) => {
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    if (url.pathname.endsWith("b2_list_file_versions")) {
      assert.equal(url.searchParams.get("prefix"), name);
      if (!url.searchParams.has("startFileId")) return Response.json({ files: [
        { fileName: name, fileId: "id-1" }, { fileName: `${name}.other`, fileId: "skip" },
      ], nextFileName: name, nextFileId: "id-2" });
      assert.equal(url.searchParams.get("startFileId"), "id-2");
      return Response.json({ files: [{ fileName: name, fileId: "id-2" }, { fileName: name, fileId: "id-3" }], nextFileName: null, nextFileId: null });
    }
    assert.equal(url.pathname, "/b2api/v4/b2_delete_file_version");
    assert.equal(init.method, "POST");
    const payload = JSON.parse(init.body);
    assert.equal(payload.fileName, name);
    deleted.push(payload.fileId);
    return Response.json(payload);
  });
  assert.equal(await b2DeleteVideo(name), 3);
  assert.deepEqual(deleted, ["id-1", "id-2", "id-3"]);
});

test("prunes old versions across pages while keeping the uploaded file ID", async () => {
  configured();
  const deleted = [];
  mockFetch((url, init) => {
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    if (url.pathname.endsWith("b2_list_file_versions")) {
      if (!url.searchParams.has("startFileId")) return Response.json({
        files: [{ fileName: name, fileId: "old-1" }, { fileName: name, fileId: "keep" }],
        nextFileName: name, nextFileId: "old-2",
      });
      return Response.json({ files: [{ fileName: name, fileId: "old-2" }, { fileName: `${name}.other`, fileId: "other" }] });
    }
    const payload = JSON.parse(init.body);
    deleted.push(payload.fileId);
    return Response.json(payload);
  });
  assert.equal(await b2PruneVideo(name, "keep"), 2);
  assert.deepEqual(deleted, ["old-1", "old-2"]);
});

test("pruning fails closed when the keep version is missing or deletion fails", async () => {
  configured();
  let deletions = 0;
  mockFetch((url) => {
    if (url.pathname.endsWith("b2_authorize_account")) return auth();
    if (url.pathname.endsWith("b2_list_file_versions")) return Response.json({ files: [
      { fileName: name, fileId: "old" }, { fileName: name, fileId: "keep" },
    ] });
    deletions++;
    return new Response(null, { status: 503 });
  });
  await assert.rejects(b2PruneVideo(name, "missing"), /찾지 못/);
  assert.equal(deletions, 0);
  await assert.rejects(b2PruneVideo(name, "keep"), (error) => error.status === 503);
  assert.equal(deletions, 1);
});

test('범위를 벗어난 대용량 전체 응답의 본문을 취소한다', async () => {
  configured();
  let cancelled = false;
  mockFetch((url) => {
    if (url.pathname.endsWith('b2_authorize_account')) return auth();
    const body = new ReadableStream({ cancel() { cancelled = true; } });
    return new Response(body, { status: 200, headers: { 'Content-Length': '5000000', 'X-Bz-File-Id': 'file-id' } });
  });
  await assert.rejects(() => b2DownloadVideoRange(name, 6000000, 6000001), (e) => e.status === 416);
  assert.equal(cancelled, true);
});

test('B2 응답 주소에 사용자 정보가 섞이면 자격 증명을 보내지 않는다', async () => {
  configured();
  let calls = 0;
  const address = 'https://' + 'u:' + 'p@' + 'api001.backblazeb2.com';
  mockFetch(() => { calls++; return auth(address); });
  await assert.rejects(() => b2UploadVideo(name, Buffer.from('x')), /주소/);
  assert.equal(calls, 1);
});
