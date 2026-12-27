import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/new-zealand-sponsor-services-medsafe",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Sponsor Services & Representation | NKB Regovanta" },
      {
        name: "description",
        content:
          "NZ Sponsor services for medical device manufacturers - legal representation, Medsafe liaison, distribution records, and recall readiness in New Zealand.",
      },
      { property: "og:title", content: "NZ Sponsor Services & Representation | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "NZ Sponsor services for medical device manufacturers - legal representation, Medsafe liaison, distribution records, and recall readiness in New Zealand.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/new-zealand-sponsor-services-medsafe",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Sponsor Services & Representation | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "NZ Sponsor services for medical device manufacturers - legal representation, Medsafe liaison, distribution records, and recall readiness in New Zealand.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/new-zealand-sponsor-services-medsafe",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Medical Device Sponsor Services & In-Country Representation",
          description:
            "Authorized NZ Sponsor representation for foreign medical device manufacturers - WAND management, Medsafe liaison, and post-market compliance obligations.",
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
  component: NZSponsorPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "tasman-banner",
  eyebrow: "Legally Responsible Local Entity",
  h1: "New Zealand Sponsor Services & Regulatory Governance",
  heroSummary:
    "The Sponsor Is the Legally Responsible Local Entity. New Zealand law places legal responsibility on the Sponsor - generally a New Zealand importer, exporter or local manufacturer arranging supply of the device. Sponsor obligations extend well beyond WAND notification and include device safety, record keeping, recall readiness and communication with Medsafe.",
  ctaLabel: "Strengthen Your NZ Sponsor Governance",
  overviewHeading:
    "Accountable New Zealand Sponsor Governance Beyond WAND Listing",
  overviewParagraphs: [
    "Under the Medicines Act 1981 and the Medicines (Database of Medical Devices) Regulations 2003, the New Zealand Sponsor is the legally accountable resident entity standing behind every medical device supplied locally. Crucially, sponsor duties do not stop once a WAND entry is submitted.",
    "The Sponsor must hold rapid access to technical safety evidence, maintain complete batch and customer distribution records, receive and evaluate complaints, report serious incidents (within Medsafe's recommended 10 calendar days), keep WAND data accurate, and execute recalls promptly under the New Zealand Medicines and Medical Devices Recall Code.",
    "NKB Regovanta coordinates independent sponsor governance and clear quality agreements separating regulatory oversight from day-to-day sales channels, ensuring foreign manufacturers retain IP protection and full visibility across single or multi-importer distribution models.",
  ],
  highlightTitle: "Core NZ Sponsor Accountability",
  highlightPoints: [
    "Legally resident New Zealand entity responsible for device safety and WAND accuracy.",
    "Maintains distribution records enabling rapid customer tracing during recalls.",
    "Interfaces directly with Medsafe during adverse-event reviews or safety inquiries.",
    "Separates regulatory ownership from commercial sales disputes where structured independently.",
  ],
  tableHeading: "New Zealand Sponsor Duties Across the Device Lifecycle",
  tableHeaders: ["Sponsor Obligation", "Legal / Guidance Basis", "Required Operational Proof"],
  tableRows: [
    {
      col1: "WAND Notification",
      col2: "Medicines (Database) Regs 2003",
      col3: "Accurate filing within 30 calendar days plus prompt updates on changes.",
    },
    {
      col1: "Technical File Access",
      col2: "Medicines Act 1981 Safety Duties",
      col3: "Controlled SLA access to ISO 14971, test reports, CER, and IFUs.",
    },
    {
      col1: "Distribution Records",
      col2: "Medicines Regulations 1984",
      col3: "Batch/serial logs linking incoming imports to NZ healthcare customers.",
    },
    {
      col1: "Vigilance & Reporting",
      col2: "Medsafe Vigilance Guidance",
      col3: "Complaint triage and 10-day recommended reporting for serious injury/death.",
    },
    {
      col1: "Recall Readiness",
      col2: "NZ Recall Code",
      col3: "Documented procedures, contact trees, and rapid customer notification.",
    },
  ],
  pillarsHeading: "Six Pillars of Resilient NZ Sponsor Governance",
  pillarsSubheading:
    "Establishing crisp legal ownership, record access, and safety escalation before products land in New Zealand.",
  pillars: [
    {
      title: "Sponsor Qualification",
      desc: "Confirm resident legal standing, WAND capability, and regulatory bandwidth prior to appointment.",
    },
    {
      title: "Mandate & SLA Agreements",
      desc: "Draft clear responsibility matrices safeguarding IP while enforcing rapid change and incident notification.",
    },
    {
      title: "WAND Record Oversight",
      desc: "Administer database entries, GMDN accuracy, and administrator transitions cleanly across product lines.",
    },
    {
      title: "Evidence Access Controls",
      desc: "Ensure technical files and clinical data can be retrieved rapidly for Medsafe safety inquiries.",
    },
    {
      title: "Traceability & Recalls",
      desc: "Align distribution logs across warehouses and distributors so customer notifications execute swiftly.",
    },
    {
      title: "Multi-Importer Strategy",
      desc: "Coordinate parallel sponsor obligations where multiple New Zealand entities import the same device.",
    },
  ],
  triggers: [
    "A foreign manufacturer without an established legal entity in New Zealand requires an authorized NZ Sponsor",
    "Appointing an independent regulatory sponsor to maintain control over product WAND entries separate from commercial distributors",
    "Establishing regulatory governance between the overseas manufacturer, NZ Sponsor, and local importers",
    "Managing sponsor obligations, Medsafe official correspondence, and post-market safety investigations",
  ],
  challenges: [
    "Is the New Zealand Sponsor a legally established resident entity in New Zealand?",
    "Does the regulatory agreement safeguard manufacturer IP while fulfilling statutory reporting duties?",
    "Can the sponsor produce complete technical files upon Medsafe request within statutory timeframes?",
    "How quickly must the manufacturer notify the sponsor of design changes, safety alerts, or overseas recalls?",
    "Are commercial distributor arrangements kept distinct from regulatory sponsor ownership?",
  ],
  supportTitle: "Our Sponsor Governance Scope",
  supportItems: [
    "New Zealand Sponsor eligibility, legal appointment, and role assessment",
    "Manufacturer-Sponsor regulatory mandate and quality responsibility agreement alignment",
    "WAND sponsor account setup, notification governance, and ongoing record management",
    "Access to manufacturer technical files, clinical evaluations, and risk documentation",
    "Distribution-record and batch traceability systems for New Zealand consignments",
    "Customer complaint intake, triage, and adverse-event escalation pathways to Medsafe",
    "Recall and field safety corrective action (FSCA) execution readiness under the Recall Code",
    "Direct liaison and technical correspondence with Medsafe medical device evaluators",
    "WAND data maintenance and lifecycle variation communication",
    "Record-retention framework in compliance with the Medicines Regulations 1984",
    "Multiple-importer regulatory strategy where multiple commercial entities distribute the same device",
  ],
  principleTitle: "Lifecycle Governance Principle:",
  principleText:
    "We treat sponsor governance as a lifecycle control. We establish who receives complaints, who assesses reportability, who owns WAND updates, how manufacturer investigations are obtained, and how affected customers can be identified quickly if a recall or correction becomes necessary.",
  faqs: [
    {
      q: "Who qualifies as a New Zealand Sponsor?",
      a: "Generally a resident New Zealand legal entity that imports, exports, manufactures, or arranges manufacture of the device for local supply under the 2003 Regulations.",
    },
    {
      q: "What obligations does an NZ Sponsor have for IVDs exempt from WAND?",
      a: "Even when exempt from mandatory WAND entry, sponsors must still uphold Medicines Act safety, labeling, advertising, complaint tracking, distribution record, and recall obligations.",
    },
    {
      q: "Can a foreign manufacturer appoint multiple NZ distributors?",
      a: "Yes, but each qualifying importer-device combination can carry separate WAND notification and sponsor record obligations, making coordinated governance essential.",
    },
    {
      q: "Does the NZ Sponsor need physical possession of full technical files?",
      a: "Not necessarily paper binders onsite, provided enforceable agreements give the sponsor prompt electronic access to complete technical and safety evidence whenever Medsafe requests it.",
    },
  ],
  relatedLinks: [
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "Importer & Supply Chain",
      to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    },
    {
      label: "Post-Market & Recalls",
      to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    },
    {
      label: "QMS & Compliance Readiness",
      to: "/services/new-zealand/qms-compliance",
    },
  ],
  bottomCtaTitle: "Appoint Independent New Zealand Sponsor Representation",
  bottomCtaDesc:
    "Our specialists coordinate legal NZ Sponsor governance, manage Medsafe communications, and uphold post-market compliance.",
};

function NZSponsorPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
