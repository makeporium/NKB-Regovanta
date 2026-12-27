import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Canada Medical Device Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada importer, distributor, and supply-chain compliance under SOR/98-282: MDEL obligations, distribution records, complaint handling, recall readiness, and SOP setup.",
      },
      { property: "og:title", content: "Canada Medical Device Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Health Canada importer and distributor compliance under SOR/98-282: MDEL, distribution records, recalls, and SOP setup.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Canada Medical Device Importer & Supply Chain Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Health Canada importer and distributor compliance under SOR/98-282: MDEL, distribution records, recalls, and SOP setup.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
      },
    ],
  }),
  component: CanadaSupplyChainPage,
});

function CanadaSupplyChainPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Importers, Distributors & Supply Chain",
        h1: "Canada Medical Device Supply Chain & Importer Compliance",
        heroSummary:
          "Importing or distributing medical devices in Canada carries direct legal responsibilities under the Medical Devices Regulations (SOR/98-282). NKB Regovanta helps importers, distributors, and foreign manufacturers align MDEL obligations, written SOPs, distribution traceability, complaint handling, and recall readiness.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Canada Medical Device Importer and Supply Chain Compliance",
        ctaLabel: "Review Supply Chain Compliance",
        overviewHeading: "Statutory Obligations for Importers & Distributors",
        overviewParagraphs: [
          "Even when a foreign manufacturer holds an active Class II, III, or IV Medical Device Licence (MDL), Canadian importers and distributors must generally hold their own Medical Device Establishment Licence (MDEL) before bringing products into Canada or selling them downstream.",
          "Under SOR/98-282, establishment licence holders are legally required to maintain documented procedures and objective records covering distribution traceability, complaint handling, Mandatory Problem Reporting (MPR), and rapid recall execution. Weak agreements between manufacturers and importers are a frequent trigger for Health Canada inspection observations.",
        ],
        highlightTitle: "Key Supply-Chain Responsibilities",
        highlightPoints: [
          "Confirm MDEL coverage across every importer and distributor in your chain",
          "Maintain traceable distribution records enabling rapid product recalls",
          "Define complaint escalation & MPR roles between importer and manufacturer",
          "Verify bilingual EN/FR labelling and valid MDL status before import",
        ],
        pillarsHeading: "Importer & Distributor Compliance Services",
        pillarsSubheading:
          "Structured governance bridging foreign manufacturers and Canadian commercial partners.",
        pillars: [
          {
            title: "Supply-Chain Role & MDEL Mapping",
            desc: "Audit whether each entity acting as importer, distributor, wholesaler, or 3PL warehouse requires an active MDEL under SOR/98-282.",
          },
          {
            title: "Quality & Distribution Agreements",
            desc: "Define clear regulatory accountability for complaints, adverse incidents, recalls, labelling checks, and record retention.",
          },
          {
            title: "Distribution Traceability Systems",
            desc: "Structure lot/serial distribution logs capturing recipient, quantity, date, and device identifiers required for Health Canada recalls.",
          },
          {
            title: "Mandatory Written SOP Suite",
            desc: "Draft compliant SOPs for distribution records, complaint handling, recall execution, and handling/storage controls (where applicable).",
          },
          {
            title: "Pre-Import Compliance Gatechecks",
            desc: "Verify active MDL listing, bilingual English/French labelling, and valid manufacturer records before customs clearance.",
          },
          {
            title: "Importer Inspection Preparedness",
            desc: "Prepare Canadian importers and distributors for Health Canada regulatory inspections with mock record-retrieval drills.",
          },
        ],
        checklistHeading: "Required Importer & Distributor Controls",
        checklistItems: [
          "Active MDEL covering imported/distributed device classes and sites",
          "Written procedures for distribution records, complaints, and recalls",
          "Signed quality agreement detailing MPR and safety escalation roles",
          "Verified active MDL status in MDALL for every Class II-IV product",
          "Confirmed bilingual English and French labelling on incoming stock",
          "Storage, temperature, and handling records matching device specifications",
        ],
        faqs: [
          {
            q: "Does an importer still need an MDEL if the manufacturer has an MDL?",
            a: "Yes. In most cases, Canadian importers and distributors must hold their own MDEL even when the foreign manufacturer holds an active Class II, III, or IV MDL.",
          },
          {
            q: "What records must a Canadian importer maintain?",
            a: "Importers must keep traceable distribution records, complaint logs, recall records, and written SOPs ready for Health Canada inspection upon request.",
          },
          {
            q: "Can NKB Regovanta help set up importer SOPs from scratch?",
            a: "Yes. We draft tailored SOPs covering distribution traceability, complaints, recalls, and MPR coordination aligned with SOR/98-282.",
          },
        ],
        relatedLinks: [
          {
            label: "MDEL Establishment Licensing",
            to: "/services/canada/health-canada-medical-device-establishment-licence-mdel",
          },
          {
            label: "Post-Market Surveillance & MPR",
            to: "/services/canada/health-canada-post-market-surveillance-and-mpr",
          },
          {
            label: "Inspection Readiness & Defense",
            to: "/services/canada/health-canada-inspection-readiness-and-defense",
          },
          {
            label: "Bilingual Labelling Compliance",
            to: "/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
          },
        ],
      }}
    />
  );
}
