import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Labeling, UDI & SIUD Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA Portuguese labeling review (RDC 751/2022), IFU compliance, UDI requirements, and SIUD database management for Brazil medical devices and IVDs.",
      },
      { property: "og:title", content: "ANVISA Labeling, UDI & SIUD Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA Portuguese labeling review (RDC 751/2022), IFU compliance, UDI requirements, and SIUD database management for Brazil medical devices and IVDs.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Labeling, UDI & SIUD Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA Portuguese labeling review (RDC 751/2022), IFU compliance, UDI requirements, and SIUD database management for Brazil medical devices and IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Portuguese Labeling, IFU, UDI & SIUD Compliance (Brazil)",
          description:
            "Portuguese labeling compliance, UDI implementation, and SIUD database management for ANVISA medical device and IVD registrations.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilLabelingPage,
});

function BrazilLabelingPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 751/2022 & SIUD Database",
        h1: "ANVISA Portuguese Labeling, UDI & SIUD Compliance",
        heroSummary:
          "Brazilian market access requires labeling and instructions for use to remain consistent with the ANVISA regularization, intended purpose, manufacturer/holder information and technical evidence. UDI requirements under RDC 591/2021 are being implemented by risk class, and ANVISA's SIUD database has been operational since March 2026 under IN 426/2026.",
        ctaLabel: "Review Your Brazil Labeling & UDI Readiness",
        overviewHeading: "Synchronising Portuguese Artwork, UDI Carriers & SIUD Records",
        overviewParagraphs: [
          "Every medical device and IVD commercialized in Brazil must carry compliant Brazilian Portuguese labeling and Instructions for Use (IFU / Manual de Instruções) under RDC 751/2022 and RDC 830/2023 - accurately listing the legal manufacturer, authorized Brazil Registration Holder (Detentor do Registro / BRH), ANVISA registration/notification number, models, warnings, and validated storage/expiry details.",
          "Under RDC 591/2021, Brazil introduced Unique Device Identification (UDI) across packaging hierarchies to improve traceability and post-market vigilance. Normative Instruction IN 426/2026 sets the operational rules for transmitting and maintaining device data inside ANVISA's national SIUD database - including third-party authorizations, correction windows, and phased mandatory reporting by risk class.",
        ],
        highlightTitle: "Labeling, UDI & SIUD Essentials",
        highlightPoints: [
          "Mandatory Brazilian Portuguese labeling & IFU (RDC 751/2022 & 830/2023)",
          "BRH (Detentor do Registro) & legal manufacturer details required",
          "UDI barcode & packaging hierarchy rules under RDC 591/2021",
          "Operational SIUD database rules established by IN 426/2026",
          "e-IFU / electronic instructions options for eligible professional devices",
        ],
        tableHeading: "Brazil Labeling, UDI & SIUD Regulatory Matrix",
        tableHeaders: ["Requirement Area", "Governing Rule", "Key Compliance Deliverable"],
        tableRows: [
          { col1: "Primary/Secondary Label & IFU", col2: "RDC 751/2022 & RDC 830/2023", col3: "Portuguese artwork with BRH, ANVISA number & symbols" },
          { col1: "Electronic IFU (e-IFU)", col2: "RDC 751/2022 & RDC 657/2022", col3: "Eligibility check & accessible online/in-app manual" },
          { col1: "UDI Carrier & Packaging", col2: "RDC 591/2021", col3: "GS1/HIBCC/ICCBBA format across unit/box/shipper" },
          { col1: "SIUD Database Transmission", col2: "IN 426/2026", col3: "Validated UDI-DI attributes & update governance" },
        ],
        pillarsHeading: "Labeling, UDI & SIUD Compliance Pillars",
        pillarsSubheading:
          "Synchronized controls linking physical packaging artwork, electronic manuals, and ANVISA database entries.",
        pillars: [
          { title: "Portuguese Artwork Audit", desc: "Check mandatory fields, BRH CNPJ/address, symbols, warnings, and exact model alignment." },
          { title: "IFU & Translation Control", desc: "Verify clinical accuracy of Portuguese IFUs so claims never drift beyond global evidence." },
          { title: "e-IFU Eligibility & Access", desc: "Confirm eligibility for electronic instructions and verify version control plus print-on-request rules." },
          { title: "UDI Packaging Hierarchy", desc: "Map UDI-DI assignment across unit-of-use, primary pack, outer carton, and shipping levels." },
          { title: "SIUD Data Governance", desc: "Compile, validate, and transmit device attributes into ANVISA's SIUD portal per IN 426/2026." },
          { title: "Post-Approval Revisions", desc: "Evaluate when catalogue, artwork, or safety updates trigger new UDI-DIs or ANVISA alterations." },
        ],
        triggers: [
          "Preparing Brazilian Portuguese labels, packaging artwork, and IFUs for initial market launch",
          "Updating Brazil Registration Holder details or legal manufacturer corporate data",
          "Implementing physical and barcode UDI on medical device labels and packaging levels",
          "Preparing, formatting, or transmitting UDI data records directly to ANVISA's SIUD database",
          "Evaluating whether a proposed labeling update could affect approved clinical indications or claims",
        ],
        challenges: [
          "Does the Portuguese label accurately identify both the authorized Brazilian holder and the legal manufacturer?",
          "Are Portuguese claims identical in clinical meaning to the approved global intended use and technical file?",
          "Do UDI-DI identifiers and SIUD metadata match the regulated product models and packaging hierarchy?",
          "Does a proposed minor labeling change inadvertently introduce a new clinical indication or risk claim?",
          "Are storage temperature, humidity, sterility, and expiration statements fully supported by study validation?",
        ],
        supportTitle: "Our Labeling & UDI Support Scope",
        supportItems: [
          "Brazilian Portuguese labeling compliance review (RDC 751/2022 & RDC 830/2023)",
          "Instructions for Use (IFU / Manual de Instruções) review and translation-control strategy",
          "Legal manufacturer and Detentor do Registro (BRH) identification on primary/secondary packaging",
          "Model, catalogue code, variant, and trade name consistency review",
          "Standardized symbols, contraindications, warnings, and precautions alignment",
          "Sterility, storage condition, and validated shelf-life statement verification",
          "IVD-specific labeling, analytical performance specifications, and handling instructions",
          "Electronic labeling (e-IFU / Instruções de Uso em formato eletrônico) eligibility and implementation",
          "UDI applicability and phased implementation readiness (RDC 591/2021)",
          "UDI-DI / packaging hierarchy strategy and data governance",
          "SIUD database record compilation, verification, and transmission under IN 426/2026",
          "Change impact assessment for post-approval labeling and IFU revisions",
        ],
        principleTitle: "Consistency Rule:",
        principleText:
          "We compare the public-facing product information against the approved/notified regulatory data and technical evidence. Labels, IFUs, UDI data and ANVISA records should identify the same device and support the same intended use.",
        faqs: [
          {
            q: "Is Brazilian Portuguese mandatory on all medical device labels?",
            a: "Yes. Commercialized labels and IFUs in Brazil must be provided in Brazilian Portuguese, using recognized symbols where applicable and clearly identifying the BRH.",
          },
          {
            q: "What is the relationship between RDC 591/2021 and IN 426/2026?",
            a: "RDC 591/2021 creates Brazil's UDI system and labeling obligations, while IN 426/2026 sets the operational rules for submitting and correcting device data inside ANVISA's SIUD database.",
          },
          {
            q: "Can we reuse our EU MDR or US FDA UDI-DI in Brazil?",
            a: "Often the same accredited issuing-agency barcode (e.g., GS1, HIBCC) can be leveraged, but you must verify that all Brazilian SIUD data attributes match the ANVISA registration exactly.",
          },
          {
            q: "Does changing the BRH require relabeling?",
            a: "Yes. The label and IFU must reflect the active Detentor do Registro holding the ANVISA notification or registration for Brazilian supply.",
          },
        ],
        relatedLinks: [
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Brazil Registration Holder", to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
          { label: "IVD Registration (RDC 830)", to: "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023" },
        ],
        bottomCtaTitle: "Harmonize Your Portuguese Packaging and Maintain SIUD Compliance",
        bottomCtaDesc:
          "Our labeling consultants audit artwork for RDC 751/2022 conformity, review translations, and manage SIUD electronic submissions.",
      }}
    />
  );
}
