import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["cosmetic-label-review"];

export const Route = createFileRoute("/industries/cosmetics_/cosmetic-label-review")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetic Label & Marketing Claims Review | NKB Regovanta" },
      {
        name: "description",
        content:
          "Pre-print cosmetic artwork audits verifying INCI lists, warnings, symbols, official languages, EU Reg 655/2013 claims, US FPLA, and Canada EN/FR.",
      },
      { property: "og:title", content: "Cosmetic Label & Marketing Claims Review | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-print cosmetic artwork audits verifying INCI lists, warnings, symbols, official languages, EU Reg 655/2013 claims, US FPLA, and Canada EN/FR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-label-review" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetic Label & Marketing Claims Review | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-print cosmetic artwork audits verifying INCI lists, warnings, symbols, official languages, EU Reg 655/2013 claims, US FPLA, and Canada EN/FR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/cosmetic-label-review" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
