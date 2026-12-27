import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-regulatory-liaison-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Regulatory Liaison Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Direct Health Canada Medical Devices Directorate (MDD) liaison support for screening clarifications, Additional Information (AI) requests, pre-submission meetings, and compliance replies.",
      },
      { property: "og:title", content: "Health Canada Regulatory Liaison Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Direct Health Canada liaison support for AI requests, screening clarifications, and formal regulatory correspondence.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-regulatory-liaison-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Regulatory Liaison Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Direct Health Canada liaison support for AI requests, screening clarifications, and formal regulatory correspondence.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-regulatory-liaison-support",
      },
    ],
  }),
  component: CanadaLiaisonPage,
});

function CanadaLiaisonPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Health Canada MDD Liaison",
        h1: "Health Canada Regulatory Liaison Support",
        heroSummary:
          "Clear, technically grounded communication with Health Canada's Medical Devices Directorate (MDD) protects your submission momentum and prevents avoidable rejections. NKB Regovanta manages agency correspondence, screening deficiency replies, Additional Information (AI) responses, and compliance escalation from filing to clearance.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Regulatory Liaison and MDD Correspondence Support",
        ctaLabel: "Speak to a Liaison Specialist",
        overviewHeading: "Structured Agency Communication Under SOR/98-282",
        overviewParagraphs: [
          "During both pre-market review and post-market oversight, Health Canada reviewers issue screening deficiency notices, Clarification Requests, and formal Additional Information (AI) requests whenever documentation leaves technical, clinical, or labelling questions unresolved.",
          "Our regulatory liaison team coordinates every exchange with precision - dissecting each question, mapping the underlying regulatory expectation under SOR/98-282, preparing evidence-backed responses, and maintaining complete audit-ready correspondence logs across your Canadian portfolio.",
        ],
        highlightTitle: "Why Dedicated Liaison Matters",
        highlightPoints: [
          "Prevents incomplete or inconsistent responses during review",
          "Aligns engineering, clinical, and QMS teams behind one voice",
          "Tracks every open Health Canada request and commitment cleanly",
          "Protects active licences during compliance or inspection follow-ups",
        ],
        pillarsHeading: "Liaison & Correspondence Capabilities",
        pillarsSubheading:
          "End-to-end representation across pre-submission, active review, and post-market agency interactions.",
        pillars: [
          {
            title: "Pre-Submission Meeting Coordination",
            desc: "Prepare focused briefing packages, agenda questions, and scientific rationales for pre-submission consultations with Health Canada.",
          },
          {
            title: "Screening Deficiency Responses",
            desc: "Resolve administrative or formatting gaps identified during initial application screening to keep your file moving into technical review.",
          },
          {
            title: "Additional Information (AI) Replies",
            desc: "Author structured, question-by-question technical, risk, testing, and clinical responses addressing reviewer inquiries thoroughly.",
          },
          {
            title: "Classification Clarification Queries",
            desc: "Draft formal classification rationale letters for borderline medical devices, combination products, or novel software technologies.",
          },
          {
            title: "Post-Market Compliance Liaison",
            desc: "Coordinate responses regarding Mandatory Problem Reporting (MPR), foreign risk alerts, recalls, and inspection observations.",
          },
          {
            title: "Regulatory Correspondence Archive",
            desc: "Maintain an indexed, version-controlled log of every submission receipt, query, commitment, and written decision from Health Canada.",
          },
        ],
        checklistHeading: "What Our Response Packages Include",
        checklistItems: [
          "Exact transcription and regulatory breakdown of each Health Canada question",
          "Evidence-backed technical, risk, or clinical response narrative",
          "Cross-referenced revised labelling, IFUs, test reports, or dossier sections",
          "Executive summary table verifying full closure of every deficiency item",
          "Final consistency audit before formal submission to the Directorate",
        ],
        faqs: [
          {
            q: "Can NKB Regovanta respond directly to an AI request from Health Canada?",
            a: "Yes. We draft the full technical response matrix, coordinate supporting test data or rationale with your team, and prepare the complete submission package for formal filing.",
          },
          {
            q: "What causes the most common screening deficiencies in Canada?",
            a: "Frequent triggers include mismatched manufacturer names versus the MDSAP certificate, incomplete bilingual EN/FR labelling, missing application forms, or unsubstantiated device identifiers.",
          },
          {
            q: "Does liaison support also cover post-market inspection queries?",
            a: "Yes. We help prepare structured responses and CAPA documentation for Health Canada compliance and enforcement inquiries.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "Inspection Readiness & Defense",
            to: "/services/canada/health-canada-inspection-readiness-and-defense",
          },
          {
            label: "Technical Documentation Strategy",
            to: "/services/canada/health-canada-technical-documentation-and-evidence-strategy",
          },
          {
            label: "Post-Market Surveillance & MPR",
            to: "/services/canada/health-canada-post-market-surveillance-and-mpr",
          },
        ],
      }}
    />
  );
}
