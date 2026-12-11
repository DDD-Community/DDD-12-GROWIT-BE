import { GoogleIntegrationError, listOptions } from './google-server.js';
async function getYoutube(resource, access, query) {
    const url = new URL(`https://www.googleapis.com/youtube/v3/${resource}`);
    url.search = new URLSearchParams({ mine: 'true', ...query }).toString();
    const response = await fetch(url, {
        headers: { Authorization: `Bearer ${access}` }, cache: 'no-store', signal: AbortSignal.timeout(15_000),
    });
    const data = await response.json();
    if (response.status === 401)
        throw new GoogleIntegrationError('reauth_required', 'YouTube 계정을 다시 연결해 주세요.', 401);
    if (!response.ok) {
        const reason = data?.error?.errors?.[0]?.reason;
        if (['quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded', 'userRateLimitExceeded'].includes(reason) || response.status === 429) {
            throw new GoogleIntegrationError('quota_exceeded', 'YouTube 조회 한도에 도달했어요. 잠시 뒤 다시 시도해 주세요.', 429);
        }
        throw new GoogleIntegrationError('provider_failed', 'YouTube 목록을 읽을 수 없어요. 잠시 뒤 다시 시도해 주세요.', 502);
    }
    return data;
}
export async function getChannel(access) {
    const data = await getYoutube('channels', access, { part: 'snippet', fields: 'items(id,snippet(title))' });
    const channel = data.items?.[0];
    if (typeof channel?.id !== 'string' || typeof channel.snippet?.title !== 'string') {
        throw new GoogleIntegrationError('missing_channel', '선택한 Google 계정에 YouTube 채널이 없어요.');
    }
    return { id: channel.id, title: channel.snippet.title };
}
export async function listYoutube(access, resource, url) {
    const { limit, cursor } = listOptions(url);
    const data = await getYoutube(resource, access, {
        maxResults: limit, ...(cursor ? { pageToken: cursor } : {}),
        ...(resource === 'playlists'
            ? { part: 'snippet,contentDetails', fields: 'nextPageToken,items(id,snippet(title),contentDetails(itemCount))' }
            : { part: 'snippet', fields: 'nextPageToken,items(snippet(title,resourceId/channelId))' }),
    });
    const items = [];
    for (const item of data.items ?? []) {
        const id = resource === 'playlists' ? item.id : item.snippet?.resourceId?.channelId;
        const title = item.snippet?.title;
        if (typeof id === 'string' && typeof title === 'string') {
            items.push(resource === 'playlists' ? { id, title, itemCount: item.contentDetails?.itemCount ?? 0 } : { id, title });
        }
    }
    return { items, nextCursor: typeof data.nextPageToken === 'string' ? data.nextPageToken : null };
}
