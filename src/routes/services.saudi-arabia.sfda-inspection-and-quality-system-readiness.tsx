import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Inspection & QMS Readiness | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA inspection and audit preparation: MDS-REQ 10 & ISO 13485 quality system gap assessments, mock inspections, and corrective action response closure.",
      },
      { property: "og:title", content: "SFDA Inspection & QMS Readiness | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA inspection and audit preparation: MDS-REQ 10 & ISO 13485 quality system gap assessments, mock inspections, and corrective action response closure.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Inspection & QMS Readiness | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA inspection and audit preparation: MDS-REQ 10 & ISO 13485 quality system gap assessments, mock inspections, and corrective action response closure.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Factory Inspection Preparation (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA factory inspection readiness consulting for medical device manufacturers in Saudi Arabia - pre-inspection gap assessment, CAPA support, and audit preparation.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiInspectionPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "MDS-REQ 10 & ISO 13485",
  h1: "SFDA Inspection & Quality-System Readiness",
  heroSummary:
    "Inspection Readiness Requires Objective Evidence, Not Only SOPs. SFDA maintains requirements for inspections and quality management systems for medical-device establishments and manufacturers. Inspection readiness should demonstrate that documented controls are actually implemented and can be traced through records.",
  ctaLabel: "Prepare for SFDA Inspection",
  overviewHeading:
    "Audit-Ready ISO 13485 & MDS-REQ 10 Inspection Preparation",
  overviewParagraphs: [
    "Under MDS-REQ 10 and SFDA's quality management system framework, manufacturers, Authorized Representatives, importers, distributors, and storage facilities are subject to on-site or remote regulatory inspections. Inspectors verify far more than whether quality SOPs exist - they trace individual lots, complaints, CAPAs, design changes, supplier audits, and sterilization records to confirm controls work in day-to-day execution.",
    "Common inspection findings arise when ISO 13485 documentation fails to connect back to real operational records: unclosed supplier non-conformances, incomplete Design History Files (DHFs), overdue calibrations in Saudi warehouses, or complaint logs missing risk-file feedback.",
    "NKB Regovanta prepares both manufacturing sites and in-Kingdom establishments through targeted MDS-REQ 10 gap assessments, end-to-end record traceability audits, mock inspections with staff interview coaching, war-room logistics, and structured root-cause CAPA remediation to close official SFDA observations.",
  ],
  highlightTitle: "What SFDA Inspectors Trace First",
  highlightPoints: [
    "Complete DMR/DHR batch records tying materials, testing, and release approvals together.",
    "Closed-loop linkage from customer complaints and vigilance reports into CAPA and risk files.",
    "Risk-based supplier qualification, quality agreements, and incoming inspection records.",
    "Live execution proof during mock audits covering shop floor, QA, and warehouse personnel.",
  ],
  tableHeading: "SFDA MDS-REQ 10 Inspection Readiness Domains",
  tableHeaders: ["QMS / Audit Domain", "Standard / SFDA Link", "Objective Evidence Reviewed"],
  tableRows: [
    {
      col1: "Document & Record Control",
      col2: "MDS-REQ 10 / ISO 13485 Sec. 4.2",
      col3: "Current revision control, DMR/DHR completeness, and archive retrieval speed.",
    },
    {
      col1: "Design & Change Control",
      col2: "ISO 13485 Sec. 7.3 / ISO 14971",
      col3: "Design History File (DHF) outputs, V&V sign-offs, and MOC risk impact reviews.",
    },
    {
      col1: "Supplier & Purchasing Controls",
      col2: "ISO 13485 Sec. 7.4",
      col3: "Approved supplier list, critical supplier audits, quality agreements, and COA checks.",
    },
    {
      col1: "Production & Sterilization",
      col2: "ISO 13485 Sec. 7.5",
      col3: "Process validations (IQ/OQ/PQ), cleanroom logs, calibration, and sterilization batches.",
    },
    {
      col1: "Complaints, Vigilance & CAPA",
      col2: "ISO 13485 Sec. 8.2 / 8.5",
      col3: "Trend charts, NCMDR escalation logs, root-cause proof, and effectiveness checks.",
    },
    {
      col1: "Warehouse & Distribution",
      col2: "MDS-REQ 9 / GSP Controls",
      col3: "Temp/humidity mapping, pest logs, quarantine areas, and FEFO dispatch traceability.",
    },
  ],
  pillarsHeading: "Six Pillars of Our Inspection Readiness Program",
  pillarsSubheading:
    "Testing your quality system the way an SFDA inspector does so gaps are fixed well before opening day.",
  pillars: [
    {
      title: "MDS-REQ 10 Gap Audit",
      desc: "Benchmark manufacturing, AR, or warehouse QMS procedures against SFDA inspection rules and ISO 13485 clauses.",
    },
    {
      title: "Traceability Thread Testing",
      desc: "Pull real lots, complaints, and engineering changes end-to-end to prove objective evidence exists across every handoff.",
    },
    {
      title: "Supplier & Outsourcing Review",
      desc: "Audit critical component suppliers, contract sterilizers, and 3PL warehouse controls for complete oversight records.",
    },
    {
      title: "Mock SFDA Inspections",
      desc: "Simulate live audit pacing, document requests, and back-room staging with frontline QA and warehouse teams.",
    },
    {
      title: "Interview & SME Coaching",
      desc: "Prepare process owners to explain validations, calibrations, CAPAs, and outsourced controls clearly and accurately.",
    },
    {
      title: "Finding & CAPA Closure",
      desc: "Draft root-cause analyses, containment plans, objective closure evidence, and formal responses to SFDA observations.",
    },
  ],
  triggers: [
    "Preparing for an SFDA on-site regulatory audit or establishment inspection in Saudi Arabia",
    "Aligning quality management procedures with SFDA requirements under MDS-REQ 10 and ISO 13485",
    "Undergoing an inspection of warehouse storage, distribution facilities, or Authorized Representative operations",
    "Responding to formal inspection observations, non-conformities, or corrective action requests from the SFDA",
  ],
  challenges: [
    "Can the organization demonstrate active, controlled implementation through records rather than written SOPs alone?",
    "Are design and manufacturing changes systematically traced back to risk management file updates?",
    "Are supplier quality controls and audits commensurate with the critical risk level of supplied components?",
    "Are customer complaints and tecnovigilance reports consistently feeding CAPA investigations?",
    "Can personnel comfortably explain outsourced processes, warehouse controls, and calibration records during an SFDA audit?",
  ],
  supportTitle: "Our Inspection & QMS Readiness Scope",
  supportItems: [
    "Quality Management System (QMS) gap assessment against MDS-REQ 10 and ISO 13485",
    "Document and record-control readiness (Device Master Records, Device History Records)",
    "Design and development control evidence review (Design History Files)",
    "Risk management implementation and post-production feedback loops (ISO 14971)",
    "Purchasing controls, critical supplier evaluations, and incoming inspection records",
    "Process validation, cleanroom environmental monitoring, and sterilization records",
    "Customer complaint handling, technical investigation, and vigilance reporting records",
    "Corrective and Preventive Action (CAPA) system effectiveness review",
    "Management of change (MOC) and design change control implementation records",
    "Internal audit and executive management review readiness",
    "Mock inspection, personnel interview coaching, and audit war-room preparation",
    "Response drafting, root cause analysis, and CAPA submission for SFDA inspection findings",
  ],
  principleTitle: "Audit Readiness Test:",
  principleText:
    "Our inspection question is simple: if SFDA follows one real device, complaint, change or supplier issue through your system, can the organization demonstrate consistent, controlled and effective implementation?",
  faqs: [
    {
      q: "Does SFDA inspect only local Saudi establishments or overseas manufacturers too?",
      a: "SFDA maintains authority to inspect both local Saudi establishments (ARs, importers, distributors, warehouses, local factories) and overseas manufacturing facilities depending on risk profile, licensing scope, or compliance triggers.",
    },
    {
      q: "Is an ISO 13485 certificate enough to pass an SFDA inspection?",
      a: "ISO 13485 certification provides a strong QMS baseline, but inspectors verify live Saudi-specific compliance - including MDS-REQ 9/10 records, local traceability, NCMDR complaint escalation, and physical storage conditions.",
    },
    {
      q: "How does a mock inspection help before an official audit?",
      a: "A mock inspection exposes missing cross-references, overdue logs, unclear SME explanations, and slow document retrieval while there is still time to remediate internally without risking formal non-conformities.",
    },
    {
      q: "What should be included in a response to SFDA inspection observations?",
      a: "Each finding should be answered with immediate containment, documented root-cause analysis, corrective and preventive actions with realistic ownership, and objective verification evidence confirming effective closure.",
    },
  ],
  relatedLinks: [
    {
      label: "Establishment Licensing (MDS-REQ 9)",
      to: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    },
    {
      label: "Post-Market Vigilance & FSCA",
      to: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "Saudi Authorized Representative",
      to: "/services/saudi-arabia/authorized-representative",
    },
  ],
  bottomCtaTitle: "Prepare for SFDA Regulatory Audits with Expert Inspection Coaching",
  bottomCtaDesc:
    "Our quality system auditors conduct mock inspections, remediate MDS-REQ 10 gaps, and resolve inspection findings.",
};

function SaudiInspectionPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
