// 붙여 넣은 링크 읽기: 지금은 유튜브 뮤직 리캡(공개·링크 공유 재생목록)만 읽어요.
// 서버가 대신 여는 주소는 재생목록 아이디로 우리가 직접 만들어요(붙여 넣은 주소를 그대로 열지 않아요).

const LIST_RE = /^[A-Za-z0-9_-]{10,80}$/;
const YT_HOSTS = new Set(["music.youtube.com", "www.youtube.com", "youtube.com", "m.youtube.com"]);

// 어떤 링크인지: { kind: "ytmusic", list } · { kind: "unsupported", host } · null(링크가 아님)
export function linkKind(raw) {
  let u;
  try { u = new URL(String(raw || "").trim()); } catch { return null; }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.toLowerCase();
  if (YT_HOSTS.has(host)) {
    const list = u.searchParams.get("list") || "";
    if (LIST_RE.test(list)) return { kind: "ytmusic", list };
  }
  return { kind: "unsupported", host };
}
export const playlistUrl = (list) => `https://www.youtube.com/playlist?list=${encodeURIComponent(list)}&hl=ko`;

// 유튜브 재생목록 페이지(HTML)에서 제목과 곡 목록을 꺼내요
export function parseYoutubePlaylist(html) {
  const m = String(html || "").match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) return null;
  let data;
  try { data = JSON.parse(m[1]); } catch { return null; }
  const tracks = [];
  const text = (o) => (o && (o.simpleText || (o.runs && o.runs[0] && o.runs[0].text) || o.content)) || "";
  (function walk(o) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    if (o.lockupViewModel) {
      const md = o.lockupViewModel.metadata && o.lockupViewModel.metadata.lockupMetadataViewModel;
      const rows = (md && md.metadata && md.metadata.contentMetadataViewModel && md.metadata.contentMetadataViewModel.metadataRows) || [];
      const part = rows[0] && rows[0].metadataParts && rows[0].metadataParts[0];
      if (md && text(md.title)) tracks.push({ title: text(md.title), artist: text(part && part.text), id: o.lockupViewModel.contentId || "" });
      return;
    }
    if (o.playlistVideoRenderer) { // 예전 모양
      const v = o.playlistVideoRenderer;
      if (text(v.title)) tracks.push({ title: text(v.title), artist: text(v.shortBylineText), id: v.videoId || "" });
      return;
    }
    Object.values(o).forEach(walk);
  })(data);
  const meta = data.metadata && data.metadata.playlistMetadataRenderer;
  return { title: (meta && meta.title) || "", tracks };
}

// 곡 표지: 유튜브가 영상마다 주는 대표 그림이에요. 음원 곡은 앨범 표지, 뮤직비디오는 영상 한 장면이 나와요
const VID_RE = /^[A-Za-z0-9_-]{11}$/;
export const coverOf = (id) => (VID_RE.test(String(id || "")) ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "");
const cleanArtist = (a) => String(a || "").replace(/\s*-\s*Topic$/i, "").replace(/\s*\/.*$/, "").replace(/\s+-\s+.*$/, "").trim();
// 곡 목록 → 화면에 쓸 요약: 앞쪽 곡(리캡은 많이 들은 순), 가장 많이 나온 가수
export function summarizeTracks(tracks, max = 20) {
  const list = (tracks || []).filter((t) => t && t.title).map((t) => ({ title: String(t.title).slice(0, 80), artist: cleanArtist(t.artist).slice(0, 40), cover: coverOf(t.id) }));
  const count = new Map();
  for (const t of list) if (t.artist) count.set(t.artist, (count.get(t.artist) || 0) + 1);
  // 가수마다 대표곡: 목록에서 그 가수의 가장 앞 곡(릴스 BGM 고르기에 써요)
  const repOf = (name) => { const t = list.find((x) => x.artist === name); return t ? { title: t.title, artist: t.artist, cover: t.cover } : null; };
  const artists = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, n]) => ({ name, n, rep: repOf(name) }));
  return { total: list.length, tracks: list.slice(0, max), artists };
}
