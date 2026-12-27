import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import { CATEGORY_DEFS, PAGE_SIZE, inCategory, type CategoryDef, type InsightCard } from "@/lib/insights";

/**
 * Shared listing for /insights and /insights/category/:category.
 * Pagination and category pills are real links (plain <a href>) so every post is crawlable. (DEV-11)
 */
export function InsightsListing({
  articles,
  page,
  category,
  heading,
  intro,
}: {
  articles: InsightCard[];
  page: number;
  category?: CategoryDef | undefined;
  heading: string;
  intro: string;
}) {
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();

  const inScope = useMemo(
    () => (category ? articles.filter((a) => inCategory(a, category)) : articles),
    [articles, category],
  );

  const searching = term.length > 0;
  const results = useMemo(
    () =>
      searching
        ? articles.filter((a) => `${a.title} ${a.desc} ${a.category}`.toLowerCase().includes(term)).slice(0, 36)
        : inScope,
    [articles, inScope, searching, term],
  );

  const totalPages = Math.max(1, Math.ceil(inScope.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visible = searching ? results : inScope.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const basePath = category ? `/insights/category/${category.slug}` : "/insights";

  return (
    <>
      <section className="bg-surface pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b3a96]">
            <ShieldCheck className="h-3.5 w-3.5" /> MedTech Intelligence &amp; Regulatory Insights
          </div>
          <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">{heading}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</p>

          <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-center gap-4 sm:flex-row">
            <input
              type="search"
              aria-label="Search articles"
              placeholder="Search articles by regulation, device type, or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm text-navy shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <nav aria-label="Insight categories" className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <PillLink to="/insights" active={!category}>ALL</PillLink>
            {CATEGORY_DEFS.map((def) => (
              <PillLink key={def.slug} to={`/insights/category/${def.slug}`} active={category?.slug === def.slug}>
                {def.label}
              </PillLink>
            ))}
          </nav>
        </div>

        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
            <p className="text-sm font-bold uppercase tracking-wider text-navy/70">
              {searching
                ? `${results.length} result${results.length === 1 ? "" : "s"}`
                : `${inScope.length} Regulatory Publications`}
            </p>
            {!searching && totalPages > 1 && (
              <span className="text-xs font-medium text-navy/50">Page {currentPage} of {totalPages}</span>
            )}
          </div>

          {visible.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No articles match your search.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((article, index) => (
                <div
                  key={article.id}
                  className="card-elevated group flex flex-col overflow-hidden rounded-xl border border-border/50 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
                >
                  <Link to={article.route as "/"} preload="intent" className="relative block overflow-hidden">
                    <div className="absolute left-4 top-4 z-10 rounded-sm bg-navy/90 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur-sm">
                      {article.category}
                    </div>
                    <img
                      src={article.img}
                      alt={article.title}
                      width={640}
                      height={224}
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-7">
                    <Link to={article.route as "/"} preload="intent">
                      <h2 className="line-clamp-2 text-lg font-bold leading-snug text-navy transition-colors group-hover:text-accent">
                        {article.title}
                      </h2>
                    </Link>
                    <p className="mt-3 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-navy/70">{article.desc}</p>
                    <Link
                      to={article.route as "/"}
                      preload="intent"
                      className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide text-[#0b3a96] transition-colors hover:text-accent"
                    >
                      Read Full Guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!searching && totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {currentPage > 1 && (
                <PageLink basePath={basePath} page={currentPage - 1} rel="prev">Previous</PageLink>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <PageLink key={n} basePath={basePath} page={n} active={n === currentPage}>{String(n)}</PageLink>
              ))}
              {currentPage < totalPages && (
                <PageLink basePath={basePath} page={currentPage + 1} rel="next">Next</PageLink>
              )}
            </nav>
          )}
        </div>
      </section>

      <CTABand
        title="Need expert guidance on your medical device regulatory strategy?"
        description="Connect with NKB Regovanta's senior specialists for US FDA, EU MDR, CDSCO, and international compliance assurance."
        action="Contact Our Regulatory Team"
      />
    </>
  );
}

function PillLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={to as "/"}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide shadow-sm transition-all ${
        active
          ? "scale-105 border-2 border-[#0b3a96] bg-[#0b3a96] text-white shadow-md"
          : "border-2 border-slate-300 bg-white text-slate-800 hover:border-[#0b3a96] hover:bg-slate-50 hover:text-[#0b3a96]"
      }`}
    >
      {children}
    </Link>
  );
}

function PageLink({
  basePath,
  page,
  active = false,
  rel,
  children,
}: {
  basePath: string;
  page: number;
  active?: boolean;
  rel?: "prev" | "next";
  children: React.ReactNode;
}) {
  return (
    <Link
      to={basePath as "/"}
      search={(page > 1 ? { page } : {}) as never}
      rel={rel}
      aria-current={active ? "page" : undefined}
      className={`min-w-10 rounded-md border px-3 py-2 text-center text-sm font-semibold ${
        active ? "border-[#0b3a96] bg-[#0b3a96] text-white" : "border-slate-300 bg-white text-slate-800 hover:border-[#0b3a96] hover:text-[#0b3a96]"
      }`}
    >
      {children}
    </Link>
  );
}
