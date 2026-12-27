import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute("/services/saudi-arabia/authorized-representative")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "Saudi AR Services & SFDA Compliance | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Licensed Saudi Authorized Representative (AR) representation for medical device and IVD manufacturers. GHAD portal, vigilance, and SFDA liaison.",
      },
      { property: "og:title", content: "Saudi AR Services & SFDA Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Licensed Saudi Authorized Representative (AR) representation for medical device and IVD manufacturers. GHAD portal, vigilance, and SFDA liaison.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/saudi-arabia/authorized-representative",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Saudi AR Services & SFDA Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Licensed Saudi Authorized Representative (AR) representation for medical device and IVD manufacturers. GHAD portal, vigilance, and SFDA liaison.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/authorized-representative",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Authorized Representative and Local License Holder (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA Authorized Representative and Local License Holder (LLH) services for medical device market access in Saudi Arabia.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiARPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "In-Kingdom Legal Representation",
  h1: "Saudi Authorized Representative (AR) Services",
  heroSummary:
    "The Authorized Representative Is a Regulatory Governance Role. For manufacturers established outside the Kingdom, the Saudi regulatory pathway requires a locally established Authorized Representative to represent the manufacturer in relation to the Medical Devices Law and its Implementing Regulation. The AR role should be treated as an ongoing regulatory interface, not as an address-only service.",
  ctaLabel: "Strengthen Your Saudi AR Governance",
  overviewHeading:
    "Independent SFDA Legal Representation Under the Medical Devices Law",
  overviewParagraphs: [
    "Under the Saudi Arabia Medical Devices Law and its Implementing Regulation, foreign manufacturers cannot submit Medical Devices Marketing Authorization (MDMA) applications or liaise directly with the Saudi Food and Drug Authority (SFDA). Instead, every overseas manufacturer must appoint a licensed, Saudi-established Authorized Representative (AR) holding valid activity permissions under MDS-REQ 9 before placing medical devices or IVDs on the Kingdom's market.",
    "The Authorized Representative serves as the manufacturer's accountable legal counterpart inside Saudi Arabia across the full device lifecycle. This spans executing a notarized or Apostille/embassy-attested written mandate, managing electronic filings inside the unified GHAD portal, maintaining rapid access to technical documentation for inspection readiness, and escalating post-market vigilance events or Field Safety Corrective Actions (FSCAs) to the National Center for Medical Devices Reporting (NCMDR).",
    "Separating regulatory stewardship from commercial distribution protects manufacturers from lock-in and compliance blind spots. An independent AR allows you to appoint or change local distributors and importers freely without surrendering control of your MDMA authorizations, device dossiers, or direct SFDA communication records.",
  ],
  highlightTitle: "Why Independent AR Governance Matters",
  highlightPoints: [
    "Foreign manufacturers must hold an active SFDA-licensed AR mandate prior to GHAD submission.",
    "Written AR agreements require formal legalization (Apostille or embassy attestation) covering product scope.",
    "Independent AR representation lets you retain MDMA ownership across multiple commercial distributors.",
    "Rapid NCMDR escalation and technical file access remain continuously audit-ready for SFDA inspectors.",
  ],
  tableHeading: "Saudi Authorized Representative Mandate & Responsibilities",
  tableHeaders: ["AR Obligation Area", "Regulatory Basis", "Operational Accountability"],
  tableRows: [
    {
      col1: "Mandate & Legal Agreement",
      col2: "Medical Devices Law & MDS-REQ 9",
      col3: "Legalized written agreement specifying covered device categories, manufacturer details, and statutory duties.",
    },
    {
      col1: "GHAD Portal Representation",
      col2: "Unified Electronic System (GHAD)",
      col3: "Account administration, MDMA submissions, fee coordination, deficiency tracking, and authorization upkeep.",
    },
    {
      col1: "Establishment Licensing",
      col2: "MDS-REQ 9",
      col3: "Maintaining an active Saudi AR establishment license aligned with every marketed device risk category.",
    },
    {
      col1: "Technical File Access",
      col2: "MDS-REQ 1 & MDS-REQ 10",
      col3: "Secure retention protocols ensuring complete technical and clinical evidence is available upon SFDA request.",
    },
    {
      col1: "Vigilance & NCMDR Reporting",
      col2: "Post-Market Surveillance Rules",
      col3: "Complaint intake, incident triage, adverse event notification, FSCA coordination, and recall tracking.",
    },
    {
      col1: "Changes & Commercial Separation",
      col2: "Lifecycle & Supply-Chain Controls",
      col3: "Managing variations, site updates, labeling revisions, and distributor governance without risking license control.",
    },
  ],
  pillarsHeading: "Six Pillars of Compliant Saudi AR Representation",
  pillarsSubheading:
    "How NKB Regovanta structures independent, audit-ready Authorized Representative governance in the Kingdom of Saudi Arabia.",
  pillars: [
    {
      title: "Independent License Holding",
      desc: "Keep regulatory ownership separated from sales channels so you can scale or replace distributors without transferring MDMA files.",
    },
    {
      title: "Legalized Mandate Setup",
      desc: "Draft and verify manufacturer-AR agreements aligned with SFDA product scopes, manufacturing sites, and attestation requirements.",
    },
    {
      title: "GHAD System Stewardship",
      desc: "Direct portal administration covering initial authorizations, pending evaluator queries, renewals, and corporate record changes.",
    },
    {
      title: "MDS-REQ 9 Scope Alignment",
      desc: "Confirm the AR establishment license actively covers every medical device, IVD, and risk class inside your Saudi portfolio.",
    },
    {
      title: "Inspection & Dossier Readiness",
      desc: "Establish controlled access to technical documentation, ISO 13485 certificates, and Arabic/English IFUs before SFDA visits.",
    },
    {
      title: "Vigilance & FSCA Escalation",
      desc: "Operate defined escalation workflows connecting global quality teams with NCMDR reporting and local healthcare facilities.",
    },
  ],
  triggers: [
    "A manufacturer established outside the Kingdom of Saudi Arabia requires legal representation under the Medical Devices Law",
    "Appointing an independent Saudi Authorized Representative to maintain control over registrations rather than commercial distributors",
    "Transitioning representation to a compliant, licensed Authorized Representative with full GHAD portal capability",
    "Establishing robust post-market vigilance, complaint escalation, and field safety corrective action (FSCA) governance",
  ],
  challenges: [
    "Is the Authorized Representative agreement structured to protect manufacturer IP while fulfilling statutory obligations?",
    "Can the AR provide immediate access to technical files and clinical data upon official SFDA inspection request?",
    "How quickly does the manufacturer notify the AR of design modifications, adverse events, or global field safety notices?",
    "Are commercial distributors and local importers operating cleanly under the AR's regulatory umbrella?",
    "Does the AR hold an active, valid establishment license for all relevant medical device categories in the Kingdom?",
  ],
  supportTitle: "Our Saudi AR Support Scope",
  supportItems: [
    "Authorized Representative selection, qualification, and onboarding support in the Kingdom",
    "Manufacturer-AR mandate and legal agreement drafting in accordance with SFDA regulations",
    "Alignment of device categories, product listings, and legal manufacturer corporate data",
    "AR establishment-licensing coordination under MDS-REQ 9 where applicable",
    "MDMA communication, dossier submission, and petition tracking in the GHAD system",
    "Direct liaison with SFDA technical evaluators during pre-market reviews and audits",
    "Technical documentation retention, security, and immediate access protocols",
    "Post-market complaint intake, vigilance triage, and serious incident escalation pathways",
    "Field Safety Corrective Action (FSCA) and recall communication governance",
    "Change-notification protocols and regulatory variation management",
    "Record-retention and supply chain traceability interface maintenance",
  ],
  principleTitle: "Governance Model:",
  principleText:
    "We establish who must know what, by when, and which records must be available in Saudi Arabia when SFDA asks for evidence. That governance becomes critical during vigilance, inspections, recalls and significant changes.",
  faqs: [
    {
      q: "Can a foreign manufacturer apply directly to SFDA without an Authorized Representative?",
      a: "No. Under the Medical Devices Law and its Implementing Regulation, overseas manufacturers without a legal presence in Saudi Arabia must appoint a licensed, KSA-established Authorized Representative to represent them in GHAD and interface with SFDA.",
    },
    {
      q: "Should we appoint our commercial distributor as our Saudi Authorized Representative?",
      a: "Appointing a commercial distributor often creates commercial lock-in and reduces direct control over regulatory files. Using an independent AR keeps your regulatory communications, technical file security, and distributor flexibility intact.",
    },
    {
      q: "Can a manufacturer switch to a new Authorized Representative later?",
      a: "Yes. Transitions require formal termination/transfer documentation, updated mandate agreements properly attested for SFDA, GHAD record updates, and revised labeling identifying the new AR where applicable.",
    },
    {
      q: "What obligations does the AR hold after MDMA approval is granted?",
      a: "Post-approval responsibilities include complaint handling, NCMDR incident and vigilance reporting, FSCA and recall coordination, maintaining current establishment licensing, notifying SFDA of changes, and keeping technical documentation accessible for inspection.",
    },
  ],
  relatedLinks: [
    {
      label: "Establishment Licensing (MDS-REQ 9)",
      to: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    },
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Post-Market Vigilance & FSCA",
      to: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    },
    {
      label: "SFDA Inspection & QMS Readiness",
      to: "/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
    },
  ],
  bottomCtaTitle: "Appoint a Licensed Saudi Authorized Representative",
  bottomCtaDesc:
    "Our In-Kingdom regulatory team provides independent Authorized Representative services, manages GHAD filings, and maintains complete regulatory governance.",
};

function SaudiARPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
