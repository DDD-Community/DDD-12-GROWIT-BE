import http from "node:http";
import { googleRoute } from "./oauth/handler.js";
import room from "./api/room.js";
import video from "./api/video.js";
import push from "./api/push.js";
import link from "./api/link.js";
import track from "./api/track.js";
import shot from "./api/shot.js";
import { databaseReady, storeMode } from "./lib/store.js";
import { pushOn } from "./lib/push.js";
import { env } from "./lib/video.js";
import { send } from "./lib/http.js";

const routes = new Map([
  ["/api/room", room], ["/api/video", video], ["/api/push", push],
  ["/api/link", link], ["/api/track", track], ["/api/shot", shot],
]);

http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    const pathname = url.pathname;
    const google = pathname.match(/^\/externals\/recap\/integrations\/(youtube|calendar)\/([a-z]+)$/);
    if (google) return await googleRoute(request, response, url, google[1], google[2]);
    if (request.method === "GET" && pathname === "/api/health") {
      const roomReady = storeMode === "local" || await databaseReady();
      const { base, auth } = env();
      return send(response, roomReady ? 200 : 503, {
        room: roomReady, video: Boolean(base && auth), webPush: pushOn(),
      });
    }
    const handler = routes.get(pathname);
    if (!handler) return send(response, 404, { error: "주소를 찾지 못했어요." });
    await handler(request, response);
  } catch (error) {
    console.error("Recap API failed:", error.code || error.name);
    if (response.headersSent) response.destroy();
    else send(response, 503, { error: "리캡 서버에 잠시 연결할 수 없어요." });
  }
}).listen(Number(process.env.RECAP_PORT || 8176), "127.0.0.1");
