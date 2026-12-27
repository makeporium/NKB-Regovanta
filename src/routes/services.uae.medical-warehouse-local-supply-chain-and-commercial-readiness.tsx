import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UAE Medical Warehouse & Supply Chain | NKB Regovanta" },
      {
        name: "description",
        content:
          "Licensed UAE medical warehouse setup, importation permits, storage and distribution governance under MOHAP / EDE. Batch traceability and commercial readiness.",
      },
      { property: "og:title", content: "UAE Medical Warehouse & Supply Chain | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Licensed UAE medical warehouse setup, importation permits, storage and distribution governance under MOHAP / EDE. Batch traceability and commercial readiness.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UAE Medical Warehouse & Supply Chain | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Licensed UAE medical warehouse setup, importation permits, storage and distribution governance under MOHAP / EDE. Batch traceability and commercial readiness.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Supply Chain and Distribution (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Medical device supply chain, medical warehouse, distribution, and import compliance consulting for the UAE.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAESupplyChainPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "obsidian-skyline",
  eyebrow: "Commercial & Warehouse Governance",
  h1: "Medical Warehouse, Local Supply Chain & Commercial Readiness",
  heroSummary:
    "A Strong UAE Strategy Connects Regulatory Approval With the Actual Supply Chain. Medical equipment registration is linked to the local commercial structure. The applicant must be appropriately licensed, and the manufacturer, local applicant, importation, storage, distribution and post-market pathways must remain aligned after product registration.",
  ctaLabel: "Review Your UAE Supply-Chain Model",
  overviewHeading:
    "Connecting Federal Registration to Compliant UAE Importation & Warehousing",
  overviewParagraphs: [
    "Securing a UAE medical device registration certificate is only the starting point for commercial operations. Under Federal Decree-Law No. (38) of 2024, importation permits, customs clearance, climate-controlled storage, hospital distribution, batch traceability, and vigilance reporting all flow through appropriately licensed medical warehouses and marketing offices.",
    "With the decree-law supporting multiple authorized distribution channels to strengthen supply-chain resilience, manufacturers have greater flexibility to scale across public tenders and private hospital groups across Abu Dhabi, Dubai, and the Northern Emirates - provided quality agreements and operating controls remain tightly coordinated.",
    "NKB Regovanta designs operational supply-chain governance connecting your overseas manufacturing sites to licensed UAE warehouses and distributors, protecting cold-chain integrity, customs speed, approved artwork control, and rapid recall capability.",
  ],
  highlightTitle: "Core Supply-Chain Readiness Pillars",
  highlightPoints: [
    "Active medical warehouse licensing aligned with imported device categories.",
    "Calibrated ambient/cold-chain monitoring and port-to-hospital batch tracking.",
    "Written quality agreements binding distributors to vigilance and claim rules.",
    "Multi-distributor ready structures leveraging Decree-Law No. 38/2024.",
  ],
  tableHeading: "UAE Medical Supply-Chain Controls & Interfaces",
  tableHeaders: ["Supply-Chain Node", "Compliance Requirement", "Operational Verification"],
  tableRows: [
    {
      col1: "Import & Customs Clearance",
      col2: "Active registration & licensed importer",
      col3: "Import permit alignment, HS/model checks, and ECAS clearance where applicable.",
    },
    {
      col1: "Medical Warehouse Storage",
      col2: "UAE GDP & site licensing",
      col3: "Calibrated temp/humidity mapping, pest control, FEFO, and quarantine segregation.",
    },
    {
      col1: "Hospital Distribution",
      col2: "Lot/serial traceability records",
      col3: "Rapid mapping from incoming shipment to end-user clinic or hospital ward.",
    },
    {
      col1: "Vigilance & Recall Links",
      col2: "Quality agreement SLAs",
      col3: "Immediate complaint escalation and Field Safety Notice execution across channels.",
    },
    {
      col1: "Artwork & Promo Control",
      col2: "Authorized labels & claims only",
      col3: "Local sales decks and Arabic/English labels mirror registered dossier scope.",
    },
  ],
  pillarsHeading: "Six Pillars of Commercial Supply-Chain Readiness",
  pillarsSubheading:
    "Aligning logistics partners, licensed warehouses, and regulatory agreements for smooth UAE launches.",
  pillars: [
    {
      title: "Warehouse Qualification",
      desc: "Audit facility licenses, operating scopes, temperature controls, and quality systems before commercial onboarding.",
    },
    {
      title: "Quality Agreements",
      desc: "Define explicit legal boundaries for complaints, returns, recalls, and change notifications across every partner.",
    },
    {
      title: "Import & Customs Readiness",
      desc: "Reconcile certificates, invoices, catalogues, and separate MOIAT/ECAS requirements to clear Emirates ports cleanly.",
    },
    {
      title: "Lot Traceability Design",
      desc: "Build serial/batch tracking from port receipt to hospital delivery enabling rapid mock-recall execution.",
    },
    {
      title: "Channel Claim Governance",
      desc: "Keep distributor sales brochures, digital ads, and packaging artwork aligned with approved medical claims.",
    },
    {
      title: "Multi-Distributor Scaling",
      desc: "Structure expansion across Emirates and Free Zones without fragmenting compliance or registration ownership.",
    },
  ],
  triggers: [
    "Establishing a commercial distribution channel with licensed UAE medical warehouses and marketing offices",
    "Setting up importation clearance procedures and customs compliance for MOHAP-registered devices",
    "Establishing traceability, storage conditions, and complaint escalation pathways with commercial distributors",
    "Transitioning from product registration approval to full commercial launch across public and private hospitals",
  ],
  challenges: [
    "Does the commercial importer hold a valid MOHAP medical warehouse license covering the device categories?",
    "Are temperature-controlled transport and warehouse storage validated through calibrated dataloggers?",
    "Can product lots be traced from UAE port of entry to individual hospital departments within hours?",
    "Are commercial distributors legally bound to report all customer complaints and safety events immediately?",
    "Are promotional materials used by local sales teams strictly limited to authorized MOHAP claims?",
  ],
  supportTitle: "Our Supply-Chain & Warehouse Scope",
  supportItems: [
    "Medical warehouse and marketing office role assessment and qualification",
    "Manufacturer-Local Applicant-Distributor responsibility mapping and quality agreements",
    "Importation permit and customs clearance interface review with MOHAP",
    "Storage and handling controls (ambient, air-conditioned, cold-chain monitoring)",
    "Product catalogue, model hierarchy, and serial/batch traceability governance",
    "Customer complaint escalation from distributors and healthcare facilities",
    "Safety alert, Field Safety Notice, and product recall communication pathways",
    "Control of approved bilingual labels, IFUs, and promotional brochures in distribution channels",
    "Regulatory change communication and supply-chain impact management",
    "Portfolio expansion and multi-distributor registration-maintenance planning",
    "Commercial launch readiness and regulatory handover after registration approval",
  ],
  principleTitle: "Operating Model Integration:",
  principleText:
    "We connect regulatory approval to the operating model so the entity that registers the device can also maintain the evidence, traceability and communication controls expected throughout the lifecycle.",
  faqs: [
    {
      q: "Can unregistered devices be stored in a UAE Free Zone medical warehouse?",
      a: "Federal Decree-Law No. 38 of 2024 governs medical products nationwide including Free Zones. Confirm import-for-re-export vs domestic market placement rules and licensing status before shipping inventory.",
    },
    {
      q: "Can we supply both Abu Dhabi and Dubai through one federal registration?",
      a: "Yes. Federal device registration issued under MOHAP / EDE covers importation nationwide. Local authorities (DoH Abu Dhabi and DHA) oversee healthcare facilities, clinical practice, and procurement rules rather than issuing separate device approvals.",
    },
    {
      q: "Why are written quality agreements vital with local distributors?",
      a: "They establish binding accountability for cold-chain storage, immediate complaint forwarding, lot/serial recall tracing, and preventing unauthorized brochure claims.",
    },
    {
      q: "Does Federal Decree-Law No. 38 of 2024 allow multiple distributors?",
      a: "Yes. The framework encourages supply-chain resilience by allowing manufacturers to authorize multiple compliant importers/distributors rather than locking distribution to one exclusive agent.",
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
      label: "Post-Market Vigilance & FSCA",
      to: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    },
    {
      label: "MOIAT / ECAS Applicability",
      to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    },
  ],
  bottomCtaTitle: "Align Your UAE Supply Chain and Warehouse Operations with Federal Rules",
  bottomCtaDesc:
    "Our supply chain specialists structure quality agreements, audit warehouse distribution controls, and support commercial launch.",
};

function UAESupplyChainPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
