import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_RP_AND_CERT_SERVICES } from "@/content/cosmeticsServicesRpAndCerts";

const data = COSMETICS_RP_AND_CERT_SERVICES["gluten-free-and-soy-free-certifications"];

export const Route = createFileRoute("/industries/cosmetics_/gluten-free-and-soy-free-certifications")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Gluten-Free & Soy-Free Cosmetic Certification | NKB Regovanta" },
      {
        name: "description",
        content:
          "Cosmetic allergen verification confirming <20 ppm gluten (EC 41/2009 & FDA 21 CFR 101.91) and 100% absence of soy derivatives for lip & oral care.",
      },
      { property: "og:title", content: "Gluten-Free & Soy-Free Cosmetic Certification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Cosmetic allergen verification confirming <20 ppm gluten (EC 41/2009 & FDA 21 CFR 101.91) and 100% absence of soy derivatives for lip & oral care.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/gluten-free-and-soy-free-certifications" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gluten-Free & Soy-Free Cosmetic Certification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Cosmetic allergen verification confirming <20 ppm gluten (EC 41/2009 & FDA 21 CFR 101.91) and 100% absence of soy derivatives for lip & oral care.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/gluten-free-and-soy-free-certifications" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
