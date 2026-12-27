import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Post-Market Surveillance & Vigilance | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA post-market surveillance (PMS) and vigilance in Saudi Arabia. Adverse incident reporting, FSCAs, safety notices, and periodic safety updates.",
      },
      {
        property: "og:title",
        content: "SFDA Post-Market Surveillance & Vigilance | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "SFDA post-market surveillance (PMS) and vigilance in Saudi Arabia. Adverse incident reporting, FSCAs, safety notices, and periodic safety updates.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "SFDA Post-Market Surveillance & Vigilance | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "SFDA post-market surveillance (PMS) and vigilance in Saudi Arabia. Adverse incident reporting, FSCAs, safety notices, and periodic safety updates.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Post-Market Surveillance and Vigilance (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "Post-market surveillance and vigilance consulting for medical devices in Saudi Arabia - SFDA adverse event reporting, field safety corrective actions, and PMS planning.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiPostMarketPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "SFDA Vigilance & FSCA",
  h1: "Post-Market Surveillance, Vigilance & Field Safety Actions (SFDA)",
  heroSummary:
    "MDMA Approval Creates Ongoing Safety and Surveillance Obligations. SFDA regulates the complete device lifecycle, including post-market surveillance, incident management, safety signals and field actions. Manufacturers and their Saudi regulatory interfaces must have processes to identify, investigate, assess and communicate safety issues after commercialization.",
  ctaLabel: "Strengthen Your Saudi Post-Market System",
  overviewHeading:
    "Ongoing PMS, NCMDR Vigilance Reporting & Field Safety Action Governance",
  overviewParagraphs: [
    "Obtaining an MDMA authorization initiates continuous safety monitoring obligations throughout the device's commercial life in Saudi Arabia. Manufacturers, Saudi Authorized Representatives (ARs), importers, and distributors must operate coordinated post-market surveillance (PMS), complaint triage, and adverse event escalation processes aligned with SFDA rules and the National Center for Medical Devices Reporting (NCMDR).",
    "When serious malfunctions, patient injuries, public-health threats, or global Field Safety Corrective Actions (FSCAs) occur, regulatory teams must rapidly determine whether Saudi-distributed batches are affected, lodge structured electronic vigilance notifications, issue bilingual Arabic/English Field Safety Notices (FSNs), and document product quarantine, recovery, or corrective modifications.",
    "NKB Regovanta establishes practical closed-loop PMS systems connecting global quality teams with local Saudi partners. We formalize complaint-to-CAPA SOPs, draft Periodic Safety Update Reports (PSURs) and PMCF documentation, execute FSCA and recall communications, and feed real-world safety findings straight back into ISO 14971 risk files and labeling.",
  ],
  highlightTitle: "Core Saudi Vigilance Controls",
  highlightPoints: [
    "Direct NCMDR electronic adverse incident and safety-signal escalation protocols.",
    "Clear communication matrices binding manufacturers, ARs, importers, and hospitals.",
    "Bilingual Arabic/English Field Safety Notices (FSNs) with complete lot traceability.",
    "Closed-loop updates feeding post-market signals into ISO 14971 risk files and IFUs.",
  ],
  tableHeading: "SFDA Post-Market & Vigilance Lifecycle Workstreams",
  tableHeaders: ["PMS / Vigilance Element", "Primary Stakeholder", "Required Documentation Output"],
  tableRows: [
    {
      col1: "Complaint Intake & Triage",
      col2: "Distributor / AR / Manufacturer",
      col3: "Logged complaint record, severity assessment, and reportability screening rationale.",
    },
    {
      col1: "NCMDR Incident Reporting",
      col2: "Authorized Representative & QA",
      col3: "Initial, follow-up, and final electronic adverse event reports filed with SFDA.",
    },
    {
      col1: "Root-Cause & CAPA",
      col2: "Legal Manufacturer Engineering",
      col3: "Failure analysis, trend evaluation, containment actions, and CAPA effectiveness checks.",
    },
    {
      col1: "FSCA & Product Recalls",
      col2: "AR, Importers & Healthcare Sites",
      col3: "Affected batch/serial reconciliation, quarantine logs, and closure verification.",
    },
    {
      col1: "Field Safety Notices (FSN)",
      col2: "Regulatory Affairs & AR",
      col3: "Bilingual Arabic/English FSN approved for customer distribution and confirmation tracking.",
    },
    {
      col1: "PSUR & PMCF Loops",
      col2: "Clinical & Risk Management Teams",
      col3: "Updated benefit-risk assessments, CER/PER refreshes, and revised IFU warnings.",
    },
  ],
  pillarsHeading: "Six Pillars of Saudi Post-Market Surveillance",
  pillarsSubheading:
    "Transforming statutory vigilance duties into a disciplined, audit-ready safety feedback system across Saudi Arabia.",
  pillars: [
    {
      title: "PMS System Architecture",
      desc: "Build written SOPs defining surveillance inputs, trend thresholds, and regulatory ownership across KSA operations.",
    },
    {
      title: "Rapid Incident Triage",
      desc: "Screen local and global complaints objectively for SFDA reportability and escalation priority.",
    },
    {
      title: "NCMDR Filing Coordination",
      desc: "Prepare accurate initial, supplemental, and final electronic notifications through authorized SFDA channels.",
    },
    {
      title: "FSCA & Recall Readiness",
      desc: "Coordinate batch traceability, physical quarantine, distributor alerts, and reconciliation records.",
    },
    {
      title: "Bilingual FSN Authoring",
      desc: "Draft clear Arabic and English Field Safety Notices explaining risk, affected lots, and immediate user actions.",
    },
    {
      title: "Risk & Technical File Feedback",
      desc: "Ensure field learnings drive updated ISO 14971 risk controls, CAPAs, PSURs, and labeling revisions.",
    },
  ],
  triggers: [
    "Medical devices or IVDs are actively commercialized in Saudi Arabia requiring statutory post-market oversight",
    "A serious adverse event, patient injury, or technical malfunction occurs within the Kingdom or overseas",
    "A global Field Safety Corrective Action (FSCA), product recall, or customer safety notice affects Saudi inventory",
    "SFDA issues a post-market safety inquiry or requests root-cause investigation records",
  ],
  challenges: [
    "Is the incident reportable to the SFDA within statutory time limits (e.g. 2 days for public health threats, 10 days for death/serious injury)?",
    "Does a global corrective action or recall notice apply to devices distributed in the Saudi market?",
    "Are investigation conclusions substantiated by objective pre-clinical or failure analysis data?",
    "Has the device risk management file been updated with newly detected post-market failure modes?",
    "Are field action communications and affected batch/serial traceability completely documented for the SFDA?",
  ],
  supportTitle: "Our Post-Market & Vigilance Support Scope",
  supportItems: [
    "Post-Market Surveillance (PMS) system and procedure setup aligned with SFDA regulations",
    "Customer complaint intake, triage, and adverse event reportability assessment",
    "Direct electronic incident reporting to the SFDA National Pharmacovigilance and Device Center",
    "Manufacturer-to-Authorized-Representative (AR) emergency communication and escalation pathways",
    "Root-cause investigation, engineering failure analysis, and CAPA formulation",
    "Periodic Safety Update Reports (PSUR) and Post-Market Clinical Follow-up (PMCF) report authoring",
    "Field Safety Corrective Action (FSCA) strategy, recall execution, and quarantined product governance",
    "Field Safety Notice (FSN) drafting in bilingual Arabic and English formats for healthcare providers",
    "Global safety signal evaluation and risk assessment for the Saudi patient population",
    "Risk management file and labeling updates following post-market safety findings",
    "Coordination with local commercial importers, distributors, and healthcare facilities",
  ],
  principleTitle: "Lifecycle Data Loop:",
  principleText:
    "We connect Complaint / Incident -> Investigation -> Risk -> CAPA -> FSCA / Reporting -> Technical File / Labeling Update. This allows post-market data to feed the lifecycle evidence rather than sit outside it.",
  faqs: [
    {
      q: "What is NCMDR in Saudi Arabia?",
      a: "The National Center for Medical Devices Reporting (NCMDR) is SFDA's dedicated vigilance framework for receiving, evaluating, and managing adverse events, malfunctions, safety alerts, and Field Safety Corrective Actions involving medical devices.",
    },
    {
      q: "Do global recalls outside Saudi Arabia require local assessment?",
      a: "Yes. Manufacturers and ARs must determine whether the affected lots, models, or software builds were imported into or distributed within Saudi Arabia, and document the applicability rationale or initiate local notification if impacted.",
    },
    {
      q: "Must Field Safety Notices (FSNs) be provided in Arabic?",
      a: "Yes. Bilingual Arabic and English Field Safety Notices ensure Saudi healthcare professionals, biomedical engineers, and end users clearly understand affected identifiers, clinical risks, and required corrective steps.",
    },
    {
      q: "How do post-market findings connect back to the MDMA technical file?",
      a: "Confirmed failure modes, trend signals, and CAPAs must be evaluated inside the ISO 14971 risk management file, PSUR/PMCF documentation, and IFU warnings to keep the authorized technical file accurate throughout commercialization.",
    },
  ],
  relatedLinks: [
    {
      label: "Saudi Authorized Representative",
      to: "/services/saudi-arabia/authorized-representative",
    },
    {
      label: "SFDA Inspection & QMS Readiness",
      to: "/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
    },
    {
      label: "Changes, Renewal & Lifecycle",
      to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    },
    {
      label: "Establishment Licensing (MDS-REQ 9)",
      to: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    },
  ],
  bottomCtaTitle: "Maintain Rigorous SFDA Post-Market Vigilance and Recall Preparedness",
  bottomCtaDesc:
    "Our vigilance specialists evaluate incident reportability, lodge SFDA notifications, and coordinate Field Safety Corrective Actions.",
};

function SaudiPostMarketPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
