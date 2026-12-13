import { createFileRoute } from "@tanstack/react-router";
import { fetchArticleOverride } from "@/lib/articleOverride";
import { OriginalArticle } from "@/components/site/OriginalArticle";
import article from "@/content/articles/cdsco-medical-device-registration-guidelines-india.json";

export const Route = createFileRoute("/insights/cdsco-medical-device-registration-guidelines-india")({
  head: () => ({
    meta: [
      { title: "CDSCO Device Registration Guide India | NKB Regovanta" },
      { name: "description", content: "Prepare an Indian medical-device registration strategy using product classification, applicant roles, manufacturing or import scope, and current rules." },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "CDSCO Device Registration Guide India | NKB Regovanta" },
      { property: "og:description", content: "Prepare an Indian medical-device registration strategy using product classification, applicant roles, manufacturing or import scope, and current rules." },
      { property: "og:url", content: "https://www.nkbregovanta.com/insights/cdsco-medical-device-registration-guidelines-india" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO Device Registration Guide India | NKB Regovanta" },
      { name: "twitter:description", content: "Prepare an Indian medical-device registration strategy using product classification, applicant roles, manufacturing or import scope, and current rules." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" }
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/insights/cdsco-medical-device-registration-guidelines-india" }],
  }),
  loader: () => fetchArticleOverride("cdsco-medical-device-registration-guidelines-india"),
  component: ArticlePage,
});

function ArticlePage() {
  return <OriginalArticle article={article} />;
}
