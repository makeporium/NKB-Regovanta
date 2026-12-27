import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["gmo-free-certification"];

export const Route = createFileRoute("/industries/cosmetics_/gmo-free-certification")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "GMO-Free Cosmetic Certification | NKB Regovanta" },
      {
        name: "description",
        content:
          "Third-party GMO-Free cosmetic certification verifying EC 1829/2003 and Directive 2001/18 botanical, starch, and biotech raw material sourcing.",
      },
      { property: "og:title", content: "GMO-Free Cosmetic Certification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Third-party GMO-Free cosmetic certification verifying EC 1829/2003 and Directive 2001/18 botanical, starch, and biotech raw material sourcing.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/gmo-free-certification" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GMO-Free Cosmetic Certification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Third-party GMO-Free cosmetic certification verifying EC 1829/2003 and Directive 2001/18 botanical, starch, and biotech raw material sourcing.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/gmo-free-certification" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
