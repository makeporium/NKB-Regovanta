import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["change-of-responsible-person"];

export const Route = createFileRoute("/industries/cosmetics_/change-of-responsible-person")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Change of Responsible Person for Cosmetics | NKB Regovanta" },
      {
        name: "description",
        content:
          "Streamlined transfer of EU & UK Responsible Person mandates via sample-based PIF auditing, seamless CPNP/SCPN handover & phased label scheduling.",
      },
      { property: "og:title", content: "Change of Responsible Person for Cosmetics | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Streamlined transfer of EU & UK Responsible Person mandates via sample-based PIF auditing, seamless CPNP/SCPN handover & phased label scheduling.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/change-of-responsible-person" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Change of Responsible Person for Cosmetics | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Streamlined transfer of EU & UK Responsible Person mandates via sample-based PIF auditing, seamless CPNP/SCPN handover & phased label scheduling.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/change-of-responsible-person" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
