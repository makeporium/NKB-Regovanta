import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ivdr-performance-evaluation")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR Performance Evaluation Plan & Report (PEP / PER) | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU IVDR (2017/746) Annex XIII Performance Evaluation Plans (PEP) and Reports (PER), integrating Scientific Validity (SVR), Analytical (APR), and Clinical Performance (CPR).",
      },
      { property: "og:title", content: "EU IVDR Performance Evaluation (PEP / PER) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Author complete EU IVDR PEP and PER dossiers uniting SVR, APR, CPR, risk files, and PMPF.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ivdr-performance-evaluation" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU IVDR Performance Evaluation (PEP / PER) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Author complete EU IVDR PEP and PER dossiers uniting SVR, APR, CPR, risk files, and PMPF.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ivdr-performance-evaluation" }],
  }),
  component: EUIvdrPerPage,
});

function EUIvdrPerPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · EU IVDR Article 56 & Annex XIII",
        h1: "EU IVDR Performance Evaluation (PEP & PER)",
        heroSummary:
          "The Performance Evaluation Report (PER) is the scientific cornerstone of every EU IVDR Technical File - integrating Scientific Validity (SVR), Analytical Performance (APR), and Clinical Performance (CPR) into one continuous lifecycle proof of safety and effectiveness.",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Performance Evaluation Plan and Report Support",
        ctaLabel: "Build Your PEP & PER",
        overviewHeading: "Uniting Three Scientific Pillars Into One Audit-Ready Dossier",
        overviewParagraphs: [
          "Under EU IVDR (2017/746), manufacturers must plan, conduct, and continuously update a structured performance evaluation proving the analyte associates with the target clinical condition (Scientific Validity), the device measures it reliably (Analytical Performance), and results correlate with clinical outcomes (Clinical Performance).",
          "Inconsistent conclusions between your SVR, APR, CPR, risk management file, and IFU are among the most common Notified Body rejection points. NKB Regovanta authors cohesive, reviewer-ready PEP and PER packages built for first-pass clarity.",
        ],
        highlightTitle: "The Three Mandatory IVDR Pillars",
        highlightPoints: [
          "Scientific Validity Report (SVR) - analyte-to-condition link",
          "Analytical Performance Report (APR) - measurement accuracy",
          "Clinical Performance Report (CPR) - clinical correlation",
          "Overarching PER - integrated benefit-risk & PMPF verdict",
        ],
        pillarsHeading: "PEP & PER Consulting Services",
        pillarsSubheading:
          "Complete lifecycle performance evaluation across Class A, B, C, and D diagnostics.",
        pillars: [
          {
            title: "Performance Evaluation Plan (PEP)",
            desc: "Define intended purpose, target population, literature protocols, study methods, acceptance criteria, and PMPF update strategy.",
          },
          {
            title: "Scientific Validity Report (SVR)",
            desc: "Perform systematic literature searches and guideline reviews establishing state-of-the-art analyte-to-disease association.",
          },
          {
            title: "APR & CPR Integration",
            desc: "Synthesize analytical validation and clinical performance datasets cleanly with full traceability back to source reports.",
          },
          {
            title: "Overarching Benefit-Risk Appraisal",
            desc: "Connect performance conclusions directly with ISO 14971 residual risks, Common Specifications, and IFU warnings.",
          },
          {
            title: "SSP Alignment (Class C & D)",
            desc: "Align PER findings with Summary of Safety and Performance (SSP) documents required for higher-risk diagnostics.",
          },
          {
            title: "Living PER Updates & NB Defense",
            desc: "Incorporate annual PMS/PMPF outputs and answer Notified Body clinical/scientific review deficiencies cleanly.",
          },
        ],
        checklistHeading: "Complete PER Package Checklist",
        checklistItems: [
          "Signed Performance Evaluation Plan (PEP) per Annex XIII Part A",
          "Scientific Validity Report (SVR) with reproducible search strategy",
          "Analytical Performance Report (APR) with source-data traceability",
          "Clinical Performance Report (CPR) matching intended purpose & prevalence",
          "Integrated Benefit-Risk conclusion linked to ISO 14971 risk file",
          "Connected PMPF Plan addressing remaining evidence uncertainties",
        ],
        faqs: [
          {
            q: "Is a Performance Evaluation Report required for Class A IVDs?",
            a: "Yes. Every IVD under Regulation (EU) 2017/746 requires a proportionate PEP and PER, even when self-declared.",
          },
          {
            q: "How often must the PER be updated?",
            a: "Class C and D IVDs require updates at least annually as part of continuous PMPF and PSUR maintenance; Class A and B updates occur as triggered by PMS data or periodically.",
          },
          {
            q: "Can our team reuse existing academic papers for Scientific Validity?",
            a: "Yes, provided papers pass systematic, documented appraisal for relevance, methodological rigor, and alignment with state-of-the-art diagnostics.",
          },
        ],
        relatedLinks: [
          { label: "IVDR Analytical Performance (APR)", to: "/services/eu/ivdr-analytical-performance" },
          { label: "IVDR Clinical Performance (CPR)", to: "/services/eu/ivdr-clinical-performance" },
          { label: "IVDR PMPF Strategy", to: "/services/eu/ivdr-pmpf" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
        ],
      }}
    />
  );
}
