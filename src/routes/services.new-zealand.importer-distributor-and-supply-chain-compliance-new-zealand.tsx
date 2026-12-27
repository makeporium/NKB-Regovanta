import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Supply chain governance for NZ medical device importers - multi-importer WAND strategies, distribution traceability records, and recall readiness.",
      },
      { property: "og:title", content: "NZ Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Supply chain governance for NZ medical device importers - multi-importer WAND strategies, distribution traceability records, and recall readiness.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Supply chain governance for NZ medical device importers - multi-importer WAND strategies, distribution traceability records, and recall readiness.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Importer, Distributor & Local Supply Chain Compliance",
          description:
            "Regulatory supply chain governance for NZ medical device importers and distributors - WAND management, traceability, and recall readiness under Medsafe requirements.",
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
  component: NZSupplyChainPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "harbour-pine",
  eyebrow: "Supply Chain & Traceability",
  h1: "Importer, Distributor & Supply Chain Compliance (New Zealand)",
  heroSummary:
    "Each New Zealand Importer Can Carry Its Own Sponsor Obligations. Importers and distributors are central to the New Zealand medical-device framework. Where more than one importer supplies the same device, each importer may have its own WAND notification obligations because a notification is specific to the sponsor-device combination.",
  ctaLabel: "Review Your New Zealand Supply Chain",
  overviewHeading:
    "Multi-Importer WAND Governance & Batch Traceability Across New Zealand",
  overviewParagraphs: [
    "In New Zealand, commercial distribution decisions directly shape regulatory liability. Under the Medicines (Database of Medical Devices) Regulations 2003, WAND notifications are specific to the sponsor-device combination - meaning when two or more commercial importers bring in the same foreign-manufactured device, each importer can carry independent sponsor and WAND obligations.",
    "Beyond notification, importers and downstream distributors form the backbone of warehouse handling, temperature control, batch/serial tracking to hospitals, immediate complaint escalation, approved-claim enforcement, and physical stock quarantine under the NZ Recall Code.",
    "NKB Regovanta maps the entire commercial supply chain before products ship - eliminating blind spots between importers, sponsors, 3PL warehouses, and overseas factories so regulatory compliance never falls between partners.",
  ],
  highlightTitle: "Critical NZ Supply-Chain Controls",
  highlightPoints: [
    "Multi-importer structures mapped early so no sponsor misses 30-day WAND filing.",
    "Batch/serial tracking links port arrivals directly to hospital departments.",
    "Written agreements bind distributors to rapid complaint and recall escalation.",
    "Approved brochures, labels, and storage limits enforced across every channel.",
  ],
  tableHeading: "New Zealand Supply-Chain Role & Accountability Matrix",
  tableHeaders: ["Supply-Chain Partner", "Core Regulatory Duty", "Required Record / Control"],
  tableRows: [
    {
      col1: "Overseas Manufacturer",
      col2: "Design, QMS, safety evidence & change alerts",
      col3: "Timely updates on engineering changes, recalls & certificates.",
    },
    {
      col1: "NZ Importer / Sponsor",
      col2: "30-day WAND notification & Medsafe interface",
      col3: "Active WAND record, evidence access & statutory reporting.",
    },
    {
      col1: "3PL / Storage Warehouse",
      col2: "Storage conditions, quarantine & lot tracking",
      col3: "Ambient/cold-chain logs, FEFO rotation & physical hold areas.",
    },
    {
      col1: "Commercial Distributor",
      col2: "Hospital supply, complaints & approved claims",
      col3: "Delivery logs, immediate incident forwarding & Section 58 ad limits.",
    },
  ],
  pillarsHeading: "Six Pillars of NZ Supply-Chain Compliance",
  pillarsSubheading:
    "Aligning commercial distribution agreements cleanly with Medsafe sponsor and Recall Code expectations.",
  pillars: [
    {
      title: "Multi-Importer Mapping",
      desc: "Clarify which entities act as sponsors and synchronize parallel WAND notifications across independent importers.",
    },
    {
      title: "Quality Agreements",
      desc: "Document explicit obligations covering complaints, recalls, storage conditions, and product-change notice.",
    },
    {
      title: "Traceability Systems",
      desc: "Audit incoming shipment logs and downstream delivery notes for rapid batch/serial recall lookup.",
    },
    {
      title: "Warehouse Controls",
      desc: "Review temperature monitoring, handling instructions, stock rotation, and damaged-goods quarantine SOPs.",
    },
    {
      title: "Claim & Label Control",
      desc: "Prevent unauthorized local brochure edits and ensure supplied IFUs remain aligned with technical files.",
    },
    {
      title: "Recall Drill Readiness",
      desc: "Coordinate quarantine holds and customer alerts across all participating NZ distributors quickly.",
    },
  ],
  triggers: [
    "Supplying medical devices through multiple independent commercial importers in New Zealand",
    "Structuring regulatory sponsor responsibilities versus commercial distribution agreements",
    "Establishing distribution record keeping and batch traceability systems for New Zealand consignments",
    "Setting up rapid recall customer-notification capability under the NZ Recall Code",
  ],
  challenges: [
    "Does each New Zealand commercial importer understand its separate WAND notification obligations?",
    "Can the supply chain trace specific batch/serial numbers to healthcare facilities within hours?",
    "Are commercial distributors contractually obligated to report all complaints and incidents to the sponsor immediately?",
    "Are marketing brochures and promotional materials strictly controlled against approved claims?",
    "Is there a clear procedure to quarantine affected inventory across all distributors during a recall?",
  ],
  supportTitle: "Our Supply Chain & Importer Support Scope",
  supportItems: [
    "Importer and sponsor role mapping under the Medicines Regulations 2003",
    "Multiple-importer WAND notification strategy and record synchronization",
    "Distribution and batch traceability records setup and auditing",
    "Warehouse storage, ambient temperature control, and handling procedure review",
    "Customer complaint intake and distributor escalation pathways",
    "Direct manufacturer communication and adverse-event notification protocols",
    "Recall, customer notification, and product quarantine readiness",
    "Control of approved product labels, user manuals, and promotional information",
    "Product change, discontinuation, and regulatory update communication",
    "Supply-chain support for Medsafe regulatory audits and safety investigations",
  ],
  principleTitle: "Commercial Route Mapping:",
  principleText:
    "We map the local commercial route before notification so there is no gap between who imports the device, who is the sponsor, whose WAND entry applies and who can identify customers during a recall. This is a regulatory supply-chain decision, not just a logistics decision.",
  faqs: [
    {
      q: "If a device is already on WAND under Distributor A, can Distributor B import it without notifying?",
      a: "No. Because WAND notifications are specific to the sponsor-device combination, each qualifying importer generally carries its own WAND notification obligation.",
    },
    {
      q: "What records must importers and distributors retain for recalls?",
      a: "Complete batch, lot, or serial-level receipt and delivery records identifying exactly which clinics, hospitals, or resellers received each consignment.",
    },
    {
      q: "Should distributors be allowed to run their own marketing claims?",
      a: "Only after regulatory review confirming claims stay truthful, substantiated, and compliant with Section 58 of the Medicines Act 1981.",
    },
    {
      q: "How do parallel importers coordinate during a manufacturer recall?",
      a: "Written agreements ensure every importer/sponsor receives urgent global safety notices simultaneously and executes quarantine and Medsafe notification consistently.",
    },
  ],
  relatedLinks: [
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "QMS & Compliance Readiness",
      to: "/services/new-zealand/qms-compliance",
    },
    {
      label: "Post-Market & Recalls",
      to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    },
  ],
  bottomCtaTitle: "Structure Your New Zealand Supply Chain and Distribution Traceability",
  bottomCtaDesc:
    "Our supply chain specialists align multi-importer WAND records, audit batch traceability, and ensure recall readiness.",
};

function NZSupplyChainPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
