import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ivdr-clinical-performance")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR Clinical Performance Report (CPR) | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU IVDR (2017/746) Annex XIII Clinical Performance Reports (CPR), clinical performance studies, diagnostic sensitivity/specificity, PPV/NPV, and literature synthesis.",
      },
      { property: "og:title", content: "EU IVDR Clinical Performance Report (CPR) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Author defensible EU IVDR Clinical Performance Reports (CPR) and study protocols aligned with Notified Body expectations.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ivdr-clinical-performance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU IVDR Clinical Performance Report (CPR) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU IVDR Clinical Performance Reports (CPR) and study protocols aligned with Notified Body expectations.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ivdr-clinical-performance" }],
  }),
  component: EUIvdrClinicalPage,
});

function EUIvdrClinicalPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · EU IVDR Annex XIII",
        h1: "EU IVDR Clinical Performance Strategy & CPR",
        heroSummary:
          "Clinical performance demonstrates your IVD yields results correlated with a real clinical condition or physiological state in the target population. NKB Regovanta designs clinical performance study strategies and authors Notified Body-ready Clinical Performance Reports (CPR).",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Clinical Performance Report Support",
        ctaLabel: "Discuss Your CPR Strategy",
        overviewHeading: "Demonstrating Real-World Diagnostic Value Under IVDR",
        overviewParagraphs: [
          "Under EU IVDR Article 56 and Annex XIII, clinical performance can be supported through dedicated clinical performance studies, scientific peer-reviewed literature, and published experience gained from routine diagnostic testing - provided the evidence strictly matches the device's intended purpose and target population.",
          "Our clinical and regulatory team synthesizes diagnostic sensitivity, specificity, positive/negative predictive values, likelihood ratios, and lay-user usability (for self-tests) into clear, audit-ready CPRs built to withstand Class B, C, and D Notified Body review.",
        ],
        highlightTitle: "Core Clinical Performance Metrics",
        highlightPoints: [
          "Diagnostic sensitivity & diagnostic specificity with 95% CIs",
          "Positive & Negative Predictive Values (PPV / NPV) in target prevalence",
          "Likelihood ratios & clinical cut-off validation",
          "Near-patient / lay-user usability where applicable",
        ],
        pillarsHeading: "Clinical Performance Services",
        pillarsSubheading:
          "From evidence-source triage and study planning to full CPR authoring and NB defense.",
        pillars: [
          {
            title: "Clinical Evidence Gap Assessment",
            desc: "Determine whether existing studies, published literature, or routine testing data satisfy IVDR expectations or require a new study.",
          },
          {
            title: "Clinical Performance Study Planning",
            desc: "Align ISO 20916 study design, comparator methods, specimen numbers, ethical requirements, and statistical acceptance criteria.",
          },
          {
            title: "Systematic Literature Appraisal",
            desc: "Execute reproducible clinical literature searches evaluating diagnostic accuracy across comparable assays and patient cohorts.",
          },
          {
            title: "CPR Authoring & Statistical Synthesis",
            desc: "Write complete Clinical Performance Reports presenting diagnostic metrics, subgroup analyses, limitations, and benefit-risk alignment.",
          },
          {
            title: "Self-Test & Near-Patient Studies",
            desc: "Structure lay-user comprehension, sample collection, and result interpretation studies supporting non-laboratory IVD claims.",
          },
          {
            title: "PER & NB Deficiency Integration",
            desc: "Link CPR conclusions directly into the overarching PER, IFU claims, risk files, and Notified Body query responses.",
          },
        ],
        checklistHeading: "CPR Readiness Checklist",
        checklistItems: [
          "Documented intended purpose, target population & clinical utility statement",
          "Justification for chosen evidence sources (studies, literature, routine data)",
          "ISO 20916-aligned clinical performance study protocol & report (if applicable)",
          "Diagnostic sensitivity, specificity, PPV, NPV & 95% confidence intervals",
          "Comparator method rationale & discordant sample resolution",
          "Full alignment between CPR conclusions, IFU, and overarching PER",
        ],
        faqs: [
          {
            q: "Does every Class B or C IVD require a new prospective clinical study?",
            a: "Not always. Well-designed retrospective studies using leftover specimens, peer-reviewed literature, or routine diagnostic experience may suffice when scientifically justified and aligned with intended purpose.",
          },
          {
            q: "Which standard governs IVD clinical performance studies in Europe?",
            a: "EN ISO 20916 defines good study practice for clinical performance studies using human specimens.",
          },
          {
            q: "How is a CPR linked to PMPF?",
            a: "Any residual uncertainty or underrepresented population identified in the CPR feeds directly into your Post-Market Performance Follow-Up (PMPF) plan.",
          },
        ],
        relatedLinks: [
          { label: "IVDR Performance Evaluation (PER)", to: "/services/eu/ivdr-performance-evaluation" },
          { label: "IVDR Analytical Performance (APR)", to: "/services/eu/ivdr-analytical-performance" },
          { label: "IVDR PMPF Strategy", to: "/services/eu/ivdr-pmpf" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
        ],
      }}
    />
  );
}
