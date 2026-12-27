import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ivdr-analytical-performance")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR Analytical Performance Report (APR) | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU IVDR (2017/746) Annex XIII Analytical Performance Reports (APR): sensitivity, specificity, precision, LoD/LoB/LoQ, linearity, interferences, and stability validation.",
      },
      { property: "og:title", content: "EU IVDR Analytical Performance Report (APR) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Defensible EU IVDR Annex XIII Analytical Performance Reports (APR) and study design for Class A-D IVDs.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ivdr-analytical-performance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU IVDR Analytical Performance Report (APR) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU IVDR Annex XIII Analytical Performance Reports (APR) and study design for Class A-D IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ivdr-analytical-performance" }],
  }),
  component: EUIvdrAnalyticalPage,
});

function EUIvdrAnalyticalPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · EU IVDR Annex XIII",
        h1: "EU IVDR Analytical Performance Strategy & APR",
        heroSummary:
          "Analytical performance proves your assay reliably and accurately detects or measures its target analyte. NKB Regovanta structures study protocols, statistical summaries, and Notified Body-ready Analytical Performance Reports (APR) under EU IVDR (2017/746).",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Analytical Performance Report Support",
        ctaLabel: "Discuss Your APR Strategy",
        overviewHeading: "One of the Three Pillars of IVDR Performance Evaluation",
        overviewParagraphs: [
          "Under EU IVDR Annex XIII Part A, every Performance Evaluation Report (PER) must stand on three pillars: Scientific Validity, Analytical Performance, and Clinical Performance. Analytical performance demonstrates how accurately, precisely, and reproducibly an IVD measures its analyte under real-world specimen conditions.",
          "Incomplete CLSI-aligned protocols, missing cross-reactivity/interference panels, or inconsistent acceptance criteria across IFUs and reports are frequent causes of IVDR deficiency letters. Our scientific team connects laboratory data directly into clean, traceable APRs.",
        ],
        highlightTitle: "Core Analytical Parameters",
        highlightPoints: [
          "Analytical sensitivity (LoB, LoD, LoQ) & measuring interval / linearity",
          "Analytical specificity, cross-reactivity & endogenous/exogenous interferences",
          "Accuracy (trueness & precision: repeatability / reproducibility)",
          "Matrix equivalency, carryover, hook effect & sample stability",
        ],
        pillarsHeading: "Analytical Performance Services",
        pillarsSubheading:
          "Structured study planning, gap audits, and APR authoring aligned with CLSI and EU IVDR standards.",
        pillars: [
          {
            title: "Analytical Evidence Gap Audit",
            desc: "Benchmark existing validation reports against IVDR Annex I GSPR Section 9.1, Annex XIII, and applicable Common Specifications.",
          },
          {
            title: "CLSI-Aligned Protocol Review",
            desc: "Design defensible protocols covering precision (EP05), detection limits (EP17), linearity (EP06), and interference testing (EP07).",
          },
          {
            title: "APR Authoring & Data Synthesis",
            desc: "Compile raw validation data, statistical tables, confidence intervals, and IFU-matched performance claims into a unified APR.",
          },
          {
            title: "Stability & Specimen Validation",
            desc: "Verify real-time, open-vial, calibration, transport, and sample-handling stability supporting claimed shelf-life.",
          },
          {
            title: "Instrument-Reagent System Alignment",
            desc: "Ensure analytical claims cover all validated analyzers, pipetting volumes, and reagent lot variations cleanly.",
          },
          {
            title: "Notified Body Query Defense",
            desc: "Resolve technical questions regarding specimen matrices, cut-off establishment, or missing interference testing.",
          },
        ],
        checklistHeading: "APR Submission Checklist",
        checklistItems: [
          "Summary of analytical sensitivity (LoB/LoD/LoQ) & linearity range",
          "Precision studies (repeatability, intermediate precision, reproducibility)",
          "Trueness/accuracy comparison against certified reference materials",
          "Analytical specificity, cross-reactivity & interference panel outcomes",
          "High-dose hook effect, carryover, and matrix equivalency rationale",
          "Consistency check between APR metrics and IFU performance tables",
        ],
        faqs: [
          {
            q: "Does every IVD need all analytical parameters tested?",
            a: "Only applicable parameters must be demonstrated; any omitted parameter requires a clear, scientifically sound non-applicability rationale inside the PEP and APR.",
          },
          {
            q: "Can legacy IVDD validation reports be reused?",
            a: "Often yes, provided study designs, sample sizes, acceptance criteria, and device configurations match current state-of-the-art IVDR expectations.",
          },
          {
            q: "How does APR connect to the Performance Evaluation Report (PER)?",
            a: "The signed APR feeds directly into the overarching PER alongside the Scientific Validity Report (SVR) and Clinical Performance Report (CPR).",
          },
        ],
        relatedLinks: [
          { label: "IVDR Performance Evaluation (PER)", to: "/services/eu/ivdr-performance-evaluation" },
          { label: "IVDR Clinical Performance (CPR)", to: "/services/eu/ivdr-clinical-performance" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
          { label: "EU IVDR 2017/746 Overview", to: "/services/eu/eu-ivdr-2017-746-regulatory-consulting" },
        ],
      }}
    />
  );
}
