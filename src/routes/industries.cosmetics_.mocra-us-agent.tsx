import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["mocra-us-agent"];

export const Route = createFileRoute("/industries/cosmetics_/mocra-us-agent")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MoCRA US Agent & Adverse Event Contact | NKB Regovanta" },
      {
        name: "description",
        content:
          "Official US FDA MoCRA US Agent representation for foreign facilities, Cosmetics Direct FEI/SPL filings, Sec. 608 dossiers & 15-day SAE coordination.",
      },
      { property: "og:title", content: "MoCRA US Agent & Adverse Event Contact | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Official US FDA MoCRA US Agent representation for foreign facilities, Cosmetics Direct FEI/SPL filings, Sec. 608 dossiers & 15-day SAE coordination.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/mocra-us-agent" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MoCRA US Agent & Adverse Event Contact | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Official US FDA MoCRA US Agent representation for foreign facilities, Cosmetics Direct FEI/SPL filings, Sec. 608 dossiers & 15-day SAE coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/mocra-us-agent" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
