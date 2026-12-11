// Recap 마을: Recap이 공개된 뒤 방 친구들이 3D 마을을 돌아다니며 서로의 집을 구경해요.
// 집 하나 = 방 사람 한 명. 그 사람이 올린 Recap 스토리(이미 cleanStory 로 사진 · 생일을 뺀 것)로 집을 꾸며요.
//   · 간판: 올해 한 줄(yearLine) · 올해의 나(outro title) · 올해의 단어
//   · 소품: 주크박스(음악) · 달력(달마다 한 일) · 트로피(올해의 나 칭찬) · 여행 가방(경험) · 깃발(2027 목표) · 수정 구슬(운세) · 숫자 게시판(숫자로 본 2026)
//   · 방명록: 친구들이 집 앞에 남긴 한 줄(사람마다 집마다 하나, 다시 쓰면 바뀌어요)
// Recap을 아직 안 올린 사람 집은 빈 집으로 보여 줘요.
export const TOWN_HALF = 15;           // 마을 반지름(걸을 수 있는 곳)
export const NOTE_MAX = 40;            // 방명록 한 줄 글자 수
export const NOTES_PER_HOUSE = 12;     // 집마다 보여 줄 방명록 수(최근 순)
import { ROOM_ACTS } from "../public/js/town-acts.js";
import { cleanVibe } from "../public/js/team-vibe.js";
export const TOWN_ACTS = ["", "wave", "cheers", "dance", "pop", "heart", ...ROOM_ACTS]; // 밖 행동 + 집 안 행동(town-acts.js)

const cut = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
const page = (story, type) => (Array.isArray(story) ? story.find((p) => p && p.type === type) : null) || null;

/** 한 사람의 집 꾸미기 값. m = 방 사람, r = 올린 Recap(없으면 빈 집), notes = 이 집에 남긴 방명록 [{ from, name, text, at }] */
export function houseOf(m, r, notes = []) {
  const base = { id: m.id, name: m.name, notes: notes.slice(0, NOTES_PER_HOUSE), ...(cleanVibe(m.vibe) ? { room: cleanVibe(m.vibe) } : {}) }; // room: 집 안 꾸밈(문답 갈래 · 불러온 데이터 종류)
  if (!r || !r.job) return { ...base, empty: true };
  const s = r.story;
  const outro = page(s, "outro"), word = page(s, "word"), music = page(s, "music"), year = page(s, "year");
  const praise = page(s, "praise"), exp = page(s, "exp"), goal = page(s, "goal"), fortune = page(s, "fortune"), facts = page(s, "facts");
  return {
    ...base, empty: false, story: Array.isArray(s) && s.length > 0,
    yearLine: cut(r.yearLine || (outro && outro.yearLine), 60),
    title: cut(outro && outro.title, 30),
    word: cut(word && word.pick, 12),
    song: cut(r.song, 50),
    artists: music && Array.isArray(music.artists) ? music.artists.slice(0, 3).map((a) => cut(a && a.name, 20)).filter(Boolean) : [],
    musicLine: cut(music && music.line, 60),
    months: year && Array.isArray(year.rows) ? year.rows.slice(0, 12).map((x) => ({ month: x.month | 0, text: cut(x.text, 40) })).filter((x) => x.month >= 1 && x.month <= 12) : [],
    praise: praise ? { title: cut(praise.title, 20), text: cut(praise.text, 80) } : null,
    exp: exp ? { category: cut(exp.category, 16), text: cut(exp.text, 80) } : null,
    goal: goal ? { category: cut(goal.category, 16), text: cut(goal.text, 80) } : null,
    fortune: fortune ? { title: cut(fortune.title, 30), text: cut(fortune.text, 120), color: cut(fortune.luckyColor, 12) } : null,
    facts: facts && Array.isArray(facts.items) ? facts.items.slice(0, 4).map((x) => cut(x, 50)).filter(Boolean) : [],
  };
}

/** 방명록 저장 값(note 목록: 필드 "<받는 사람>:<쓴 사람>") → 집마다 최근 순 목록. 방을 나간 사람이 쓴 건 빼요 */
export function notesByHouse(members, raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    const [to, from] = k.split(":");
    if (!members[to] || !members[from] || !v || !v.text) continue;
    (out[to] ||= []).push({ from, name: members[from].name, text: cut(v.text, NOTE_MAX), at: v.at || "" });
  }
  for (const k of Object.keys(out)) out[k].sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return out;
}

/** 마을 전체: 들어온 순서대로 집을 둘러 세워요 */
export function townHouses(members, recaps, rawNotes) {
  const notes = notesByHouse(members, rawNotes);
  return Object.values(members)
    .sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)) || String(a.id).localeCompare(String(b.id)))
    .map((m) => houseOf(m, recaps && recaps[m.id], notes[m.id] || []));
}

/** 방명록 한 줄 다듬기: 줄바꿈 없이 40자. 빈 글이면 "" (= 지우기) */
export const cleanNote = (s) => cut(s, NOTE_MAX);

/** 사주 궁합의 「서로 돕는 법」에 쓸 사람마다 짧은 특징(Recap 공개 뒤에만 보내요). 마을 집에 이미 보이는 값만 써요 */
export function traitsOf(members, recaps) {
  const out = {};
  for (const m of Object.values(members || {})) {
    const hs = houseOf(m, recaps && recaps[m.id]);
    if (hs.empty || !hs.story) continue;
    out[m.id] = { praise: hs.praise ? hs.praise.title : "", goal: hs.goal, exp: hs.exp ? hs.exp.category : "", word: hs.word, artists: hs.artists };
  }
  return out;
}
