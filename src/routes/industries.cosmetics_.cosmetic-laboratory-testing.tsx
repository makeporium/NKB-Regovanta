import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["cosmetic-laboratory-testing"];

export const Route = createFileRoute("/industries/cosmetics_/cosmetic-laboratory-testing")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetic Laboratory Testing Coordination | NKB Regovanta" },
      {
        name: "description",
        content:
          "Coordinated non-animal stability, packaging compatibility, ISO 11930 PET challenge, microbiological, SPF, HRIPT & efficacy cosmetic testing.",
      },
      { property: "og:title", content: "Cosmetic Laboratory Testing Coordination | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Coordinated non-animal stability, packaging compatibility, ISO 11930 PET challenge, microbiological, SPF, HRIPT & efficacy cosmetic testing.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-laboratory-testing" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetic Laboratory Testing Coordination | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Coordinated non-animal stability, packaging compatibility, ISO 11930 PET challenge, microbiological, SPF, HRIPT & efficacy cosmetic testing.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-laboratory-testing" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
