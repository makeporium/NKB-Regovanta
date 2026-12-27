import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute("/services/new-zealand/qms-compliance")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ QMS & Sponsor Compliance Readiness | NKB Regovanta" },
      {
        name: "description",
        content:
          "QMS and compliance readiness for New Zealand Sponsors and importers - ISO 13485 alignment, distribution records, and Medsafe inspection support.",
      },
      { property: "og:title", content: "NZ QMS & Sponsor Compliance Readiness | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "QMS and compliance readiness for New Zealand Sponsors and importers - ISO 13485 alignment, distribution records, and Medsafe inspection support.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/new-zealand/qms-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ QMS & Sponsor Compliance Readiness | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "QMS and compliance readiness for New Zealand Sponsors and importers - ISO 13485 alignment, distribution records, and Medsafe inspection support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/qms-compliance",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand QMS & Sponsor Compliance Readiness (ISO 13485)",
          description:
            "ISO 13485-aligned QMS setup, Medsafe inspection readiness, and distribution record-keeping support for New Zealand medical device sponsors and importers.",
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
  component: NZQMSCompliancePage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "harbour-pine",
  eyebrow: "ISO 13485 & Record Controls",
  h1: "QMS & Compliance Readiness (New Zealand)",
  heroSummary:
    "The Sponsor Needs Controls That Work in Practice. New Zealand does not turn WAND notification into a pre-market QMS certification process, but manufacturers and sponsors still need controlled systems capable of supporting safe supply, complaint handling, records, corrective action, changes and recalls.",
  ctaLabel: "Strengthen Your NZ Compliance System",
  overviewHeading:
    "Practical ISO 13485 Alignment & Auditable Sponsor Record Controls",
  overviewParagraphs: [
    "Although New Zealand's WAND database does not require uploading an ISO 13485 QMS certificate upfront, sponsors and manufacturers face strict operational expectations under the Medicines Act 1981, Medicines Regulations 1984, and the NZ Recall Code. Controls must work in real life - not merely sit inside unused binders.",
    "When Medsafe investigates a safety concern or compliance issue, reviewers trace concrete records: incoming receipts, batch distribution logs, customer complaints, manufacturer root-cause analyses, CAPA closures, design-change communications, and mock-recall execution times.",
    "NKB Regovanta builds lean, practical ISO 13485-aligned quality controls tailored specifically for New Zealand Sponsors, importers, and overseas manufacturers so every record chain stays complete and audit-ready.",
  ],
  highlightTitle: "Core NZ QMS Readiness Checks",
  highlightPoints: [
    "Live distribution traceability linking batches directly to healthcare sites.",
    "Structured complaint intake connected to manufacturer investigations & CAPA.",
    "Change-notification workflows updating WAND before inaccurate data persists.",
    "Documented mock recalls proving NZ Recall Code execution capability.",
  ],
  tableHeading: "New Zealand QMS & Sponsor Control Domains",
  tableHeaders: ["QMS Control Area", "Applicable Basis", "Auditable Record Output"],
  tableRows: [
    {
      col1: "Document & Record Control",
      col2: "ISO 13485 Sec. 4.2 / Meds Regs 1984",
      col3: "Controlled SOP revisions, technical file access & archive retention logs.",
    },
    {
      col1: "Distribution Traceability",
      col2: "NZ Recall Code / Sponsor Duties",
      col3: "Batch/serial delivery records pinpointing every affected customer.",
    },
    {
      col1: "Supplier & Interface Controls",
      col2: "ISO 13485 Sec. 7.4",
      col3: "Written manufacturer-sponsor agreements & outsourced warehouse checks.",
    },
    {
      col1: "Complaints & Vigilance",
      col2: "ISO 13485 Sec. 8.2 / Medsafe Guidance",
      col3: "Complaint logs, severity triage & 10-day serious-event filings.",
    },
    {
      col1: "CAPA & Change Control",
      col2: "ISO 13485 Sec. 8.5 / 7.3",
      col3: "Root-cause proof, effectiveness checks & WAND update triggers.",
    },
    {
      col1: "Internal Audits & Reviews",
      col2: "ISO 13485 Sec. 8.2.4 / 5.6",
      col3: "Annual audit findings, management review minutes & action closures.",
    },
  ],
  pillarsHeading: "Six Pillars of Practical NZ QMS Readiness",
  pillarsSubheading:
    "Proving operational control across every step from import receipt through complaint closure.",
  pillars: [
    {
      title: "Sponsor QMS Gap Audit",
      desc: "Benchmark current SOPs and record practices directly against ISO 13485 and New Zealand legal duties.",
    },
    {
      title: "Traceability Thread Testing",
      desc: "Trace real product lots end-to-end across receipts, warehouse storage, and hospital deliveries.",
    },
    {
      title: "Manufacturer Interfaces",
      desc: "Establish clear quality agreements aligning overseas factories, NZ Sponsors, and local distributors.",
    },
    {
      title: "Complaint & CAPA Rigor",
      desc: "Connect local customer feedback straight to root-cause analysis, risk updates, and verified closure.",
    },
    {
      title: "Mock Recall Drills",
      desc: "Test Recall Code notification speed, quarantine locks, and customer reconciliation under realistic timing.",
    },
    {
      title: "Medsafe Inquiry Coaching",
      desc: "Prepare sponsor teams to respond clearly with objective evidence during regulatory reviews.",
    },
  ],
  triggers: [
    "Establishing quality management controls and record retention procedures for a New Zealand Sponsor",
    "Aligning quality procedures with ISO 13485 and the Medicines Regulations 1984",
    "Preparing for a Medsafe safety investigation, compliance review, or importer audit",
    "Remediating compliance gaps in distribution traceability, complaint files, or recall procedures",
  ],
  challenges: [
    "Can the sponsor produce complete distribution records showing where every batch was supplied?",
    "Are customer complaints received in New Zealand systematically investigated and recorded?",
    "Can the organization demonstrate active, controlled implementation through records rather than SOPs alone?",
    "Are changes made by the foreign manufacturer immediately communicated to the NZ Sponsor?",
    "Can personnel comfortably explain recall execution and Medsafe communication procedures during an audit?",
  ],
  supportTitle: "Our QMS & Compliance Readiness Scope",
  supportItems: [
    "Quality-system gap assessment against New Zealand legal requirements and ISO 13485",
    "Document and record-control review (distribution records, complaint logs, technical file access)",
    "Supplier and outsourced-process control interfaces between foreign manufacturer and NZ Sponsor",
    "Risk-management implementation and benefit-risk review under ISO 14971",
    "Validation evidence review (sterilization, packaging, manufacturing processes)",
    "Complaint handling, adverse event evaluation, and Medsafe escalation procedures",
    "Corrective and Preventive Action (CAPA) system effectiveness review",
    "Management of change (MOC) and WAND record update implementation",
    "Distribution and batch traceability records in compliance with New Zealand regulations",
    "Recall procedure readiness and mock recall execution under the NZ Recall Code",
    "Internal audit and executive management review support",
    "Medsafe regulatory inquiry and inspection response planning",
  ],
  principleTitle: "Practical Audit Readiness:",
  principleText:
    "Our readiness question is practical: if Medsafe asks the sponsor to demonstrate what was supplied, where it went, what complaint was received, how the manufacturer investigated it and what corrective action followed, can the records tell a complete and controlled story?",
  faqs: [
    {
      q: "Is ISO 13485 certification mandatory to submit a WAND notification?",
      a: "No, WAND does not require uploading an ISO 13485 certificate upfront. However, operating ISO 13485-aligned controls is best practice to fulfill safety, traceability, complaint, and recall duties.",
    },
    {
      q: "How long must sponsors retain distribution and safety records?",
      a: "Record retention must comply with the Medicines Regulations 1984 and applicable quality-system requirements commensurate with device lifetime and risk profile.",
    },
    {
      q: "What is the biggest QMS gap among first-time NZ importers?",
      a: "Treating distribution strictly as logistics - lacking formal complaint escalation SLAs, mock-recall drills, or batch-level tracking to individual hospital customers.",
    },
    {
      q: "Should a mock recall be run periodically?",
      a: "Yes. Running periodic mock recalls verifies distribution logs, distributor contacts, and customer notification speed before a real safety event occurs.",
    },
  ],
  relatedLinks: [
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
    {
      label: "Post-Market & Recalls",
      to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    },
    {
      label: "Importer & Supply Chain",
      to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    },
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
  ],
  bottomCtaTitle: "Establish Auditable QMS & Record Controls for New Zealand",
  bottomCtaDesc:
    "Our quality system auditors assess ISO 13485 alignment, establish distribution traceability, and prepare sponsors for Medsafe scrutiny.",
};

function NZQMSCompliancePage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
