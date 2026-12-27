import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["vegan-certification"];

export const Route = createFileRoute("/industries/cosmetics_/vegan-certification")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Vegan Certification for Cosmetics | NKB Regovanta" },
      {
        name: "description",
        content:
          "Documentary Vegan cosmetic certification verifying zero animal-derived inputs (carmine, beeswax, lanolin), zero animal testing & clean GMP controls.",
      },
      { property: "og:title", content: "Vegan Certification for Cosmetics | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Documentary Vegan cosmetic certification verifying zero animal-derived inputs (carmine, beeswax, lanolin), zero animal testing & clean GMP controls.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/vegan-certification" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vegan Certification for Cosmetics | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Documentary Vegan cosmetic certification verifying zero animal-derived inputs (carmine, beeswax, lanolin), zero animal testing & clean GMP controls.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/vegan-certification" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
