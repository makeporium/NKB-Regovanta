import { createFileRoute } from "@tanstack/react-router";
import { fetchArticleOverride } from "@/lib/articleOverride";
import { OriginalArticle } from "@/components/site/OriginalArticle";
import article from "@/content/articles/iec-62304-medical-device-software-lifecycle.json";

export const Route = createFileRoute("/insights/iec-62304-medical-device-software-lifecycle")({
  head: () => ({
    meta: [
      { title: "IEC 62304 Software Lifecycle Guide | NKB Regovanta" },
      { name: "description", content: "Organise a medical-device software lifecycle around traceable requirements, risk controls, verification, third-party software, and release records." },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "IEC 62304 Software Lifecycle Guide | NKB Regovanta" },
      { property: "og:description", content: "Organise a medical-device software lifecycle around traceable requirements, risk controls, verification, third-party software, and release records." },
      { property: "og:url", content: "https://www.nkbregovanta.com/insights/iec-62304-medical-device-software-lifecycle" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://www.nkbregovanta.com/assets/insights/software_code_validation.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "IEC 62304 Software Lifecycle Guide | NKB Regovanta" },
      { name: "twitter:description", content: "Organise a medical-device software lifecycle around traceable requirements, risk controls, verification, third-party software, and release records." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/assets/insights/software_code_validation.jpg" }
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/insights/iec-62304-medical-device-software-lifecycle" }],
  }),
  loader: () => fetchArticleOverride("iec-62304-medical-device-software-lifecycle"),
  component: ArticlePage,
});

function ArticlePage() {
  return <OriginalArticle article={article} />;
}
