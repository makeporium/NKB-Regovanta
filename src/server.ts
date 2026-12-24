import "./lib/error-capture";

import { createClient } from "@supabase/supabase-js";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (module) => (module.default ?? module) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function serverSupabase() {
  const env = typeof process !== "undefined" ? process.env : {};
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, string> }).env || {};
  const url =
    env["SUPABASE_URL"] ||
    env["VITE_SUPABASE_URL"] ||
    metaEnv["VITE_SUPABASE_URL"] ||
    "https://zoihnehiptkfgxshtazi.supabase.co";
  const key =
    env["SUPABASE_ANON_KEY"] ||
    env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    metaEnv["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    "sb_publishable__z_p_rRZhkKbuZ0O8tHRsg_ijkdLGoP";
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

type ActiveRedirectRule = {
  id: string;
  old_path: string;
  new_path: string;
  status_code: number | null;
  hits: number | null;
};

const REDIRECT_CACHE_TTL_MS = 10_000;
let activeRedirectsCache: { expiresAt: number; map: Map<string, ActiveRedirectRule> } | null = null;
let inflightRedirectLoad: Promise<Map<string, ActiveRedirectRule>> | null = null;

function normalizePath(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}

function shouldCheckDynamicRedirect(pathname: string): boolean {
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/_") ||
    pathname.startsWith("/sitemap") ||
    pathname === "/robots.txt" ||
    pathname === "/favicon.ico"
  ) {
    return false;
  }
  return !/\.(?:js|css|mjs|cjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|map|xml|txt|json)$/i.test(
    pathname,
  );
}

async function getActiveRedirectsMap(): Promise<Map<string, ActiveRedirectRule>> {
  const now = Date.now();
  if (activeRedirectsCache && activeRedirectsCache.expiresAt > now) {
    return activeRedirectsCache.map;
  }
  if (inflightRedirectLoad) {
    return inflightRedirectLoad;
  }

  inflightRedirectLoad = (async () => {
    try {
      const supabase = serverSupabase();
      const { data, error } = await supabase
        .from("redirects")
        .select("id, old_path, new_path, status_code, hits")
        .eq("is_active", true);
      if (error) throw error;

      const map = new Map<string, ActiveRedirectRule>();
      for (const row of data ?? []) {
        const key = normalizePath(String(row.old_path || "").trim());
        if (key && row.new_path) {
          map.set(key, row as ActiveRedirectRule);
        }
      }
      activeRedirectsCache = {
        expiresAt: Date.now() + REDIRECT_CACHE_TTL_MS,
        map,
      };
      return map;
    } catch {
      return activeRedirectsCache?.map ?? new Map<string, ActiveRedirectRule>();
    } finally {
      inflightRedirectLoad = null;
    }
  })();

  return inflightRedirectLoad;
}

async function matchActiveRedirect(request: Request): Promise<Response | null> {
  if (request.method !== "GET" && request.method !== "HEAD") return null;

  const requestUrl = new URL(request.url);
  if (!shouldCheckDynamicRedirect(requestUrl.pathname)) return null;

  const path = normalizePath(requestUrl.pathname);
  const redirectsMap = await getActiveRedirectsMap();
  const rule = redirectsMap.get(path);
  if (!rule?.new_path) return null;

  const targetUrl = new URL(rule.new_path, requestUrl.origin);
  if (targetUrl.origin === requestUrl.origin && normalizePath(targetUrl.pathname) === path) {
    return null;
  }

  const supabase = serverSupabase();
  const nextHits = Number(rule.hits || 0) + 1;
  rule.hits = nextHits;
  void supabase
    .from("redirects")
    .update({
      hits: nextHits,
      last_hit_at: new Date().toISOString(),
    })
    .eq("id", rule.id);

  return new Response(null, {
    status: rule.status_code === 302 ? 302 : 301,
    headers: {
      Location: targetUrl.toString(),
      "Cache-Control": "no-store",
    },
  });
}

async function log404IfNeeded(request: Request, response: Response): Promise<Response> {
  if (request.method !== "GET" || response.status !== 404) return response;

  const requestUrl = new URL(request.url);
  const path = normalizePath(requestUrl.pathname);
  const supabase = serverSupabase();
  const { data: existing } = await supabase
    .from("not_found_log")
    .select("id, hits")
    .eq("url_path", path)
    .maybeSingle();
  if (existing) {
    void supabase
      .from("not_found_log")
      .update({
        hits: Number(existing.hits || 0) + 1,
        last_hit_at: new Date().toISOString(),
        referrer: request.headers.get("referer"),
      })
      .eq("id", existing.id);
  } else {
    void supabase.from("not_found_log").insert({
      url_path: path,
      hits: 1,
      referrer: request.headers.get("referer"),
      first_hit_at: new Date().toISOString(),
      last_hit_at: new Date().toISOString(),
    });
  }
  return response;
}

async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isUnhandledServerError(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`Unhandled SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isUnhandledServerError(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown };
    return payload.unhandled === true;
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const dbRedirect = await matchActiveRedirect(request);
      if (dbRedirect) return dbRedirect;

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const logged = await log404IfNeeded(request, response);
      return await normalizeCatastrophicSsrResponse(logged);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
