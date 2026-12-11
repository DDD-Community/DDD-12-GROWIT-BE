import { GoogleIntegrationError, listOptions } from './google-server.js';
const maxWindow = 366 * 24 * 60 * 60 * 1000;
const timestampPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
function timestamp(value) {
    if (!value || !timestampPattern.test(value))
        return NaN;
    const date = new Date(value);
    const canonical = value.length === 20 ? `${value.slice(0, -1)}.000Z` : value;
    return Number.isFinite(date.getTime()) && date.toISOString() === canonical ? date.getTime() : NaN;
}
export async function listCalendarEvents(access, request) {
    const { limit, cursor } = listOptions(request);
    const from = timestamp(request.searchParams.get('from'));
    const to = timestamp(request.searchParams.get('to'));
    if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from || to - from > maxWindow) {
        throw new GoogleIntegrationError('invalid_range', '캘린더 조회 기간을 확인해 주세요.');
    }
    const url = new URL('https://www.googleapis.com/calendar/v3/calendars/primary/events');
    url.search = new URLSearchParams({
        timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString(),
        singleEvents: 'true', orderBy: 'startTime', showDeleted: 'false', maxResults: limit,
        fields: 'nextPageToken,items(id,status,summary,start(date,dateTime),end(date,dateTime))',
        ...(cursor ? { pageToken: cursor } : {}),
    }).toString();
    const response = await fetch(url, {
        headers: { Authorization: `Bearer ${access}` }, cache: 'no-store', signal: AbortSignal.timeout(15_000),
    });
    if (response.status === 401) {
        throw new GoogleIntegrationError('reauth_required', 'Google 캘린더를 다시 연결해 주세요.', 401);
    }
    const data = await response.json();
    if (!response.ok) {
        const reason = data?.error?.errors?.[0]?.reason;
        if (response.status === 429 || ['quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded', 'userRateLimitExceeded'].includes(reason)) {
            throw new GoogleIntegrationError('quota_exceeded', 'Google 캘린더 조회 한도에 도달했어요. 잠시 뒤 다시 시도해 주세요.', 429);
        }
        if (response.status === 403 && reason === 'insufficientPermissions') {
            throw new GoogleIntegrationError('reauth_required', 'Google 캘린더 읽기 권한을 다시 연결해 주세요.', 401);
        }
        throw new GoogleIntegrationError('provider_failed', 'Google 캘린더 일정을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.', 502);
    }
    const items = [];
    for (const event of data.items ?? []) {
        if (event.status === 'cancelled' || typeof event.id !== 'string')
            continue;
        const title = typeof event.summary === 'string' && event.summary.trim() ? event.summary : '제목 없는 일정';
        const start = event.start?.date;
        const end = event.end?.date;
        if (typeof start === 'string' && typeof end === 'string' && datePattern.test(start) && datePattern.test(end) &&
            timestamp(`${start}T00:00:00Z`) < timestamp(`${end}T00:00:00Z`)) {
            items.push({ id: event.id, title, start, end, allDay: true });
            continue;
        }
        const startTime = event.start?.dateTime;
        const endTime = event.end?.dateTime;
        if (typeof startTime === 'string' && typeof endTime === 'string' &&
            Number.isFinite(Date.parse(startTime)) && Date.parse(endTime) >= Date.parse(startTime)) {
            items.push({ id: event.id, title, start: startTime, end: endTime, allDay: false });
        }
    }
    return { items, nextCursor: typeof data.nextPageToken === 'string' ? data.nextPageToken : null };
}
