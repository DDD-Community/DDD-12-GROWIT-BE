import { cleanSaju } from "../public/js/saju-match.js";
// 방의 규칙: 카드가 언제 열리는지, 누구 답을 볼 수 있는지, 엔딩 크레딧이 언제 열리는지.
// 화면은 서버가 계산한 결과만 받아요. 볼 수 없는 답은 서버 응답에 아예 넣지 않아요.

// 🟠 카드 10장은 초안이에요. 팀에서 확정하면 여기만 고치면 돼요(화면·크레딧은 이 정의를 그대로 따라가요).
// 앞의 7장은 폰에 이미 있는 데이터(사진첩, 음악 앱, 카톡, 캘린더, 건강 앱, AI 대화, 유튜브·인스타)를 불러와서 답하고,
// 뒤의 3장은 직접 써요. 모든 카드는 "직접 쓰기"만으로도 답할 수 있어요.
//   kind   photo: 사진 고르기 · capture: 다른 앱 화면 캡처 올리기 · ai: 내 AI에 묻고 답 붙여 넣기 · write: 직접 쓰기
//   source 불러올 곳 (화면에 "불러올 곳"으로 보여요)
//   where  "어디서 캡처하나요" 도움말 (앱마다 메뉴 이름이 달라서 대략의 길만 알려 줘요)
//   mask   캡처에 다른 사람 이름이 보일 수 있는 카드 → 가려도 된다는 안내
//   scene  엔딩 크레딧에서 이 카드에 쓰는 픽셀 그림 장면 (public/js/credits.js 의 SCENES)
//   data   홈의 "내 데이터"에서 이 카드에 바로 불러올 수 있는 곳 (public/js/mydata.js 의 SOURCES)
//   prop   파티 방에서 이 카드의 답이 되는 소품 (public/js/party.js). 예비 카드에는 없어요
//   2차    카톡 내보내기 파일(3번)·캘린더 .ics 파일(4번)을 넣어 자동으로 계산하기는 아직 없어요.
export const CARDS = [
  { emoji: "📷", q: "올해의 나를 가장 잘 보여 주는 사진 한 장", credit: "올해의 한 장", data: "photo", prop: "frame", scene: "camera", kind: "photo", source: "사진첩",
    hint: "사진첩에서 한 장 고르고, 왜 이 사진인지 한 줄 적어 주세요.", placeholder: "이 사진을 고른 이유 한 줄", checkYear: true },
  { emoji: "🎵", q: "올해 가장 많이 들은 노래", credit: "가장 많이 들은 노래", data: "music", prop: "turntable", scene: "music", kind: "capture", source: "음악 앱",
    hint: "음악 앱의 연말 결산 화면을 캡처해 올리거나, 노래 제목을 적어 주세요.", placeholder: "노래 제목 · 가수, 그 노래를 듣던 때",
    where: ["멜론: 내 음악 → 마이레코드(연말에는 '연말결산')", "스포티파이: 홈의 'Wrapped'(랩드) 배너", "유튜브 뮤직: 프로필 → '리캡'", "애플 뮤직: '리플레이'", "결산이 없으면 '많이 들은 곡' 목록을 캡처해도 돼요"] },
  { emoji: "🗨️", q: "올해 가장 많이 이야기한 사람", credit: "가장 많이 이야기한 사람", data: "kakao", prop: "cushion", scene: "talk", kind: "capture", source: "카카오톡", mask: true,
    hint: "카톡 채팅 목록 맨 위나, 그 사람과 나눈 대화 한 장면을 캡처해 주세요. 이름만 적어도 돼요.", placeholder: "누구와, 주로 무슨 이야기를 했는지",
    where: ["카카오톡 → 채팅 탭: 맨 위에 있는 방이 요즘 가장 많이 이야기한 사람이에요", "기억에 남는 대화가 있다면 그 장면을 캡처해요", "채팅방 → 오른쪽 위 메뉴 → 사진·동영상에서 같이 찍은 사진을 골라도 좋아요"] },
  { emoji: "🗓️", q: "올해 가장 기다렸던 날", credit: "가장 기다렸던 날", data: "calendar", prop: "calendar", scene: "calendar", kind: "capture", source: "캘린더", mask: true,
    hint: "캘린더에서 그 날이 보이는 화면을 캡처하거나, 날짜와 일정을 적어 주세요.", placeholder: "몇 월 며칠, 무슨 날이었는지",
    where: ["캘린더 앱에서 그 달로 넘겨 가서 월 화면이나 그날 일정을 캡처해요", "구글 캘린더·네이버 캘린더는 돋보기로 '여행', '공연' 같은 말을 찾으면 빨라요", "캘린더를 안 쓰면 사진첩에서 그날 사진을 골라도 돼요"] },
  { emoji: "👟", q: "올해 내 몸이 한 일", credit: "내 몸이 한 일", data: "health", prop: "shoes", scene: "run", kind: "capture", source: "건강 앱·운동 앱",
    hint: "걸음 수나 운동 기록의 올해 요약 화면을 캡처하거나, 숫자를 적어 주세요.", placeholder: "예: 하루 평균 6,800보, 러닝 42번",
    where: ["아이폰 건강 앱: 요약 → 걸음 → 맨 위에서 '년(Y)'을 고르면 올해 평균이 보여요", "삼성 헬스: 걸음 수 → 기간을 '연'으로", "나이키 런 클럽·스트라바·런데이: 활동(기록) 탭 → 올해 합계", "기록이 없어도 괜찮아요. '계단으로 다니기 시작함'처럼 적어 주세요"] },
  { emoji: "🤖", q: "올해 AI에게 가장 많이 물어본 것", credit: "AI에게 가장 많이 물어본 것", data: "ai", prop: "robot", scene: "ai", kind: "ai", source: "AI 대화",
    hint: "AI 그로롱과 이야기하며 올해 AI에게 가장 많이 물어본 걸 찾아봐요. AI를 안 쓴다면 많이 검색한 걸로 골라도 돼요.", placeholder: "AI 그로롱과 찾은 답을 다듬어 주세요",
    aiPrompt: "올해 나와 나눈 대화를 돌아보고, 내가 가장 많이 물어본 주제 3가지를 한 줄씩 알려 줘. 개인정보나 다른 사람 이름은 빼고, 친구들에게 보여 줘도 되는 말로 써 줘." },
  { emoji: "▶️", q: "올해 가장 빠져 있던 것", credit: "가장 빠져 있던 것", data: "watch", prop: "tv", scene: "watch", kind: "capture", source: "유튜브·인스타그램", mask: true,
    hint: "가장 많이 본 채널이나 내가 올린 게시물 화면을 캡처하거나, 직접 적어 주세요.", placeholder: "올해 내가 빠져 있던 것",
    where: ["유튜브: 보관함(나) → 시청 기록, 또는 구독 탭에서 가장 자주 본 채널", "인스타그램: 내 프로필의 올해 게시물, 또는 저장됨", "넷플릭스·웹툰·게임도 좋아요. 시청 기록이나 플레이 시간 화면을 캡처해요"] },
  { emoji: "✍️", q: "작년의 나와 달라진 점 한 가지", credit: "달라진 점", prop: "ornament", scene: "grow", kind: "write", source: "앞 카드에 넣은 내 답",
    hint: "앞 카드에 넣은 답을 다시 보면서, 작년과 달라진 점 하나를 적어 주세요.", placeholder: "예: 혼자서도 잘 놀게 됐다", recall: true },
  { emoji: "💬", q: "이 방 친구들에게 한마디", credit: "친구들에게", prop: "gift", scene: "friends", kind: "write", source: "사진첩(선택)",
    hint: "친구들 엔딩 크레딧에 '친구들이 남긴 한마디'로 들어가요. 같이 찍은 사진을 붙여도 좋아요.", placeholder: "친구들에게 남길 한마디", toFriends: true },
  { emoji: "💌", q: "내년의 나에게 한 줄", credit: "내년의 나에게", prop: "stocking", scene: "letter", kind: "write", source: "",
    hint: "엔딩 크레딧의 마지막 장면이 돼요.", placeholder: "내년의 나에게 건네는 한 줄" },
];
// 바꿔 끼울 수 있는 예비 카드예요. CARDS 의 한 줄과 바꾸면 돼요.
export const SPARE_CARDS = [
  { emoji: "🌱", q: "올해 처음 해 본 일", credit: "처음 해 본 일", scene: "camera", kind: "photo", source: "사진첩", hint: "처음 가 본 곳, 처음 먹어 본 것도 좋아요.", placeholder: "무엇을 처음 해 봤는지" },
  { emoji: "🔁", q: "작아도 꾸준히 한 것", credit: "꾸준히 한 것", scene: "run", kind: "capture", source: "운동 앱·캘린더", hint: "운동 기록이나 캘린더의 반복 일정을 캡처해 주세요.", placeholder: "예: 주 3회 러닝" },
  { emoji: "😆", q: "올해 가장 많이 웃은 순간", credit: "가장 많이 웃은 순간", scene: "talk", kind: "photo", source: "사진첩·카톡", hint: "그날 사진이나 대화 한 장면을 올려 주세요.", placeholder: "누구랑, 왜 웃었는지" },
  { emoji: "🙏", q: "올해 가장 고마운 사람", credit: "고마운 사람", scene: "friends", kind: "capture", source: "카카오톡", mask: true, hint: "고마웠던 대화 한 장면을 캡처하거나 이름을 적어 주세요.", placeholder: "누구에게, 무엇이 고마웠는지" },
  { emoji: "💸", q: "올해 돈이나 시간을 가장 잘 쓴 곳", credit: "가장 잘 쓴 곳", scene: "meadow", kind: "capture", source: "배달·쇼핑 주문 내역", hint: "주문 내역 화면을 캡처하거나 직접 적어 주세요.", placeholder: "후회 없는 소비 하나" },
  { emoji: "⛰️", q: "힘들었지만 지나온 일", credit: "지나온 일", scene: "letter", kind: "write", source: "", hint: "지나왔다는 것만으로 충분해요. 자세히 안 적어도 돼요.", placeholder: "지나온 일 한 줄" },
];
export const CARD_COUNT = CARDS.length;
// 엔딩 크레딧은 카드 5장부터 열려요. 더 채울수록 크레딧이 길어지고, 10장을 다 채우면 "완성판"이에요
export const CREDIT_MIN = 5;
export const CADENCE = { day: 86400e3, "3h": 3 * 3600e3, all: 0 };
export const CADENCE_LABEL = { day: "하루에 한 장", "3h": "3시간마다 한 장", all: "한 번에 모두" };
export const MAX_MEMBERS = 12;
export const LOOKS = 32; // 고를 수 있는 캐릭터 수 (public/js/pixel.js 의 BUDDIES: 친구 5 · 픽셀 그로롱 · 성격 그로롱 16 · 그로롱 가족 10)
export const lookOf = (v) => (Number.isInteger(v) && v >= 0 && v < LOOKS ? v : 0);
export const HATS = 4; // 파티 소품: 없음 · 산타 모자 · 목도리 · 고깔모자
export const hatOf = (v) => (Number.isInteger(v) && v >= 0 && v < HATS ? v : 0);

const t = (iso) => Date.parse(iso);
const key = (i, m) => `${i}:${m}`;

// 카드 사이 간격. 모임 시간이 있으면 마지막 카드가 모임 1시간 전까지 열리도록 줄여요.
// 방장이 중간에 주기를 바꾸면 room.base = { at, opened, times } 가 생겨요:
//   그때 이미 열린 카드(opened 장)는 그대로 열려 있고, 나머지는 바꾼 시각(at)부터 새 주기로 한 장씩 열려요.
export function period(room) {
  let p = CADENCE[room.cadence] ?? 0;
  if (room.meetAt && p) {
    const b = room.base;
    const from = b ? t(b.at) : t(room.createdAt);
    const steps = b ? CARD_COUNT - b.opened : CARD_COUNT - 1;
    const fit = steps > 0 ? Math.floor((t(room.meetAt) - from - 3600e3) / steps) : p;
    p = Math.max(0, Math.min(p, fit));
  }
  return p;
}
// 카드가 열리는(뽑히는) 순서: 데이터를 불러올 수 있는 카드 먼저 — AI 대화 · 카톡 · 사진첩 · 캘린더,
// 그다음 음악 · 운동 · 유튜브, 마지막에 직접 쓰는 카드. CARDS 의 번호(i)는 답 저장 열쇠라 그대로 두고, 여는 순서(slot)만 따로 정해요.
export const FIRST_DATA = ["ai", "kakao", "photo", "calendar"];
const DATA_ORDER = [...FIRST_DATA, "music", "health", "watch"];
export const ORDER = [
  ...DATA_ORDER.map((k) => CARDS.findIndex((c) => c.data === k)).filter((i) => i >= 0),
  ...CARDS.map((_, i) => i).filter((i) => !DATA_ORDER.includes(CARDS[i].data)),
];
export const SLOT = CARDS.map((_, i) => ORDER.indexOf(i));
export function openAt(room, i) {
  const s = SLOT[i], b = room.base;
  if (!b) return t(room.createdAt) + s * period(room);
  if (s < b.opened) return t((b.times && b.times[s]) || b.at);
  return t(b.at) + (s - b.opened + 1) * period(room);
}
// 방 설정을 바꿀 때: 지금 열린 카드는 그대로 두고, 나머지 일정의 기준을 지금으로 옮겨요 (times 는 여는 순서대로)
export function rebase(room, next, now) {
  let opened = 0;
  while (opened < CARD_COUNT && isOpen(room, ORDER[opened], now)) opened++;
  const times = Array.from({ length: opened }, (_, k) => new Date(openAt(room, ORDER[k])).toISOString());
  return { ...room, ...next, base: { at: new Date(now).toISOString(), opened, times } };
}
export const isOpen = (room, i, now) => now >= openAt(room, i);
export const meetPassed = (room, now) => !!room.meetAt && now >= t(room.meetAt);

export const answeredBy = (answers, i, memberIds) => memberIds.filter((m) => answers[key(i, m)]);
export const doneCount = (answers, m) => CARDS.reduce((n, _, i) => n + (answers[key(i, m)] ? 1 : 0), 0);

// 카드가 공개됐는지
//  - 모임 시간이 있는 방: 모임 시간 전에는 누구도 남의 답을 못 봐요(모두 답해도 · 방장이 열어도). 모임 시간이 되면 한꺼번에 열려요.
//  - 모임 시간이 없는 방: 모두(2명 이상) 답했거나, 방장이 먼저 열었으면 열려요.
export function cardRevealed(room, memberIds, answers, rev, i, now) {
  if (room.meetAt) return meetPassed(room, now);
  if (rev && rev[i]) return true;
  return memberIds.length >= 2 && memberIds.every((m) => answers[key(i, m)]);
}
// 그 카드의 다른 사람 답을 볼 수 있는지: 공개됐고, 나도 답했어야 해요(모임 시간이 지나면 그냥 봐요)
export function canSeeCard(room, memberIds, answers, rev, i, viewer, now) {
  if (!cardRevealed(room, memberIds, answers, rev, i, now)) return false;
  return !!answers[key(i, viewer)] || meetPassed(room, now);
}

// 한 사람의 엔딩 크레딧이 열렸는지
export function creditsState(room, answers, m, now) {
  const n = doneCount(answers, m);
  if (room.meetAt) {
    if (!meetPassed(room, now)) return { available: false, reason: "meet", count: n };
    return n ? { available: true, count: n, full: n >= CARD_COUNT } : { available: false, reason: "empty", count: 0 };
  }
  return n >= CREDIT_MIN ? { available: true, count: n, full: n >= CARD_COUNT } : { available: false, reason: "cards", count: n, left: CREDIT_MIN - n };
}
// viewer 가 target 의 크레딧을 볼 수 있는지. 모임 시간이 없는 방은 내 크레딧도 열려야 친구 것을 봐요.
export function canViewCredits(room, answers, viewer, target, now) {
  if (!creditsState(room, answers, target, now).available) return false;
  if (viewer === target || room.meetAt) return true;
  return creditsState(room, answers, viewer, now).available;
}

export function canSeePhoto(room, memberIds, answers, rev, i, owner, viewer, now) {
  const a = answers[key(i, owner)];
  if (!a || !a.photo) return false;
  if (owner === viewer) return true;
  if (a.private) return false;
  // 파티 방이 모두에게 열렸으면(모두 완성·모임 시간) 방에 건 사진은 볼 수 있어요
  const st = partyState(room, memberIds, answers, now);
  if ((st.reason === "meet" || (st.reason === "all" && !room.meetAt)) && !a.noParty) return true;
  return canSeeCard(room, memberIds, answers, rev, i, viewer, now) || canViewCredits(room, answers, viewer, owner, now);
}

/* ---------- 파티 방 ---------- */
// 열리는 조건: 방장이 열었거나, 모임 시간이 됐거나, 모두가 10장을 다 채웠거나
export function partyState(room, memberIds, answers, now) {
  const total = memberIds.length;
  const done = memberIds.filter((m) => doneCount(answers, m) >= CARD_COUNT).length;
  const reason = room.partyOpen ? "host" : meetPassed(room, now) ? "meet" : total >= 1 && done === total ? "all" : "";
  return { open: !!reason, reason, done, total };
}
// 회고 답 → 방의 소품 목록 (viewer 가 볼 수 있는 것만)
//  - "나만 보기"(private)와 "파티 방에 안 걸기"(noParty) 답은 빼요.
//  - 방장이 일찍 연 방에서는, 아직 공개되지 않은 카드의 남의 답은 빼요(내가 답해야 본다는 규칙 유지).
//  - 내년의 나에게(양말)는 타임캡슐이라 내용을 보내지 않아요. 친구들에게 한마디(선물)는 내가 쓴 건 내 방에 안 놓여요.
export function partyProps({ room, members, answers, rev }, viewer, now) {
  const list = joined(members), ids = list.map((m) => m.id);
  const st = partyState(room, ids, answers, now);
  const free = st.reason === "meet" || (st.reason === "all" && !room.meetAt); // 모임 시간이 있는 방은 그 전에 남의 답을 소품으로도 안 보여 줘요
  const out = [];
  CARDS.forEach((c, i) => {
    if (!c.prop) return;
    for (const m of list) {
      const a = answers[key(i, m.id)];
      if (!a || a.private || a.noParty) continue;
      if (!free && m.id !== viewer && !canSeeCard(room, ids, answers, rev, i, viewer, now)) continue;
      if (c.prop === "gift" && m.id === viewer) continue;
      if (c.prop === "stocking") { out.push({ prop: c.prop, card: i, title: c.credit, emoji: c.emoji, owner: m.id, name: m.name, locked: true }); continue; }
      const q = altOf(a) || c;
      out.push({ prop: c.prop, card: i, title: q.credit, emoji: q.emoji, owner: m.id, name: m.name, text: a.text || "", photo: !!a.photo });
    }
  });
  return out;
}

const joined = (members) => Object.values(members).sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)));
// 바꾼 질문(예비 카드)으로 답했으면 그 질문을 같이 보내요
export const altOf = (a) => (a && Number.isInteger(a.alt) && SPARE_CARDS[a.alt] ? SPARE_CARDS[a.alt] : null);
const altInfo = (a) => { const x = altOf(a); return x ? { alt: a.alt, altQ: `${x.emoji} ${x.q}` } : {}; };
const pub = (a) => (a.private ? { private: true } : { text: a.text || "", photo: !!a.photo, ai: !!a.ai, ...altInfo(a) });

// 화면에 보낼 방 상태 (viewer 기준)
export function roomView({ room, members, answers, rev, proud }, viewer, now) {
  const list = joined(members);
  const ids = list.map((m) => m.id);
  const name = (id) => (members[id] && members[id].name) || "떠난 친구";
  const cards = CARDS.map((c, i) => {
    const open = isOpen(room, i, now);
    const by = answeredBy(answers, i, ids);
    const revealed = open && cardRevealed(room, ids, answers, rev, i, now);
    const see = open && canSeeCard(room, ids, answers, rev, i, viewer, now);
    const mine = answers[key(i, viewer)];
    return {
      i, emoji: c.emoji, q: c.q, hint: c.hint, credit: c.credit, scene: c.scene || "meadow", kind: c.kind, source: c.source || "", placeholder: c.placeholder || "",
      where: c.where || null, mask: !!c.mask, data: c.data || "", aiPrompt: c.aiPrompt || "", checkYear: !!c.checkYear, recall: !!c.recall, toFriends: !!c.toFriends,
      openAt: new Date(openAt(room, i)).toISOString(), open, revealed, forced: !!(rev && rev[i]), slot: SLOT[i], no: SLOT[i] + 1, first: FIRST_DATA.includes(c.data),
      answeredBy: by,
      mine: mine ? { text: mine.text || "", photo: !!mine.photo, ai: !!mine.ai, private: !!mine.private, onlyMe: !!mine.onlyMe, noParty: !!mine.noParty, ...altInfo(mine) } : null,
      answers: see ? by.filter((m) => m !== viewer).map((m) => ({ id: m, name: name(m), ...pub(answers[key(i, m)]) })) : null,
    };
  });
  return {
    now: new Date(now).toISOString(),
    room: { id: room.id, name: room.name, cadence: room.cadence, cadenceLabel: CADENCE_LABEL[room.cadence], meetAt: room.meetAt || null, createdAt: room.createdAt, hostId: room.hostId, full: ids.length >= MAX_MEMBERS },
    me: { id: viewer, name: name(viewer), isHost: room.hostId === viewer, look: lookOf(members[viewer] && members[viewer].look), hat: hatOf(members[viewer] && members[viewer].hat) },
    party: partyState(room, ids, answers, now),
    members: list.map((m) => ({ id: m.id, name: m.name, look: lookOf(m.look), hat: hatOf(m.hat), vibe: m.vibe || null, saju: cleanSaju(m.saju), status: m.status && m.status.text ? String(m.status.text).slice(0, 40) : "", host: m.id === room.hostId, count: doneCount(answers, m.id), proud: !!(proud && proud[m.id]) })),
    cards,
    credits: list.map((m) => ({ id: m.id, name: m.name, ...creditsState(room, answers, m.id, now), canView: canViewCredits(room, answers, viewer, m.id, now) })),
    spares: SPARE_CARDS.map((c, i) => ({ i, emoji: c.emoji, q: c.q, hint: c.hint, kind: c.kind, placeholder: c.placeholder, credit: c.credit, scene: c.scene || "meadow" })),
  };
}

// 한 사람의 엔딩 크레딧 대본. canViewCredits 를 먼저 확인하고 불러요.
// 친구들의 한마디(toFriends 카드)는 보는 사람(viewer)이 그 카드를 볼 수 있을 때만 넣어요. 공개 전에는 내 한마디만 보여요
export function creditsScript({ room, members, answers, rev }, target, viewer = target, now = Date.now()) {
  const list = joined(members);
  const items = CARDS.map((c, i) => ({ i, c, toFriends: !!c.toFriends, a: answers[key(i, target)] }))
    .filter((x) => x.a && !x.a.private && !x.toFriends)
    .map((x) => { const c = altOf(x.a) || x.c; return { i: x.i, title: c.credit, scene: c.scene || "meadow", text: x.a.text || "", photo: !!x.a.photo }; });
  const fi = CARDS.findIndex((c) => c.toFriends);
  const seeNotes = fi >= 0 && canSeeCard(room, list.map((m) => m.id), answers, rev || {}, fi, viewer, now);
  const notes = list.filter((m) => m.id !== target && (seeNotes || m.id === viewer)).map((m) => ({ from: m.name, a: answers[key(fi, m.id)] }))
    .filter((x) => x.a && !x.a.private && x.a.text).map((x) => ({ from: x.from, text: x.a.text }));
  return { roomName: room.name, name: (members[target] || {}).name || "", items, notes, cast: list.map((m) => m.name), looks: list.map((m) => lookOf(m.look)), me: Math.max(0, list.findIndex((m) => m.id === target)), year: 2026 };
}
