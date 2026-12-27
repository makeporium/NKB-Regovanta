import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["cosmetics-certifications"];

export const Route = createFileRoute("/industries/cosmetics_/cosmetics-certifications")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetics Certifications: Vegan, Natural, GMO & Allergen | NKB Regovanta" },
      {
        name: "description",
        content:
          "Independent documentary cosmetics certifications for Vegan, Natural & Organic (ISO 16128), GMO-Free, and Gluten-Free & Soy-Free product claims.",
      },
      { property: "og:title", content: "Cosmetics Certifications: Vegan, Natural, GMO & Allergen | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Independent documentary cosmetics certifications for Vegan, Natural & Organic (ISO 16128), GMO-Free, and Gluten-Free & Soy-Free product claims.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cosmetics-certifications" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetics Certifications: Vegan, Natural, GMO & Allergen | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Independent documentary cosmetics certifications for Vegan, Natural & Organic (ISO 16128), GMO-Free, and Gluten-Free & Soy-Free product claims.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cosmetics-certifications" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
