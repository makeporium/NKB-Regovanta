import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["reach-for-cosmetics"];

export const Route = createFileRoute("/industries/cosmetics_/reach-for-cosmetics")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "REACH Compliance for Cosmetic Products | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU REACH (EC) 1907/2006 compliance for cosmetics: 1-tonne tonnage tracking, June 2026 D4/D5/D6 siloxane limits, microplastics, SVHCs & Only Representative.",
      },
      { property: "og:title", content: "REACH Compliance for Cosmetic Products | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "EU REACH (EC) 1907/2006 compliance for cosmetics: 1-tonne tonnage tracking, June 2026 D4/D5/D6 siloxane limits, microplastics, SVHCs & Only Representative.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/reach-for-cosmetics" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "REACH Compliance for Cosmetic Products | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU REACH (EC) 1907/2006 compliance for cosmetics: 1-tonne tonnage tracking, June 2026 D4/D5/D6 siloxane limits, microplastics, SVHCs & Only Representative.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/reach-for-cosmetics" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
