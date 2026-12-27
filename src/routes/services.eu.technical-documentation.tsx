import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/technical-documentation")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR & IVDR Technical Documentation (Annex II & III) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Audit-ready EU MDR (2017/745) and IVDR (2017/746) Annex II & III Technical Documentation: GSPR checklists, risk management, V&V, CER/PER linkage, and Notified Body formatting.",
      },
      { property: "og:title", content: "EU MDR & IVDR Technical Documentation | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Compile and remediate Annex II & III Technical Files and Design Dossiers built for first-pass Notified Body acceptance.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/technical-documentation" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR & IVDR Technical Documentation | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Compile and remediate Annex II & III Technical Files and Design Dossiers built for Notified Body review.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/technical-documentation" }],
  }),
  component: EUTechDocsPage,
});

function EUTechDocsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Annex II & Annex III",
        h1: "EU MDR & IVDR Technical Documentation (Annex II & III)",
        heroSummary:
          "Clear, searchable, contradiction-free Technical Documentation is the foundation of European CE marking. NKB Regovanta compiles, restructures, and audits Annex II and Annex III Technical Files built specifically to mirror Notified Body reviewer checklists.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR Annex II and III Technical Documentation",
        ctaLabel: "Audit Your Technical File",
        overviewHeading: "Structured Dossiers That Accelerate Notified Body Review",
        overviewParagraphs: [
          "Annex II of EU MDR (2017/745) and IVDR (2017/746) mandates clear, organized, unambiguous, and searchable technical documentation covering device description, labeling, design/manufacturing, GSPRs, benefit-risk analysis, and verification/validation evidence. Annex III covers post-market surveillance documentation.",
          "Even scientifically strong products stall for months when dossiers are disorganized, use outdated standards, or contain mismatched device names, claims, or risk IDs across files. We assemble cohesive Technical Files ready for first-cycle assessment.",
        ],
        highlightTitle: "Six Core Annex II Sections",
        highlightPoints: [
          "1. Device Description & Specification (incl. variants & UDI)",
          "2. Information Supplied by Manufacturer (labels, IFU, eIFU)",
          "3. Design & Manufacturing Information (sites & processes)",
          "4-6. GSPR Matrix, Benefit-Risk & V&V / Clinical Evidence",
        ],
        pillarsHeading: "Technical Documentation Services",
        pillarsSubheading:
          "End-to-end authoring, legacy remediation, and pre-submission quality audits.",
        pillars: [
          {
            title: "Annex II & III File Architecture",
            desc: "Organize folders, bookmarks, indices, and document control metadata matching target Notified Body electronic submission templates.",
          },
          {
            title: "Annex I GSPR Compliance Matrix",
            desc: "Map every applicable safety and performance requirement directly to harmonized standards, SOPs, and exact test-report page numbers.",
          },
          {
            title: "Device Description & Design History",
            desc: "Draft crisp engineering descriptions, material compositions, drawings, operating principles, and manufacturing site overviews.",
          },
          {
            title: "Risk, Testing & Clinical Linkage",
            desc: "Synchronize ISO 14971 risk files, ISO 10993 biological evaluations, V&V summaries, and CER/PER conclusions with zero contradictions.",
          },
          {
            title: "Annex III PMS Documentation",
            desc: "Integrate PMSP, PMSR/PSUR, PMCF/PMPF plans, vigilance procedures, and trend analysis frameworks into one living dossier.",
          },
          {
            title: "Pre-Submission Gap & Redline Audit",
            desc: "Execute an independent mock reviewer audit identifying missing signatures, expired standard editions, or claim mismatches before filing.",
          },
        ],
        checklistHeading: "Audit-Ready Technical File Checklist",
        checklistItems: [
          "Clear, searchable Annex II Table of Contents & cross-linked PDFs",
          "Consistent product name, model list, Basic UDI-DI & intended purpose",
          "Complete Annex I GSPR checklist citing exact evidence file references",
          "Current ISO 14971 risk file & residual benefit-risk rationale",
          "Accredited V&V, biocompatibility, sterilization & stability reports",
          "Signed CER (MDR) or PER (IVDR) plus Annex III PMS/PMCF/PMPF files",
        ],
        faqs: [
          {
            q: "How long must EU Technical Documentation be retained?",
            a: "Manufacturers must retain Technical Documentation for at least 10 years after the last device is placed on the market (and at least 15 years for implantable devices).",
          },
          {
            q: "Do Class I self-declared devices still need full Annex II & III files?",
            a: "Yes. Even without a Notified Body review, Class I devices (and Class A IVDs) must possess complete, current Technical Documentation available for Competent Authority inspection.",
          },
          {
            q: "Can we leverage a US FDA 510(k) / eSTAR dossier to build an EU Technical File?",
            a: "Yes, underlying test reports, risk files, and engineering descriptions can often be leveraged efficiently, reorganized and expanded to satisfy EU Annex II, GSPR, and CER/PER mandates.",
          },
        ],
        relatedLinks: [
          { label: "EU CE Marking Guide", to: "/services/eu/ce-marking" },
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
          { label: "EU MDR CER Strategy", to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy" },
          { label: "EU Testing & Lab Coordination", to: "/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination" },
        ],
      }}
    />
  );
}
