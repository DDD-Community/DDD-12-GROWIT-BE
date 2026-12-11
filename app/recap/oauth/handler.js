import {
  authorizationUrl, exchange, flowLifetime, googleConfig, GoogleIntegrationError,
  hash, isID, randomID, refreshTokens, revoke, seal, unseal,
} from "./google-server.js";
import { listCalendarEvents } from "./calendar-server.js";
import { getChannel, listYoutube } from "./youtube-server.js";
import { oauthDatabase } from "../lib/store.js";
import { send } from "../lib/http.js";

function cookieName(provider) {
  return `__Host-growit-recap-${provider}`;
}

function session(request, provider) {
  const cookie = request.headers.cookie?.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(cookieName(provider) + "="));
  const token = cookie?.slice(cookieName(provider).length + 1);
  return isID(token) ? token : null;
}

function setSession(response, provider, token, maxAge) {
  response.setHeader("Set-Cookie", `${cookieName(provider)}=${token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`);
}

function redirect(response, url) {
  response.statusCode = 303;
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Location", url.href);
  response.end();
}

function connected(grant) {
  if (!grant) return { status: "not_connected" };
  if (!grant.tokens) return { status: "reauth_required" };
  return { status: "connected", ...(grant.channel ? { channel: grant.channel } : {}) };
}

async function callback(response, config, url, owner) {
  const state = url.searchParams.get("state");
  const flow = owner && isID(state) ? await oauthDatabase.takeOwned(`oauth:${config.provider}:flow:${state}`, owner) : null;
  if (!flow) throw new GoogleIntegrationError("invalid_flow", "연동 요청이 만료됐어요. 연결 버튼을 다시 눌러 주세요.");

  const redirectTo = new URL("/recap/connections/index.html", config.site);
  let result = "cancelled";
  if (!url.searchParams.has("error")) {
    try {
      const code = url.searchParams.get("code");
      if (!code) throw new Error("Missing authorization code");
      const tokens = await exchange(config, code, flow.verifier);
      const channel = config.provider === "youtube" ? await getChannel(tokens.access) : null;
      await oauthDatabase.set(`oauth:${config.provider}:grant:${owner}`, { tokens: seal(config.key, owner, tokens), channel });
      result = "finished";
    } catch (error) {
      result = error instanceof GoogleIntegrationError && ["missing_channel", "scope_missing"].includes(error.code)
        ? error.code : "failed";
    }
  }

  redirectTo.hash = new URLSearchParams({ [config.provider]: result }).toString();
  redirect(response, redirectTo);
}

export async function googleRoute(request, response, url, provider, action) {
  response.setHeader("Referrer-Policy", "no-referrer");
  const config = googleConfig(provider);
  if (!config || !oauthDatabase) {
    if (request.method === "GET" && action === "status") return send(response, 200, { status: "unconfigured" });
    return send(response, 503, { code: "unconfigured", message: "Google 연동 설정이 필요해요." });
  }

  const token = session(request, provider);
  const owner = token ? hash(token) : null;
  const grantKey = `oauth:${provider}:grant:${owner}`;
  try {
    if (request.method === "GET") {
      if (action === "callback") return await callback(response, config, url, owner);
      const grant = owner ? await oauthDatabase.get(grantKey) : null;
      if (action === "status") return send(response, 200, connected(grant));
      const load = provider === "calendar" && action === "events" ? listCalendarEvents
        : provider === "youtube" && (action === "playlists" || action === "subscriptions")
          ? (access, requestedPage) => listYoutube(access, action, requestedPage) : null;
      if (!load) return send(response, 404, {});
      if (!grant?.tokens) throw new GoogleIntegrationError("reauth_required", "Google 계정 연결이 필요해요.", 401);
      let tokens = unseal(config.key, owner, grant.tokens);
      try {
        if (tokens.expiresAt < Date.now() + 60000) {
          tokens = await refreshTokens(config, tokens.refresh);
          await oauthDatabase.compareReplace(grantKey, grant, { ...grant, tokens: seal(config.key, owner, tokens) });
        }
        return send(response, 200, await load(tokens.access, url));
      } catch (error) {
        if (error instanceof GoogleIntegrationError && error.code === "reauth_required") {
          await oauthDatabase.compareReplace(grantKey, grant, { ...grant, tokens: null });
        }
        throw error;
      }
    }

    if (request.method !== "POST" || request.headers.origin !== config.site) {
      return send(response, 403, { code: "wrong_origin", message: "Growit에서 연결을 열어 주세요." });
    }
    if (action === "start") {
      const nextSession = token || randomID();
      const state = randomID();
      const verifier = randomID();
      await oauthDatabase.set(`oauth:${provider}:flow:${state}`, { owner: hash(nextSession), verifier }, { ex: flowLifetime });
      if (!token) setSession(response, provider, nextSession, 180 * 86400);
      return send(response, 200, { url: authorizationUrl(config, state, verifier).href });
    }
    if (action === "disconnect") {
      if (owner) {
        const grant = await oauthDatabase.get(grantKey);
        if (grant?.tokens) await revoke(unseal(config.key, owner, grant.tokens).refresh);
        await oauthDatabase.del(grantKey);
      }
      setSession(response, provider, "", 0);
      return send(response, 200, { status: "not_connected" });
    }
    return send(response, 404, {});
  } catch (error) {
    if (error instanceof GoogleIntegrationError) return send(response, error.status, { code: error.code, message: error.message });
    return send(response, 502, { code: "provider_failed", message: "Google 연동 요청을 완료하지 못했어요." });
  }
}
