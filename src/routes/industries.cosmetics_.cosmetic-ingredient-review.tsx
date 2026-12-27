import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["cosmetic-ingredient-review"];

export const Route = createFileRoute("/industries/cosmetics_/cosmetic-ingredient-review")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetic Ingredient & Toxicology Review | NKB Regovanta" },
      {
        name: "description",
        content:
          "Toxicological safety profiling, SCCS & CIR evidence evaluation, and global regulatory restriction audits for individual cosmetic raw ingredients.",
      },
      { property: "og:title", content: "Cosmetic Ingredient & Toxicology Review | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Toxicological safety profiling, SCCS & CIR evidence evaluation, and global regulatory restriction audits for individual cosmetic raw ingredients.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-ingredient-review" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetic Ingredient & Toxicology Review | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Toxicological safety profiling, SCCS & CIR evidence evaluation, and global regulatory restriction audits for individual cosmetic raw ingredients.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-ingredient-review" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
