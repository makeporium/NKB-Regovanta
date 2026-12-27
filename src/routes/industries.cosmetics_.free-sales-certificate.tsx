import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["free-sales-certificate"];

export const Route = createFileRoute("/industries/cosmetics_/free-sales-certificate")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Free Sales Certificate (FSC) for Cosmetics | NKB Regovanta" },
      {
        name: "description",
        content:
          "Legalized Free Sales Certificates (FSC) for cosmetic exports to India, China, Saudi Arabia, UAE, South Korea, and Latin America.",
      },
      { property: "og:title", content: "Free Sales Certificate (FSC) for Cosmetics | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Legalized Free Sales Certificates (FSC) for cosmetic exports to India, China, Saudi Arabia, UAE, South Korea, and Latin America.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/free-sales-certificate" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Free Sales Certificate (FSC) for Cosmetics | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Legalized Free Sales Certificates (FSC) for cosmetic exports to India, China, Saudi Arabia, UAE, South Korea, and Latin America.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/free-sales-certificate" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
