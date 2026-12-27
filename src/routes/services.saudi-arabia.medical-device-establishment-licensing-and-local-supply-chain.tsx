import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Medical Device Establishment Licensing | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA medical device establishment licensing (MDS-REQ 9): importer, distributor & warehouse licensing, GHAD account setup, and supply-chain QMS compliance.",
      },
      {
        property: "og:title",
        content: "SFDA Medical Device Establishment Licensing | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "SFDA medical device establishment licensing (MDS-REQ 9): importer, distributor & warehouse licensing, GHAD account setup, and supply-chain QMS compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "SFDA Medical Device Establishment Licensing | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "SFDA medical device establishment licensing (MDS-REQ 9): importer, distributor & warehouse licensing, GHAD account setup, and supply-chain QMS compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Establishment Licensing for Medical Devices (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA establishment licensing consulting for manufacturers and importers of medical devices in Saudi Arabia - facility registration, license issuance, and renewal.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiEstablishmentLicensingPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "MDS-REQ 9 & Supply Chain",
  h1: "Medical Device Establishment Licensing & Local Supply Chain",
  heroSummary:
    "Market Access Depends on Both Device Authorization and Licensed Local Activities. SFDA separately licenses medical-device establishments according to their activity. Importers, distributors, Authorized Representatives, warehouses and other establishments may have activity-specific licensing obligations under MDS-REQ 9 and the Medical Devices Law framework.",
  ctaLabel: "Review Your Saudi Supply-Chain Model",
  overviewHeading:
    "Activity-Specific SFDA Establishment Licensing Under MDS-REQ 9",
  overviewParagraphs: [
    "Obtaining an MDMA product authorization is only half of the Saudi Arabia compliance equation. Under MDS-REQ 9 and the Medical Devices Law, every entity performing regulated activities inside the Kingdom - including local manufacturers, Authorized Representatives, importers, distributors, and storage warehouses or 3PL operators - must hold an activity-specific SFDA Medical Device Establishment License (MDEL).",
    "Facility licensing requires structured Quality Management System (QMS) controls (ISO 13485 alignment), a qualified and registered technical manager inside the GHAD portal, controlled storage and transport environments (temperature/humidity logging, pest control, quarantine segregation), and batch-level distribution traceability capable of supporting rapid recalls or field safety notices.",
    "NKB Regovanta aligns your product-level MDMA strategy with your in-Kingdom commercial footprint. We map regulated roles across entities, prepare GHAD establishment registrations and renewals, ready warehouses for Good Storage Practice inspections, and implement quality agreements between overseas manufacturers, ARs, importers, and distributors.",
  ],
  highlightTitle: "Critical MDS-REQ 9 Compliance Controls",
  highlightPoints: [
    "Separate activity permissions cover AR, import, distribution, storage, and local manufacturing.",
    "Calibrated environmental monitoring protects temperature-sensitive devices and IVD reagents.",
    "Qualified technical managers must be registered and authorized inside the GHAD system.",
    "Written quality agreements synchronize recall, vigilance, and complaint duties across partners.",
  ],
  tableHeading: "SFDA Establishment Activity Types & Licensing Scope",
  tableHeaders: ["Activity Role", "Core MDS-REQ 9 Requirement", "Key Operational Control"],
  tableRows: [
    {
      col1: "Authorized Representative (AR)",
      col2: "Active AR license & legalized mandate",
      col3: "GHAD portal filings, dossier access, and NCMDR vigilance liaison.",
    },
    {
      col1: "Importer",
      col2: "Importation activity license linked to MDMA",
      col3: "Port clearance verification, shipment inspection, and import traceability logs.",
    },
    {
      col1: "Distributor",
      col2: "Distribution license matching device classes",
      col3: "Customer delivery records, complaint forwarding, and field action execution.",
    },
    {
      col1: "Warehouse / 3PL Storage",
      col2: "Storage facility approval & GSP compliance",
      col3: "Calibrated temp/humidity mapping, pest control, quarantine, and stock segregation.",
    },
    {
      col1: "Local Manufacturer",
      col2: "Manufacturing license & ISO 13485 QMS",
      col3: "Facility controls, validation, DMR/DHR records, and MDS-REQ 10 inspection readiness.",
    },
  ],
  pillarsHeading: "Six Pillars of Saudi Supply-Chain Licensing",
  pillarsSubheading:
    "Integrating establishment licensing, storage readiness, and commercial partner controls into one compliant operating model.",
  pillars: [
    {
      title: "Role & Activity Mapping",
      desc: "Define exact SFDA license scopes across legal subsidiaries, Authorized Representatives, importers, distributors, and 3PLs.",
    },
    {
      title: "GHAD Account Registration",
      desc: "Set up corporate establishment profiles, activity scopes, site details, and authorized technical manager credentials.",
    },
    {
      title: "Warehouse & GSP Readiness",
      desc: "Audit temperature/humidity mapping, calibration certificates, pest control, FEFO stock rotation, and quarantine areas.",
    },
    {
      title: "Local QMS & SOP Build",
      desc: "Implement GDP/GSP SOPs covering incoming checks, storage, dispatch, non-conforming goods, and product holds.",
    },
    {
      title: "Quality Agreement Alignment",
      desc: "Establish binding regulatory boundaries among overseas manufacturers, ARs, importers, and commercial distributors.",
    },
    {
      title: "Renewals & Scope Amendments",
      desc: "Manage establishment license renewals, warehouse relocations, and added device risk categories proactively.",
    },
  ],
  triggers: [
    "Establishing a new commercial entity or subsidiary for medical device importation or distribution in Saudi Arabia",
    "Securing or renewing an SFDA Establishment License for Authorized Representatives, Importers, or Distributors",
    "Aligning storage warehouses, 3PL logistics facilities, and transportation controls with SFDA Good Storage Practices",
    "Ensuring local supply chain partners maintain full traceability and compliance with the Medical Devices Law",
  ],
  challenges: [
    "Does the commercial entity hold the exact establishment activity license required for its distribution operations?",
    "Do storage and transportation facilities have continuous, calibrated temperature and environmental logging?",
    "Are contractual quality agreements in place between the overseas manufacturer, AR, importers, and distributors?",
    "Can the local warehouse execute a rapid product quarantine or physical recall within statutory SFDA timelines?",
    "Is the appointed technical manager properly registered and authorized in the GHAD system?",
  ],
  supportTitle: "Our Establishment Licensing Support Scope",
  supportItems: [
    "Establishment activity and license-scope assessment (Manufacturer, Importer, Distributor, AR, Warehouse)",
    "Authorized Representative establishment qualification and licensing under MDS-REQ 9",
    "Importer and distributor commercial role and regulatory boundary mapping",
    "Warehouse storage facility inspection readiness (temperature, humidity, pest control, segregation)",
    "GHAD unified portal establishment-registration and account management",
    "Quality Management System (QMS) and standard operating procedure development for local operations",
    "Technical manager and qualified person appointment qualification requirements",
    "Supply-chain complaint escalation, product hold, and vigilance reporting interfaces",
    "Batch/serial traceability and commercial distribution record-control governance",
    "Establishment license renewal, activity scope expansion, and site amendment support",
  ],
  principleTitle: "Layered Regulatory Approach:",
  principleText:
    "Device authorization and establishment licensing are separate regulatory layers. We make sure the MDMA strategy and the local commercial model work together rather than being developed independently.",
  faqs: [
    {
      q: "Is an MDMA sufficient to import and warehouse devices in Saudi Arabia?",
      a: "No. MDMA authorizes the product, while MDS-REQ 9 establishment licensing authorizes the local entities (AR, importer, distributor, warehouse, or local manufacturer) conducting regulated activities in the Kingdom.",
    },
    {
      q: "Can we use a licensed third-party logistics (3PL) warehouse instead of our own?",
      a: "Yes, provided the 3PL facility holds an active SFDA storage establishment license covering the applicable device classes and environmental conditions, backed by formal quality and traceability agreements.",
    },
    {
      q: "What do SFDA inspectors check inside a medical device warehouse?",
      a: "Inspectors examine calibrated temperature and humidity monitoring, mapping records, physical quarantine segregation, pest control logs, incoming verification, distribution traceability by lot/serial, and complaint/recall SOPs.",
    },
    {
      q: "What happens if we add a new warehouse or expand into higher-risk device classes?",
      a: "Changes to site location, regulated activities, or device scope require timely amendment of the establishment license in GHAD to avoid customs holds or compliance findings.",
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
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Post-Market Vigilance & FSCA",
      to: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    },
  ],
  bottomCtaTitle: "Obtain Your SFDA Medical Device Establishment License (MDEL)",
  bottomCtaDesc:
    "Our supply-chain specialists structure MDS-REQ 9 establishment licensing, implement storage QMS procedures, and register facilities in GHAD.",
};

function SaudiEstablishmentLicensingPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
