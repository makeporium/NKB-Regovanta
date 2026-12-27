import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Technical Documentation Services | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Technical documentation compilation for SFDA MDMA under MDS-REQ 1. Essential Principles mapping, ISO 14971 risk files, and clinical evaluation evidence.",
      },
      { property: "og:title", content: "SFDA Technical Documentation Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Technical documentation compilation for SFDA MDMA under MDS-REQ 1. Essential Principles mapping, ISO 14971 risk files, and clinical evaluation evidence.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Technical Documentation Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Technical documentation compilation for SFDA MDMA under MDS-REQ 1. Essential Principles mapping, ISO 14971 risk files, and clinical evaluation evidence.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Technical Documentation (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "Technical documentation and dossier preparation for SFDA medical device registrations in Saudi Arabia - design dossier, ISO 14971 risk management, and clinical evidence.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiTechnicalDocPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "MDS-REQ 1 Technical File",
  h1: "Technical Documentation & Essential Principles (SFDA)",
  heroSummary:
    "Technical Documentation Must Demonstrate Safety and Performance - Not Merely Contain Reports. SFDA reviews the technical file as evidence that the device is designed, manufactured and controlled to meet applicable safety and performance requirements. The file should connect intended purpose, risk management, verification and validation, clinical or performance evidence, labeling and post-market controls.",
  ctaLabel: "Review Your Saudi Technical File",
  overviewHeading:
    "Building Traceable, Audit-Ready MDS-REQ 1 Technical Documentation",
  overviewParagraphs: [
    "Under SFDA MDS-REQ 1, technical documentation is far more than a folder of test PDFs. Evaluators assess whether your Annex 3 (medical devices) or Annex 4 (IVDs) file tells a single coherent scientific story - linking device design specifications, manufacturing controls, ISO 14971 risk management, verification and validation studies, clinical or analytical performance evidence, and bilingual labeling claims.",
    "Manufacturers adapting EU MDR/IVDR dossiers or US FDA 510(k)/PMA submissions frequently encounter gaps where recognized standard editions have changed, worst-case configuration rationales are missing, or IFU claims exceed the actual data in bench or clinical reports. Resolving these disconnects before upload is critical to avoiding prolonged GHAD deficiency loops.",
    "NKB Regovanta audits, restructures, and authors complete SFDA technical documentation packages. We establish end-to-end traceability from every applicable Essential Principle down to controlled report identifiers, acceptance criteria, and post-market surveillance feedback loops.",
  ],
  highlightTitle: "Hallmarks of a Defensible SFDA File",
  highlightPoints: [
    "Complete traceability matrix mapping SFDA Essential Principles to standards and reports.",
    "Harmonized ISO 14971 risk controls linked directly to verified test acceptance criteria.",
    "Finished-device alignment ensuring tested configurations match commercial Saudi SKUs.",
    "Cross-document consistency across CER/PER evidence, risk files, and Arabic/English IFUs.",
  ],
  tableHeading: "SFDA Technical File Evidence Domains (MDS-REQ 1)",
  tableHeaders: ["Technical Domain", "Primary Standards / Basis", "Traceability Check"],
  tableRows: [
    {
      col1: "Device Design & Manufacturing",
      col2: "MDS-REQ 1 Annex 3 / Annex 4",
      col3: "Specifications, process flows, critical suppliers, and site addresses align with AR/QMS records.",
    },
    {
      col1: "Essential Principles Checklist",
      col2: "SFDA Safety & Performance Principles",
      col3: "Every principle marked applicable or justified non-applicable with exact report pointers.",
    },
    {
      col1: "Risk Management File",
      col2: "ISO 14971",
      col3: "Hazards, residual risks, benefit-risk analysis, and IFU warnings match test evidence.",
    },
    {
      col1: "Biocompatibility & Sterilization",
      col2: "ISO 10993 / ISO 11135 / ISO 11137",
      col3: "Biological evaluation, chemical characterization, sterilization validation, and sterile barrier integrity.",
    },
    {
      col1: "Electrical, Software & Usability",
      col2: "IEC 60601 / IEC 62304 / IEC 62366-1",
      col3: "EMC safety, software build traceability, cybersecurity verification, and human factors data.",
    },
    {
      col1: "Clinical & IVD Evidence",
      col2: "CER / Clinical Data / Analytical Studies",
      col3: "Clinical evaluation or IVD LoD/LoQ, precision, and concordance support labeled claims.",
    },
  ],
  pillarsHeading: "Six Pillars of Our Technical File Remediation",
  pillarsSubheading:
    "Eliminating cross-document contradictions so SFDA technical reviewers can verify safety and performance rapidly.",
  pillars: [
    {
      title: "Essential Principles Alignment",
      desc: "Compile complete Essential Principles checklists referencing active, SFDA-recognized consensus standard editions.",
    },
    {
      title: "Global Dossier Conversion",
      desc: "Restructure EU MDR/IVDR STED files or US FDA 510(k)/PMA dossiers to satisfy Saudi Annex 3 and Annex 4 organization.",
    },
    {
      title: "ISO 14971 Risk Traceability",
      desc: "Tie each identified hazard and risk control directly to verified pre-clinical test protocols, reports, and IFU warnings.",
    },
    {
      title: "Verification & Validation Audit",
      desc: "Confirm biocompatibility, sterilization, transit/shelf-life, electrical safety, and bench studies cover worst-case SKUs.",
    },
    {
      title: "Clinical & IVD Substantiation",
      desc: "Review CERs, literature appraisals, and IVD analytical/clinical concordance data against stated indications.",
    },
    {
      title: "Lifecycle Update Governance",
      desc: "Integrate post-market surveillance plans and change-control logs so dossiers stay current after approval.",
    },
  ],
  triggers: [
    "Compiling a complete technical file for Class A, B, C, or D MDMA authorization under MDS-REQ 1",
    "Adapting an existing EU MDR/IVDR technical file or US FDA 510(k)/PMA dossier for Saudi Arabia",
    "SFDA has issued an official deficiency notice questioning pre-clinical, clinical, or testing evidence",
    "Establishing robust traceability between risk mitigations, test reports, and Arabic/English IFU claims",
  ],
  challenges: [
    "Is the tested device configuration identical to the finished commercial article to be marketed in Saudi Arabia?",
    "Do pre-clinical laboratory reports substantiate the exact clinical claims made in the Arabic/English IFU?",
    "Are test standards and editions current, fully harmonized, and recognized by the SFDA?",
    "Are worst-case product selection rationales scientifically defended in mechanical and biological test reports?",
    "Do all risk control measures in the risk management file have corresponding, verified test evidence?",
  ],
  supportTitle: "Technical File Components We Compile & Review",
  supportItems: [
    "Device description, technical specifications, and intended medical purpose documentation",
    "Design and manufacturing process flows, critical supplier controls, and site information",
    "SFDA Essential Principles of Safety and Performance evidence mapping checklist",
    "Risk management file and benefit-risk analysis documentation under ISO 14971",
    "Biological evaluation and biocompatibility testing evidence (ISO 10993)",
    "Sterilization validation and microbiological barrier integrity reports",
    "Packaging qualification, transit simulation, and real-time/accelerated shelf-life aging studies",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing reports (IEC 60601)",
    "Software lifecycle documentation, architecture, and cybersecurity verification (IEC 62304)",
    "Usability and human factors engineering documentation (IEC 62366-1)",
    "Clinical evaluation reports (CER), clinical investigation data, and literature reviews",
    "IVD analytical performance (LoD, LoQ, linearity, precision) and clinical concordance data",
    "Bilingual Arabic and English labeling, packaging artwork, and IFU consistency review",
    "Post-market surveillance plans and lifecycle documentation update governance",
  ],
  principleTitle: "Traceability Chain:",
  principleText:
    "We trace Intended Purpose -> Classification -> Essential Principles -> Risk -> Verification / Validation -> Clinical or Performance Evidence -> Labeling. A report may be technically sound but still fail to support the Saudi submission if the tested configuration, claims or acceptance criteria do not match the marketed device.",
  faqs: [
    {
      q: "What is the difference between Annex 3 and Annex 4 in MDS-REQ 1?",
      a: "MDS-REQ 1 structures technical file content separately for general medical devices (Annex 3) and in vitro diagnostic devices (Annex 4), ensuring clinical evaluation or analytical/clinical performance evidence matches the product category.",
    },
    {
      q: "Can outdated versions of ISO or IEC standards cause SFDA deficiencies?",
      a: "Yes. Evaluators check whether conformity claims rely on current recognized editions. Where legacy reports reference superseded standards, a documented gap analysis or updated testing may be necessary.",
    },
    {
      q: "Why does SFDA cross-check the ISO 14971 risk file against the IFU?",
      a: "Residual risks, contraindications, and precautions disclosed in the risk management file must be communicated clearly to users inside the Arabic and English labeling and Instructions for Use.",
    },
    {
      q: "Do we need separate technical files for every model variant?",
      a: "Not if models qualify for consolidated grouping. However, the technical file must clearly cover all variants and scientifically justify why tested worst-case articles represent the full family.",
    },
  ],
  relatedLinks: [
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
    },
    {
      label: "SFDA Queries & Deficiency Response",
      to: "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
    },
    {
      label: "Labeling, IFU & Saudi-DI UDI",
      to: "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
    },
  ],
  bottomCtaTitle: "Harmonize Your Technical File with SFDA Essential Principles",
  bottomCtaDesc:
    "Our regulatory engineers compile MDS-REQ 1 technical documentation, map evidence matrices, and review pre-clinical data.",
};

function SaudiTechnicalDocPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
