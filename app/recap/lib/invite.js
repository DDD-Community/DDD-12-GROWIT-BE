// 방 초대 링크(/r/<방>)의 미리보기: 카톡 · 아이메시지 같은 미리보기 봇에게만 방마다 다른 제목과 초대장 그림을 보여 줘요.
// 사람은 지금처럼 index.html 을 그대로 받아요(vercel.json 에서 user-agent 로 나눠요. 아래 BOT_UA 와 같은 목록이에요).
import { inviteMeta } from "../public/js/invite-text.js";

// 미리보기 봇 user-agent. 대소문자를 그대로 맞춰요(카톡 앱 안 브라우저 "KAKAOTALK" 은 사람이라 빼요)
export const BOT_UA = /(kakaotalk-scrap|facebookexternalhit|Facebot|Twitterbot|Slackbot|Discordbot|TelegramBot|WhatsApp|LinkedInBot|Yeti|Daumoa|Googlebot|Applebot|bingbot|Pinterestbot|SkypeUriPreview|redditbot|Iframely|Embedly)/;
export const OG_W = 1200, OG_H = 630;
export const FALLBACK_IMG = "/img/letter/envelope-growit.png"; // 방장이 아직 초대장을 안 올렸을 때(720×450)
export const MAX_INVITE = 400_000; // data URL 글자 수(JPEG 1200×630 은 보통 15만 자 안쪽)
export const INVITE_RE = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** 들어온 주소 → https://호스트 (localhost 만 http). 이상하면 null */
export function originOf(req) {
  const host = String((req.headers && (req.headers["x-forwarded-host"] || req.headers.host)) || "");
  if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) return null;
  return `${/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? "http" : "https"}://${host}`;
}

/** 방 → 미리보기 태그 값 */
export function ogFor(origin, room, hostName) {
  const { title, description } = inviteMeta({ name: room && room.name, host: hostName, meetAt: room && room.meetAt });
  const has = !!(room && room.inviteV);
  return {
    title, description,
    url: `${origin}/r/${room ? room.id : ""}`,
    image: has ? `${origin}/api/room?id=${encodeURIComponent(room.id)}&invite=${room.inviteV}` : origin + FALLBACK_IMG,
    w: has ? OG_W : 720, h: has ? OG_H : 450,
  };
}

/** index.html 의 제목 · 미리보기 태그를 방에 맞게 바꿔요. html 이 없으면 태그만 있는 작은 문서 */
export function injectOg(html, og) {
  const tags = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="그로잇 회고 방">`,
    `<meta property="og:title" content="${esc(og.title)}">`,
    `<meta property="og:description" content="${esc(og.description)}">`,
    `<meta property="og:url" content="${esc(og.url)}">`,
    `<meta property="og:image" content="${esc(og.image)}">`,
    `<meta property="og:image:width" content="${og.w}">`,
    `<meta property="og:image:height" content="${og.h}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join("\n  ");
  if (!html || !/<\/head>/i.test(html)) {
    return `<!doctype html>\n<html lang="ko">\n<head>\n  <meta charset="utf-8">\n  <title>${esc(og.title)}</title>\n  ${tags}\n</head>\n<body><a href="${esc(og.url)}">${esc(og.title)}</a></body>\n</html>\n`;
  }
  return html
    .replace(/\s*<meta\s+(property|name)="(og:[a-z:_]+|twitter:[a-z:_]+)"[^>]*>/gi, "")
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(og.title)}</title>`)
    .replace(/<\/head>/i, `  ${tags}\n</head>`);
}
