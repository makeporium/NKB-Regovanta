import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/australia-importer-distributor-and-supply-chain-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia Medical Device Supply Chain | NKB Regovanta" },
      {
        name: "description",
        content:
          "Australian device supply-chain compliance: Sponsor and importer agreements, distribution records, lot traceability, 3PL governance, and recall readiness under TGA rules.",
      },
      { property: "og:title", content: "Australia Medical Device Supply Chain | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Australian device supply-chain compliance: Sponsor and importer agreements, distribution records, traceability, and recall readiness under TGA rules.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/australia-importer-distributor-and-supply-chain-compliance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia Medical Device Supply Chain | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Australian device supply-chain compliance: Sponsor and importer agreements, distribution records, traceability, and recall readiness under TGA rules.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/australia-importer-distributor-and-supply-chain-compliance",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Australian Medical Device Importer & Supply-Chain Compliance",
          description:
            "Sponsor-importer agreements, batch tracking, and distribution compliance under the Therapeutic Goods Act 1989.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Australia",
          },
        }),
      },
    ],
  }),
  component: AustraliaSupplyChainPage,
});

function AustraliaSupplyChainPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Importers, Distributors & 3PL Governance",
        h1: "Australia Importer, Distributor & Supply-Chain Compliance",
        heroSummary:
          "The Australian Sponsor stays legally central to TGA compliance even when importation, warehousing, distribution, or local customer support are outsourced. Every commercial agreement and 3PL workflow must safeguard lot traceability, complaint escalation, controlled labelling, and rapid recall execution.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia Medical Device Importer Distributor and Supply Chain Compliance",
        ctaLabel: "Review Your Supply Chain",
        overviewHeading: "Keeping Regulatory Control Clear Across Commercial Partners",
        overviewParagraphs: [
          "Manufacturers entering Australia often combine an independent Australian Sponsor with separate importers, commercial distributors, or third-party logistics (3PL) providers. Without explicit regulatory interface agreements, critical obligations such as batch tracking, complaint forwarding, and labelling control can fall between parties.",
          "Our governance principle is clear: commercial outsourcing never transfers statutory liability away from the Australian Sponsor and legal manufacturer. We build structured contracts, records systems, and escalation SOPs so your Australian channel stays inspection-ready.",
        ],
        highlightTitle: "Core Supply-Chain Safeguards",
        highlightPoints: [
          "Written Sponsor-manufacturer-distributor quality and regulatory agreements",
          "Lot/serial-level distribution traceability from port to end healthcare customer",
          "Immediate complaint escalation pathways back to the Australian Sponsor",
          "Controlled labelling, IFU, UDI, and discontinuation notifications across 3PLs",
        ],
        pillarsHeading: "Supply-Chain Compliance Services",
        pillarsSubheading:
          "Operational agreements, traceability records, and market-action readiness under the Therapeutic Goods Act 1989.",
        pillars: [
          {
            title: "Quality & Regulatory Agreements",
            desc: "Draft and review Sponsor-manufacturer, importer, and commercial distributor interface agreements assigning clear responsibilities.",
          },
          {
            title: "Role & Responsibility Mapping",
            desc: "Separate commercial sales tasks from statutory TGA duties across independent Sponsors, importers, and 3PL warehouses.",
          },
          {
            title: "Lot Traceability & Records",
            desc: "Establish distribution logs, batch/serial tracking, statutory record retention, and rapid retrieval for TGA inspections.",
          },
          {
            title: "Complaint Escalation Workflows",
            desc: "Implement structured customer-complaint intake and mandatory escalation procedures from distributors to the Sponsor.",
          },
          {
            title: "Recall & Customer Notice Readiness",
            desc: "Prepare rapid recall execution, product quarantine, and healthcare-channel communication templates across all partners.",
          },
          {
            title: "Labelling, UDI & 3PL Control",
            desc: "Govern regulatory information, over-labelling, AusUDID catalogue data, and change/discontinuation alerts across logistics sites.",
          },
        ],
        tableHeading: "Supply-Chain Partner Responsibilities",
        tableHeaders: ["Party", "Core Operational Role", "Key Compliance Control"],
        tableRows: [
          {
            col1: "Legal Manufacturer",
            col2: "Design, manufacturing, QMS & technical file",
            col3: "Timely change alerts, CAPA & evidence access",
          },
          {
            col1: "Australian Sponsor",
            col2: "ARTG holder & primary TGA contact",
            col3: "Vigilance, recalls, record access & oversight",
          },
          {
            col1: "Importer / Commercial Distributor",
            col2: "Import clearance, sales & customer delivery",
            col3: "Storage, lot logs & immediate complaint relay",
          },
          {
            col1: "3PL Logistics Provider",
            col2: "Warehousing, pick/pack & dispatch",
            col3: "Quarantine controls, UDI & batch traceability",
          },
        ],
        checklistHeading: "Distribution Channel Compliance Checklist",
        checklistItems: [
          "Signed Sponsor-manufacturer and distributor regulatory interface agreements",
          "Clear mapping of importer, distributor, 3PL, and Sponsor statutory duties",
          "Complete lot/serial-level customer distribution records ready for retrieval",
          "Documented complaint escalation pathway directly to the Australian Sponsor",
          "Mock-recall communication plan and product-quarantine procedure tested",
          "Controlled access to current IFUs, labels, UDI data, and change notices",
        ],
        faqs: [
          {
            q: "Can a commercial distributor also act as our Australian Sponsor?",
            a: "Yes, though many manufacturers choose an independent Sponsor to retain control over their ARTG entries, switch distributors freely, and keep technical documentation separate from commercial partners.",
          },
          {
            q: "What records must be maintained across Australian distributors?",
            a: "Traceability records linking lot/serial numbers to receiving customers, storage/handling compliance, complaint logs, and any market-action communications must be preserved and retrievable for TGA inquiries.",
          },
          {
            q: "Does outsourcing warehousing to a 3PL reduce Sponsor responsibility?",
            a: "No. The Australian Sponsor remains legally accountable to TGA for supply-chain traceability, complaint handling, vigilance reporting, and recall execution.",
          },
        ],
        relatedLinks: [
          { label: "Independent TGA Sponsor", to: "/services/australia/independent-tga-sponsor-representation" },
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
          { label: "Post-Market Vigilance & MDIR", to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
          { label: "Labelling, IFU & AusUDID", to: "/services/australia/australian-labelling-ifu-and-ausudid-compliance" },
        ],
      }}
    />
  );
}
