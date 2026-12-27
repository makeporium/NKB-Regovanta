import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Post-Market & Vigilance (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE post-market surveillance and vigilance in UAE. Adverse incident reporting, Field Safety Corrective Actions (FSCA), recalls, and safety updates.",
      },
      { property: "og:title", content: "MOHAP Post-Market & Vigilance (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE post-market surveillance and vigilance in UAE. Adverse incident reporting, Field Safety Corrective Actions (FSCA), recalls, and safety updates.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Post-Market & Vigilance (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE post-market surveillance and vigilance in UAE. Adverse incident reporting, Field Safety Corrective Actions (FSCA), recalls, and safety updates.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Post-Market Surveillance and Vigilance (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Post-market surveillance and vigilance consulting for medical devices in the UAE - adverse event reporting, field safety corrective actions, and PMS planning.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEPostMarketPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "sapphire-split",
  eyebrow: "UAE Vigilance & FSCA",
  h1: "Post-Market Monitoring, Vigilance & Field Actions (UAE)",
  heroSummary:
    "Registration Creates Ongoing Safety and Market-Surveillance Responsibilities. Post-market monitoring should connect complaints, adverse events, safety signals, manufacturer investigations, corrective actions, overseas regulatory actions and local communications. MOHAP's registration requirements explicitly include post-marketing monitoring expectations.",
  ctaLabel: "Strengthen Your UAE Post-Market System",
  overviewHeading:
    "Closed-Loop Materiovigilance, Adverse Event Reporting & FSCA Execution",
  overviewParagraphs: [
    "Federal Decree-Law No. (38) of 2024 places strict post-market surveillance and materiovigilance duties on manufacturers, Marketing Authorization Holders, licensed medical warehouses, and local distributors. Ongoing compliance means capturing customer complaints, triaging adverse incidents, evaluating overseas safety alerts, and communicating corrective actions quickly to UAE regulators and healthcare providers.",
    "When a serious injury, technical malfunction, or global Field Safety Corrective Action (FSCA) affects devices shipped to the Emirates, local teams must document lot/serial traceability, notify federal authorities promptly, distribute bilingual English/Arabic Field Safety Notices (FSNs), quarantine impacted stock, and track reconciliation through closure.",
    "NKB Regovanta integrates post-market vigilance straight into your ISO 13485 and ISO 14971 lifecycle. We establish escalation SOPs across distributors, draft PSUR/PMCF summaries, manage adverse event filings, coordinate recalls, and update risk files and IFUs based on real-world evidence.",
  ],
  highlightTitle: "Core UAE Vigilance Controls",
  highlightPoints: [
    "Structured complaint intake linking distributors, hospitals, and licensed warehouses.",
    "Global recall screening confirming whether affected lots entered UAE supply chains.",
    "Bilingual English/Arabic Field Safety Notices (FSN) with full lot reconciliation.",
    "Feedback loop updating ISO 14971 risk files, CAPAs, PSURs, and labeling.",
  ],
  tableHeading: "UAE Post-Market Surveillance & Vigilance Workstreams",
  tableHeaders: ["PMS / Vigilance Element", "Primary Owner", "Controlled Output"],
  tableRows: [
    {
      col1: "Complaint Intake & Triage",
      col2: "Distributor / Local Applicant / QA",
      col3: "Logged complaint, severity evaluation, and reportability screening memo.",
    },
    {
      col1: "Federal Incident Reporting",
      col2: "MAH / Local Applicant & QA",
      col3: "Electronic initial, follow-up, and final adverse event notifications.",
    },
    {
      col1: "Root-Cause & CAPA",
      col2: "Legal Manufacturer Engineering",
      col3: "Failure analysis, trend review, containment, and verified CAPA closure.",
    },
    {
      col1: "FSCA & Recalls",
      col2: "Local Applicant & Importers",
      col3: "Lot/serial trace, physical stock quarantine, and recovery reconciliation.",
    },
    {
      col1: "Field Safety Notices (FSN)",
      col2: "Regulatory Affairs",
      col3: "Bilingual English/Arabic notices delivered to impacted hospitals and users.",
    },
    {
      col1: "PSUR & PMCF Loops",
      col2: "Clinical & Risk Teams",
      col3: "Updated benefit-risk conclusions, CER/PER refreshes, and IFU edits.",
    },
  ],
  pillarsHeading: "Six Pillars of UAE Post-Market Compliance",
  pillarsSubheading:
    "Protecting patient safety and registration integrity across the full commercial lifecycle in the Emirates.",
  pillars: [
    {
      title: "PMS System Design",
      desc: "Author clear SOPs defining surveillance inputs, trend monitoring, and regulatory ownership across UAE partners.",
    },
    {
      title: "Reportability Triage",
      desc: "Evaluate local incidents and global safety notices objectively to determine federal notification duties.",
    },
    {
      title: "Electronic Vigilance Filing",
      desc: "Prepare structured adverse event reports, follow-up supplements, and final root-cause closures.",
    },
    {
      title: "FSCA & Recall Coordination",
      desc: "Trace affected batches from port to hospital department, quarantine inventory, and log recoveries.",
    },
    {
      title: "Bilingual FSN Authoring",
      desc: "Issue clear English and Arabic Field Safety Notices guiding clinicians on risk mitigation and action steps.",
    },
    {
      title: "Risk & Dossier Feedback",
      desc: "Feed real-world findings directly into ISO 14971 risk files, PSURs, PMCF reports, and IFU warnings.",
    },
  ],
  triggers: [
    "Medical devices, equipment, or IVDs are actively marketed in the UAE requiring statutory post-market vigilance",
    "A serious adverse event, patient injury, or technical malfunction occurs within the UAE or overseas",
    "A global Field Safety Corrective Action (FSCA), product recall, or customer safety notice affects UAE inventory",
    "MOHAP issues a post-market safety inquiry or requests root-cause investigation records",
  ],
  challenges: [
    "Is the adverse incident reportable to MOHAP within statutory time limits?",
    "Does a global corrective action or recall notice apply to devices distributed in the UAE?",
    "Are investigation conclusions substantiated by objective laboratory data or design history records?",
    "Has the device risk management file been updated with newly detected post-market failure modes?",
    "Are field action communications and affected batch/serial traceability completely documented for MOHAP inspectors?",
  ],
  supportTitle: "Our Post-Market & Vigilance Support Scope",
  supportItems: [
    "Post-Market Surveillance (PMS) system and procedure setup aligned with MOHAP regulations",
    "Customer complaint intake, triage, and adverse event reportability assessment",
    "Direct electronic incident reporting to the MOHAP Pharmacovigilance and Medical Device Section",
    "Manufacturer-to-Licensed-Medical-Warehouse communication and escalation pathways",
    "Root-cause investigation, engineering failure analysis, and CAPA formulation",
    "Periodic Safety Update Reports (PSUR) and Post-Market Clinical Follow-up (PMCF) report authoring",
    "Field Safety Corrective Action (FSCA) strategy, recall execution, and quarantined product governance",
    "Field Safety Notice (FSN) drafting in bilingual English and Arabic formats for UAE healthcare providers",
    "Global safety signal evaluation and risk assessment for the UAE healthcare sector",
    "Risk management file and labeling updates following post-market safety findings",
    "Coordination with local commercial importers, distributors, and private/public healthcare entities",
  ],
  principleTitle: "Lifecycle Surveillance Integration:",
  principleText:
    "We connect Complaint / Incident -> Investigation -> Risk -> CAPA -> Field Action / Reporting -> Technical File / Labeling Update. This keeps post-market information inside the regulatory lifecycle instead of treating vigilance as a stand-alone administrative task.",
  faqs: [
    {
      q: "Must global recalls outside the UAE be evaluated locally?",
      a: "Yes. Manufacturers and local applicants must verify whether affected batches, models, or software releases entered the UAE market and retain documented applicability assessments or initiate local reporting.",
    },
    {
      q: "Should Field Safety Notices (FSNs) be bilingual in the UAE?",
      a: "Yes. Issuing clear English and Arabic Field Safety Notices helps healthcare providers, biomedical engineers, and end users act accurately and rapidly on corrective instructions.",
    },
    {
      q: "Who is responsible for reporting complaints received by commercial distributors?",
      a: "Written quality agreements should require distributors and healthcare suppliers to escalate all complaints and suspected adverse events immediately to the local applicant and legal manufacturer for formal triage.",
    },
    {
      q: "How do post-market findings impact the approved registration file?",
      a: "Confirmed failure modes, trend signals, and CAPAs must be reflected inside ISO 14971 risk files, PSUR/PMCF summaries, and IFU warnings to keep federal technical records accurate.",
    },
  ],
  relatedLinks: [
    {
      label: "Local Applicant & MAH Services",
      to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    },
    {
      label: "QMS & Inspection Readiness",
      to: "/services/uae/qms-inspection",
    },
    {
      label: "Medical Warehouse & Supply Chain",
      to: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    },
    {
      label: "Changes, Variations & Renewals",
      to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    },
  ],
  bottomCtaTitle: "Maintain Seamless UAE Post-Market Vigilance and Recall Preparedness",
  bottomCtaDesc:
    "Our vigilance team evaluates incident reportability, coordinates Field Safety Notices, and manages federal safety reporting.",
};

function UAEPostMarketPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
