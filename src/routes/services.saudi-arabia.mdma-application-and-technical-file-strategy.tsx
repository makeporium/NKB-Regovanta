import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA MDMA Application Strategy | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA MDMA submissions via GHAD portal under MDS-REQ 1. Technical file compilation, Essential Principles mapping, and deficiency defense in Saudi Arabia.",
      },
      { property: "og:title", content: "SFDA MDMA Application Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA MDMA submissions via GHAD portal under MDS-REQ 1. Technical file compilation, Essential Principles mapping, and deficiency defense in Saudi Arabia.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/mdma-application-and-technical-file-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA MDMA Application Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA MDMA submissions via GHAD portal under MDS-REQ 1. Technical file compilation, Essential Principles mapping, and deficiency defense in Saudi Arabia.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/mdma-application-and-technical-file-strategy",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Market Authorization (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA Medical Device Market Authorization (MDMA) consulting for Saudi Arabia - registration strategy, dossier preparation, and SFDA submission management.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiMDMAPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "GHAD Portal & MDS-REQ 1",
  h1: "MDMA Application & Technical File Strategy",
  heroSummary:
    "MDMA Must Be Built Around a Defensible Technical File. The Medical Devices Marketing Authorization is the principal SFDA market-authorization route for medical devices intended to be supplied in Saudi Arabia. The application is supported by a technical file demonstrating conformity with SFDA requirements and the essential principles of safety and performance.",
  ctaLabel: "Prepare Your MDMA Submission",
  overviewHeading:
    "Securing Medical Devices Marketing Authorization (MDMA) via GHAD",
  overviewParagraphs: [
    "No medical device or in vitro diagnostic (IVD) may be legally imported, distributed, or marketed in the Kingdom of Saudi Arabia without an active Medical Devices Marketing Authorization (MDMA) issued by the SFDA under MDS-REQ 1. All MDMA filings are submitted electronically through the unified GHAD portal by an SFDA-licensed Saudi Authorized Representative acting on the overseas manufacturer's behalf.",
    "SFDA technical reviewers evaluate each application against a structured technical file - aligned with Annex 3 for general medical devices and Annex 4 for IVDs - proving safety, performance, quality management compliance (ISO 13485), risk control (ISO 14971), clinical or analytical evidence, and Essential Principles conformance. Incomplete groupings, mismatched corporate certificates, or unaligned Arabic/English IFUs are the primary drivers of deficiency rounds.",
    "NKB Regovanta builds MDMA dossiers from the regulatory evidence upward before opening a GHAD submission. We validate device family grouping, harmonize overseas EU/US technical files to MDS-REQ 1 expectations, prepare declarations and Essential Principles matrices, manage portal submission, and defend technical questions through to final authorization handover.",
  ],
  highlightTitle: "Core MDMA Submission Foundations",
  highlightPoints: [
    "Electronic dossier filing exclusively via SFDA's unified GHAD portal through a licensed AR.",
    "Structured technical file aligned with MDS-REQ 1 (Annex 3 for devices; Annex 4 for IVDs).",
    "Active ISO 13485 QMS evidence, Declarations of Conformity, and authenticated supporting certificates.",
    "Consistent traceability linking intended purpose, Essential Principles, risk controls, and IFU claims.",
  ],
  tableHeading: "MDS-REQ 1 MDMA Dossier Architecture & GHAD Readiness",
  tableHeaders: ["Dossier Component", "SFDA Expectation", "Common Review Focus"],
  tableRows: [
    {
      col1: "Administrative & AR Records",
      col2: "Valid AR mandate, manufacturer site details, Free Sale Certificate (where applicable), and QMS certificates.",
      col3: "Exact legal entity name and manufacturing site address consistency across every certificate.",
    },
    {
      col1: "Device Description & Grouping",
      col2: "Intended purpose, variants, models, accessories, and family grouping rationale.",
      col3: "Confirming bundled accessories and variants satisfy 'kind of device' rules.",
    },
    {
      col1: "Essential Principles Matrix",
      col2: "Traceable checklist mapping each applicable SFDA Essential Principle to standards and reports.",
      col3: "Missing justifications for non-applicable items or outdated standard editions.",
    },
    {
      col1: "Risk & Pre-Clinical Evidence",
      col2: "ISO 14971 risk management file, biocompatibility, electrical safety/EMC, sterilization, and shelf life.",
      col3: "Ensuring tested worst-case configurations represent the commercial Saudi product.",
    },
    {
      col1: "Clinical / IVD Evidence",
      col2: "Clinical Evaluation Reports (CER), investigations, or IVD analytical and clinical performance studies.",
      col3: "Alignment between documented clinical data and stated indications or claims.",
    },
    {
      col1: "Labeling, IFU & Artwork",
      col2: "Bilingual Arabic/English IFU where required, ISO 15223-1 symbols, AR details, and UDI alignment.",
      col3: "Discrepancies between marketed artwork claims and approved technical evidence.",
    },
  ],
  pillarsHeading: "Six Pillars of Our MDMA Submission Strategy",
  pillarsSubheading:
    "Structured dossier preparation engineered to clear SFDA technical review cleanly with fewer deficiency cycles.",
  pillars: [
    {
      title: "Grouping & Scope Validation",
      desc: "Verify optimal device family groupings before drafting forms to prevent split applications or mid-review scope rejections.",
    },
    {
      title: "Certificate & Legalization Audit",
      desc: "Check validity dates, scope descriptions, manufacturing sites, and authentication of ISO 13485 and reference-market records.",
    },
    {
      title: "Annex 3 / Annex 4 Compilation",
      desc: "Organize existing global technical files into SFDA's MDS-REQ 1 structure with clear document cross-referencing.",
    },
    {
      title: "Essential Principles Mapping",
      desc: "Link every safety and performance requirement directly to verified bench, biocompatibility, software, and clinical reports.",
    },
    {
      title: "Bilingual Artwork Alignment",
      desc: "Reconcile Arabic and English labels, symbols, warnings, and AR contact details with the dossier prior to upload.",
    },
    {
      title: "GHAD Filing & Query Defense",
      desc: "Submit complete electronic packages, track evaluator status, and coordinate structured technical deficiency responses.",
    },
  ],
  triggers: [
    "Preparing an initial MDMA application for Class A, B, C, or D medical devices or IVDs in Saudi Arabia",
    "Restructuring an existing MDMA authorization following device line expansions or model additions",
    "Transitioning legacy registrations to current unified GHAD electronic portal standards",
    "Addressing SFDA requests for additional technical, clinical, or quality system information",
  ],
  challenges: [
    "Does the device family grouping strictly satisfy SFDA's 'kind of device' criteria?",
    "Is every claim in the Arabic/English IFU supported by verifiable verification and validation data?",
    "Are Free Sale Certificates (FSC) and QMS certificates current and properly authenticated?",
    "Does the technical file provide adequate traceability from Essential Principles to test reports?",
    "Are all manufacturing and sterilization sites correctly listed and aligned with AR authorizations?",
  ],
  supportTitle: "Our MDMA Support Scope",
  supportItems: [
    "MDMA route assessment and pre-submission application readiness",
    "Technical-file compilation and assessment strategy under MDS-REQ 1",
    "Device family and grouping assessment for consolidated submissions",
    "Manufacturer and Saudi Authorized Representative (AR) data alignment",
    "Declaration of Conformity and quality system (ISO 13485) evidence review",
    "SFDA Essential Principles of Safety and Performance evidence mapping",
    "Risk-management documentation and ISO 14971 benefit-risk review",
    "Clinical evaluation reports (CER) and IVD performance evidence review",
    "Labeling, packaging artwork, and bilingual Arabic/English IFU alignment",
    "Electronic application submission and real-time tracking in the GHAD portal",
    "Response drafting and technical rebuttal for SFDA queries and deficiency notices",
    "Authorization-record review and post-approval documentation handover",
  ],
  principleTitle: "Regulatory Rigor:",
  principleText:
    "We do not begin with the submission portal. We begin with the regulatory basis that makes the MDMA application defensible.",
  faqs: [
    {
      q: "What is the MDMA and which system is used to submit it?",
      a: "The Medical Devices Marketing Authorization (MDMA) is SFDA's mandatory pre-market approval required to supply medical devices and IVDs in Saudi Arabia. Applications are filed electronically through SFDA's unified GHAD portal.",
    },
    {
      q: "Can we reuse an EU MDR/IVDR or US FDA technical file for an SFDA MDMA submission?",
      a: "Existing global evidence provides a strong foundation, but it must be mapped and adapted to SFDA MDS-REQ 1 requirements (Annex 3 or Annex 4), Essential Principles, Saudi AR details, and applicable Arabic/English labeling.",
    },
    {
      q: "What are the most frequent reasons SFDA issues MDMA deficiencies?",
      a: "Common triggers include mismatched entity/site addresses across certificates, unsupported IFU claims, expired QMS certificates, improper device grouping, and incomplete Essential Principles traceability to raw test reports.",
    },
    {
      q: "Do all Class A devices require an MDMA before entering Saudi Arabia?",
      a: "Market entry requires authorization under SFDA's regulatory framework in GHAD. The exact documentation depth depends on whether the Class A device is general, sterile, measuring, or reusable surgical.",
    },
  ],
  relatedLinks: [
    {
      label: "Saudi Authorized Representative",
      to: "/services/saudi-arabia/authorized-representative",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "SFDA Queries & Deficiency Response",
      to: "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
    },
    {
      label: "Changes, Renewal & Lifecycle",
      to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    },
  ],
  bottomCtaTitle: "Secure Your SFDA Medical Device Marketing Authorization (MDMA)",
  bottomCtaDesc:
    "Our regulatory experts structure compliant technical files under MDS-REQ 1, submit through GHAD, and manage approvals.",
};

function SaudiMDMAPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
