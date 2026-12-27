import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Medical Device Labelling New Zealand | NKB Regovanta" },
      {
        name: "description",
        content:
          "Medical device labeling compliance in New Zealand - IFU, packaging artwork, sponsor details, and advertising review under Medsafe guidelines.",
      },
      { property: "og:title", content: "Medical Device Labelling New Zealand | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Medical device labeling compliance in New Zealand - IFU, packaging artwork, sponsor details, and advertising review under Medsafe guidelines.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medical Device Labelling New Zealand | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Medical device labeling compliance in New Zealand - IFU, packaging artwork, sponsor details, and advertising review under Medsafe guidelines.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Medical Device Labeling, IFU & Advertising Compliance",
          description:
            "Labeling, IFU, packaging artwork, and advertising compliance support for medical device and IVD sponsors operating under New Zealand Medsafe regulations.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "New Zealand" },
        }),
      },
    ],
  }),
  component: NZLabelingPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "silver-fern",
  eyebrow: "Medicines Act Compliance",
  h1: "Labelling, IFU & Advertising Compliance (New Zealand)",
  heroSummary:
    "The Marketed Product Must Remain Consistent With Its Intended Purpose and Evidence. Labelling and Instructions for Use should accurately communicate the device identity, intended purpose, safe use, warnings and manufacturer/sponsor information required for the New Zealand market. Advertising should not make misleading or unsupported therapeutic claims.",
  ctaLabel: "Review Your New Zealand Labelling",
  overviewHeading:
    "NZ Packaging Artwork, Sponsor Identification & Section 58 Advertising Rules",
  overviewParagraphs: [
    "In New Zealand, product labels, Instructions for Use (IFUs), electronic IFUs (e-IFUs), distributor websites, and promotional brochures are governed by the Medicines Act 1981 (including strict Section 58 restrictions against prohibited therapeutic claims) and Fair Trading truthfulness standards. Everything presented commercially must stay backed by documented technical evidence.",
    "Packaging and user manuals must identify the legal manufacturer and New Zealand Sponsor clearly, present accurate ISO 15223-1 symbols and storage conditions, match model codes registered in WAND, and avoid misleading or off-label therapeutic assertions.",
    "NKB Regovanta audits packaging artwork, e-IFU eligibility, IVD package inserts, and commercial marketing campaigns before launch so your market-facing communications stay aligned with sponsor declarations and technical files.",
  ],
  highlightTitle: "High-Priority NZ Labelling Checks",
  highlightPoints: [
    "Clear identification of both legal manufacturer and New Zealand Sponsor.",
    "Strict compliance with Section 58 Medicines Act therapeutic claim restrictions.",
    "ISO 15223-1 symbols, sterility marks, and storage limits tied to validation data.",
    "Model codes and intended use aligned identically with WAND database records.",
  ],
  tableHeading: "New Zealand Labelling, IFU & Advertising Review Checklist",
  tableHeaders: ["Review Area", "Regulatory / Standard Basis", "Verification Checkpoint"],
  tableRows: [
    {
      col1: "Manufacturer & Sponsor",
      col2: "NZ Labelling Expectations",
      col3: "Accurate legal names, NZ sponsor address, and traceable contact info.",
    },
    {
      col1: "Intended Use & Warnings",
      col2: "ISO 14971 Residual Risks",
      col3: "Contraindications, precautions, and instructions match clinical evidence.",
    },
    {
      col1: "Symbols & Storage",
      col2: "ISO 15223-1",
      col3: "Sterility, single-use, temp/humidity, and expiry mirror stability reports.",
    },
    {
      col1: "WAND Record Sync",
      col2: "2003 Regulations",
      col3: "Model codes, brand names, and descriptors match WAND notification exactly.",
    },
    {
      col1: "e-IFU Eligibility",
      col2: "Digital Instructions Controls",
      col3: "Appropriate user setting, version control, and paper-copy request route.",
    },
    {
      col1: "Advertising & Promo",
      col2: "Medicines Act Section 58",
      col3: "No prohibited disease claims or misleading superiority statements.",
    },
  ],
  pillarsHeading: "Six Pillars of NZ Labelling & Claim Governance",
  pillarsSubheading:
    "Keeping packaging, IFUs, websites, and sales collateral compliant across New Zealand.",
  pillars: [
    {
      title: "Dossier-to-Label Audit",
      desc: "Verify every claim, warning, and SKU code against technical evidence and active WAND entries.",
    },
    {
      title: "Sponsor Identification Check",
      desc: "Confirm local NZ Sponsor details appear cleanly on primary cartons, over-labels, or accompanying docs.",
    },
    {
      title: "Symbol & Shelf-Life QA",
      desc: "Check ISO 15223-1 symbols, sterile indicators, and storage limits against validation reports.",
    },
    {
      title: "IVD Insert Compliance",
      desc: "Audit specimen handling, assay limitations, and diagnostic accuracy wording on IVD inserts.",
    },
    {
      title: "e-IFU Hosting Review",
      desc: "Verify revision control, download reliability, and paper-fallback options for electronic manuals.",
    },
    {
      title: "Section 58 Ad Screening",
      desc: "Screen websites, distributor brochures, and social campaigns against prohibited therapeutic claims.",
    },
  ],
  triggers: [
    "Preparing product labels, packaging artwork, and Instructions for Use (IFU) for New Zealand market launch",
    "Verifying that commercial brochures, websites, and marketing materials comply with Medsafe advertising rules",
    "Adding New Zealand Sponsor legal contact details to primary/secondary packaging or user manuals",
    "Updating storage temperature, sterility, or clinical indication statements on packaging",
  ],
  challenges: [
    "Are the legal manufacturer and New Zealand Sponsor clearly identified on packaging or documentation?",
    "Do promotional marketing claims in brochures strictly reflect the clinical evidence in the technical file?",
    "Does marketing material avoid prohibited therapeutic claims under Section 58 of the Medicines Act?",
    "Are all model numbers, catalogue codes, and batch/lot symbols aligned with the WAND database record?",
    "Are temperature, humidity, sterility, and expiration symbols completely aligned with stability validation reports?",
  ],
  supportTitle: "Our Labeling & Advertising Review Scope",
  supportItems: [
    "Product label and Instructions for Use (IFU) regulatory compliance review against NZ Regulations",
    "Legal manufacturer and New Zealand Sponsor identification on packaging and user documentation",
    "Intended clinical purpose and therapeutic claims alignment with technical evidence",
    "Warnings, precautions, contraindications, and residual risk statement harmonization",
    "Standardized symbol verification (ISO 15223-1) and storage/sterility condition labeling",
    "Sterile, measuring, and implantable device specific labeling information review",
    "Electronic Instructions for Use (e-IFU) eligibility assessment and compliance",
    "IVD-specific labeling, specimen handling, and diagnostic performance claims review",
    "Advertising, brochure, and commercial marketing claim review under the Medicines Act 1981",
    "Regulatory impact assessment for post-approval packaging revisions and artwork updates",
  ],
  principleTitle: "Consistency Standard:",
  principleText:
    "We compare the marketed claims against the technical evidence, risk controls and WAND/sponsor information. A commercial label change can become a regulatory issue if it alters intended purpose, device description, safety information or the basis on which the sponsor classified and supplied the device.",
  faqs: [
    {
      q: "What does Section 58 of the Medicines Act 1981 restrict?",
      a: "Section 58 restricts advertisements from claiming to prevent, alleviate, or cure specified serious diseases and prohibits misleading or unsubstantiated therapeutic claims for medical devices.",
    },
    {
      q: "Can Australian or EU labels be used directly in New Zealand?",
      a: "Often yes with targeted review, provided English instructions are clear, ISO symbols match intended users, NZ Sponsor details are added where needed, and marketing claims satisfy New Zealand law.",
    },
    {
      q: "Do distributor websites fall under advertising compliance rules?",
      a: "Yes. Online product pages, downloadable PDF brochures, exhibition panels, and social media promotions are treated as advertisements and must align with substantiated intended use.",
    },
    {
      q: "When does an artwork update affect WAND records?",
      a: "Any change touching brand names, model codes, intended purpose, risk class, or legal manufacturer identity requires checking WAND accuracy and updating records promptly.",
    },
  ],
  relatedLinks: [
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "Change & Lifecycle Support",
      to: "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
    },
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
  ],
  bottomCtaTitle: "Harmonize Packaging Artwork and Promotional Claims for New Zealand",
  bottomCtaDesc:
    "Our labeling consultants audit artwork for Medsafe compliance, verify sponsor details, and review marketing claims.",
};

function NZLabelingPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
