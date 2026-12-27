import { createFileRoute } from "@tanstack/react-router";
import { CosmeticServicePageLayout } from "@/components/site/CosmeticServiceLayout";
import { COSMETICS_CORE_SERVICES } from "@/content/cosmeticsServicesCore";

const data = COSMETICS_CORE_SERVICES["safety-data-sheets"];

export const Route = createFileRoute("/industries/cosmetics_/safety-data-sheets")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Safety Data Sheets (SDS) & UFI / PCN | NKB Regovanta" },
      {
        name: "description",
        content:
          "16-section REACH/CLP, UK GB-CLP, OSHA & WHMIS Safety Data Sheets plus UFI codes and ECHA Poison Centre Notifications for ingredients and blends.",
      },
      { property: "og:title", content: "Safety Data Sheets (SDS) & UFI / PCN | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "16-section REACH/CLP, UK GB-CLP, OSHA & WHMIS Safety Data Sheets plus UFI codes and ECHA Poison Centre Notifications for ingredients and blends.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/safety-data-sheets" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Safety Data Sheets (SDS) & UFI / PCN | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "16-section REACH/CLP, UK GB-CLP, OSHA & WHMIS Safety Data Sheets plus UFI codes and ECHA Poison Centre Notifications for ingredients and blends.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/safety-data-sheets" }],
  }),
  component: () => <CosmeticServicePageLayout data={data} />,
});
