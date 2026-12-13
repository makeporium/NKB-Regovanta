// DEV-14: lead-conversion events, sent for every visitor once Google Analytics / Tag Manager has loaded (see consent.ts).

const MARKET_BY_SEGMENT: Record<string, string> = {
  india: "India",
  usa: "USA",
  eu: "EU",
  uk: "UK",
  canada: "Canada",
  australia: "Australia",
  brazil: "Brazil",
  "saudi-arabia": "Saudi Arabia",
  uae: "UAE",
  "new-zealand": "New Zealand",
};

/** Market a page relates to, from its URL (e.g. /services/eu/eu-mdr-2017-745-regulatory-consulting -> "EU"). */
export function marketFromPath(path: string): string {
  const parts = path.split("/").filter(Boolean);
  for (const part of parts.slice(0, 4)) {
    const hit = MARKET_BY_SEGMENT[part];
    if (hit) return hit;
  }
  return "Global";
}

export type LeadEvent =
  | "form_start"
  | "form_submit"
  | "phone_click"
  | "email_click"
  | "whatsapp_click";

export function trackEvent(name: LeadEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;

  const path = window.location.pathname;
  const payload = { page_path: path, market: marketFromPath(path), ...params };
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

  if (typeof w.gtag === "function") {
    w.gtag("event", name, payload);
  } else if (Array.isArray(w.dataLayer)) {
    // Tag Manager only (no GA4 id configured): hand the event to the data layer.
    w.dataLayer.push({ event: name, ...payload });
  }
}
