import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-notified-body-technical-review-and-deficiency-response",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Notified Body Deficiency Response & Review | NKB Regovanta" },
      {
        name: "description",
        content:
          "Resolve EU MDR and IVDR Notified Body technical documentation deficiencies, non-conformities, clinical queries, and round-by-round questions accurately and efficiently.",
      },
      { property: "og:title", content: "EU Notified Body Deficiency Response & Review | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Structured EU Notified Body technical review defense and deficiency response authoring across MDR and IVDR.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-notified-body-technical-review-and-deficiency-response",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU Notified Body Deficiency Response & Review | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Structured EU Notified Body technical review defense and deficiency response authoring.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-notified-body-technical-review-and-deficiency-response",
      },
    ],
  }),
  component: EUNbDeficiencyPage,
});

function EUNbDeficiencyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Review Defense & Remediation",
        h1: "EU Notified Body Technical Review & Deficiency Response",
        heroSummary:
          "When a Notified Body issues a round of technical documentation questions or non-conformities, incomplete or defensive replies trigger repeat review cycles. NKB Regovanta deconstructs each observation, builds evidence-backed justifications, and aligns every affected dossier section cleanly.",
        heroImage: euHeroImg,
        heroImageAlt: "EU Notified Body Technical Review and Deficiency Response",
        ctaLabel: "Resolve Your NB Questions",
        overviewHeading: "Closing Review Findings on the Next Round",
        overviewParagraphs: [
          "During MDR (2017/745) and IVDR (2017/746) conformity assessments, Notified Bodies issue formal question lists covering GSPR traceability, ISO 14971 risk controls, biocompatibility, CER/PER clinical evidence, software lifecycles, labeling, and PMS/PMCF plans.",
          "Our specialists turn complex deficiency letters into crisp, traceable action matrices - fixing the root inconsistency across all linked files rather than writing surface-level patches that invite follow-up questions.",
        ],
        highlightTitle: "Why Our Responses Clear Faster",
        highlightPoints: [
          "Exact root-cause diagnosis behind every reviewer question",
          "Cross-document redline sync across CER, Risk, GSPR & IFU",
          "Clean, indexed question-by-question response packages",
          "Direct alignment with R&D, clinical, testing, and QA owners",
        ],
        pillarsHeading: "Technical Review & Deficiency Services",
        pillarsSubheading:
          "Rapid, rigorous remediation for open Notified Body inquiries and QMS audit findings.",
        pillars: [
          {
            title: "Deficiency Letter Triage",
            desc: "Break down every technical, clinical, and administrative question by severity, owner, evidence gap, and cross-file dependency.",
          },
          {
            title: "Clinical & Performance Query Defense",
            desc: "Remediate CER/PER literature gaps, equivalence rationales, state-of-the-art benchmarks, and PMCF/PMPF justifications.",
          },
          {
            title: "Risk, Testing & Biocompatibility Replies",
            desc: "Prepare updated ISO 14971 risk evaluations, ISO 10993 biological justifications, and supplemental test summaries.",
          },
          {
            title: "Labeling, GSPR & Software Updates",
            desc: "Correct Annex I checklists, IFU warnings, ISO 15223-1 symbols, IEC 62304 artifacts, and cybersecurity records.",
          },
          {
            title: "Consistency & Redline Quality Audit",
            desc: "Ensure every updated page number, revision ID, and conclusion matches across the entire response package.",
          },
          {
            title: "Pre-Submission Mock Reviews",
            desc: "Proactively audit new dossiers before lodging to eliminate predictable Notified Body findings before review begins.",
          },
        ],
        checklistHeading: "What Our Response Package Contains",
        checklistItems: [
          "Numbered question-by-question response matrix matching NB numbering",
          "Direct, evidence-backed answer referencing exact document & page IDs",
          "Updated Technical File sections with tracked revision histories",
          "Supplemental engineering, toxicological, or clinical rationale memos",
          "Verification checklist confirming zero contradictions across files",
        ],
        faqs: [
          {
            q: "Can you step in mid-review after we already received Round 1 or Round 2 questions?",
            a: "Yes. We frequently support manufacturers mid-review to diagnose recurring observations, align technical files, and submit a decisive closure package.",
          },
          {
            q: "What happens if a Notified Body flags a major non-conformity during a QMS audit?",
            a: "We guide root-cause analysis, corrective action planning, objective evidence collection, and formal CAPA closure submissions.",
          },
          {
            q: "Should we answer questions directly inside the spreadsheet or rewrite file sections?",
            a: "Both: provide concise, direct answers in the response table referencing updated, controlled Technical File revisions where underlying documentation changed.",
          },
        ],
        relatedLinks: [
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "EU MDR CER Strategy", to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy" },
          { label: "EU Testing & Lab Coordination", to: "/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination" },
        ],
      }}
    />
  );
}
