// Analytics (Google Analytics 4 / Google Tag Manager) is always on for every visitor: it is a condition of
// using the site and is described in the Cookie Policy and Privacy Policy. The notice banner only records
// that the visitor has seen it; there is no reject option.
// NOTE FOR LEGAL REVIEW: always-on analytics is not compatible with opt-in consent rules (GDPR / UK PECR /
// ePrivacy) for EU and UK visitors. Keep that in mind when the legal team reviews the policy pages.

export const NOTICE_STORAGE_KEY = "nkb_cookie_notice_seen_v1";

export function hasSeenNotice(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(NOTICE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markNoticeSeen() {
  try {
    window.localStorage.setItem(NOTICE_STORAGE_KEY, "1");
  } catch {
    // storage unavailable: the notice will show again next visit
  }
}

const loadedScripts = new Set<string>();

function injectScript(src: string, id: string) {
  if (loadedScripts.has(id) || document.getElementById(id)) return;
  loadedScripts.add(id);
  const el = document.createElement("script");
  el.id = id;
  el.async = true;
  el.src = src;
  document.head.appendChild(el);
}

/** Loads Google Analytics 4 and/or Google Tag Manager (idempotent). */
export function loadAnalytics(ga4Id: string, gtmId: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown> & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];

  if (ga4Id) {
    if (!loadedScripts.has("nkb-ga4") && !document.getElementById("nkb-ga4")) {
      const gtag = function (..._args: unknown[]) {
        // gtag requires the `arguments` object, not an array
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w["gtag"] = gtag;
      gtag("js", new Date());
      gtag("config", ga4Id, { anonymize_ip: true });
    }
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`, "nkb-ga4");
  }

  if (gtmId) {
    if (!loadedScripts.has("nkb-gtm") && !document.getElementById("nkb-gtm")) {
      w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    }
    injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`, "nkb-gtm");
  }
}
