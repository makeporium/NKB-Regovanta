import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["canada-responsible-person"];

export const Route = createFileRoute("/industries/cosmetics_/canada-responsible-person")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Canada Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        name: "description",
        content:
          "Authorized Canada Responsible Person under SOR/2024-63 handling Health Canada CNF filings, Section 29 safety inquiries, and bilingual label contacts.",
      },
      { property: "og:title", content: "Canada Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Authorized Canada Responsible Person under SOR/2024-63 handling Health Canada CNF filings, Section 29 safety inquiries, and bilingual label contacts.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/canada-responsible-person" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Canada Responsible Person Services for Cosmetics | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Authorized Canada Responsible Person under SOR/2024-63 handling Health Canada CNF filings, Section 29 safety inquiries, and bilingual label contacts.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/canada-responsible-person" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
