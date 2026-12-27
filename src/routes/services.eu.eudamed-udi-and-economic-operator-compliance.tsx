import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eudamed-udi-and-economic-operator-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EUDAMED, UDI & Economic Operator Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete EUDAMED registration, EU UDI hierarchy (Basic UDI-DI, UDI-DI, UDI-PI), EMDN nomenclature, SRN onboarding, and economic operator compliance under MDR and IVDR.",
      },
      { property: "og:title", content: "EUDAMED, UDI & Economic Operator Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SRN actor registration, Basic UDI-DI structuring, EMDN codes, and EUDAMED device uploads under EU MDR and IVDR.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eudamed-udi-and-economic-operator-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EUDAMED, UDI & Economic Operator Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SRN actor registration, Basic UDI-DI structuring, EMDN codes, and EUDAMED device uploads.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eudamed-udi-and-economic-operator-compliance",
      },
    ],
  }),
  component: EUEudamedUdiPage,
});

function EUEudamedUdiPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · EUDAMED, UDI & EMDN",
        h1: "EUDAMED, UDI & Economic Operator Compliance",
        heroSummary:
          "Accurate traceability across Europe relies on structured Unique Device Identification (Basic UDI-DI, UDI-DI, UDI-PI), EMDN nomenclature mapping, Single Registration Number (SRN) validation, and clean device uploads inside EUDAMED. NKB Regovanta manages every step.",
        heroImage: euHeroImg,
        heroImageAlt: "EUDAMED, UDI and Economic Operator Compliance",
        ctaLabel: "Discuss EUDAMED & UDI",
        overviewHeading: "Structuring Clean Traceability Data for European Authorities",
        overviewParagraphs: [
          "EUDAMED is the European Commission's central IT system uniting six interconnected modules: Actor Registration, UDI/Devices, Notified Bodies & Certificates, Clinical Investigations & Performance Studies, Vigilance & Post-Market Surveillance, and Market Surveillance.",
          "Incorrect Basic UDI-DI groupings, mismatched EMDN codes, or missing economic operator verification (Manufacturer, EU Authorized Representative, Importer, Distributor) create major friction during customs checks and Notified Body audits. We establish clean, maintainable data structures before submission.",
        ],
        highlightTitle: "Core EUDAMED & UDI Elements",
        highlightPoints: [
          "Actor Registration & Single Registration Number (SRN) issuance",
          "Basic UDI-DI device-family architecture & UDI-DI issuance",
          "Accurate EMDN nomenclature mapping across every SKU",
          "Aligned EAR, Importer & Distributor economic operator duties",
        ],
        pillarsHeading: "EUDAMED & UDI Support Services",
        pillarsSubheading:
          "End-to-end data governance from issuing-agency setup through ongoing portfolio updates.",
        pillars: [
          {
            title: "Actor Registration & SRN Setup",
            desc: "Register manufacturers, EU Authorized Representatives, importers, and system/procedure pack producers to obtain verified SRNs.",
          },
          {
            title: "Basic UDI-DI & UDI-DI Architecture",
            desc: "Design logical Basic UDI-DI device groups using GS1, HIBCC, IFA, or ICCBBA issuing entities aligned with CE certificates.",
          },
          {
            title: "EMDN Nomenclature Mapping",
            desc: "Assign precise European Medical Device Nomenclature (EMDN) codes matching intended purpose and risk classifications.",
          },
          {
            title: "EUDAMED Device Data Upload",
            desc: "Prepare, validate, and submit structured product records, risk attributes, sterility/measuring flags, and packaging hierarchies.",
          },
          {
            title: "Economic Operator Alignment",
            desc: "Clarify Article 11, 13, and 14 responsibilities across EU Authorized Representatives, importers, and distributors.",
          },
          {
            title: "Ongoing Lifecycle Maintenance",
            desc: "Manage new variants, certificate links, UDI-DI change triggers, and discontinued-device updates inside EUDAMED.",
          },
        ],
        checklistHeading: "EUDAMED Submission Data Checklist",
        checklistItems: [
          "Verified Actor registration details & signed summary declaration",
          "Active EU Authorized Representative SRN (non-EU manufacturers)",
          "Defined Basic UDI-DI family groupings & check-digit validation",
          "Assigned UDI-DI, packaging hierarchy & direct-marking scope",
          "Mapped EMDN nomenclature code per device",
          "Certificate links, risk class, storage & warning attributes",
        ],
        faqs: [
          {
            q: "What is the difference between Basic UDI-DI and UDI-DI?",
            a: "Basic UDI-DI is the main access key connecting a family of devices with the same intended purpose, risk class, and design characteristics inside EUDAMED and certificates. It does not appear on the physical label, whereas UDI-DI appears on the label and identifies the specific model/version.",
          },
          {
            q: "Which issuing agencies are accepted for EU UDI?",
            a: "The European Commission designates GS1, HIBCC, ICCBBA, and IFA as accredited issuing entities for EU UDI assignment.",
          },
          {
            q: "Do importers also need an SRN in EUDAMED?",
            a: "Yes. EU importers placing devices on the Union market must register in the Actor module and maintain traceability of manufacturers and supply-chain partners.",
          },
        ],
        relatedLinks: [
          { label: "EU CE Registration & EUDAMED", to: "/services/eu/ce-registration" },
          { label: "EU Labeling & IFU Compliance", to: "/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance" },
          { label: "EU Authorized Representative (EAR)", to: "/services/eu/european-authorized-representative-ec-rep-ear-services" },
          { label: "Change Assessment", to: "/services/eu/change-assessment" },
        ],
      }}
    />
  );
}
