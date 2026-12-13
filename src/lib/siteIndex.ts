import manifest from "@/generated/sitemap-pages.json";

// Index of every indexable static page, derived from the generated sitemap manifest
// (regenerated on each build by `npm run seo:sitemap`). Titles are derived from the URL slug.

export interface SitePage {
  route: string;
  title: string;
  section: string;
}

const SECTION_LABELS: Record<string, string> = {
  services: "Services",
  industries: "Industries",
  insights: "Insights & Articles",
  "case-studies": "Case Studies",
  markets: "Markets",
};

const ACRONYMS = new Set([
  "fda", "cdsco", "ivd", "ivdr", "mdr", "eu", "uk", "usa", "uae", "iso", "qms", "mdsap", "samd", "ai", "tga", "artg",
  "mhra", "sfda", "mohap", "anvisa", "ce", "udi", "pms", "psur", "ukca", "ukrp", "wpc", "cpsr", "pif", "gmp", "nz", "ukrp", "us",
]);

function titleCase(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word, i) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      if (i > 0 && ["and", "of", "in", "for", "to", "the", "a", "or", "with", "on"].includes(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export const SITE_PAGES: SitePage[] = (manifest as { route: string }[])
  .map(({ route }) => {
    const parts = route.split("/").filter(Boolean);
    const top = parts[0] ?? "";
    const last = parts[parts.length - 1] ?? "";
    return {
      route,
      title: route === "/" ? "Home" : titleCase(last),
      section: route === "/" ? "Company" : SECTION_LABELS[top] ?? "Company",
    };
  })
  .sort((a, b) => a.route.localeCompare(b.route));

export function groupPagesBySection(pages: SitePage[] = SITE_PAGES): [string, SitePage[]][] {
  const groups = new Map<string, SitePage[]>();
  for (const page of pages) {
    const list = groups.get(page.section) ?? [];
    list.push(page);
    groups.set(page.section, list);
  }
  const order = ["Company", "Services", "Industries", "Markets", "Case Studies", "Insights & Articles"];
  return [...groups.entries()].sort(([a], [b]) => {
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}
