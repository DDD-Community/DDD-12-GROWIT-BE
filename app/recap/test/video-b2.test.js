import test from 'node:test';
import assert from 'node:assert/strict';
import { pipePart, CHUNK } from '../lib/video.js';

const id = '12345678-1234-1234-1234-123456789abc';
const json = (v, status = 200) => new Response(JSON.stringify(v), { status });
const result = () => ({ headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(body) { this.body = body; } });

test('영상 조각은 B2에서 범위만 받고 영상 서버로 우회하지 않는다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  const requests = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input); requests.push({ url, init });
    if (url === `https://video.test/api/v1/videos/${id}`) return json({ stage: 'ready', b2FileId: 'file-id' });
    if (url.includes('b2_authorize_account')) return json({ accountId: 'account', authorizationToken: 'token', apiInfo: { storageApi: { apiUrl: 'https://api001.backblazeb2.com', downloadUrl: 'https://f001.backblazeb2.com' } } });
    if (url.includes(`/file/bucket/videos/${id}.mp4`)) return new Response('tail', { status: 206, headers: { 'Content-Range': `bytes ${CHUNK}-${CHUNK + 3}/${CHUNK + 4}`, 'Content-Length': '4', 'X-Bz-File-Id': 'file-id' } });
    throw new Error('unexpected upstream');
  };
  try {
    const res = result();
    await pipePart(res, id, 1);
    assert.equal(res.statusCode, 200, JSON.stringify(requests.map((r) => r.url)));
    assert.equal(res.body.toString(), 'tail');
    assert.equal(res.headers['X-Total'], String(CHUNK + 4));
    assert.equal(requests[2].init.headers.Range, `bytes=${CHUNK}-${CHUNK * 2 - 1}`);
    assert.equal(requests.length, 4);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});

test('B2에 영상이 없으면 기존 터널로 대체하지 않는다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  let count = 0;
  globalThis.fetch = async (input) => {
    count++;
    if (String(input) === `https://video.test/api/v1/videos/${id}`) return json({ stage: 'ready', b2FileId: 'file-id' });
    if (String(input).includes('b2_authorize_account')) return json({ accountId: 'account', authorizationToken: 'token', apiInfo: { storageApi: { apiUrl: 'https://api001.backblazeb2.com', downloadUrl: 'https://f001.backblazeb2.com' } } });
    return json({ code: 'not_found' }, 404);
  };
  try {
    const res = result();
    await pipePart(res, id, 0);
    assert.equal(res.statusCode, 404);
    assert.equal(count, 3);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});

test('영상이 다시 만들어지는 동안 이전 B2 객체를 전송하지 않는다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  const requests = [];
  globalThis.fetch = async (input) => { requests.push(String(input)); return json({ stage: 'rendering' }); };
  try {
    const res = result();
    await pipePart(res, id, 0);
    assert.equal(res.statusCode, 503);
    assert.deepEqual(requests, [`https://video.test/api/v1/videos/${id}`]);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});

test('조각을 읽는 동안 장면 재생성이 시작되면 이전 영상을 내보내지 않는다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  let states = 0;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url === `https://video.test/api/v1/videos/${id}`) return json(++states === 1 ? { stage: 'ready', b2FileId: 'old' } : { stage: 'drawing' });
    if (url.includes('b2_authorize_account')) return json({ accountId: 'account', authorizationToken: 'token', apiInfo: { storageApi: { apiUrl: 'https://api001.backblazeb2.com', downloadUrl: 'https://f001.backblazeb2.com' } } });
    if (url.includes('/file/')) return new Response('old', { status: 200, headers: { 'Content-Length': '3', 'X-Bz-File-Id': 'old' } });
    throw new Error('unexpected request');
  };
  try {
    const res = result();
    await pipePart(res, id, 0);
    assert.equal(res.statusCode, 503);
    assert.equal(states, 2);
    assert.doesNotMatch(String(res.body), /old/);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});

test('B2 객체 버전이 완료된 버전과 다르면 전송하지 않는다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url === `https://video.test/api/v1/videos/${id}`) return json({ stage: 'ready', b2FileId: 'expected' });
    if (url.includes('b2_authorize_account')) return json({ accountId: 'account', authorizationToken: 'token', apiInfo: { storageApi: { apiUrl: 'https://api001.backblazeb2.com', downloadUrl: 'https://f001.backblazeb2.com' } } });
    if (url.includes('/file/')) return new Response('old', { status: 200, headers: { 'Content-Length': '3', 'X-Bz-File-Id': 'other' } });
    throw new Error('unexpected request');
  };
  try {
    const res = result();
    await pipePart(res, id, 0);
    assert.equal(res.statusCode, 503);
    assert.doesNotMatch(String(res.body), /old/);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});

test('조각 요청 전체 제한 시간이 끝나면 B2 인증 요청을 중단한다', async () => {
  const originalFetch = globalThis.fetch;
  const keys = ['B2_KEY_ID', 'B2_APPLICATION_KEY', 'B2_BUCKET_ID', 'B2_BUCKET_NAME', 'VIDEO_API_BASE', 'VIDEO_API_AUTH'];
  const previous = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  Object.assign(process.env, { B2_KEY_ID: 'key', B2_APPLICATION_KEY: 'secret', B2_BUCKET_ID: 'id', B2_BUCKET_NAME: 'bucket', VIDEO_API_BASE: 'https://video.test', VIDEO_API_AUTH: 'u:p' });
  let aborted = false;
  // 실제 네트워크 요청처럼 이벤트 루프를 유지한다. AbortSignal.timeout의 타이머는 unref 상태다.
  const keepAlive = setTimeout(() => {}, 2000);
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url === `https://video.test/api/v1/videos/${id}`) return json({ stage: 'ready', b2FileId: 'file-id' });
    if (url.includes('b2_authorize_account')) return new Promise((resolve, reject) => {
      init.signal.addEventListener('abort', () => { aborted = true; reject(new DOMException('aborted', 'AbortError')); }, { once: true });
    });
    throw new Error('unexpected request');
  };
  try {
    const res = result();
    const started = Date.now();
    await pipePart(res, id, 0, '', 100);
    assert.equal(res.statusCode, 503);
    assert.equal(aborted, true);
    assert.ok(Date.now() - started < 1500);
  } finally {
    clearTimeout(keepAlive);
    globalThis.fetch = originalFetch;
    for (const k of keys) previous[k] === undefined ? delete process.env[k] : process.env[k] = previous[k];
  }
});
