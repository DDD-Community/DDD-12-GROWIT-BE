// 이벤트 수만 날짜별로 세요. 누가 했는지는 남기지 않아요.
import { countEvent, bump, StoreMissingError } from "../lib/store.js";
import { readJson, send, allow, today, clientIp } from "../lib/http.js";

export const TRACK_PER_DAY = 3000; // 한 사람(IP)이 하루에 남길 수 있는 이벤트 수. 넘으면 세지 않아요(통계가 한 사람에게 쏠리지 않게)

export const EVENTS = new Set([
  "room_create", "tutorial_open", "terms_agree", "invite_link_join", "invite_link_skip", "look_pick", "room_settings", "tab_swipe", "logout", "create_skip", "rooms_variant_a", "rooms_variant_b", "create_step_nick", "create_step_cadence", "create_step_meet", "landing_variant_a", "landing_variant_b", "landing_intro_done", "globe_appear", "home_level_up", "home_variant_a", "home_variant_b", "home_ai_a", "home_ai_b", "home_notice", "home_reply_sheet", "home_reply_go", "home_answer", "home_profile", "nick_change", "sky_auto", "sky_day", "sky_night", "ai_first_open", "ai_first_start", "ai_first_skip", "ai_chat_open", "ai_chat_make", "ai_chat_make_show", "ai_chat_chip", "ai_chat_text", "ai_chat_save", "ai_chat_done", "data_link", "data_shot", "data_shot_fail", "data_link_fail", "ai_chat_from_sheet", "egg_photo", "egg_qna", "qna_open", "qna_word", "qna_buy", "qna_exp", "qna_praise", "qna_goal", "qna_saju", "qna_hatch", "qna_nick", "qna_ai", "qna_home", "home_qna_sum", "home_qna_cta", "qna_edit", "my_qna_edit", "my_look_open", "my_logout_open", "my_music_credit", "bgm_on", "bgm_off", "my_replay_start", "replay_skip", "my_settings_open", "my_room_recap_play", "my_room_recap_go", "my_recap_list", "room_recap_pick", "my_look_saju", "my_saju_edit", "egg_ai", "egg_chat", "egg_hatch", "room_join", "room_recap_share", "room_recap_auto", "room_recap_unshare", "room_recap_open", "room_recap_force", "room_vibe_open", "room_reveal_pop", "room_reveal_go", "room_reveal_push", "room_recap_play", "reels_share_open", "invite_copy", "invite_img_save", "card_open", "card_answer", "card_ai_grorong", "card_reveal", "ai_copy", "snow_first", "snow_ticket",
  "credits_open", "credits_end", "proud_click", "share_click", "video_save", "safety_shown",
  "town_open", "town_enter", "town_action", "town_react", "town_react_host", "town_host_tap", "town_item_view", "town_house_view", "town_watch", "town_notes_open", "town_note", "town_find", "town_photo", "town_house_in", "town_room_act", "town_song_play", "town_song_stop", "town_song_fail", "room_person", "room_person_me", "room_status_open", "room_status_set", "room_status_clear", "room_recap_make", "room_recap_remake", "room_recap_reuse", "reels_remake", "reels_wait_pet", "reels_wait_snow", "story_fast", "room_rq_open", "room_rq_answer", "room_rq_edit", "room_rq_frame", "home_letter", "home_letter_pop", "home_letter_write", "home_letter_sheet", "rq_photo_zoom", "room_4cut_open", "room_4cut_save", "room_rq_sum", "room_rq_list", "town_mailbox", "story_video_next", "story_video_prev", "story_save_shared", "story_save_saved", "story_save_cancel", "room_saju_share", "room_saju_off", "room_saju_go", "room_saju_all", "room_saju_pair", "party_open", "party_enter", "party_action", "party_item_view", "party_quiz_done", "party_photo_save",

  "data_load", "data_photos", "data_photos_nobig", "data_photos_over", "home_recap", "home_recap_ai", "reels_open", "reels_make", "reels_ready", "reels_fail", "reels_notify", "reels_push_on", "reels_photo_add", "reels_photo_del", "reels_bgm_pick", "story_open", "story_done", "story_quiz_ok", "story_quiz_no", "data_fill", "data_auto_answer", "data_auto_on", "data_auto_off", "data_ai_file", "data_ai_export", "data_ai_prompt", "swap_use", "swap_pay_click", "gacha_open", "gacha_draw", "gacha_confirm",
]);

export default async function handler(req, res) {
  if (!allow(req, res, ["POST"])) return;
  const body = await readJson(req, 2048);
  const e = body && body.e;
  if (!EVENTS.has(e)) return send(res, 400, { error: "unknown event" });
  try {
    if ((await bump("track:" + clientIp(req))) > TRACK_PER_DAY) return send(res, 429, { error: "too many events" });
    await countEvent(today(), e);
  } catch (err) { if (!(err instanceof StoreMissingError)) console.error("track:", err); }
  send(res, 200, { ok: true });
}
