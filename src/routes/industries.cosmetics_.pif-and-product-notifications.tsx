import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["pif-and-product-notifications"];

export const Route = createFileRoute("/industries/cosmetics_/pif-and-product-notifications")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Product Information File (PIF) & CPNP / SCPN | NKB Regovanta" },
      {
        name: "description",
        content:
          "Article 11 Product Information File compilation, EU CPNP notifications, UK SCPN portal submissions, and 10-year compliance dossier maintenance.",
      },
      { property: "og:title", content: "Product Information File (PIF) & CPNP / SCPN | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Article 11 Product Information File compilation, EU CPNP notifications, UK SCPN portal submissions, and 10-year compliance dossier maintenance.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/pif-and-product-notifications" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Product Information File (PIF) & CPNP / SCPN | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Article 11 Product Information File compilation, EU CPNP notifications, UK SCPN portal submissions, and 10-year compliance dossier maintenance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/pif-and-product-notifications" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
