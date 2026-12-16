import { createHash } from "node:crypto";

const MAX_PART = 3.5 * 1024 * 1024;
const TIMEOUT_MS = 23000;
const FILE_NAME = /^videos\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.mp4$/i;
const AUTH_URL = "https://api.backblazeb2.com/b2api/v4/b2_authorize_account";
let cachedAuth;
const responseSignals = new WeakMap();

function abortError(signal, label) {
  const error = new Error(`${label} ${signal.reason?.name === "TimeoutError" ? "시간 초과" : "중단"}`);
  error.code = "B2_ABORT";
  return error;
}

async function waitForSignal(signal, label, work) {
  if (signal.aborted) throw abortError(signal, label);
  let onAbort;
  const aborted = new Promise((_, reject) => {
    onAbort = () => reject(abortError(signal, label));
    signal.addEventListener("abort", onAbort, { once: true });
  });
  try {
    if (signal.aborted) throw abortError(signal, label);
    return await Promise.race([work(), aborted]);
  } finally {
    signal.removeEventListener("abort", onAbort);
  }
}

export function b2Config() {
  const names = ["B2_KEY_ID", "B2_APPLICATION_KEY", "B2_BUCKET_ID", "B2_BUCKET_NAME"];
  const values = names.map((name) => process.env[name] || "");
  if (values.every((value) => !value)) return null;
  if (values.some((value) => !value)) throw new Error(`B2 설정이 불완전합니다: ${names.filter((_, i) => !values[i]).join(", ")}`);
  return Object.fromEntries(names.map((name, i) => [name, values[i]]));
}

function validName(name) {
  if (typeof name !== "string" || !FILE_NAME.test(name)) throw new Error("B2 영상 파일 이름이 올바르지 않습니다.");
  return name;
}

function validUrl(raw) {
  let url;
  try { url = new URL(raw); } catch { throw new Error("B2 서버 주소가 올바르지 않습니다."); }
  const host = url.hostname.toLowerCase();
  if (url.protocol !== "https:" || !url.href.startsWith(`https://${url.host}/`) || url.port ||
      !(host === "backblazeb2.com" || host.endsWith(".backblazeb2.com") || host === "backblaze.com" || host.endsWith(".backblaze.com"))) {
    throw new Error("B2 서버 주소가 올바르지 않습니다.");
  }
  return url;
}

function endpoint(base, path) {
  const url = validUrl(base);
  if (url.pathname !== "/" || url.search || url.hash) throw new Error("B2 기본 주소가 올바르지 않습니다.");
  return validUrl(new URL(path, url).href).href;
}

async function request(url, init, label, externalSignal) {
  const target = validUrl(url);
  const signal = externalSignal ? AbortSignal.any([AbortSignal.timeout(TIMEOUT_MS), externalSignal]) : AbortSignal.timeout(TIMEOUT_MS);
  try {
    const response = await waitForSignal(signal, label, () => fetch(target, { ...init, redirect: "error", signal }));
    if (!response.ok) {
      const error = new Error(`${label} 실패 (${response.status})`);
      error.status = response.status;
      throw error;
    }
    responseSignals.set(response, signal);
    return response;
  } catch (error) {
    if (error?.code === "B2_ABORT") throw error;
    if (signal.aborted) throw abortError(signal, label);
    if (error?.message?.startsWith(`${label} 실패`)) throw error;
    throw new Error(`${label} 연결 실패`);
  }
}

async function json(url, init, label, signal) {
  const response = await request(url, init, label, signal);
  const requestSignal = responseSignals.get(response);
  try { return await waitForSignal(requestSignal, label, () => response.json()); }
  catch (error) {
    if (error?.code === "B2_ABORT") throw error;
    if (requestSignal.aborted) throw abortError(requestSignal, label);
    throw new Error(`${label} 응답 형식 오류`);
  }
}

async function authorize(config, refresh = false, signal) {
  const cacheKey = `${config.B2_KEY_ID}\0${config.B2_APPLICATION_KEY}\0${config.B2_BUCKET_ID}\0${config.B2_BUCKET_NAME}`;
  if (!refresh && cachedAuth?.key === cacheKey && cachedAuth.fetch === fetch && cachedAuth.until > Date.now()) return cachedAuth.value;
  const basic = Buffer.from(`${config.B2_KEY_ID}:${config.B2_APPLICATION_KEY}`).toString("base64");
  const data = await json(AUTH_URL, { headers: { Authorization: `Basic ${basic}` } }, "B2 인증", signal);
  const storage = data?.apiInfo?.storageApi;
  if (typeof data?.authorizationToken !== "string" || !data.authorizationToken || typeof data.accountId !== "string" || !data.accountId || !storage) throw new Error("B2 인증 응답 형식 오류");
  const value = {
    token: data.authorizationToken,
    accountId: data.accountId,
    apiUrl: endpoint(storage.apiUrl, "/"),
    downloadUrl: endpoint(storage.downloadUrl, "/"),
  };
  cachedAuth = { key: cacheKey, fetch, until: Date.now() + 23 * 60 * 60 * 1000, value };
  return value;
}

async function withAuth(config, work, signal) {
  let auth = await authorize(config, false, signal);
  try { return await work(auth); }
  catch (error) {
    if (error?.status !== 401) throw error;
    cachedAuth = undefined;
    auth = await authorize(config, true, signal);
    return work(auth);
  }
}

function requireConfig() {
  const config = b2Config();
  if (!config) throw new Error("B2가 설정되지 않았습니다.");
  return config;
}

function apiUrl(auth, operation, params) {
  const url = new URL(endpoint(auth.apiUrl, `/b2api/v4/${operation}`));
  for (const [key, value] of Object.entries(params || {})) url.searchParams.set(key, value);
  return url.href;
}

export async function b2UploadVideo(name, body) {
  validName(name);
  if (!(body instanceof Uint8Array)) throw new Error("B2 업로드 본문이 올바르지 않습니다.");
  const config = requireConfig();
  return withAuth(config, async (auth) => {
    const buckets = await json(apiUrl(auth, "b2_list_buckets"), {
      method: "POST",
      headers: { Authorization: auth.token, "Content-Type": "application/json" },
      body: JSON.stringify({ accountId: auth.accountId, bucketId: config.B2_BUCKET_ID }),
    }, "B2 버킷 조회");
    const bucket = Array.isArray(buckets?.buckets) && buckets.buckets.length === 1 ? buckets.buckets[0] : null;
    if (bucket?.bucketId !== config.B2_BUCKET_ID || bucket?.bucketName !== config.B2_BUCKET_NAME || bucket?.bucketType !== "allPrivate") {
      throw new Error("B2 버킷은 allPrivate이어야 합니다.");
    }
    const upload = await json(apiUrl(auth, "b2_get_upload_url", { bucketId: config.B2_BUCKET_ID }),
      { headers: { Authorization: auth.token } }, "B2 업로드 주소 조회");
    if (typeof upload?.authorizationToken !== "string" || !upload.authorizationToken) throw new Error("B2 업로드 주소 응답 형식 오류");
    const uploadUrl = validUrl(upload.uploadUrl).href;
    const data = await json(uploadUrl, {
      method: "POST",
      headers: {
        Authorization: upload.authorizationToken,
        "X-Bz-File-Name": name.split("/").map(encodeURIComponent).join("/"),
        "Content-Type": "video/mp4",
        "Content-Length": String(body.byteLength),
        "X-Bz-Content-Sha1": createHash("sha1").update(body).digest("hex"),
      },
      body,
    }, "B2 영상 업로드");
    if (data?.fileName !== name || typeof data?.fileId !== "string") throw new Error("B2 업로드 응답 형식 오류");
    return { fileId: data.fileId, fileName: data.fileName };
  });
}

function contentLength(response, allowLarge = false) {
  const length = response.headers.get("content-length");
  if (length == null || !/^\d+$/.test(length) || !Number.isSafeInteger(Number(length)) || (!allowLarge && Number(length) > MAX_PART)) {
    throw new Error("B2 다운로드 크기 오류");
  }
  return Number(length);
}

async function boundedBody(response, expected) {
  if (contentLength(response) !== expected) throw new Error("B2 다운로드 크기 오류");
  if (!response.body?.getReader) throw new Error("B2 다운로드 본문 오류");
  const reader = response.body.getReader();
  const signal = responseSignals.get(response);
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await waitForSignal(signal, "B2 영상 다운로드", () => reader.read());
      if (done) break;
      size += value.byteLength;
      if (size > expected || size > MAX_PART) throw new Error("B2 다운로드 크기 오류");
      chunks.push(value);
    }
  } catch (error) {
    reader.cancel().catch(() => {});
    if (signal.aborted) throw abortError(signal, "B2 영상 다운로드");
    if (error?.code === "B2_ABORT" || error?.message === "B2 다운로드 크기 오류") throw error;
    throw new Error("B2 다운로드 본문 오류");
  }
  if (size !== expected) throw new Error("B2 다운로드 크기 오류");
  return Buffer.concat(chunks, size);
}

export async function b2DownloadVideoRange(name, start, end, { signal } = {}) {
  validName(name);
  if (signal != null && !(signal instanceof AbortSignal)) throw new Error("B2 중단 신호가 올바르지 않습니다.");
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || end - start + 1 > MAX_PART) {
    throw new Error("B2 다운로드 범위가 올바르지 않습니다.");
  }
  const config = requireConfig();
  return withAuth(config, async (auth) => {
    const url = endpoint(auth.downloadUrl, `/file/${encodeURIComponent(config.B2_BUCKET_NAME)}/${name.split("/").map(encodeURIComponent).join("/")}`);
    const response = await request(url, { headers: { Authorization: auth.token, Range: `bytes=${start}-${end}` } }, "B2 영상 다운로드", signal);
    try {
      const fileId = response.headers.get("x-bz-file-id");
      if (!fileId?.trim()) throw new Error("B2 다운로드 파일 ID 응답 오류");
      if (response.status === 200) {
        if (response.headers.has("content-range")) throw new Error("B2 다운로드 범위 응답 오류");
        const total = contentLength(response, true);
        if (start >= total) {
          const error = new Error("B2 다운로드 범위 초과");
          error.status = 416;
          throw error;
        }
        if (total > MAX_PART) throw new Error("B2 다운로드 크기 오류");
        const full = await boundedBody(response, total);
        const last = Math.min(end, total - 1);
        return { body: full.subarray(start, last + 1), total, start, end: last, fileId };
      }
      if (response.status !== 206) throw new Error("B2 다운로드 범위 응답 오류");
      const match = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get("content-range") || "");
      if (!match) throw new Error("B2 다운로드 범위 응답 오류");
      const [, gotStart, gotEnd, gotTotal] = match.map(Number);
      if (!Number.isSafeInteger(gotStart) || !Number.isSafeInteger(gotEnd) || !Number.isSafeInteger(gotTotal) ||
          gotStart !== start || gotEnd !== Math.min(end, gotTotal - 1) || gotEnd < gotStart) throw new Error("B2 다운로드 범위 응답 오류");
      const body = await boundedBody(response, gotEnd - gotStart + 1);
      return { body, total: gotTotal, start: gotStart, end: gotEnd, fileId };
    } catch (error) {
      // 서버가 Range를 무시한 큰 응답도 조기에 끊어 불필요한 전송을 막는다.
      response.body?.cancel().catch(() => {});
      throw error;
    }
  }, signal);
}

async function deleteVersions(name, keepFileId) {
  validName(name);
  const config = requireConfig();
  return withAuth(config, async (auth) => {
    const versions = [];
    let nextFileName = name;
    let nextFileId;
    do {
      const params = { bucketId: config.B2_BUCKET_ID, prefix: name, startFileName: nextFileName, maxFileCount: "1000" };
      if (nextFileId) params.startFileId = nextFileId;
      const page = await json(apiUrl(auth, "b2_list_file_versions", params), { headers: { Authorization: auth.token } }, "B2 버전 조회");
      if (!Array.isArray(page?.files)) throw new Error("B2 버전 조회 응답 형식 오류");
      for (const file of page.files) {
        if (file?.fileName === name) {
          if (typeof file.fileId !== "string" || !file.fileId) throw new Error("B2 버전 조회 응답 형식 오류");
          versions.push(file.fileId);
        }
      }
      if (page.nextFileName == null) break;
      if (page.nextFileName !== name) break;
      if (typeof page.nextFileId !== "string" || !page.nextFileId || (nextFileName === page.nextFileName && nextFileId === page.nextFileId)) {
        throw new Error("B2 버전 조회 페이지 오류");
      }
      nextFileName = page.nextFileName;
      nextFileId = page.nextFileId;
    } while (true);
    if (keepFileId != null && !versions.includes(keepFileId)) throw new Error("B2 보관할 영상 버전을 찾지 못했습니다.");
    let deleted = 0;
    for (const fileId of versions) {
      if (fileId === keepFileId) continue;
      await json(apiUrl(auth, "b2_delete_file_version"), {
        method: "POST",
        headers: { Authorization: auth.token, "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: name, fileId }),
      }, "B2 버전 삭제");
      deleted++;
    }
    return deleted;
  });
}

export function b2DeleteVideo(name) {
  return deleteVersions(name);
}

export function b2PruneVideo(name, keepFileId) {
  if (typeof keepFileId !== "string" || !keepFileId.trim()) throw new Error("B2 보관할 영상 버전 ID가 올바르지 않습니다.");
  return deleteVersions(name, keepFileId);
}
