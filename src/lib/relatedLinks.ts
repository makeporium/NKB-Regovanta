import { SITE_PAGES, type SitePage } from "@/lib/siteIndex";
import overrides from "@/content/related-links.json";
import { SLUG_RENAMES } from "@/lib/slugRenames";

// DEV-08: "Related services and guides" for every service / industry page.
// Defaults are derived from the URL structure and keyword overlap. To hand-pick links for a page, add it to
// src/content/related-links.json:  { "/services/x": [{ "label": "...", "to": "/services/y", "kind": "Guide" }] }

export interface RelatedLink {
  label: string;
  to: string;
  kind: "Hub" | "Related service" | "Guide" | "Case study";
}

const STOPWORDS = new Set([
  "and", "of", "in", "for", "to", "the", "a", "or", "with", "on", "services", "service", "consultant", "consulting",
  "registration", "regulatory", "medical", "device", "devices", "india", "guide", "how", "get",
]);

function tokens(route: string): string[] {
  return route
    .split(/[/-]/)
    .map((t) => t.toLowerCase())
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function overlap(a: string[], b: string[]): number {
  const set = new Set(a);
  return b.filter((t) => set.has(t)).length;
}

function best(pool: SitePage[], own: string[], count: number, requireMatch: boolean): SitePage[] {
  return pool
    .map((page) => ({ page, score: overlap(own, tokens(page.route)) }))
    .filter((entry) => !requireMatch || entry.score > 0)
    .sort((x, y) => y.score - x.score || x.page.route.localeCompare(y.page.route))
    .slice(0, count)
    .map((entry) => entry.page);
}

export function getRelatedLinks(route: string): RelatedLink[] {
  const manual = (overrides as Record<string, RelatedLink[]>)[route];
  if (manual?.length) return manual;

  const own = tokens(route);
  const segments = route.split("/").filter(Boolean);
  const exists = new Map(SITE_PAGES.map((p) => [p.route, p]));
  const links: RelatedLink[] = [];

  // Hub: nearest existing ancestor (e.g. /services/cdsco-medical-device-registration-india for /services/india/free-sale-certificate-fsc).
  let hub: SitePage | undefined;
  for (let i = segments.length - 1; i >= 1 && !hub; i--) {
    const ancestor = "/" + segments.slice(0, i).join("/");
    // A moved hub (e.g. /services/india) is found at its new descriptive URL.
    hub = exists.get(ancestor) ?? exists.get(SLUG_RENAMES[ancestor] ?? "");
  }
  if (hub) links.push({ label: hub.title, to: hub.route, kind: "Hub" });

  // Siblings: other pages at the same depth under the same parent; fall back to the same top-level section.
  const parent = "/" + segments.slice(0, -1).join("/");
  const depth = segments.length;
  const notSelf = (p: SitePage) => p.route !== route && p.route !== hub?.route;
  const sameParent = SITE_PAGES.filter(
    (p) => notSelf(p) && p.route.startsWith(parent + "/") && p.route.split("/").filter(Boolean).length === depth,
  );
  const sameSection = SITE_PAGES.filter(
    (p) => notSelf(p) && p.route.split("/")[1] === segments[0] && p.route.split("/").filter(Boolean).length > 1,
  );
  for (const page of best(sameParent.length >= 2 ? sameParent : sameSection, own, 3, false)) {
    links.push({ label: page.title, to: page.route, kind: "Related service" });
  }

  // Guide: keyword match first, then a market-level match (e.g. "india", "eu"), then the Insights hub.
  const insights = SITE_PAGES.filter((p) => p.route.startsWith("/insights/"));
  const looseTokens = (r: string) => r.split(/[/-]/).map((t) => t.toLowerCase()).filter((t) => t.length > 1);
  const guide =
    best(insights, own, 1, true)[0] ??
    insights
      .map((page) => ({ page, score: overlap(looseTokens(route), looseTokens(page.route)) }))
      .filter((entry) => entry.score > 0)
      .sort((x, y) => y.score - x.score || x.page.route.localeCompare(y.page.route))[0]?.page ??
    exists.get("/insights");
  if (guide) links.push({ label: guide.title, to: guide.route, kind: "Guide" });

  const caseStudy =
    best(SITE_PAGES.filter((p) => p.route.startsWith("/case-studies/")), own, 1, true)[0] ?? exists.get("/case-studies");
  if (caseStudy) links.push({ label: caseStudy.title, to: caseStudy.route, kind: "Case study" });

  return links;
}
