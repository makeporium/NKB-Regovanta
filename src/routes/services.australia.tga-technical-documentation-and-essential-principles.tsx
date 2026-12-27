import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-technical-documentation-and-essential-principles",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Essential Principles Documentation | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA Essential Principles evidence mapping (Schedule 3), IMDRF Table of Contents dossiers, ISO 14971 risk management, and technical audit readiness.",
      },
      { property: "og:title", content: "TGA Essential Principles Documentation | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA Essential Principles evidence mapping (Schedule 3), IMDRF Table of Contents dossiers, ISO 14971 risk management, and technical audit readiness.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-technical-documentation-and-essential-principles" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Essential Principles Documentation | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA Essential Principles evidence mapping (Schedule 3), IMDRF Table of Contents dossiers, ISO 14971 risk management, and technical audit readiness.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-technical-documentation-and-essential-principles",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA Technical Documentation & Essential Principles Consulting",
          description:
            "Schedule 3 Essential Principles mapping, IMDRF technical dossier compilation, and TGA audit preparation.",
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
  component: AustraliaTechnicalDocPage,
});

function AustraliaTechnicalDocPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Schedule 3 Essential Principles",
        h1: "TGA Technical Documentation & Essential Principles",
        heroSummary:
          "Australian market access depends on objective evidence demonstrating conformity with the Schedule 3 Essential Principles. Technical files built for the EU, US, UK, or Canada can often be leveraged, provided they are mapped and gap-checked against Australian classification, intended purpose, labelling, UDI, and audit expectations.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA Technical Documentation and Schedule 3 Essential Principles",
        ctaLabel: "Review Your Technical Evidence",
        overviewHeading: "Tracing Every Claim to Objective TGA Evidence",
        overviewParagraphs: [
          "Whether you are preparing for a mandatory or discretionary TGA application audit, responding to a post-market compliance check, or updating a legacy technical file for Australian UDI and cybersecurity reforms, the Essential Principles checklist must operate as a live traceability matrix rather than a list of standard titles.",
          "Our senior regulatory engineers test whether every material claim on the Australian label and IFU links cleanly to ISO 14971 risk controls, pre-clinical verification and validation reports, sterilisation and shelf-life studies, and clinical or analytical performance evidence.",
        ],
        highlightTitle: "Technical Gaps We Challenge Early",
        highlightPoints: [
          "Essential Principles checklists citing standards with no linked report traceability",
          "Marketed or IFU claims broader than clinical or performance substantiation",
          "Risk controls missing verification links inside test protocols and reports",
          "Test articles or configurations differing from final commercial devices",
        ],
        pillarsHeading: "Technical Documentation Scope",
        pillarsSubheading:
          "Complete Schedule 3 mapping and audit-ready dossier compilation across devices and IVDs.",
        pillars: [
          {
            title: "Essential Principles Matrix (Schedule 3)",
            desc: "Build applicability checklists mapping every relevant principle to referenced standards, justifications, and controlled evidence files.",
          },
          {
            title: "Device & Manufacturing Description",
            desc: "Document intended purpose, variant specifications, materials, design history, and manufacturing process verification details.",
          },
          {
            title: "Risk Management & Benefit-Risk",
            desc: "Align ISO 14971 risk management files, residual risk acceptability, and clinical benefit-risk conclusions with label warnings.",
          },
          {
            title: "Pre-Clinical & Safety Validation",
            desc: "Review ISO 10993 biocompatibility, sterilisation, packaging, shelf-life, IEC 60601 electrical/EMC, and bench performance reports.",
          },
          {
            title: "Software, Cyber & Usability Files",
            desc: "Integrate IEC 62304 software lifecycle documentation, cybersecurity threat modelling, and IEC 62366-1 human factors evidence.",
          },
          {
            title: "Clinical, IVD & Labelling Alignment",
            desc: "Cross-check CER, analytical/clinical performance reports, Australian IFU claims, and AusUDID data integrity across the file.",
          },
        ],
        tableHeading: "Key Technical File Domains Reviewed",
        tableHeaders: ["Evidence Domain", "Core Reference Framework", "Audit Readiness Check"],
        tableRows: [
          {
            col1: "Essential Principles Compliance",
            col2: "TG (MD) Regulations Schedule 3",
            col3: "Line-item report reference & non-applicability rationale",
          },
          {
            col1: "Risk & Safety Controls",
            col2: "ISO 14971",
            col3: "Hazard-to-verification traceability & residual risk sign-off",
          },
          {
            col1: "Biocompatibility & Sterilisation",
            col2: "ISO 10993, ISO 11135/11137/17665",
            col3: "Final-finished device equivalence & worst-case rationale",
          },
          {
            col1: "Packaging & Shelf-Life",
            col2: "ISO 11607, ASTM D4169",
            col3: "Real-time / accelerated ageing aligned with label expiry",
          },
          {
            col1: "Electrical, Software & Cyber",
            col2: "IEC 60601, IEC 62304, IEC 62366-1",
            col3: "Current standard editions, SBOM & usability validation",
          },
        ],
        checklistHeading: "Audit-Ready Dossier Deliverables",
        checklistItems: [
          "Completed Schedule 3 Essential Principles applicability and evidence checklist",
          "Device description, variant matrix, and intended purpose alignment summary",
          "ISO 14971 risk management traceability audit and gap action list",
          "Biocompatibility, sterilisation, packaging, and shelf-life evidence review",
          "Clinical evaluation (CER) or IVD performance evidence cross-reference",
          "Australian labelling, IFU, promotional claim, and UDI consistency check",
        ],
        faqs: [
          {
            q: "Can we reuse an EU MDR or US FDA technical file for TGA?",
            a: "Yes, overseas dossiers provide a strong foundation, but they must be reorganized and verified against Australia's Schedule 3 Essential Principles, Australian intended purpose wording, Sponsor details, and current TGA requirements such as cybersecurity and UDI.",
          },
          {
            q: "When does TGA inspect the full technical documentation?",
            a: "TGA reviews technical documentation during mandatory or discretionary application audits, conformity assessment reviews, and post-market compliance checks or safety inquiries.",
          },
          {
            q: "Do all standards cited in the checklist need linked reports?",
            a: "Yes. Simply listing a standard number without citing the exact test report, edition, sample configuration, and pass result is a frequent trigger for TGA audit deficiencies.",
          },
        ],
        relatedLinks: [
          { label: "Clinical Evidence & CER", to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
          { label: "Testing Strategy & Lab Coordination", to: "/services/australia/tga-testing-strategy-and-laboratory-coordination-australia" },
          { label: "Application Audit Defense & RFI", to: "/services/australia/tga-application-audit-defense-and-rfi-support" },
          { label: "Labelling, IFU & AusUDID", to: "/services/australia/australian-labelling-ifu-and-ausudid-compliance" },
        ],
      }}
    />
  );
}
