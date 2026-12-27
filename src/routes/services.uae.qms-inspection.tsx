import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute("/services/uae/qms-inspection")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP QMS & Inspection Readiness (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE establishment inspection and QMS readiness in UAE. ISO 13485 alignment, medical warehouse audits, distribution controls, and CAPA remediation.",
      },
      { property: "og:title", content: "MOHAP QMS & Inspection Readiness (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE establishment inspection and QMS readiness in UAE. ISO 13485 alignment, medical warehouse audits, distribution controls, and CAPA remediation.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/uae/qms-inspection",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP QMS & Inspection Readiness (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE establishment inspection and QMS readiness in UAE. ISO 13485 alignment, medical warehouse audits, distribution controls, and CAPA remediation.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/qms-inspection",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE QMS Inspection Preparation (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "QMS inspection readiness consulting for medical device establishments in the UAE - pre-inspection gap assessment, ISO 13485, GDP, and audit preparation.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEQMSInspectionPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "obsidian-skyline",
  eyebrow: "ISO 13485 & UAE GDP",
  h1: "QMS, Establishment & Inspection Readiness (UAE)",
  heroSummary:
    "Product Registration and Local Establishment Controls Must Work Together. The UAE commercial route involves both product registration and appropriately licensed local entities. Quality-system and establishment controls should therefore support storage, distribution, complaints, traceability, document control and regulatory communication for the registered device portfolio.",
  ctaLabel: "Prepare Your UAE Compliance System",
  overviewHeading:
    "Objective Evidence & Audit Readiness for UAE Medical Warehouses and QMS",
  overviewParagraphs: [
    "Federal regulators in the UAE verify that licensed medical warehouses, marketing offices, and distributors actively operate compliant Quality Management Systems (ISO 13485) and UAE Good Distribution Practice (GDP) controls - not just written SOP binders.",
    "During an inspection, auditors trace physical product receipts, continuous calibrated temperature and humidity logs, quarantine segregation areas, batch/serial distribution records to hospitals, complaint/vigilance escalation logs, and CAPA closure records.",
    "NKB Regovanta runs realistic mock inspections, identifies high-risk GDP and QMS gaps ahead of official visits, coaches warehouse and QA staff on audit interviews, sets up war-room logistics, and supports root-cause CAPA remediation to close non-conformities cleanly.",
  ],
  highlightTitle: "What UAE Inspectors Verify Live",
  highlightPoints: [
    "Continuous calibrated temperature/humidity logging and cold-chain mapping records.",
    "Physical and electronic quarantine segregation for damaged or held inventory.",
    "Rapid lot/serial traceability from port entry to individual hospital customers.",
    "Closed-loop linkage connecting complaints, vigilance reports, and CAPAs.",
  ],
  tableHeading: "UAE QMS & Establishment Inspection Readiness Matrix",
  tableHeaders: ["Audit Domain", "Reference Standard", "Objective Evidence Checked"],
  tableRows: [
    {
      col1: "Establishment Licensing",
      col2: "Federal Decree-Law No. 38/2024",
      col3: "Active license scope covering stored/distributed device categories and sites.",
    },
    {
      col1: "Storage & Cold Chain",
      col2: "UAE GDP Guidelines",
      col3: "Temperature mapping, calibrated dataloggers, alarm logs, and pest control.",
    },
    {
      col1: "Quarantine & Segregation",
      col2: "ISO 13485 / GDP",
      col3: "Locked physical cages and ERP holds preventing dispatch of non-conforming goods.",
    },
    {
      col1: "Batch Traceability",
      col2: "Distribution & Recall Readiness",
      col3: "Delivery notes and serial logs enabling rapid mock-recall reconciliation.",
    },
    {
      col1: "Complaints & CAPA",
      col2: "ISO 13485 Sec. 8.2 / 8.5",
      col3: "Escalation timelines, root-cause proof, and effectiveness verification records.",
    },
    {
      col1: "Document & Training",
      col2: "ISO 13485 Sec. 4.2 / 6.2",
      col3: "Controlled SOP revisions, DMR/DHR access, and staff role competency matrices.",
    },
  ],
  pillarsHeading: "Six Pillars of UAE Inspection Readiness",
  pillarsSubheading:
    "Testing real operational records the way inspectors do so gaps close before audit day.",
  pillars: [
    {
      title: "License Scope Audit",
      desc: "Confirm local warehouse and marketing office permits actively cover every registered device class handled.",
    },
    {
      title: "GDP & Climate Verification",
      desc: "Inspect ambient/cold-chain mapping, calibration certificates, excursion handling, and pest control logs.",
    },
    {
      title: "Traceability & Mock Recalls",
      desc: "Run live lot-trace drills from warehouse receipt to hospital dispatch and confirm rapid reconciliation.",
    },
    {
      title: "Outsourced Partner Controls",
      desc: "Review quality agreements, 3PL contract warehouses, and critical supplier oversight records.",
    },
    {
      title: "Mock Audit & Staff Coaching",
      desc: "Simulate inspector questioning and document-retrieval pacing across QA and warehouse teams.",
    },
    {
      title: "Finding & CAPA Closure",
      desc: "Draft root-cause evaluations, containment actions, and objective closure evidence for official observations.",
    },
  ],
  triggers: [
    "Preparing for a MOHAP regulatory inspection of a licensed medical warehouse or marketing office",
    "Aligning quality management procedures with ISO 13485 and UAE Good Distribution Practice (GDP)",
    "Auditing cold-chain storage facilities, temperature mapping, and batch traceability systems",
    "Responding to MOHAP inspection findings, non-conformities, or corrective action requests",
  ],
  challenges: [
    "Can the local warehouse prove consistent temperature and humidity controls through continuous datalogger records?",
    "Are non-conforming or quarantined devices physically segregated and electronically locked?",
    "Is every batch distributed in the UAE traceable to specific healthcare facilities within hours?",
    "Are customer complaints and tecnovigilance reports consistently feeding CAPA investigations?",
    "Can warehouse personnel confidently explain quarantine SOPs and recall procedures to MOHAP inspectors?",
  ],
  supportTitle: "Our QMS & Warehouse Inspection Readiness Scope",
  supportItems: [
    "Local establishment license and authorized operating scope review",
    "Medical warehouse and marketing office operational readiness assessment",
    "ISO 13485 and UAE Good Distribution Practice (GDP) quality-system alignment",
    "Document control, Device Master Records, and distribution record retention",
    "Critical supplier qualification, contract warehouse, and outsourced process controls",
    "Warehouse storage, climate control, temperature monitoring, and quarantine procedures",
    "Customer complaint handling, technical investigation, and vigilance reporting procedures",
    "Traceability, batch segregation, and rapid recall simulation readiness",
    "Corrective and Preventive Action (CAPA) and change-control system implementation",
    "Personnel training matrix, organizational charts, and job responsibility definitions",
    "Internal audit and executive management review readiness",
    "MOHAP inspection support, war-room setup, and finding remediation planning",
  ],
  principleTitle: "Implementation Test:",
  principleText:
    "We test implementation rather than document presence. If an authority traces one device from receipt through distribution, complaint investigation and corrective action, the records should tell a controlled and consistent story.",
  faqs: [
    {
      q: "Is an ISO 13485 certificate alone sufficient for a UAE warehouse inspection?",
      a: "No. Inspectors examine live GDP execution inside the facility - including continuous calibrated temperature logs, physical quarantine cages, pest control, mock-recall traceability, and active staff competency records.",
    },
    {
      q: "Do contract 3PL medical warehouses also face compliance obligations?",
      a: "Yes. Any outsourced storage facility must hold appropriate UAE medical warehouse licensing and maintain documented quality agreements covering temperature monitoring, quarantine, and batch traceability.",
    },
    {
      q: "How does a mock inspection reduce compliance risk?",
      a: "It uncovers missing calibration certificates, slow record retrieval, SOP-to-practice gaps, and unclear staff explanations before official inspectors arrive.",
    },
    {
      q: "What should be submitted to close formal inspection observations?",
      a: "Each observation should receive immediate containment, documented root-cause analysis, concrete corrective/preventive actions, and objective verification evidence confirming effective closure.",
    },
  ],
  relatedLinks: [
    {
      label: "Medical Warehouse & Supply Chain",
      to: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    },
    {
      label: "Post-Market Vigilance & FSCA",
      to: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    },
    {
      label: "Local Applicant & MAH Services",
      to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
  ],
  bottomCtaTitle: "Prepare for UAE Warehouse Inspections and QMS Audits",
  bottomCtaDesc:
    "Our quality system auditors conduct mock warehouse inspections, remediate GDP non-conformities, and verify temperature traceability.",
};

function UAEQMSInspectionPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
