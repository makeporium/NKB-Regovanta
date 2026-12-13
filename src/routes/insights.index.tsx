import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { InsightsListing } from "@/components/site/InsightsListing";
import { fetchInsightsIndex, mergeArticles } from "@/lib/insights";
import { canonicalLink } from "@/lib/seoLinks";

const baseHead = () => ({
    meta: [
      { title: "Global Regulatory Knowledge Hub | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert medical device regulatory insights, compliance guides, and market access intelligence covering US FDA, EU MDR, CDSCO, ISO 13485, and IVDR.",
      },
      { property: "og:title", content: "Global Regulatory Knowledge Hub | NKB Regovanta" },
      {
        property: "og:description",
        content: "Expert medical device regulatory insights, compliance guides, and market access intelligence covering US FDA, EU MDR, CDSCO, ISO 13485, and IVDR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/insights" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Global Regulatory Knowledge Hub | NKB Regovanta" },
      { name: "twitter:description", content: "Expert medical device regulatory insights, compliance guides, and market access intelligence covering US FDA, EU MDR, CDSCO, ISO 13485, and IVDR." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/insights" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Global Regulatory Knowledge Hub",
          url: "https://www.nkbregovanta.com/insights",
          description: "Expert medical device regulatory insights, compliance guides, and market access intelligence covering US FDA, EU MDR, CDSCO, ISO 13485, and IVDR.",
          publisher: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com"
          }
        })
      }
    ],
  });

export const Route = createFileRoute("/insights/")({
  // DEV-11: paginated list, ?page=N. Each page is server-rendered with plain links to every post on it.
  validateSearch: (search: Record<string, unknown>): { page?: number } => {
    const n = Number(search["page"]);
    return Number.isInteger(n) && n > 1 ? { page: n } : {};
  },
  loader: () => fetchInsightsIndex(),
  head: ({ match }) => {
    const base = baseHead();
    const page = (match.search as { page?: number }).page ?? 1;
    if (page <= 1) return base;
    return {
      ...base,
      meta: base.meta.map((m) =>
        "title" in m ? { title: `Global Regulatory Knowledge Hub – Page ${page} | NKB Regovanta` } : m,
      ),
      links: canonicalLink(`https://www.nkbregovanta.com/insights?page=${page}`),
    };
  },
  component: Insights,
});

function Insights() {
  const data = Route.useLoaderData();
  const { page } = Route.useSearch();
  const articles = useMemo(() => mergeArticles(data), [data]);
  return (
    <InsightsListing
      articles={articles}
      page={page ?? 1}
      heading="Global Regulatory Knowledge Hub"
      intro="Authoritative perspectives, in-depth technical analysis, and actionable compliance intelligence spanning US FDA, EU MDR, CDSCO India, and International Medical Device Standards."
    />
  );
}
