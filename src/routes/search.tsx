import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { SITE_PAGES } from "@/lib/siteIndex";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Search | NKB Regovanta" },
      {
        name: "description",
        content:
          "Search the NKB Regovanta website for services, industries, markets, case studies and regulatory insights.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const [query, setQuery] = useState(q ?? "");

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    return SITE_PAGES.map((page) => {
      const haystack = `${page.title} ${page.route.replace(/[-/]/g, " ")} ${page.section}`.toLowerCase();
      const hits = terms.filter((t) => haystack.includes(t)).length;
      const inTitle = terms.filter((t) => page.title.toLowerCase().includes(t)).length;
      return { page, hits, score: hits * 10 + inTitle };
    })
      .filter((r) => r.hits === terms.length)
      .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
      .slice(0, 50);
  }, [query]);

  return (
    <section className="min-h-[60vh] bg-surface pt-5 pb-10 lg:pt-6 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Search</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">Search NKB Regovanta</h1>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mt-6">
          <label htmlFor="site-search" className="sr-only">
            Search the website
          </label>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            id="site-search"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. CDSCO import licence, EU MDR, ISO 13485"
            className="w-full rounded-md border border-border bg-white py-3 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </form>

        <div className="mt-6" aria-live="polite">
          {query.trim() === "" ? (
            <p className="text-sm text-muted-foreground">
              Type a topic, country or regulation. Or browse the <Link to="/site-map" className="font-semibold text-accent hover:underline">full sitemap</Link>.
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No pages match "{query}". Try fewer or different words, browse the{" "}
              <Link to="/site-map" className="font-semibold text-accent hover:underline">sitemap</Link>, or{" "}
              <Link to="/contact" className="font-semibold text-accent hover:underline">contact us</Link>.
            </p>
          ) : (
            <>
              <p className="mb-3 text-xs text-muted-foreground">
                {results.length} result{results.length === 1 ? "" : "s"}
              </p>
              <ul className="divide-y divide-border rounded-lg border border-border bg-white">
                {results.map(({ page }) => (
                  <li key={page.route}>
                    <Link to={page.route as "/"} className="block p-4 hover:bg-surface">
                      <span className="block text-sm font-semibold text-navy">{page.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {page.section} · {page.route}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div></div>
    </section>
  );
}
