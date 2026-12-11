import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
export const googleProviders = {
    youtube: { label: 'YouTube', scope: 'https://www.googleapis.com/auth/youtube.readonly' },
    calendar: { label: 'Google 캘린더', scope: 'https://www.googleapis.com/auth/calendar.events.owned.readonly' },
};
export const integrationPath = (provider) => `/externals/recap/integrations/${provider}`;
export const flowLifetime = 10 * 60;
export class GoogleIntegrationError extends Error {
    code;
    status;
    constructor(code, message, status = 400) {
        super(message);
        this.code = code;
        this.status = status;
    }
}
export function googleConfig(provider, env = process.env) {
    const clientId = env.RECAP_GOOGLE_CLIENT_ID;
    const clientSecret = env.RECAP_GOOGLE_CLIENT_SECRET;
    const key = env.RECAP_INTEGRATION_KEY;
    if (!clientId || !clientSecret || !key || !/^[a-f0-9]{64}$/i.test(key)) return null;
    const origin = env.RECAP_PUBLIC_API_ORIGIN || "https://api.grow-it.me";
    const uri = new URL(`${integrationPath(provider)}/callback`, origin);
    if (uri.protocol !== "https:") return null;
    const site = origin === "https://dev-api.grow-it.me" ? "https://dev.grow-it.me" : "https://grow-it.me";
    return { clientId, clientSecret, uri, site, key: Buffer.from(key, 'hex'), provider, ...googleProviders[provider] };
}
export const randomID = () => randomBytes(32).toString('base64url');
export const hash = (input) => createHash('sha256').update(input).digest('base64url');
export const isID = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value);
export function seal(key, owner, data) {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(Buffer.from(owner));
    const ciphertext = Buffer.concat([cipher.update(JSON.stringify(data), 'utf8'), cipher.final()]);
    return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString('base64url');
}
export function unseal(key, owner, value) {
    const bytes = Buffer.from(value, 'base64url');
    const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0, 12));
    decipher.setAAD(Buffer.from(owner));
    decipher.setAuthTag(bytes.subarray(12, 28));
    return JSON.parse(Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString('utf8'));
}
export function authorizationUrl(config, state, verifier) {
    const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    url.search = new URLSearchParams({
        client_id: config.clientId, redirect_uri: config.uri.href, response_type: 'code', scope: config.scope,
        access_type: 'offline', prompt: 'consent select_account', state,
        code_challenge: hash(verifier), code_challenge_method: 'S256',
    }).toString();
    return url;
}
async function googleTokens(config, params, existingRefresh) {
    const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(15_000),
        body: new URLSearchParams({ client_id: config.clientId, client_secret: config.clientSecret, ...params }),
    });
    const data = await response.json();
    if (data.error === 'invalid_grant')
        throw new GoogleIntegrationError('reauth_required', config.provider === 'youtube' ? 'YouTube 계정을 다시 연결해 주세요.' : 'Google 캘린더를 다시 연결해 주세요.', 401);
    if (!response.ok)
        throw new GoogleIntegrationError('provider_failed', 'Google에서 응답을 받지 못했어요. 잠시 뒤 다시 시도해 주세요.', 502);
    if ((!existingRefresh && typeof data.scope !== 'string') ||
        (typeof data.scope === 'string' && !data.scope.split(/\s+/).includes(config.scope))) {
        throw new GoogleIntegrationError('scope_missing', config.provider === 'youtube' ? 'YouTube 읽기 권한에 동의해 주세요.' : '캘린더 읽기 권한에 동의해 주세요.');
    }
    const refresh = data.refresh_token ?? existingRefresh;
    if (typeof data.access_token !== 'string' || typeof refresh !== 'string' || !Number.isFinite(data.expires_in)) {
        throw new GoogleIntegrationError('incomplete_token', '계정 연결을 저장할 수 없어요. Google에서 다시 연결해 주세요.', 502);
    }
    return { access: data.access_token, refresh, expiresAt: Date.now() + data.expires_in * 1000 };
}
export const exchange = (config, code, verifier) => googleTokens(config, { code, code_verifier: verifier, redirect_uri: config.uri.href, grant_type: 'authorization_code' });
export const refreshTokens = (config, refresh) => googleTokens(config, { refresh_token: refresh, grant_type: 'refresh_token' }, refresh);
export async function revoke(refresh) {
    const response = await fetch('https://oauth2.googleapis.com/revoke', {
        method: 'POST', body: new URLSearchParams({ token: refresh }), signal: AbortSignal.timeout(15_000),
    });
    if (response.ok)
        return;
    if (response.status === 400 && (await response.json().catch(() => null))?.error === 'invalid_token')
        return;
    throw new GoogleIntegrationError('revoke_failed', 'Google 연동을 해제하지 못했어요. 잠시 뒤 다시 시도해 주세요.', 502);
}
export function listOptions(url) {
    const limit = url.searchParams.get('limit') ?? '20';
    const cursor = url.searchParams.get('cursor');
    if (!/^([1-9]|[1-4][0-9]|50)$/.test(limit) || (cursor !== null && (cursor.length > 512 || /[\x00-\x20\x7f]/.test(cursor)))) {
        throw new GoogleIntegrationError('invalid_page', '목록 조회 범위를 확인해 주세요.');
    }
    return { limit, cursor };
}
