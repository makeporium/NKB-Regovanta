import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["regulatory-due-diligence"];

export const Route = createFileRoute("/industries/cosmetics_/regulatory-due-diligence")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetics M&A Regulatory Due Diligence | NKB Regovanta" },
      {
        name: "description",
        content:
          "Buy-side and sell-side cosmetic M&A regulatory due diligence auditing PIF dossiers, safety assessments, claims risk, QA/QC, and remediation costs.",
      },
      { property: "og:title", content: "Cosmetics M&A Regulatory Due Diligence | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Buy-side and sell-side cosmetic M&A regulatory due diligence auditing PIF dossiers, safety assessments, claims risk, QA/QC, and remediation costs.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/regulatory-due-diligence" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetics M&A Regulatory Due Diligence | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Buy-side and sell-side cosmetic M&A regulatory due diligence auditing PIF dossiers, safety assessments, claims risk, QA/QC, and remediation costs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/regulatory-due-diligence" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
