// Recap 공개 알림: 방장이 정한 시간이 되거나 「지금 공개」를 누르면, 알림을 켜 둔 방 친구들 기기에 웹 푸시를 보내요.
// 푸시에는 내용을 싣지 않아요(lib/push.js). 대신 보낼 글을 기기 주소의 해시로 잠깐 맡겨 두고,
// 서비스 워커(public/sw.js)가 깨어나면 /api/push?note=<해시> 로 받아 가서 띄워요(받으면 바로 지워요).
// 영상 완성 푸시도 같은 방식으로 글을 남겨요(api/push.js flushPush) → 서비스 워커가 푸시 종류를 짐작하지 않아요.
import crypto from "node:crypto";
import { updateRoom, hall, hdel, pushPut, revealDel, bump } from "./store.js";
import { pushOn, sendPush, okSubscription, eachLimit } from "./push.js";

export const noteKey = (endpoint) => "note:" + crypto.createHash("sha256").update(String(endpoint)).digest("hex");
export const NOTE_RE = /^[0-9a-f]{64}$/;

/** 공개 알림 글. count = 올린 사람 수 */
export function revealNote(room, count) {
  return {
    title: `「${room.name}」 Recap이 공개됐어요 🎬`,
    body: count ? `방 친구 ${count}명의 Recap이 한꺼번에 열렸어요. 지금 같이 봐요!` : "방장이 Recap을 공개했어요. 내 Recap을 올리고 같이 봐요!",
    url: `/r/${room.id}?recaps=1`,
  };
}

/** 기기마다 받아 갈 알림 글은 글마다 칸을 따로 써요(note:<해시>:<방 id | v:영상 번호>).
 *  한 기기가 여러 방 공개를 같이 받거나 두 요청이 동시에 써도 덮이지 않아요(읽고-쓰기가 없어요) */
export const noteField = (endpoint, suffix) => noteKey(endpoint) + ":" + suffix;

/** 이 방에 공개 알림을 한 번만 보내요. except = 이미 화면을 보고 있는 사람. 보낸 기기 수를 돌려줘요
 *  · 「한 번만」은 bump(INCR)로 판정해요: 두 사람이 거의 동시에 방을 열어도 먼저 온 한 요청만 보내요
 *  · 표시를 남길 때는 방을 다시 읽어서, 그 사이 방장이 바꾼 공개 시간 · 설정을 예전 값으로 덮지 않아요
 *  · 다시 보내지 않아요(의도): revealPushedAt 을 보내기 전에 남기므로, 5xx · 네트워크 실패로 못 받은 기기에도 다시 보내지 않아요.
 *    중복 알림보다 한 번 놓치는 쪽이 낫다고 봤고, 못 받은 친구도 앱에 들어오면 공개 팝업(revealPopup)으로 알게 돼요. 주소가 없어진 기기(gone)만 목록에서 지워요 */
export async function revealPush(room, { except = null, count = 0, now = Date.now() } = {}) {
  if (room.revealPushedAt) return 0;
  if ((await bump("revealpush:" + room.id, 7 * 86400)) > 1) return 0;
  await updateRoom(room.id, (cur) => ({ ...cur, revealPushedAt: new Date(now).toISOString() }));
  await revealDel(room.id).catch(() => {});
  if (!pushOn()) return 0;
  const subs = await hall(room.id, "rpush");
  const note = revealNote(room, count);
  let sent = 0;
  const to = Object.entries(subs || {}).filter(([member, v]) => member !== except && v && okSubscription(v));
  await eachLimit(to, 6, async ([member, v]) => { // 6기기씩 동시에(한 기기가 느려도 나머지가 기다리지 않게)
    await pushPut(noteField(v.endpoint, room.id), note);
    const r = await sendPush({ endpoint: v.endpoint }, { topic: "reveal" });
    if (r.gone) await hdel(room.id, "rpush", member).catch(() => {});
    if (r.ok) sent++;
  });
  return sent;
}
