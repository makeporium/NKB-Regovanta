import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR & IVDR Labeling & IFU Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU MDR (2017/745) and IVDR (2017/746) labeling, eIFU, ISO 15223-1 symbols, multilingual national language compliance, UDI carrier checks, and EC REP artwork audits.",
      },
      { property: "og:title", content: "EU MDR & IVDR Labeling & IFU Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Multilingual EU MDR & IVDR labeling, IFU, eIFU, ISO 15223-1 symbol, and UDI artwork review across 27 EU member states.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR & IVDR Labeling & IFU Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Multilingual EU MDR & IVDR labeling, IFU, eIFU, ISO 15223-1 symbol, and UDI artwork review.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance",
      },
    ],
  }),
  component: EULabelingPage,
});

function EULabelingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Annex I Section 23 / 20",
        h1: "EU MDR & IVDR Labeling & IFU Compliance",
        heroSummary:
          "Packaging artwork, Instructions for Use (IFUs), eIFUs, symbols, and UDI carriers must satisfy Annex I Section 23 (MDR) or Section 20 (IVDR) plus national official-language rules across all 27 EU member states. NKB Regovanta audits every label before print release.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR Labeling and IFU Compliance",
        ctaLabel: "Request EU Artwork Review",
        overviewHeading: "Preventing Customs Holds and Notified Body Findings",
        overviewParagraphs: [
          "Under EU MDR and IVDR, labeling is part of your legal safety evidence - not just packaging design. Missing MD/IVD symbols, inaccurate EC REP details, absent UDI carriers, unsupported performance claims, or untranslated IFUs routinely trigger customs detentions and major audit non-conformities.",
          "Our specialists review primary labels, outer cartons, IFUs, eIFU eligibility under Regulation (EU) 2021/2226, and multilingual translations to guarantee consistency across Technical Documentation, CER/PER, risk files, and EUDAMED.",
        ],
        highlightTitle: "Core EU Labeling Mandates",
        highlightPoints: [
          "Mandatory MD or IVD symbol per EN ISO 15223-1",
          "Legal manufacturer & EU Authorized Representative (EC REP) details",
          "UDI carrier placement (human-readable + AIDC barcode)",
          "Official member-state language coverage for labels & IFUs",
        ],
        pillarsHeading: "EU Labeling & IFU Services",
        pillarsSubheading:
          "Comprehensive pre-print artwork verification across single-market and multi-language packs.",
        pillars: [
          {
            title: "Annex I GSPR Labeling Audit",
            desc: "Line-by-line verification of labels and IFUs against EU MDR Annex I Section 23 or IVDR Annex I Section 20 requirements.",
          },
          {
            title: "ISO 15223-1 Symbol Verification",
            desc: "Check harmonized symbols covering sterility, single-use, MD/IVD indicators, EC REP, importer, lot/serial, and storage conditions.",
          },
          {
            title: "Multilingual Translation Governance",
            desc: "Verify target EU member-state language obligations for professional vs lay-user devices and review translation accuracy.",
          },
          {
            title: "eIFU Eligibility & Controls",
            desc: "Assess whether electronic Instructions for Use qualify under Regulation (EU) 2021/2226 and verify website access safeguards.",
          },
          {
            title: "UDI Carrier & Barcode Checks",
            desc: "Confirm UDI-DI, UDI-PI, packaging hierarchy levels, and direct marking alignment with EUDAMED records.",
          },
          {
            title: "Claims & Intended Purpose Alignment",
            desc: "Cross-check packaging copy and promotional claims strictly against your CE certificate, CER/PER, and risk management file.",
          },
        ],
        checklistHeading: "EU Artwork Verification Checklist",
        checklistItems: [
          "CE mark with 4-digit Notified Body number (where required)",
          "MD or IVD symbol and ISO 15223-1 mandatory traceability symbols",
          "Legal manufacturer, EC REP, and importer details (as applicable)",
          "Intended purpose, warnings, precautions & residual risk disclosures",
          "Plain-text and machine-readable AIDC UDI carrier",
          "Required national language versions for every target EU country",
        ],
        faqs: [
          {
            q: "Can we use symbols instead of translating every label term?",
            a: "Yes, harmonized ISO 15223-1 symbols reduce multilingual text burden significantly, though critical warnings and IFUs still require official target-country languages.",
          },
          {
            q: "Does every EU device qualify for electronic IFUs (eIFU)?",
            a: "No. eIFU availability is restricted to eligible professional-use categories under Regulation (EU) 2021/2226; lay-user and self-test devices generally require paper IFUs.",
          },
          {
            q: "Where must the Importer's details appear?",
            a: "EU importer name and registered address must appear on the device, its packaging, or an accompanying document without obscuring manufacturer label information.",
          },
        ],
        relatedLinks: [
          { label: "EUDAMED & UDI Compliance", to: "/services/eu/eudamed-udi-and-economic-operator-compliance" },
          { label: "EU Authorized Representative (EAR)", to: "/services/eu/european-authorized-representative-ec-rep-ear-services" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "EU CE Marking Guide", to: "/services/eu/ce-marking" },
        ],
      }}
    />
  );
}
