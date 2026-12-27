import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Technical Dossier (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA technical dossier compilation and Safety/Performance evidence mapping under RDC 848/2024, ISO 14971 risk management, and dossier defense in Brazil.",
      },
      { property: "og:title", content: "ANVISA Technical Dossier (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA technical dossier compilation and Safety/Performance evidence mapping under RDC 848/2024, ISO 14971 risk management, and dossier defense in Brazil.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Technical Dossier (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA technical dossier compilation and Safety/Performance evidence mapping under RDC 848/2024, ISO 14971 risk management, and dossier defense in Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Technical Documentation & Safety/Performance Evidence (RDC 848/2024)",
          description:
            "Technical dossier compilation, Essential Safety and Performance evidence mapping, and pre-market dossier defense for ANVISA medical device registrations in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilTechnicalDocPage,
});

function BrazilTechnicalDocPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 848/2024 & RDC 751/2022",
        h1: "ANVISA Technical Dossier & Safety/Performance Evidence",
        heroSummary:
          "ANVISA expects the technical dossier to demonstrate that the device is safe, performs as intended and meets the applicable Brazilian essential safety and performance requirements. RDC 848/2024 updated the essential safety and performance framework and extends it to IVDs. A dossier built for the EU, US or Canada can often be leveraged, but it must be mapped to the Brazilian product, classification and regulatory route.",
        ctaLabel: "Review Your Brazil Technical Dossier",
        overviewHeading: "Aligning Your Global Technical File with RDC 848/2024",
        overviewParagraphs: [
          "RDC 848/2024 modernized Brazil's Essential Safety and Performance Requirements across both general medical devices and IVDs, bringing ANVISA's expectations closer to IMDRF Table of Contents and EU MDR/IVDR GSPR principles.",
          "While Class III and IV Registro applications require direct upload and technical review of the dossier in Solicita, Class I and II Notificação holders must still maintain a complete, audit-ready dossier on record. Reusing an EU MDR/IVDR, US FDA, or Health Canada file accelerates preparation, provided every claim, test standard, software version, and Portuguese IFU statement is strictly mapped to RDC 848/2024 line items.",
        ],
        highlightTitle: "RDC 848/2024 Dossier Priorities",
        highlightPoints: [
          "Applies to both medical devices and IVDs across Classes I-IV",
          "Line-item checklist tracing standards to actual test reports",
          "ISO 14971 risk-control verification tied to final label warnings",
          "Covers biocompatibility, sterilization, EMC, software & usability",
          "Full alignment between technical data and Portuguese IFU claims",
        ],
        tableHeading: "Core Technical Dossier Domains Mapped to RDC 848/2024",
        tableHeaders: ["Dossier Domain", "Recognized Standard / Rule", "ANVISA Audit Focus"],
        tableRows: [
          { col1: "Essential Safety & Performance", col2: "RDC 848/2024", col3: "Applicability rationale & exact report references" },
          { col1: "Risk & Benefit-Risk", col2: "ISO 14971", col3: "Residual risk controls linked to IFU warnings" },
          { col1: "Biocompatibility & Sterilization", col2: "ISO 10993, ISO 11135/11137", col3: "Final-finished device & worst-case rationale" },
          { col1: "Electrical, EMC & Usability", col2: "IEC 60601, INMETRO, IEC 62366-1", col3: "Current editions & Brazilian certification interface" },
          { col1: "Software & Cybersecurity", col2: "RDC 657/2022, IEC 62304", col3: "Version traceability, threat model & V&V evidence" },
          { col1: "Clinical & IVD Performance", col2: "RDC 751/2022, RDC 830/2023", col3: "Substantiation for every Portuguese clinical claim" },
        ],
        pillarsHeading: "Technical Documentation Engineering Pillars",
        pillarsSubheading:
          "Systematic dossier compilation and gap remediation engineered to survive ANVISA technical scrutiny.",
        pillars: [
          { title: "RDC 848/2024 Mapping", desc: "Build line-item Essential Safety and Performance checklists linking each clause to objective evidence." },
          { title: "Device & Process File", desc: "Document principles of operation, raw materials, variants, and manufacturing process validation flows." },
          { title: "Pre-Clinical Verification", desc: "Integrate ISO 10993, sterilization, packaging, shelf-life, bench, and IEC 60601/INMETRO test reports." },
          { title: "Risk Management Traceability", desc: "Reconcile ISO 14971 hazards, control measures, V&V results, and residual risk acceptability." },
          { title: "Clinical & IVD Evidence", desc: "Cross-check CERs, literature appraisals, and analytical/clinical performance summaries against claims." },
          { title: "Portuguese IFU Alignment", desc: "Confirm zero contradictions between global technical files, Solicita forms, and Brazilian artwork." },
        ],
        triggers: [
          "A Class III or IV registration dossier is being prepared for ANVISA submission",
          "A Class I or II notification technical file needs to be verified and made defensible for post-market audit",
          "ANVISA has issued an official exigência requesting technical performance or safety evidence",
          "Existing global technical documentation (EU MDR/IVDR STED or FDA 510(k)) must be adapted to Brazil",
        ],
        challenges: [
          "Is the tested configuration the exact same as the finished commercial device submitted to ANVISA?",
          "Do pre-clinical laboratory reports support the exact clinical claims made in the Portuguese IFU?",
          "Are test standards and version dates current and acceptable to ANVISA technical assessors?",
          "Are worst-case sample selection and testing rationales scientifically defensible?",
          "Do risk mitigation controls in the risk management file have corresponding verification evidence?",
        ],
        supportTitle: "Technical Dossier Components We Review",
        supportItems: [
          "Device description, principles of operation, and intended use specification",
          "Design, material specifications, and manufacturing process flow information",
          "Essential Safety and Performance Requirements (RDC 848/2024) evidence mapping",
          "Risk-management documentation and benefit-risk evaluation (ISO 14971)",
          "Bench, functional, and mechanical performance test report integration",
          "Biological evaluation and biocompatibility testing evidence (ISO 10993)",
          "Sterilization validation and microbiological barrier documentation",
          "Packaging integrity, transportation transit, and real-time/accelerated shelf-life evidence",
          "Electrical safety and EMC testing evidence (IEC 60601 series & INMETRO where applicable)",
          "Software lifecycle documentation and cybersecurity evidence (IEC 62304 / RDC 657/2022)",
          "Usability and human factors engineering documentation (IEC 62366-1)",
          "Clinical evaluation report (CER) and clinical evidence review",
          "IVD analytical and clinical performance evaluation mapping",
          "Portuguese labeling, IFU, and promotional claims consistency review",
        ],
        principleTitle: "Traceability Principle:",
        principleText:
          "We review traceability across Intended Use -> Risk -> Safety/Performance Requirement -> Verification/Validation -> Clinical/Performance Evidence -> Labeling. The dossier must tell one consistent regulatory story.",
        faqs: [
          {
            q: "Can we reuse our EU MDR or US FDA 510(k) technical file for Brazil?",
            a: "Yes. Global dossiers provide a strong foundation, but they must be mapped against RDC 848/2024, RDC 751/2022 (or 830/2023), and aligned with Portuguese IFUs and Brazilian variant lists.",
          },
          {
            q: "Does RDC 848/2024 also cover In Vitro Diagnostics (IVDs)?",
            a: "Yes. RDC 848/2024 explicitly updated Essential Safety and Performance Requirements for both general medical devices and IVDs.",
          },
          {
            q: "What causes the most common ANVISA dossier exigências?",
            a: "Frequent triggers include citing standards without report references, test articles that do not match commercial models, weak worst-case rationales, and Portuguese claims exceeding clinical data.",
          },
          {
            q: "Do Class I and II devices require an RDC 848/2024 technical dossier?",
            a: "Yes. Even though Class I and II follow simplified Notificação, the BRH and manufacturer must keep a complete technical dossier available for ANVISA audit.",
          },
        ],
        relatedLinks: [
          { label: "Testing Strategy & Labs", to: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination" },
          { label: "Portuguese Labeling & SIUD", to: "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance" },
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "Exigência Response Strategy", to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
        ],
        bottomCtaTitle: "Harmonize Your Technical Dossier for ANVISA Acceptance",
        bottomCtaDesc:
          "Our regulatory writers map overseas dossiers to RDC 848/2024 Essential Principles, review pre-clinical data, and compile submission files.",
      }}
    />
  );
}
