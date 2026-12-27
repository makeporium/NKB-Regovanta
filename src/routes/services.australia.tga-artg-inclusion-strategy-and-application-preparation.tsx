import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-artg-inclusion-strategy-and-application-preparation",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA ARTG Inclusion & Application Preparation | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete Australia ARTG inclusion strategy and TGA Business Services (TBS) application preparation for Class I-III medical devices, AIMDs, and Class 1-4 IVDs.",
      },
      { property: "og:title", content: "TGA ARTG Inclusion & Application Preparation | NKB Regovanta" },
      { property: "og:description", content: "End-to-end TGA ARTG inclusion strategy, TBS filing, and declaration compliance for Australia." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA ARTG Inclusion & Application Preparation | NKB Regovanta" },
      { name: "twitter:description", content: "End-to-end TGA ARTG inclusion strategy, TBS filing, and declaration compliance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/tga-artg-inclusion-strategy-and-application-preparation" }],
  }),
  component: TgaArtgInclusionPage,
});

function TgaArtgInclusionPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · ARTG Inclusion & TBS Portal",
        h1: "TGA ARTG Inclusion Strategy & Application Preparation",
        heroSummary:
          "Every medical device and IVD (unless exempted) must be listed on the Australian Register of Therapeutic Goods (ARTG) before legal supply in Australia. NKB Regovanta handles grouping, Manufacturer Evidence linkage, TBS filings, and statutory declarations.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA ARTG Inclusion Strategy and Application Preparation",
        ctaLabel: "Start Your ARTG Application",
        overviewHeading: "From Classification to Active ARTG Entry",
        overviewParagraphs: [
          "ARTG applications are lodged electronically through TGA Business Services (TBS) by your designated Australian Sponsor. While Class I (non-sterile, non-measuring) devices follow a streamlined inclusion process, higher-risk classes require validated Manufacturer Evidence and may be selected for mandatory or non-mandatory application audits.",
          "Accurate GMDN terms, exact Manufacturer Evidence linkage, compliant Australian Declarations of Conformity, and up-front Essential Principles verification prevent audit escalations and costly application rejections.",
        ],
        highlightTitle: "Core ARTG Application Steps",
        highlightPoints: [
          "Confirm risk class, GMDN term & 'kind of medical device' grouping",
          "Validate Manufacturer Evidence inside TGA Business Services",
          "Verify Australian Declaration of Conformity & EP 13 labelling",
          "Prepare audit-ready technical evidence for mandatory/random audits",
        ],
        pillarsHeading: "ARTG Inclusion Services",
        pillarsSubheading:
          "Accurate electronic filings across single SKUs and broad multi-product Australian portfolios.",
        pillars: [
          { title: "Entry Grouping Optimization", desc: "Structure compliant 'kind of medical device' entries minimizing redundant application and annual charges." },
          { title: "TBS Application Preparation", desc: "Complete device summaries, intended purpose statements, variant lists, and Manufacturer Evidence links." },
          { title: "Australian DoC Verification", desc: "Draft and audit Australian Declarations of Conformity meeting TG (MD) Regulations 2002 Schedule 3." },
          { title: "Mandatory Audit Readiness", desc: "Flag applications triggering mandatory audits up front and pre-check Essential Principles, clinical & IFU files." },
          { title: "Fee & Submission Coordination", desc: "Confirm current statutory TGA application fees, submit cleanly through TBS, and track approval notices." },
          { title: "Certificate & Public Register Check", desc: "Verify issued ARTG certificates match exact legal manufacturer, Sponsor, GMDN, and variant details." },
        ],
        checklistHeading: "ARTG Filing Readiness Checklist",
        checklistItems: [
          "Appointed Australian Sponsor with active TBS portal access",
          "Approved Manufacturer Evidence (EU/MDSAP/FDA/HC/TGA) linked",
          "Confirmed TGA risk class, GMDN code & grouping logic",
          "Signed Australian Declaration of Conformity",
          "Essential Principles checklist & English EP 13 labelling",
          "Complete technical file accessible in case of TGA audit selection",
        ],
        faqs: [
          {
            q: "Can an overseas manufacturer hold an ARTG entry directly?",
            a: "No. An ARTG entry must be held by an Australian Sponsor legally established in Australia.",
          },
          {
            q: "Are annual charges payable on ARTG entries?",
            a: "Yes. TGA levies annual charges on active ARTG entries unless eligible low-volume or exemption criteria apply.",
          },
          {
            q: "Can we advertise or sell in Australia before ARTG inclusion is granted?",
            a: "No. Supplying or advertising therapeutic goods in Australia prior to active ARTG inclusion is prohibited (outside narrow exemptions such as clinical trials or Special Access Scheme).",
          },
        ],
        relatedLinks: [
          { label: "Manufacturer Evidence", to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
          { label: "TGA Classification", to: "/services/australia/tga-medical-device-and-ivd-classification" },
          { label: "Audit Defense & RFI Support", to: "/services/australia/tga-application-audit-defense-and-rfi-support" },
          { label: "ARTG Variations", to: "/services/australia/tga-artg-variations-and-significant-change-support" },
        ],
      }}
    />
  );
}
