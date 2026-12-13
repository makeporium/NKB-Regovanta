import { createFileRoute, notFound } from "@tanstack/react-router";
import { useMemo } from "react";
import { InsightsListing } from "@/components/site/InsightsListing";
import { CATEGORY_DEFS, fetchInsightsIndex, mergeArticles } from "@/lib/insights";

// DEV-11: /insights/category/<slug> (us-fda, eu-mdr-ivdr, cdsco-india, ai-samd, quality-audit).
// Server-rendered and paginated (?page=N) with plain links to every post in the category.

const ORIGIN = "https://www.nkbregovanta.com";

export const Route = createFileRoute("/insights/category/$category")({
  validateSearch: (search: Record<string, unknown>): { page?: number } => {
    const n = Number(search["page"]);
    return Number.isInteger(n) && n > 1 ? { page: n } : {};
  },
  loader: async ({ params }) => {
    if (!CATEGORY_DEFS.some((def) => def.slug === params.category)) throw notFound();
    return fetchInsightsIndex();
  },
  head: ({ params, match }) => {
    const def = CATEGORY_DEFS.find((d) => d.slug === params.category);
    const page = (match.search as { page?: number }).page ?? 1;
    const label = def?.label ?? "Insights";
    const base = `${ORIGIN}/insights/category/${params.category}`;
    const suffix = page > 1 ? ` – Page ${page}` : "";
    const title = `${label} Regulatory Insights${suffix} | NKB Regovanta`;
    const description = def?.description ?? "Regulatory insights from NKB Regovanta.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: base },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: page > 1 ? `${base}?page=${page}` : base }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category: slug } = Route.useParams();
  const data = Route.useLoaderData();
  const { page } = Route.useSearch();
  const def = CATEGORY_DEFS.find((d) => d.slug === slug);
  const articles = useMemo(() => mergeArticles(data), [data]);
  return (
    <InsightsListing
      articles={articles}
      page={page ?? 1}
      category={def}
      heading={`${def?.label ?? "Insights"} Regulatory Insights`}
      intro={def?.description ?? ""}
    />
  );
}
