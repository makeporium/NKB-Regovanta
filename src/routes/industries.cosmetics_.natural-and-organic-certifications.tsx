import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["natural-and-organic-certifications"];

export const Route = createFileRoute("/industries/cosmetics_/natural-and-organic-certifications")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Natural & Organic ISO 16128 Certification | NKB Regovanta" },
      {
        name: "description",
        content:
          "ISO 16128 Natural (>=90%) and Organic (>=95% organic of natural, >=20% leave-on) cosmetic certification based on transparent formula traceability.",
      },
      { property: "og:title", content: "Natural & Organic ISO 16128 Certification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ISO 16128 Natural (>=90%) and Organic (>=95% organic of natural, >=20% leave-on) cosmetic certification based on transparent formula traceability.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/natural-and-organic-certifications" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Natural & Organic ISO 16128 Certification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ISO 16128 Natural (>=90%) and Organic (>=95% organic of natural, >=20% leave-on) cosmetic certification based on transparent formula traceability.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/natural-and-organic-certifications" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
