// 방 질문(크리스마스 편지): 방을 만든 날부터 하루에 한 통씩 그로롱의 질문 편지가 와요(한국 시간 자정 기준). 방 친구 모두 같은 질문에 각자 답장을 써요.
//   · 내 편지에는 그로롱이 바로 답장을 써 줘요(rq-reply.js)
//   · 친구들 편지는 봉인돼 있다가 Recap 이 공개되는 모임 날 한꺼번에 열려요(마을 우체통에서도 다시 봐요)
//   · Recap 에는 섞지 않아요. 방 벽에 액자처럼 모아 두고, 공개를 기다리는 동안 「우리가 이런 말을 했었다」를 봐요(12/9 회의)
//   · 힘든 마음이 담긴 답(isCrisis)은 쓴 사람만 봐요
// 저장: room1:<방>:rq  필드 "<질문>:<참여자>" = { text, at, onlyMe, reply: { text, by, at } }

// 팀 질문(12/10): 각자의 회고보다 「우리」를 같이 돌아보게, 방 사람 모두에게 해당되는 질문으로 바꿨어요(광진님 제안 · 12/9 회의).
//   팀 · 친구 · 연인 누구와 있어도 물을 수 있게 써요(서로의 첫인상 · 새로 알게 된 모습 · 닮아 간 점처럼 「서로」를 묻는 질문).
//   여행처럼 모두가 겪지 않았을 수도 있는 일은 묻지 않아요. 장면 그림(rq-scene.js)은 질문마다 새로 그린 그림이에요(12/10).
export const ROOM_QS = [
  "우리가 처음 만났을 때 서로의 첫인상은?",
  "올해 서로에게서 새로 알게 된 모습은?",
  "올해 우리 사이가 가장 가까워졌다고 느낀 순간은?",
  "올해 우리가 같이 처음 해 본 것은?",
  "우리가 서로 닮아 간 점이 있다면?",
  "서로에게 올해의 별명을 지어 준다면?",
  "올해 우리가 함께한 일 중 가장 기억에 남는 장면은?",
  "올해 서로에게 가장 힘이 됐던 순간은?",
  "우리끼리만 아는 올해의 유행어나 말버릇은?",
  "올해 우리가 같이 갔던 곳 중 가장 좋았던 곳은?",
  "올해 서로에게 하고 싶었지만 아직 못 한 말은?",
  "올해 우리가 서로에게 가장 많이 한 말은?",
  "내년에 우리 꼭 같이 하고 싶은 것은?",
  "1년 뒤 우리에게 한마디",
];
export const RQ_MAX = 200;
const DAY = 86400e3, KST = 9 * 3600e3;
const kstDay = (ms) => Math.floor((ms + KST) / DAY);

/** 지금 열린 마지막 질문 번호(0부터). 방을 만든 날이 0번, 다 열리면 마지막 번호에서 멈춰요 */
export function rqToday(room, now = Date.now()) {
  const made = Date.parse(room && room.createdAt);
  if (Number.isNaN(made)) return 0;
  return Math.max(0, Math.min(ROOM_QS.length - 1, kstDay(now) - kstDay(made)));
}
/** i번 질문이 열린 날(한국 시간 자정) */
export function rqOpenAt(room, i) {
  const made = Date.parse(room && room.createdAt);
  return new Date((kstDay(made) + i) * DAY - KST).toISOString();
}

export function cleanRqText(text) {
  return String(text ?? "").replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, RQ_MAX);
}

/** 모두의 편지 정리(그로롱)가 어느 편지들로 쓴 것인지: 정리에 넣는 편지(나만 보기 뺀 것)가 바뀌면 다시 써요 */
export function rqSumSig(got) {
  const key = got.filter((x) => !x.a.onlyMe).map((x) => `${x.id}:${x.a.text}`).sort().join("\n");
  return [...key].reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 7).toString(36);
}
/** 정리에 넣을 편지: 나만 보기를 뺀 모두의 편지(두 통부터 정리해요) */
export function rqSumLetters(rq, members, i) {
  return Object.keys(members || {}).map((id) => ({ id, a: (rq || {})[`${i}:${id}`] })).filter((x) => x.a && x.a.text && !x.a.onlyMe);
}
export const RQ_SUM_MIN = 2;

/** 보는 사람(viewer)에게 보여 줄 방 질문. 최신 질문이 먼저예요
 *  open: Recap 이 공개됐나요. 공개 전에는 친구 편지를 봉인해요(answers: null, 몇 통 왔는지만 count 로. 친구의 나만 보기 편지는 빼고 세요)
 *  → { today, open, list: [{ i, q, openAt, mine: { text, onlyMe, reply }, count, answers: [{ id, name, text }] | null, summary, canSum }] }
 *  reply: 힘든 마음이 담긴 편지에만 오는 그로롱의 돌봄 답장(그 밖의 편지에는 답장 대신 공개 뒤 모두의 편지 정리가 와요) */
export function rqView(room, rq, members, viewer, now = Date.now(), open = false) {
  const today = rqToday(room, now);
  const ids = Object.keys(members || {});
  const name = (id) => (members[id] && members[id].name) || "떠난 친구";
  const list = [];
  for (let i = today; i >= 0; i--) {
    const got = ids.map((id) => ({ id, a: (rq || {})[`${i}:${id}`] })).filter((x) => x.a && x.a.text);
    const mine = got.find((x) => x.id === viewer);
    const sum = (rq || {})[`${i}:_sum`];
    list.push({
      i, q: ROOM_QS[i], openAt: rqOpenAt(room, i),
      mine: mine ? { text: mine.a.text, onlyMe: !!mine.a.onlyMe, reply: mine.a.reply && mine.a.reply.by === "care" && mine.a.reply.text ? mine.a.reply.text : null } : null,
      count: got.filter((x) => x.id === viewer || !x.a.onlyMe).length, // 친구의 나만 보기 편지는 몇 통에도 안 세요(있다는 것도 안 드러나게)
      // 누가 답장을 썼는지(이름 · 쓴 때만, 내용은 빼요): 공개 전에도 홈 알림 「○○님이 답장을 썼어요」에 써요. 나만 보기 편지는 안 드러나요
      from: got.filter((x) => x.id !== viewer && !x.a.onlyMe).map((x) => ({ id: x.id, name: name(x.id), at: x.a.at || null })),
      answers: open ? got.filter((x) => x.id !== viewer && !x.a.onlyMe).map((x) => ({ id: x.id, name: name(x.id), text: x.a.text })) : null,
      // 공개 뒤: 그로롱이 모두의 편지를 모아 정리한 글(지금 편지들로 쓴 것만. 없으면 null → 화면이 rq_sum 으로 부탁해요)
      summary: open && sum && sum.sig === rqSumSig(got) ? sum.text : null,
      canSum: open && got.filter((x) => !x.a.onlyMe).length >= RQ_SUM_MIN,
    });
  }
  return { today, open: !!open, list };
}
