import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Device Labeling & IFU (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE medical device and IVD labeling in UAE. Arabic/English IFU review, packaging artwork, UDI compliance, and promotional materials.",
      },
      { property: "og:title", content: "MOHAP Device Labeling & IFU (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE medical device and IVD labeling in UAE. Arabic/English IFU review, packaging artwork, UDI compliance, and promotional materials.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Device Labeling & IFU (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE medical device and IVD labeling in UAE. Arabic/English IFU review, packaging artwork, UDI compliance, and promotional materials.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Labeling Compliance (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Medical device labeling compliance consulting for the UAE - Arabic/English language requirements, IFU review, UDI verification, and promotional claims.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAELabelingPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "ivory-arch",
  eyebrow: "Bilingual Artwork & UDI",
  h1: "Labeling, IFU, Packaging & Market-Claim Compliance (UAE)",
  heroSummary:
    "The Product Presented in the UAE Must Match the Registered Regulatory Position. Labels, IFUs, packaging and product brochures are part of the evidence submitted to MOHAP and should remain consistent with the registered intended purpose, model list, warnings, precautions and supporting evidence. English or Arabic product information may also be relevant depending on the application and product presentation.",
  ctaLabel: "Review Your UAE Labeling",
  overviewHeading:
    "Bilingual Artwork, UDI Readiness & Authorized Promotional Claims",
  overviewParagraphs: [
    "In the UAE, packaging labels, Instructions for Use (IFUs), electronic IFUs (e-IFUs), and marketing brochures are directly compared against your approved federal registration dossier. Missing Arabic content on lay-user products, inaccurate ISO 15223-1 symbols, mismatched manufacturer or local applicant details, or unsubstantiated claims can trigger customs holds or post-market compliance notices.",
    "Under Federal Decree-Law No. (38) of 2024, medical advertising and market-facing claims remain tightly linked to registered intended purpose. Unique Device Identification (UDI) barcodes (GS1/HIBCC) must align cleanly with commercial catalogue codes across primary and secondary packaging hierarchies.",
    "NKB Regovanta audits physical artwork, Arabic/English translations, e-IFU eligibility, IVD storage inserts, and sales brochures before printing or market launch so every commercial touchpoint mirrors your approved technical file.",
  ],
  highlightTitle: "Common UAE Labeling Pitfalls",
  highlightPoints: [
    "Home-use or lay-person devices lacking clear Arabic IFUs and safety warnings.",
    "Local applicant or registration details missing or outdated on secondary cartons.",
    "UDI barcodes and SKU codes diverging from the registered catalogue list.",
    "Marketing brochures introducing clinical claims absent from approved evidence.",
  ],
  tableHeading: "UAE Medical Device Labeling & Artwork Compliance Checklist",
  tableHeaders: ["Labeling Layer", "Regulatory Expectation", "Verification Focus"],
  tableRows: [
    {
      col1: "Arabic / English Language",
      col2: "Bilingual presentation based on user profile",
      col3: "Mandatory Arabic clarity for lay-user, home-care, and self-test devices.",
    },
    {
      col1: "Entity & Applicant Details",
      col2: "Manufacturer & licensed UAE applicant",
      col3: "Legal names, sites, and registration references match active federal records.",
    },
    {
      col1: "Symbols & Precautions",
      col2: "ISO 15223-1 / ISO 14971 residual risks",
      col3: "Sterility, single-use, temp/humidity, and expiry match validation studies.",
    },
    {
      col1: "UDI & Model Codes",
      col2: "GS1 / HIBCC barcode & catalogue sync",
      col3: "Unit-of-use, inner pack, and carton IDs match registered SKUs exactly.",
    },
    {
      col1: "e-IFU Controls",
      col2: "Electronic IFU hosting eligibility",
      col3: "Professional device eligibility, version control, and paper-copy request access.",
    },
    {
      col1: "Brochures & Claims",
      col2: "Approved intended purpose alignment",
      col3: "Commercial leaflets and web ads avoid off-label or drug-like assertions.",
    },
  ],
  pillarsHeading: "Six Pillars of UAE Labeling & Claim Review",
  pillarsSubheading:
    "Keeping packaging, user instructions, barcodes, and marketing collateral aligned with federal approvals.",
  pillars: [
    {
      title: "Dossier-to-Artwork Check",
      desc: "Cross-verify every field, model code, and contraindication against the approved UAE registration package.",
    },
    {
      title: "Bilingual Arabic/English QA",
      desc: "Audit translated medical terminology so warnings, precautions, and instructions read accurately in both languages.",
    },
    {
      title: "Symbol & Storage Audit",
      desc: "Confirm ISO 15223-1 icons, sterility marks, and temperature/humidity ranges match stability reports.",
    },
    {
      title: "UDI Hierarchy Verification",
      desc: "Check GS1/HIBCC barcode readability and device/production identifier alignment across carton levels.",
    },
    {
      title: "e-IFU Eligibility Check",
      desc: "Confirm digital hosting controls, revision histories, and rapid fallback for paper instructions where allowed.",
    },
    {
      title: "Market-Claim Screening",
      desc: "Screen exhibition brochures, digital ads, and distributor decks to eliminate unapproved promotional claims.",
    },
  ],
  triggers: [
    "Preparing Arabic and English product labels, packaging artwork, and IFUs for UAE market launch",
    "Verifying commercial brochures, leaflets, and promotional materials against registered MOHAP claims",
    "Implementing Unique Device Identification (UDI) barcodes on device primary and secondary packaging",
    "Updating manufacturer, licensed local marketing office, or storage condition statements on labeling",
  ],
  challenges: [
    "Does the product require mandatory Arabic instructions for use based on its intended user (lay user vs healthcare professional)?",
    "Are the licensed UAE applicant's legal details and MOHAP registration reference numbers formatted correctly?",
    "Do UDI identifiers and model reference numbers match the registered commercial catalogue exactly?",
    "Do promotional marketing claims in brochures strictly reflect the clinical intended purpose authorized by MOHAP?",
    "Are temperature, humidity, sterility, and expiration symbols completely aligned with stability validation reports?",
  ],
  supportTitle: "Our Labeling & Packaging Review Scope",
  supportItems: [
    "Product label and Instructions for Use (IFU) regulatory compliance review against MOHAP guidelines",
    "Bilingual Arabic and English language presentation review for professional and home-use medical devices",
    "Legal manufacturer and UAE licensed medical warehouse / MAH identification on packaging",
    "Warnings, contraindications, precautions, and residual risk statement harmonization",
    "Standardized symbol verification (ISO 15223-1) and localized storage/sterility condition labeling",
    "UDI barcode verification (GS1 / HIBCC) and product identifier consistency review",
    "IVD-specific labeling, reagent storage temperatures, specimen handling, and performance claims",
    "Electronic Instructions for Use (e-IFU) eligibility assessment and compliance",
    "Packaging artwork, clinical user manual, and commercial marketing brochure review",
    "Regulatory impact assessment for post-approval packaging revisions and artwork updates",
  ],
  principleTitle: "Consistency Rule:",
  principleText:
    "We compare the market-facing product against the registration dossier. A seemingly simple label change can become a regulatory issue if it changes intended purpose, indications, performance claims, user population or risk controls.",
  faqs: [
    {
      q: "Is Arabic mandatory on all UAE medical device labels and IFUs?",
      a: "Requirement depends on intended user and product type. Lay-user, home-care, and self-testing devices require clear Arabic labeling and IFUs; professional-use devices should still be verified for bilingual presentation and local applicant details.",
    },
    {
      q: "Can distributors edit brochure wording locally without regulatory review?",
      a: "No. Local sales leaflets and promotional campaigns must remain consistent with the authorized intended purpose and approved clinical evidence. Unapproved claims can create compliance and advertising violations.",
    },
    {
      q: "Do packaging or artwork updates trigger a variation filing?",
      a: "Any edit affecting indications, warnings, storage limits, claims, model codes, or legal manufacturer/applicant details should be screened for notification or variation obligations before shipment.",
    },
    {
      q: "What UDI standards are commonly used on devices entering the UAE?",
      a: "Globally recognized GS1 and HIBCC formats are standard. Ensure the barcode payload matches model reference numbers and packaging levels documented in your registration dossier.",
    },
  ],
  relatedLinks: [
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "Changes, Variations & Renewals",
      to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    },
    {
      label: "IVD Registration & Performance",
      to: "/services/uae/ivd-registration-and-performance-evidence-uae",
    },
  ],
  bottomCtaTitle: "Harmonize Your Bilingual Packaging and Promotional Claims for the UAE",
  bottomCtaDesc:
    "Our labeling consultants audit artwork for federal compliance, verify Arabic/English IFUs, and validate UDI identifiers.",
};

function UAELabelingPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
