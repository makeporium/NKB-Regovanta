import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["responsible-person"];

export const Route = createFileRoute("/industries/cosmetics_/responsible-person")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetics Responsible Person & US Agent Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "Independent Responsible Person (RP) representation in the EU, UK & Canada plus MoCRA US Agent services protecting confidential formulas.",
      },
      { property: "og:title", content: "Cosmetics Responsible Person & US Agent Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Independent Responsible Person (RP) representation in the EU, UK & Canada plus MoCRA US Agent services protecting confidential formulas.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/responsible-person" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetics Responsible Person & US Agent Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Independent Responsible Person (RP) representation in the EU, UK & Canada plus MoCRA US Agent services protecting confidential formulas.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/responsible-person" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
