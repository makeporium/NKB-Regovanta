import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Post-Market & Recall Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Post-market surveillance, incident reporting, and recall management under Medsafe guidelines in New Zealand - 10-day reporting and Recall Code compliance.",
      },
      { property: "og:title", content: "NZ Post-Market & Recall Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Post-market surveillance, incident reporting, and recall management under Medsafe guidelines in New Zealand - 10-day reporting and Recall Code compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Post-Market & Recall Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Post-market surveillance, incident reporting, and recall management under Medsafe guidelines in New Zealand - 10-day reporting and Recall Code compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Post-Market Surveillance, Adverse Events & Recall Support",
          description:
            "PMS system setup, adverse incident reporting, and recall management under Medsafe and the New Zealand Recall Code for medical device sponsors.",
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
  component: NZPostMarketPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "tasman-banner",
  eyebrow: "Medsafe Vigilance & Recall Code",
  h1: "Post-Market Surveillance, Adverse Events & Recall Support (New Zealand)",
  heroSummary:
    "New Zealand Sponsor Responsibilities Continue After Supply. Medsafe expects sponsors to identify and manage safety issues associated with medical devices supplied in New Zealand. The sponsor should have effective complaint, investigation, adverse-event, distribution-record and recall/corrective-action processes that can operate quickly when a safety concern emerges.",
  ctaLabel: "Strengthen Your NZ Post-Market System",
  overviewHeading:
    "Adverse Event Reporting (10-Day Rule) & NZ Recall Code Execution",
  overviewParagraphs: [
    "In New Zealand's post-market-focused regulatory model, robust surveillance and vigilance carry heightened weight. Sponsors and manufacturers must operate fast, traceable complaint intake, investigation, adverse-event reporting, and recall capabilities aligned with Medsafe guidance and the New Zealand Medicines and Medical Devices Recall Code.",
    "For death or serious injury events, Medsafe recommends submitting an initial adverse event report as soon as possible and within 10 calendar days, followed by a complete final investigation report. Overseas recalls, FSCAs, and safety alerts must likewise be evaluated immediately to determine whether affected batches reached New Zealand hospitals or distributors.",
    "NKB Regovanta structures end-to-end PMS SOPs, distribution traceability checks, Medsafe notifications, customer Field Safety Notices (FSNs), and corrective-action loops that feed directly back into ISO 14971 risk files and product labeling.",
  ],
  highlightTitle: "Critical NZ Vigilance Controls",
  highlightPoints: [
    "Recommended 10 calendar day initial report for death or serious injury events.",
    "Full alignment with the New Zealand Medicines and Medical Devices Recall Code.",
    "Rapid customer traceability linking every affected lot to NZ healthcare sites.",
    "Global recall screening confirming whether overseas actions affect local stock.",
  ],
  tableHeading: "New Zealand Post-Market & Recall Code Lifecycle",
  tableHeaders: ["Vigilance Element", "Primary Stakeholder", "Controlled Output"],
  tableRows: [
    {
      col1: "Complaint Intake & Triage",
      col2: "Distributor / NZ Sponsor / QA",
      col3: "Logged complaint, severity evaluation & reportability screening record.",
    },
    {
      col1: "10-Day Event Reporting",
      col2: "NZ Sponsor & Manufacturer",
      col3: "Initial and final adverse-event submissions lodged with Medsafe.",
    },
    {
      col1: "Root-Cause & CAPA",
      col2: "Legal Manufacturer Engineering",
      col3: "Failure analysis, trend review & verified corrective/preventive action.",
    },
    {
      col1: "Recall Code Execution",
      col2: "NZ Sponsor & Distributors",
      col3: "Recall vs non-recall classification, quarantine & stock reconciliation.",
    },
    {
      col1: "Field Safety Notices (FSN)",
      col2: "Regulatory Affairs & Sponsor",
      col3: "Clear customer alerts, acknowledgement tracking & Medsafe liaison.",
    },
    {
      col1: "Risk & Label Feedback",
      col2: "Quality & Risk Teams",
      col3: "Updated ISO 14971 risk files, PSUR/PMCF & revised IFU warnings.",
    },
  ],
  pillarsHeading: "Six Pillars of NZ Post-Market Vigilance",
  pillarsSubheading:
    "Operating fast, auditable safety response across sponsors, overseas factories, and New Zealand healthcare customers.",
  pillars: [
    {
      title: "PMS System Design",
      desc: "Build written SOPs defining complaint intake, signal detection, and ownership across local supply partners.",
    },
    {
      title: "10-Day Triage & Filing",
      desc: "Evaluate incidents rapidly to lodge initial death/serious-injury reports within Medsafe's recommended 10 days.",
    },
    {
      title: "Global Alert Screening",
      desc: "Assess overseas recalls, FDA/TGA/EU alerts, and FSCAs immediately for New Zealand batch exposure.",
    },
    {
      title: "Recall Code Execution",
      desc: "Classify recalls vs non-recall corrections, notify Medsafe, and reconcile affected customer inventory.",
    },
    {
      title: "Traceability Auditing",
      desc: "Verify distribution records can pinpoint impacted lots and serials across hospitals within hours.",
    },
    {
      title: "Risk File Integration",
      desc: "Close the loop by updating ISO 14971 risk tables, CAPAs, PSURs, and IFUs after investigations.",
    },
  ],
  triggers: [
    "Medical devices, equipment, or IVDs are actively supplied in New Zealand requiring statutory post-market oversight",
    "A serious adverse event, patient injury, or technical malfunction occurs within New Zealand or overseas",
    "A global Field Safety Corrective Action (FSCA), product recall, or customer safety notice affects New Zealand inventory",
    "Medsafe issues a safety inquiry, product alert, or requests root-cause investigation records",
  ],
  challenges: [
    "Is the incident reportable to Medsafe within the recommended 10 calendar day window for serious injury?",
    "Does a global corrective action or recall notice apply to devices distributed in New Zealand?",
    "Can the sponsor produce complete distribution records showing exactly where affected batches were sent?",
    "Has the device risk management file been updated with newly detected post-market failure modes?",
    "Are field action communications and affected batch/serial traceability completely documented for Medsafe?",
  ],
  supportTitle: "Our Post-Market & Recall Support Scope",
  supportItems: [
    "Post-Market Surveillance (PMS) system and procedure setup aligned with Medsafe guidelines",
    "Customer complaint intake, triage, and adverse event reportability assessment",
    "Initial and final adverse-event reporting to Medsafe (within 10 calendar days for death/serious injury)",
    "Manufacturer-to-Sponsor emergency communication and technical investigation pathways",
    "Root-cause investigation, engineering failure analysis, and CAPA formulation",
    "Periodic Safety Update Reports (PSUR) and Post-Market Clinical Follow-up (PMCF) report authoring",
    "Recall and non-recall corrective action strategy under the New Zealand Recall Code",
    "Field Safety Notice (FSN) drafting for New Zealand healthcare providers and distributors",
    "Distribution-record and affected-customer rapid traceability audits",
    "Assessment of overseas recalls and regulatory safety alerts for New Zealand market impact",
    "Risk management file and labeling updates following post-market safety findings",
  ],
  principleTitle: "10-Day Reporting Rule:",
  principleText:
    "For death or serious injury, Medsafe recommends initial reporting as soon as possible and within 10 calendar days. We connect Complaint / Incident -> Investigation -> Risk -> CAPA -> Medsafe Reporting / Recall Action -> Technical Evidence / Labelling Update so post-market information actively drives lifecycle compliance.",
  faqs: [
    {
      q: "What is Medsafe's recommended timeframe for serious adverse events?",
      a: "Medsafe recommends reporting death and serious-injury events as soon as possible and within 10 calendar days, followed by a final report after completing the investigation.",
    },
    {
      q: "What is the New Zealand Recall Code?",
      a: "The New Zealand Medicines and Medical Devices Recall Code sets the framework sponsors and suppliers follow to classify, notify Medsafe, communicate with customers, and close recalls and corrective actions.",
    },
    {
      q: "Do global recalls require assessment even if no incident occurred in New Zealand?",
      a: "Yes. Sponsors must verify whether affected lots, models, or software builds were imported into New Zealand and document the applicability decision or initiate local action.",
    },
    {
      q: "How quickly should customer distribution records be retrievable?",
      a: "Records should allow sponsors and distributors to identify impacted batches and affected healthcare customers rapidly - typically within hours - during urgent recall situations.",
    },
  ],
  relatedLinks: [
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
    {
      label: "Medsafe Inquiries & Response",
      to: "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
    },
    {
      label: "Importer & Supply Chain",
      to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    },
    {
      label: "QMS & Compliance Readiness",
      to: "/services/new-zealand/qms-compliance",
    },
  ],
  bottomCtaTitle: "Maintain Rigorous Medsafe Post-Market Vigilance and Recall Readiness",
  bottomCtaDesc:
    "Our vigilance team evaluates incident reportability, coordinates Field Safety Notices, and manages regulatory reporting in New Zealand.",
};

function NZPostMarketPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
