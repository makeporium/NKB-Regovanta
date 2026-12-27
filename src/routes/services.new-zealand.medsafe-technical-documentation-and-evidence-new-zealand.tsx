import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Technical Documentation & Safety | NKB Regovanta" },
      {
        name: "description",
        content:
          "Technical file substantiation and safety evidence for medical devices in New Zealand - ISO 14971 risk, clinical evaluation, and Medsafe audit readiness.",
      },
      { property: "og:title", content: "NZ Technical Documentation & Safety | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Technical file substantiation and safety evidence for medical devices in New Zealand - ISO 14971 risk, clinical evaluation, and Medsafe audit readiness.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Technical Documentation & Safety | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Technical file substantiation and safety evidence for medical devices in New Zealand - ISO 14971 risk, clinical evaluation, and Medsafe audit readiness.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Technical Documentation & Safety/Performance Evidence",
          description:
            "Technical file compilation, ISO 14971 risk management, clinical evaluation, and Medsafe safety evidence for medical devices supplied in New Zealand.",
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
  component: NZTechnicalDocPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "harbour-pine",
  eyebrow: "Evidence Substantiation",
  h1: "Medsafe Technical Documentation & Evidence (New Zealand)",
  heroSummary:
    "The Sponsor Must Be Able to Substantiate the Device Behind the WAND Entry. WAND is not a technical-dossier approval process, but a sponsor still has legal responsibilities for the safety of devices supplied in New Zealand. Technical evidence therefore needs to remain available and coherent enough to support the intended purpose, risk controls, performance claims and any Medsafe safety investigation or market action.",
  ctaLabel: "Review Your New Zealand Technical Evidence",
  overviewHeading:
    "Audit-Ready Safety & Performance Substantiation Behind Every WAND Entry",
  overviewParagraphs: [
    "Although New Zealand does not require uploading a full technical dossier during routine WAND notification, Medsafe expects every Sponsor to stand behind the safety, quality, and performance of supplied products. If an adverse event, complaint, competitor report, or safety review arises, authorities can demand immediate technical evidence substantiating the device.",
    "Leveraging existing EU MDR/IVDR STED files, Australian TGA dossiers, or US FDA 510(k)/PMA records works well when properly reconciled. Gaps emerge when commercial NZ labels diverge from tested configurations, ISO/IEC standards are outdated, or ISO 14971 risk files fail to match residual risk disclosures.",
    "NKB Regovanta audits and structures coherent technical evidence binders connecting intended purpose, classification, risk analysis, pre-clinical testing, clinical evaluation, labeling, and post-market surveillance so sponsors can answer Medsafe inquiries rapidly.",
  ],
  highlightTitle: "Core Technical Evidence Principles",
  highlightPoints: [
    "Light-touch WAND entry does not reduce underlying Medicines Act safety obligations.",
    "EU MDR, TGA, or FDA dossiers must match the exact SKUs supplied in New Zealand.",
    "ISO 14971 risk controls connect directly to verified bench, bio, and clinical reports.",
    "Immediate retrieval SLA ensures prompt defense during Medsafe safety reviews.",
  ],
  tableHeading: "New Zealand Technical Substantiation Domains",
  tableHeaders: ["Technical Domain", "Primary Standard / Basis", "Sponsor Audit Check"],
  tableRows: [
    {
      col1: "Device Design & Specs",
      col2: "Specifications, models & manufacturing sites",
      col3: "Exact SKU and manufacturer alignment with WAND records.",
    },
    {
      col1: "Risk Management",
      col2: "ISO 14971",
      col3: "Hazards, residual risks, benefit-risk conclusion & IFU warnings.",
    },
    {
      col1: "Biocompatibility & Sterile",
      col2: "ISO 10993 / Sterilization & ISO 11607",
      col3: "Finished-device testing, cycle validation & sterile barrier shelf life.",
    },
    {
      col1: "Electrical & Software",
      col2: "IEC 60601 / IEC 62304 / IEC 62366-1",
      col3: "EMC safety, software version lock, cybersecurity & human factors.",
    },
    {
      col1: "Clinical & IVD Evidence",
      col2: "CER / Clinical Data / Analytical Studies",
      col3: "Substantiates every labeled claim and diagnostic performance statement.",
    },
    {
      col1: "Labeling & PMS Plans",
      col2: "NZ IFUs, advertising & Recall Code SOPs",
      col3: "Consistent sponsor details, safety alerts & lifecycle update logs.",
    },
  ],
  pillarsHeading: "Six Pillars of Technical File Readiness",
  pillarsSubheading:
    "Transforming overseas regulatory binders into clean, instantly retrievable New Zealand substantiation files.",
  pillars: [
    {
      title: "Overseas Dossier Harmonization",
      desc: "Reconcile EU MDR, TGA Australia, or US FDA technical files cleanly to the SKUs shipped to New Zealand.",
    },
    {
      title: "ISO 14971 Traceability",
      desc: "Confirm every hazard mitigation links directly to passing test reports and communicated IFU warnings.",
    },
    {
      title: "Standards Edition Check",
      desc: "Identify superseded ISO, IEC, or ASTM citations needing gap justification or refreshed testing.",
    },
    {
      title: "Worst-Case Coverage",
      desc: "Verify family-grouping rationales scientifically justify all sizes, models, and variants supplied.",
    },
    {
      title: "Clinical & Claim Alignment",
      desc: "Cross-check CERs and IVD performance studies directly against local brochures and promotional claims.",
    },
    {
      title: "Rapid Retrieval Indexing",
      desc: "Organize sponsor-accessible folders so Medsafe inquiries receive accurate answers without scrambling.",
    },
  ],
  triggers: [
    "Establishing technical file substantiation for devices notified in the Medsafe WAND database",
    "Adapting an overseas EU MDR technical file, Australian TGA dossier, or US FDA 510(k) for New Zealand supply",
    "Responding to Medsafe safety inquiries, product quality investigations, or compliance audits",
    "Verifying end-to-end evidence traceability between risk management files, test reports, and marketed claims",
  ],
  challenges: [
    "Does the technical documentation support the exact device configuration and intended use supplied in NZ?",
    "Can the sponsor produce complete, current technical files upon Medsafe request without delay?",
    "Are test standards and editions recognized and accepted by international consensus and Medsafe?",
    "Do worst-case product testing rationales scientifically cover all commercial model variants?",
    "Do all risk mitigation controls in the risk file have corresponding, verified test reports?",
  ],
  supportTitle: "Technical File Components We Compile & Review",
  supportItems: [
    "Device description, engineering specifications, models, configurations, and accessories",
    "Intended clinical purpose, indications, contraindications, and marketing claim alignment",
    "Design and manufacturing process flows, critical supplier evaluations, and facility controls",
    "Risk management file and benefit-risk documentation under ISO 14971",
    "Verification and validation testing evidence mapping",
    "Biological evaluation and biocompatibility testing evidence (ISO 10993 series)",
    "Sterilization validation and sterile barrier packaging integrity reports",
    "Packaging transit simulation and real-time / accelerated shelf-life aging evidence",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing reports (IEC 60601)",
    "Software lifecycle documentation, architecture, and cybersecurity verification (IEC 62304)",
    "Usability and human factors engineering documentation (IEC 62366-1)",
    "Clinical evaluation reports (CER) and clinical safety/efficacy evidence for medical devices",
    "Analytical and clinical performance evaluation evidence for IVDs",
    "Labeling, Instructions for Use (IFU), and promotional brochure consistency review",
    "Post-market surveillance plans and lifecycle documentation update procedures",
  ],
  principleTitle: "Evidence Chain Standard:",
  principleText:
    "We review the technical file as one evidence chain: Intended Purpose -> Classification -> Risk -> Verification / Validation -> Clinical or Performance Evidence -> Labelling -> Post-Market. A WAND entry may be simple, but the evidence behind the device should still withstand safety scrutiny.",
  faqs: [
    {
      q: "Must we submit our technical file to Medsafe before selling?",
      a: "No. Routine WAND notification does not require uploading technical dossiers upfront. However, the sponsor must maintain access to sufficient safety and performance evidence to substantiate claims and answer Medsafe inquiries.",
    },
    {
      q: "Can we leverage Australian TGA or EU MDR technical documentation?",
      a: "Yes. Existing international technical files are strong starting points, provided models, claims, sponsor details, and standard editions reflect the exact product supplied in New Zealand.",
    },
    {
      q: "Why audit brochures alongside technical files?",
      a: "New Zealand restricts misleading or unsubstantiated therapeutic claims. Commercial marketing wording must stay backed by documented clinical and risk evidence.",
    },
    {
      q: "When might Medsafe ask to review technical documentation?",
      a: "Triggers commonly include serious adverse events, safety alerts, overseas recalls, product quality complaints, advertising reviews, or compliance verification checks.",
    },
  ],
  relatedLinks: [
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "Testing Strategy & Lab Support",
      to: "/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
    },
    {
      label: "Medsafe Inquiries & Response",
      to: "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
    },
    {
      label: "Labelling, IFU & Advertising",
      to: "/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
    },
  ],
  bottomCtaTitle: "Substantiate Your Medical Device with Complete Technical Evidence",
  bottomCtaDesc:
    "Our regulatory engineers compile technical documentation, map evidence matrices, and ensure Medsafe audit readiness.",
};

function NZTechnicalDocPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
