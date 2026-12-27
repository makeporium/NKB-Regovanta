import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/ukca-labeling-and-artwork-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UKCA Labeling & Artwork Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "UKCA and transitional CE labeling compliance, UK Responsible Person (UKRP) address rules, IFU review, ISO 15223-1 symbols, and artwork audits under UK MDR 2002.",
      },
      { property: "og:title", content: "UKCA Labeling & Artwork Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "UKCA labeling, UKRP details, IFU compliance, and artwork audits for Great Britain medical devices and IVDs.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/ukca-labeling-and-artwork-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UKCA Labeling & Artwork Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "UKCA labeling, UKRP details, IFU compliance, and artwork audits for Great Britain medical devices and IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/ukca-labeling-and-artwork-compliance",
      },
    ],
  }),
  component: UkLabelingPage,
});

function UkLabelingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Services",
        eyebrow: "United Kingdom · UKCA & UKRP Labeling",
        h1: "UKCA Labeling & Artwork Compliance",
        heroSummary:
          "Compliant packaging, Instructions for Use (IFUs), and symbols are mandatory before placing medical devices or IVDs on the Great Britain market. NKB Regovanta reviews UKCA and transitional CE marks, UKRP name/address placement, English-language clarity, and claims consistency under UK MDR 2002.",
        heroImage: ukHeroImg,
        heroImageAlt: "UKCA Labeling and Artwork Compliance for Medical Devices",
        ctaLabel: "Request Labeling Audit",
        overviewHeading: "Avoiding Artwork Errors and Customs Holds in Great Britain",
        overviewParagraphs: [
          "Under UK MDR 2002, every device label and IFU supplied in Great Britain must present accurate manufacturer details, intended purpose, safety warnings, sterility/traceability symbols, and applicable conformity marks in English.",
          "For non-UK manufacturers using UKCA marking, the name and address of the appointed UK Responsible Person (UKRP) must also appear clearly on the label, outer packaging, or IFU. Our artwork review catches missing marks, symbol errors, outdated addresses, and unsupported claims before print production.",
        ],
        highlightTitle: "Key UK Labeling Requirements",
        highlightPoints: [
          "Correct UKCA mark proportions (or valid transitional CE marking)",
          "UK Responsible Person (UKRP) name & UK address placement",
          "English-language clarity across primary labels, cartons & IFUs",
          "Alignment between intended use claims, DORS records & Technical Files",
        ],
        pillarsHeading: "UK Labeling & Artwork Services",
        pillarsSubheading:
          "Comprehensive pre-print review across primary packaging, secondary cartons, IFUs, and eIFUs.",
        pillars: [
          {
            title: "UKCA & CE Mark Verification",
            desc: "Confirm correct conformity mark usage, Approved Body / Notified Body identification numbers, and mark dimensions on artwork.",
          },
          {
            title: "UKRP Name & Address Review",
            desc: "Verify mandatory UK Responsible Person designation details appear accurately alongside the legal manufacturer's address.",
          },
          {
            title: "ISO 15223-1 Symbols Audit",
            desc: "Check harmonized symbols covering sterility, single-use, lot/serial numbers, manufacturing dates, expiry, and storage conditions.",
          },
          {
            title: "IFU & eIFU Compliance",
            desc: "Review Instructions for Use against UK MDR 2002 essential requirements, contraindications, warnings, and residual risk disclosures.",
          },
          {
            title: "Claims & Intended Purpose Check",
            desc: "Verify packaging copy, brochures, and marketing claims stay strictly aligned with documented clinical evidence and risk files.",
          },
          {
            title: "Dual GB / EU Pack Harmonization",
            desc: "Optimize shared artwork layouts supporting Great Britain (UKCA/UKRP), Northern Ireland (CE/UKNI), and EU (EC REP) without clutter.",
          },
        ],
        checklistHeading: "Artwork Audit Checklist",
        checklistItems: [
          "Product name, model/reference number, and clear intended purpose",
          "Legal manufacturer name and registered address",
          "UK Responsible Person (UKRP) name and address (where required)",
          "UKCA or valid transitional CE mark with Body number (if applicable)",
          "Lot/batch/serial code, expiration date, and sterility indicators",
          "English warnings, precautions, and safe-use instructions",
        ],
        faqs: [
          {
            q: "Must the UKRP address appear directly on the device label?",
            a: "For devices bearing the UKCA mark manufactured outside the UK, the UKRP's name and UK address must appear on the label, outer packaging, or Instructions for Use as applicable under UK MDR 2002.",
          },
          {
            q: "Can a single pack carry both CE and UKCA marks?",
            a: "Yes, dual-marked packaging is widely used when the device meets both EU and UK conformity requirements and includes accurate EC REP and UKRP details without obstructing clarity.",
          },
          {
            q: "Does English-language labeling apply to all devices in Great Britain?",
            a: "Yes. All labels and Instructions for Use supplied with medical devices and IVDs in Great Britain must be clearly presented in English.",
          },
        ],
        relatedLinks: [
          {
            label: "UK Responsible Person (UKRP)",
            to: "/services/uk/uk-responsible-person-ukrp-services",
          },
          {
            label: "CE Recognition & UKCA Strategy",
            to: "/services/uk/ce-recognition-and-ukca-market-access-strategy",
          },
          {
            label: "MHRA DORS Registration",
            to: "/services/uk/mhra-dors-device-registration-system",
          },
          {
            label: "UK MDR Technical Documentation",
            to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
          },
        ],
      }}
    />
  );
}
