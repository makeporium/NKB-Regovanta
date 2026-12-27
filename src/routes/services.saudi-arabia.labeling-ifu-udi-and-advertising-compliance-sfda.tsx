import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Device Labeling & UDI Compliance | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Saudi FDA medical device & IVD labeling compliance: Arabic and English IFU review, Saudi-DI UDI database submission, and MDS-REQ 8 packaging approval.",
      },
      { property: "og:title", content: "SFDA Device Labeling & UDI Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Saudi FDA medical device & IVD labeling compliance: Arabic and English IFU review, Saudi-DI UDI database submission, and MDS-REQ 8 packaging approval.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Device Labeling & UDI Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Saudi FDA medical device & IVD labeling compliance: Arabic and English IFU review, Saudi-DI UDI database submission, and MDS-REQ 8 packaging approval.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Labeling Compliance (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "Medical device labeling compliance consulting for the Saudi Arabia SFDA - Arabic language requirements, IFU review, and SFDA labeling standards.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiLabelingPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "MDS-REQ 8 & Saudi-DI UDI",
  h1: "Labeling, IFU, UDI & Advertising Compliance (SFDA)",
  heroSummary:
    "The Saudi-Market Product Must Match the Authorized Regulatory Position. Labeling and Instructions for Use should remain consistent with the intended purpose, technical file, risk controls and marketing authorization. Saudi requirements may also affect language presentation, manufacturer and AR information, symbols, UDI and promotional claims.",
  ctaLabel: "Review Your Saudi Labeling",
  overviewHeading:
    "Bilingual Arabic/English Labeling, Saudi-DI UDI & MDS-REQ 8 Advertising",
  overviewParagraphs: [
    "In Saudi Arabia, product labels, Instructions for Use (IFUs), electronic IFUs (e-IFUs), packaging hierarchies, and commercial promotional assets are directly audited against your approved MDMA dossier. Mismatched Authorized Representative details, missing Arabic text for lay-user products, inaccurate ISO 15223-1 symbols, or unsubstantiated Arabic marketing claims can halt customs clearance or trigger enforcement actions.",
    "Beyond packaging artwork, SFDA enforces Unique Device Identification (Saudi-DI UDI) requirements linking physical GS1/HIBCC barcode carriers across every packaging level (unit of use, inner box, outer shipper) to electronic database records. Separately, MDS-REQ 8 governs medical device advertising and promotional campaigns, requiring claims to stay strictly inside authorized clinical indications.",
    "NKB Regovanta audits physical and digital labeling from regulatory approval through commercial launch. We verify Arabic/English translation alignment, manufacturer and AR identifiers, symbol accuracy, Saudi-DI data records, e-IFU eligibility, and promotional brochure compliance under MDS-REQ 8.",
  ],
  highlightTitle: "High-Risk Labeling Errors to Prevent",
  highlightPoints: [
    "Missing Arabic IFU instructions where intended users include lay persons or home users.",
    "Outdated or missing Saudi Authorized Representative name, address, or license reference.",
    "Mismatches between physical UDI barcode packaging levels and Saudi-DI electronic records.",
    "Promotional claims under MDS-REQ 8 extending beyond approved MDMA intended purpose.",
  ],
  tableHeading: "SFDA Labeling, UDI & Advertising Compliance Checklist",
  tableHeaders: ["Compliance Layer", "Regulatory Requirement", "Verification Checkpoint"],
  tableRows: [
    {
      col1: "Language & IFU",
      col2: "Arabic & English alignment",
      col3: "Lay-use/self-test requires Arabic; technical terminology matches clinical claims.",
    },
    {
      col1: "Entity Identification",
      col2: "Manufacturer & Saudi AR details",
      col3: "Legal names, addresses, and AR identification match active GHAD records exactly.",
    },
    {
      col1: "Symbols & Warnings",
      col2: "ISO 15223-1 / ISO 14971 residual risks",
      col3: "Sterility, single-use, storage temperature, humidity, and expiry symbols match reports.",
    },
    {
      col1: "Saudi-DI UDI System",
      col2: "GS1 / HIBCC barcode & database",
      col3: "DI/PI structure and packaging hierarchy match physical carton and SFDA database.",
    },
    {
      col1: "e-IFU Eligibility",
      col2: "Electronic IFU hosting controls",
      col3: "Eligible professional device category, version control, and reliable digital access.",
    },
    {
      col1: "Advertising & Promo",
      col2: "MDS-REQ 8",
      col3: "Brochures, web claims, and event campaigns stay inside approved MDMA indications.",
    },
  ],
  pillarsHeading: "Six Pillars of Saudi Labeling & UDI Readiness",
  pillarsSubheading:
    "Protecting customs clearance and commercial launches by keeping physical artwork, UDI data, and promotional messaging synchronized.",
  pillars: [
    {
      title: "Dossier-to-Artwork Audit",
      desc: "Cross-check every label field, warning, and clinical claim against the authorized MDMA technical file.",
    },
    {
      title: "Bilingual Arabic/English Alignment",
      desc: "Ensure Arabic wording accurately conveys indications, contraindications, dosage/use steps, and safety precautions.",
    },
    {
      title: "AR & Symbol Verification",
      desc: "Confirm manufacturer details, Saudi AR identifiers, and ISO 15223-1 symbols meet current Saudi presentation rules.",
    },
    {
      title: "Saudi-DI UDI Data Alignment",
      desc: "Validate barcode syntax (GS1/HIBCC), packaging level hierarchies, and electronic Saudi-DI database submissions.",
    },
    {
      title: "e-IFU Hosting Compliance",
      desc: "Assess eligibility for electronic IFUs and confirm revision tracking, download reliability, and paper-copy request workflows.",
    },
    {
      title: "MDS-REQ 8 Ad Review",
      desc: "Screen Arabic/English brochures, websites, and exhibition campaigns against promotional authorization boundaries.",
    },
  ],
  triggers: [
    "Preparing Arabic and English product labels, packaging artwork, and IFUs for Saudi market launch",
    "Implementing physical and digital Unique Device Identification (Saudi-DI UDI) on product packaging",
    "Reviewing marketing, commercial advertising, or promotional campaign materials under MDS-REQ 8",
    "Updating manufacturer, legal Authorized Representative, or regulatory contact details on labeling",
  ],
  challenges: [
    "Does the device require mandatory Arabic instructions for use based on its intended user (lay person vs professional)?",
    "Are the Authorized Representative's legal name, establishment license number, and Saudi address displayed accurately?",
    "Do Saudi-DI UDI records in the SFDA portal match the physical packaging hierarchy (unit of use, box, carton)?",
    "Do promotional marketing claims in Arabic strictly reflect the clinical intended use authorized in the MDMA?",
    "Are temperature, humidity, sterility, and expiration symbols completely aligned with study validation reports?",
  ],
  supportTitle: "Our Labeling & Advertising Scope",
  supportItems: [
    "Product label and Instructions for Use (IFU) regulatory compliance review against SFDA standards",
    "Bilingual Arabic and English language alignment for professional and lay-user medical devices",
    "Legal manufacturer and Saudi Authorized Representative identification on primary/secondary packaging",
    "Warnings, contraindications, precautions, and residual risk statement harmonization",
    "Standardized symbol verification (ISO 15223-1) and localized storage/sterility condition labeling",
    "Saudi-DI UDI code assignment, barcode verification (GS1 / HIBCC), and electronic database submission",
    "IVD-specific labeling, reagent storage, specimen handling, and performance claim review",
    "Electronic Instructions for Use (e-IFU) eligibility assessment and secure hosting compliance",
    "Medical device advertising, commercial brochure, and promotional campaign review under MDS-REQ 8",
    "Regulatory impact assessment for post-approval packaging revisions and artwork changes",
  ],
  principleTitle: "Consistency Rule:",
  principleText:
    "We compare the label against the MDMA record, technical file and underlying evidence. A labeling change can become a regulatory change if it alters intended purpose, indication, performance claims or risk profile.",
  faqs: [
    {
      q: "Is Arabic mandatory on all medical device labels and IFUs in Saudi Arabia?",
      a: "Language requirements depend on intended user profile. Devices intended for lay persons, home use, or self-testing require clear Arabic labeling and IFUs; professional-use devices must still satisfy SFDA rules regarding bilingual presentation, warnings, and local AR details.",
    },
    {
      q: "What is Saudi-DI UDI?",
      a: "Saudi-DI is SFDA's Unique Device Identification database linking device identifiers (DIs) and production identifiers (PIs) across packaging levels to physical barcodes (GS1 or HIBCC) for traceability and vigilance.",
    },
    {
      q: "What does MDS-REQ 8 regulate?",
      a: "MDS-REQ 8 establishes SFDA requirements for medical device advertising and promotional materials, prohibiting unapproved clinical claims, misleading comparisons, or promotions inconsistent with the authorized MDMA.",
    },
    {
      q: "When does a packaging or IFU edit require regulatory assessment?",
      a: "Any edit affecting intended purpose, indications, contraindications, performance claims, storage conditions, or legal manufacturer/AR identity should be reviewed before printing to confirm whether a GHAD notification or variation is required.",
    },
  ],
  relatedLinks: [
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Changes, Renewal & Lifecycle",
      to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    },
    {
      label: "IVD Registration & Performance",
      to: "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
    },
    {
      label: "Saudi Authorized Representative",
      to: "/services/saudi-arabia/authorized-representative",
    },
  ],
  bottomCtaTitle: "Ensure Bilingual Arabic Labeling and Saudi-DI UDI Compliance",
  bottomCtaDesc:
    "Our regulatory team audits packaging artwork, translates clinical IFUs into Arabic, and manages Saudi-DI electronic submissions.",
};

function SaudiLabelingPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
