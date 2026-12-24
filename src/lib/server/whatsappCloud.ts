import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export interface MetaCloudConfig {
  token: string;
  phoneNumberId: string;
  wabaId: string;
  appSecret: string;
  verifyToken: string;
  graphVersion: string;
  mockMode: boolean;
  excludeUsMarketing: boolean;
}

export interface MetaTemplateComponent {
  type: "HEADER" | "BODY" | "FOOTER" | "BUTTONS";
  format?: string;
  text?: string;
}

export interface MetaTemplate {
  id: string;
  name: string;
  language: string;
  status: string;
  category: string;
  components: MetaTemplateComponent[];
}

const OPT_OUT_KEYWORDS = new Set([
  "STOP",
  "UNSUBSCRIBE",
  "STOP ALL",
  "CANCEL",
  "OPT OUT",
  "OPTOUT",
  "END",
  "QUIT",
]);

export function serverSupabase() {
  const env = typeof process !== "undefined" ? process.env : {};
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, string> }).env || {};
  const url =
    env["SUPABASE_URL"] ||
    env["VITE_SUPABASE_URL"] ||
    metaEnv["VITE_SUPABASE_URL"] ||
    "https://zoihnehiptkfgxshtazi.supabase.co";
  const key =
    env["SUPABASE_SERVICE_ROLE_KEY"] ||
    env["SUPABASE_ANON_KEY"] ||
    env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    metaEnv["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    "sb_publishable__z_p_rRZhkKbuZ0O8tHRsg_ijkdLGoP";
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function getMetaCloudConfig(): MetaCloudConfig {
  const env = typeof process !== "undefined" ? process.env : {};
  const versionRaw = (env["META_WHATSAPP_GRAPH_VERSION"] || "v22.0").trim();
  const graphVersion = /^v\d+\.\d+$/.test(versionRaw) ? versionRaw : "v22.0";

  return {
    token: (env["META_WHATSAPP_TOKEN"] || "").trim(),
    phoneNumberId: (env["META_WHATSAPP_PHONE_NUMBER_ID"] || "").trim(),
    wabaId: (env["META_WHATSAPP_WABA_ID"] || "").trim(),
    appSecret: (env["META_WHATSAPP_APP_SECRET"] || "").trim(),
    verifyToken: (env["META_WHATSAPP_VERIFY_TOKEN"] || "").trim(),
    graphVersion,
    mockMode: (env["META_HTTP_FAKE"] || "").toLowerCase() === "true",
    excludeUsMarketing: (env["WHATSAPP_EXCLUDE_US_MARKETING"] || "true").toLowerCase() !== "false",
  };
}

export function isOptOutText(text: string): boolean {
  return OPT_OUT_KEYWORDS.has(text.trim().toUpperCase());
}

export function verifyMetaSignature(
  rawBody: string,
  signatureHeader: string | null,
  appSecret: string,
): boolean {
  if (!appSecret) return true;
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;

  const expected = `sha256=${crypto
    .createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex")}`;

  const a = Buffer.from(signatureHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function extractTemplateBody(template: MetaTemplate): string {
  const body = template.components?.find((c) => c.type === "BODY");
  return body?.text || "";
}

export function countTemplateVariables(bodyText: string): number {
  const matches = bodyText.match(/\{\{\d+\}\}/g) || [];
  const nums = matches.map((m) => Number(m.replace(/\D/g, ""))).filter((n) => n > 0);
  return nums.length > 0 ? Math.max(...nums) : 0;
}

export async function fetchMetaTemplates(config: MetaCloudConfig): Promise<{
  ok: boolean;
  templates: MetaTemplate[];
  error?: string;
}> {
  if (config.mockMode) {
    return {
      ok: true,
      templates: [
        {
          id: "mock_cdsco_update",
          name: "cdsco_regulatory_update",
          language: "en",
          status: "APPROVED",
          category: "UTILITY",
          components: [
            {
              type: "BODY",
              text: "Hello {{1}}, NKB Regovanta has published an important update regarding {{2}}. Reply to this message to speak with our regulatory team.",
            },
          ],
        },
        {
          id: "mock_welcome_followup",
          name: "nkb_consultation_followup",
          language: "en",
          status: "APPROVED",
          category: "MARKETING",
          components: [
            {
              type: "BODY",
              text: "Hi {{1}}, following up on your regulatory enquiry with NKB Regovanta. Let us know if you would like to schedule a consultation.",
            },
          ],
        },
      ],
    };
  }

  if (!config.token || !config.wabaId) {
    return {
      ok: false,
      templates: [],
      error: "META_WHATSAPP_TOKEN and META_WHATSAPP_WABA_ID environment variables are not configured yet.",
    };
  }

  try {
    const url = `https://graph.facebook.com/${config.graphVersion}/${encodeURIComponent(
      config.wabaId,
    )}/message_templates?limit=100`;
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${config.token}`,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(12_000),
    });

    const data = (await res.json().catch(() => ({}))) as {
      data?: MetaTemplate[];
      error?: { message?: string };
    };

    if (!res.ok || data.error) {
      return {
        ok: false,
        templates: [],
        error: data.error?.message || `Meta Graph API returned HTTP ${res.status}`,
      };
    }

    return { ok: true, templates: data.data ?? [] };
  } catch (err) {
    return {
      ok: false,
      templates: [],
      error: err instanceof Error ? err.message : "Network error reaching Meta Graph API.",
    };
  }
}

export async function sendMetaTemplateMessage(
  config: MetaCloudConfig,
  params: {
    toPhoneE164: string;
    templateName: string;
    languageCode: string;
    bodyParams?: string[];
  },
): Promise<{ ok: boolean; wamid?: string; error?: string }> {
  const recipientDigits = params.toPhoneE164.replace(/\D/g, "");
  if (recipientDigits.length < 8) {
    return { ok: false, error: "Invalid phone number" };
  }

  if (config.mockMode) {
    return { ok: true, wamid: `wamid.MOCK.${crypto.randomUUID()}` };
  }

  if (!config.token || !config.phoneNumberId) {
    return {
      ok: false,
      error: "META_WHATSAPP_TOKEN or META_WHATSAPP_PHONE_NUMBER_ID is missing in Vercel env vars.",
    };
  }

  const components =
    params.bodyParams && params.bodyParams.length > 0
      ? [
          {
            type: "body",
            parameters: params.bodyParams.map((text) => ({ type: "text", text })),
          },
        ]
      : undefined;

  try {
    const url = `https://graph.facebook.com/${config.graphVersion}/${encodeURIComponent(
      config.phoneNumberId,
    )}/messages`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipientDigits,
        type: "template",
        template: {
          name: params.templateName,
          language: { code: params.languageCode || "en" },
          ...(components ? { components } : {}),
        },
      }),
      signal: AbortSignal.timeout(12_000),
    });

    const json = (await res.json().catch(() => ({}))) as {
      messages?: Array<{ id?: string }>;
      error?: { message?: string; code?: number };
    };

    if (!res.ok || json.error) {
      return {
        ok: false,
        error: json.error?.message || `Meta API HTTP ${res.status}`,
      };
    }

    const wamid = json.messages?.[0]?.id;
    return wamid ? { ok: true, wamid } : { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to reach Meta Graph API.",
    };
  }
}

export async function sendMetaTextMessage(
  config: MetaCloudConfig,
  params: { toPhoneE164: string; text: string },
): Promise<{ ok: boolean; wamid?: string; error?: string }> {
  const recipientDigits = params.toPhoneE164.replace(/\D/g, "");
  if (config.mockMode) {
    return { ok: true, wamid: `wamid.MOCK.${crypto.randomUUID()}` };
  }

  if (!config.token || !config.phoneNumberId) {
    return {
      ok: false,
      error: "META_WHATSAPP_TOKEN or META_WHATSAPP_PHONE_NUMBER_ID is missing in Vercel env vars.",
    };
  }

  try {
    const url = `https://graph.facebook.com/${config.graphVersion}/${encodeURIComponent(
      config.phoneNumberId,
    )}/messages`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipientDigits,
        type: "text",
        text: { preview_url: false, body: params.text },
      }),
      signal: AbortSignal.timeout(12_000),
    });

    const json = (await res.json().catch(() => ({}))) as {
      messages?: Array<{ id?: string }>;
      error?: { message?: string };
    };

    if (!res.ok || json.error) {
      return { ok: false, error: json.error?.message || `Meta API HTTP ${res.status}` };
    }

    const wamid = json.messages?.[0]?.id;
    return wamid ? { ok: true, wamid } : { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to reach Meta Graph API.",
    };
  }
}

export const MESSAGE_STATUS_RANK: Record<string, number> = {
  queued: 1,
  sent: 2,
  delivered: 3,
  read: 4,
  failed: 5,
};
