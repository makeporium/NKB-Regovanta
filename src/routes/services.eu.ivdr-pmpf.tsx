import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ivdr-pmpf")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR PMPF Plan & Evaluation Report | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU IVDR (2017/746) Annex XIII Part B Post-Market Performance Follow-Up (PMPF) plans, evaluation reports, residual risk tracking, and PSUR/PER lifecycle integration.",
      },
      { property: "og:title", content: "EU IVDR PMPF Plan & Evaluation Report | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Design proportionate, audit-ready EU IVDR PMPF plans and evaluation reports linked to your PER and PSUR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ivdr-pmpf" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU IVDR PMPF Plan & Evaluation Report | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Design proportionate EU IVDR PMPF plans and evaluation reports linked to your PER and PSUR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ivdr-pmpf" }],
  }),
  component: EUIvdrPmpfPage,
});

function EUIvdrPmpfPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · EU IVDR Annex XIII Part B",
        h1: "EU IVDR Post-Market Performance Follow-Up (PMPF)",
        heroSummary:
          "Under EU IVDR (2017/746), Post-Market Performance Follow-Up (PMPF) proactively updates the performance evaluation throughout an IVD's lifetime - confirming ongoing safety, diagnostic accuracy, and state-of-the-art alignment across real-world laboratory and clinical settings.",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Post-Market Performance Follow-Up PMPF Strategy",
        ctaLabel: "Build Your PMPF Plan",
        overviewHeading: "Continuous Performance Confirmation After CE Marking",
        overviewParagraphs: [
          "Under IVDR Annex XIII Part B, PMPF is a continuous process integrated inside your Post-Market Surveillance (PMS) system. Rather than waiting passively for customer complaints, manufacturers must actively monitor scientific literature, EQAS/proficiency-testing schemes, emerging pathogen mutations, and real-world diagnostic experience.",
          "Our team designs proportionate PMPF plans and evaluation reports that close genuine evidence gaps, protect Class C and D annual updates, and satisfy Notified Body auditors without unnecessary study overhead.",
        ],
        highlightTitle: "Core PMPF Objectives",
        highlightPoints: [
          "Confirm scientific validity, analytical & clinical performance",
          "Identify previously unknown risks, limitations & reagent drift",
          "Track emerging variants, mutations, or cross-reacting substances",
          "Feed directly into annual PER, Risk File, SSP & PSUR updates",
        ],
        pillarsHeading: "PMPF Strategy & Execution Services",
        pillarsSubheading:
          "End-to-end documentation linking routine diagnostic data directly into IVDR lifecycle compliance.",
        pillars: [
          {
            title: "PMPF Applicability Assessment",
            desc: "Evaluate residual risks, specimen gaps, and mutation risks to define targeted PMPF activities or a defensible non-applicability rationale.",
          },
          {
            title: "Annex XIII Part B PMPF Plan",
            desc: "Draft structured plans integrating general methods (literature, EQA schemes, registries) and specific prospective/retrospective studies.",
          },
          {
            title: "Variant & Mutation Surveillance",
            desc: "Establish ongoing in-silico / literature monitoring for infectious-disease IVDs where emerging variants impact assay sensitivity.",
          },
          {
            title: "Lab Survey & Registry Design",
            desc: "Create objective laboratory feedback protocols capturing false-positive/false-negative trends and operator usability.",
          },
          {
            title: "PMPF Evaluation Report Authoring",
            desc: "Synthesize collected performance data, EQAS outcomes, and vigilance findings into clear, audit-ready evaluation reports.",
          },
          {
            title: "PER & PSUR Lifecycle Linkage",
            desc: "Ensure PMPF outcomes directly update your Performance Evaluation Report, ISO 14971 risk file, and PSUR submissions.",
          },
        ],
        checklistHeading: "PMPF Readiness Checklist",
        checklistItems: [
          "Approved PMPF Plan aligned with intended purpose & risk class",
          "Explicit link between PER/risk-file gaps and chosen PMPF methods",
          "Defined EQA / proficiency-testing and literature surveillance process",
          "Mutation/variant impact screening procedure (infectious-disease assays)",
          "PMPF Evaluation Report feeding directly into PER & PSUR updates",
        ],
        faqs: [
          {
            q: "Is PMPF mandatory for all IVD classes?",
            a: "A PMPF plan is part of the PMS framework for IVDs; where specific PMPF activities are deemed not appropriate for a low-risk product, a robust documented justification is required.",
          },
          {
            q: "Can external quality assessment (EQA) schemes serve as PMPF data?",
            a: "Yes. Proficiency-testing and EQA outcomes are widely recognized sources of general post-market performance evidence when tied to clear acceptance criteria.",
          },
          {
            q: "How does PMPF connect to the PSUR for Class C and D IVDs?",
            a: "Findings from the PMPF Evaluation Report are summarized directly inside annual Periodic Safety Update Reports (PSURs) reviewed by your Notified Body.",
          },
        ],
        relatedLinks: [
          { label: "IVDR Performance Evaluation (PER)", to: "/services/eu/ivdr-performance-evaluation" },
          { label: "EU PMS & Vigilance", to: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
          { label: "MDR PMCF Strategy", to: "/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution" },
        ],
      }}
    />
  );
}
