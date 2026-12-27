import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/european-authorized-representative-ec-rep-ear-services",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Authorized Representative (EC REP / EAR) | NKB Regovanta" },
      {
        name: "description",
        content:
          "European Authorized Representative (EC REP / EAR) compliance coordination under EU MDR Article 11 and IVDR: mandate setup, DoC verification, EUDAMED, and vigilance liaison.",
      },
      { property: "og:title", content: "EU Authorized Representative (EC REP / EAR) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Mandatory EU Authorized Representative (EC REP / EAR) onboarding, compliance verification, and authority liaison for non-EU manufacturers.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/european-authorized-representative-ec-rep-ear-services",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU Authorized Representative (EC REP / EAR) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Mandatory EU Authorized Representative (EC REP / EAR) onboarding, compliance verification, and authority liaison.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/european-authorized-representative-ec-rep-ear-services",
      },
    ],
  }),
  component: EUEarServicesPage,
});

function EUEarServicesPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Article 11 Mandate",
        h1: "European Authorized Representative (EC REP / EAR) Services",
        heroSummary:
          "Manufacturers established outside the European Union must designate a single EU Authorized Representative (EC REP / EAR) under Article 11 of EU MDR (2017/745) and IVDR (2017/746). NKB Regovanta coordinates mandate execution, technical file checks, EUDAMED verification, and ongoing authority liaison.",
        heroImage: euHeroImg,
        heroImageAlt: "European Authorized Representative EC REP EAR Services",
        ctaLabel: "Appoint Your EU Representative",
        overviewHeading: "Mandatory Legal Representation for Non-EU Manufacturers",
        overviewParagraphs: [
          "Under EU MDR and IVDR, an Authorized Representative is not just a mailing address on your label - they assume statutory responsibility to verify your Declaration of Conformity and Technical Documentation, validate your EUDAMED actor registration, retain mandatory records, and act as the primary EU point of contact for Competent Authorities.",
          "Selecting an independent regulatory representative (rather than a commercial distributor) protects your product portfolio, intellectual property, and freedom to appoint multiple European distributors without re-labelling.",
        ],
        highlightTitle: "Statutory Article 11 Responsibilities",
        highlightPoints: [
          "Verify EU Declaration of Conformity & Technical Documentation exist",
          "Keep copies of DoC, certificates & Technical Files available to authorities",
          "Support EUDAMED actor registration & Single Registration Number (SRN)",
          "Cooperate on serious incidents, vigilance, FSCA & corrective actions",
        ],
        pillarsHeading: "EAR / EC REP Service Offerings",
        pillarsSubheading:
          "Complete representation governance from initial mandate signing through ongoing market surveillance.",
        pillars: [
          {
            title: "Mandate & Agreement Onboarding",
            desc: "Establish a compliant written Article 11 mandate defining exact device scope, record access, vigilance duties, and PRRC interfaces.",
          },
          {
            title: "Pre-Market Documentation Review",
            desc: "Verify Declarations of Conformity, CE certificates, labeling symbols, and Technical File completeness before market placement.",
          },
          {
            title: "EUDAMED Actor Verification",
            desc: "Coordinate legal manufacturer validation inside EUDAMED and link EC REP SRN details accurately across device registrations.",
          },
          {
            title: "Competent Authority Liaison",
            desc: "Manage official correspondence, inspection requests, and clarification queries from EU member-state health authorities.",
          },
          {
            title: "Vigilance & FSCA Coordination",
            desc: "Act as rapid EU liaison for incident reporting, Field Safety Notices (FSNs), and corrective actions.",
          },
          {
            title: "Independent Label Continuity",
            desc: "Keep your packaging stable across multiple EU importers and distributors without locking regulatory control to one reseller.",
          },
        ],
        checklistHeading: "EAR Onboarding Requirements",
        checklistItems: [
          "Signed written Article 11 EU Authorized Representative Mandate",
          "Legal manufacturer details & device family portfolio list",
          "Signed EU Declaration of Conformity & valid CE certificates",
          "Access protocol for complete Annex II/III Technical Documentation",
          "Approved labeling & IFU artwork displaying EC REP symbol + address",
          "Agreed vigilance, complaint, and FSCA escalation contact matrix",
        ],
        faqs: [
          {
            q: "Should we appoint our EU distributor as our Authorized Representative?",
            a: "Generally no. Appointing an independent regulatory EAR avoids tying your labeling and market access to one commercial distributor and ensures specialized regulatory expertise.",
          },
          {
            q: "Can a non-EU manufacturer have different EARs for different generic device groups?",
            a: "Yes, though each generic device group may only have one designated EAR under EU MDR and IVDR.",
          },
          {
            q: "Does the EAR share legal liability for defective devices?",
            a: "Under Article 11(5), an Authorized Representative can be held jointly and severally liable with a non-EU manufacturer for defective devices if the manufacturer fails to comply with its obligations.",
          },
        ],
        relatedLinks: [
          { label: "EUDAMED & UDI Compliance", to: "/services/eu/eudamed-udi-and-economic-operator-compliance" },
          { label: "EU Labeling & IFU Compliance", to: "/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance" },
          { label: "EU PMS & Vigilance", to: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support" },
          { label: "EU QMS Integration & PRRC", to: "/services/eu/eu-mdr-and-ivdr-qms-integration-and-prrc" },
        ],
      }}
    />
  );
}
