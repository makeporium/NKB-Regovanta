import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["cpsr-safety-assessment"];

export const Route = createFileRoute("/industries/cosmetics_/cpsr-safety-assessment")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CPSR & Cosmetic Safety Assessment Reports | NKB Regovanta" },
      {
        name: "description",
        content:
          "Signed EU and UK Cosmetic Product Safety Reports (CPSR Part A & Part B), Margin of Safety calculations, and US FDA MoCRA Section 608 safety files.",
      },
      { property: "og:title", content: "CPSR & Cosmetic Safety Assessment Reports | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Signed EU and UK Cosmetic Product Safety Reports (CPSR Part A & Part B), Margin of Safety calculations, and US FDA MoCRA Section 608 safety files.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cpsr-safety-assessment" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CPSR & Cosmetic Safety Assessment Reports | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Signed EU and UK Cosmetic Product Safety Reports (CPSR Part A & Part B), Margin of Safety calculations, and US FDA MoCRA Section 608 safety files.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cpsr-safety-assessment" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
