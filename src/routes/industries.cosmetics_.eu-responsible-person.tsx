import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["eu-responsible-person"];

export const Route = createFileRoute("/industries/cosmetics_/eu-responsible-person")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        name: "description",
        content:
          "Appointed EU Responsible Person (RP) under EC 1223/2009 handling CPNP notifications, 10-year PIF custody, authority inspections & SUE vigilance.",
      },
      { property: "og:title", content: "EU Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Appointed EU Responsible Person (RP) under EC 1223/2009 handling CPNP notifications, 10-year PIF custody, authority inspections & SUE vigilance.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/eu-responsible-person" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Appointed EU Responsible Person (RP) under EC 1223/2009 handling CPNP notifications, 10-year PIF custody, authority inspections & SUE vigilance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/eu-responsible-person" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
