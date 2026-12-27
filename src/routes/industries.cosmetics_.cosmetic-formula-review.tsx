import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["cosmetic-formula-review"];

export const Route = createFileRoute("/industries/cosmetics_/cosmetic-formula-review")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetic Formula Review & Global Check | NKB Regovanta" },
      {
        name: "description",
        content:
          "Multi-market cosmetic formula check and full raw-material review verifying INCI compliance, restrictions, impurities, and Margin of Safety globally.",
      },
      { property: "og:title", content: "Cosmetic Formula Review & Global Check | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Multi-market cosmetic formula check and full raw-material review verifying INCI compliance, restrictions, impurities, and Margin of Safety globally.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-formula-review" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetic Formula Review & Global Check | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Multi-market cosmetic formula check and full raw-material review verifying INCI compliance, restrictions, impurities, and Margin of Safety globally.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-formula-review" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
