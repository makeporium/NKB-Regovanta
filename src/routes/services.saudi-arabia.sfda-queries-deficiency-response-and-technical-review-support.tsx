import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Queries & Deficiency Response | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA technical query responses, MDMA deficiency letters, and scientific rebuttals in Saudi Arabia. Dossier revisions and time-bound GHAD portal closure.",
      },
      { property: "og:title", content: "SFDA Queries & Deficiency Response | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA technical query responses, MDMA deficiency letters, and scientific rebuttals in Saudi Arabia. Dossier revisions and time-bound GHAD portal closure.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Queries & Deficiency Response | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA technical query responses, MDMA deficiency letters, and scientific rebuttals in Saudi Arabia. Dossier revisions and time-bound GHAD portal closure.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Query and Deficiency Response (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA query and deficiency response consulting for medical device registrations in Saudi Arabia - technical response formulation, root-cause analysis, and CAPA packages.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiQueriesPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "Deficiency Resolution & Rebuttal",
  h1: "SFDA Queries, Deficiency Response & Technical Review Support",
  heroSummary:
    "The Best Response Addresses the Regulatory Concern Behind the Question. An SFDA technical question may reflect a missing document, but it may also expose a deeper problem in classification, evidence sufficiency, labeling, certificate scope, risk linkage or technical-file consistency. NKB Regovanta first identifies the underlying regulatory concern and then develops the response strategy.",
  ctaLabel: "Review Your SFDA Deficiency",
  overviewHeading:
    "Structured, Evidence-Based Closure of SFDA GHAD Technical Deficiencies",
  overviewParagraphs: [
    "Receiving a technical deficiency letter or request for additional information (RAI) in the GHAD portal is a critical juncture for any pending MDMA application. Rushed, narrow, or unsupported replies frequently trigger repeat query cycles, prolong review stagnation, or result in application closure - forcing manufacturers to restart filing fees and documentation from scratch.",
    "SFDA technical reviewers often raise questions on Essential Principles traceability, outdated ISO/IEC standard editions, biocompatibility or sterilization worst-case rationales, clinical or IVD performance claims, certificate scope mismatches, or Arabic/English IFU inconsistencies. Effective resolution requires diagnosing the exact regulatory concern behind every evaluator comment.",
    "NKB Regovanta deconstructs deficiency notices item by item, identifies underlying dossier gaps, builds scientific justifications or supplementary testing plans where truly warranted, checks cross-section document consistency, and delivers a consolidated, rebuttal-grade response package inside the required GHAD deadline.",
  ],
  highlightTitle: "Keys to Closing SFDA Queries Cleanly",
  highlightPoints: [
    "Root-cause analysis uncovers the underlying concern behind each evaluator wording.",
    "Every claim is backed by verifiable report citations, standards, or scientific rationale.",
    "Cross-file reconciliation prevents fixing one document while contradicting another.",
    "Consolidated, clearly indexed response packages streamline reviewer verification in GHAD.",
  ],
  tableHeading: "Common SFDA Deficiency Categories & Resolution Approach",
  tableHeaders: ["Deficiency Type", "Underlying Evaluator Concern", "Structured Response Strategy"],
  tableRows: [
    {
      col1: "Administrative & Certificates",
      col2: "Entity/site mismatch, expired QMS, missing attestation",
      col3: "Reconcile certificates, verify AR mandate scope, and supply authenticated updates.",
    },
    {
      col1: "Classification & Grouping",
      col2: "Improper risk tier or heterogeneous product family",
      col3: "Submit rule-by-rule justification or split non-conforming accessories/SKUs cleanly.",
    },
    {
      col1: "Essential Principles & Tests",
      col2: "Outdated standards or missing worst-case justification",
      col3: "Provide gap analysis, engineering rationale, or targeted supplemental lab testing.",
    },
    {
      col1: "Risk Management & ISO 14971",
      col2: "Unlinked hazards, missing residual risk disclosures",
      col3: "Update FMEA/benefit-risk traceability matrix and align corresponding IFU warnings.",
    },
    {
      col1: "Clinical & IVD Evidence",
      col2: "Insufficient data supporting claimed indications",
      col3: "Strengthen CER/literature appraisal or analytical/clinical concordance justifications.",
    },
    {
      col1: "Labeling & Arabic IFU",
      col2: "Inconsistent wording, missing AR details, wrong symbols",
      col3: "Issue tracked redline revisions harmonized across packaging, IFU, and dossier forms.",
    },
  ],
  pillarsHeading: "Six Pillars of Our Deficiency Response Methodology",
  pillarsSubheading:
    "Turning complex GHAD evaluator observations into clear, scientifically defended closure packages.",
  pillars: [
    {
      title: "Line-by-Line Deconstruction",
      desc: "Map each SFDA observation to its regulatory citation, affected technical section, and risk severity.",
    },
    {
      title: "Root-Cause Diagnosis",
      desc: "Separate simple missing attachments from deeper evidence, classification, or cross-document conflicts.",
    },
    {
      title: "Evidence-First Justification",
      desc: "Leverage valid existing international test data or published literature where scientifically defensible to avoid retesting.",
    },
    {
      title: "Targeted Testing Coordination",
      desc: "Where data genuinely does not exist, scope focused protocols with accredited external labs to close gaps efficiently.",
    },
    {
      title: "Cross-Section Reconciliation",
      desc: "Audit revised files against risk management, Essential Principles checklists, forms, and Arabic/English IFUs.",
    },
    {
      title: "GHAD Rebuttal Packaging",
      desc: "Compile executive summary cover letters, indexed attachments, and clear redlines prior to portal resubmission.",
    },
  ],
  triggers: [
    "An official SFDA deficiency letter or technical query has been received in the GHAD portal",
    "An MDMA marketing authorization application is facing scientific or clinical objections",
    "SFDA has requested clarification on risk-benefit ratios, Essential Principles, or biocompatibility data",
    "Responding to quality system, manufacturing process, or sterilization inquiries within strict deadlines",
  ],
  challenges: [
    "Does the drafted response answer the SFDA evaluator's core concern directly rather than evasively?",
    "Is every technical statement supported by verifiable laboratory data or published literature?",
    "Do revised documents remain strictly consistent across all technical file sections and Arabic labels?",
    "Can existing international evidence be scientifically justified to avoid unnecessary repeat testing?",
    "Is the complete response package finalized and submitted well before the statutory SFDA deadline?",
  ],
  supportTitle: "Our Deficiency Response Methodology",
  supportItems: [
    "Question-by-question regulatory and technical analysis of the SFDA inquiry",
    "Root-cause analysis to identify the underlying regulatory concern behind the question",
    "Technical-file cross-referencing and objective evidence-gap assessment",
    "Clinical evaluation and IVD performance justification authoring",
    "Risk-management linkage and benefit-risk documentation updates under ISO 14971",
    "Labeling, package insert, and Arabic IFU wording reconciliation",
    "Laboratory test-report adequacy review and protocol re-evaluation",
    "Supplementary testing strategy and execution coordination where required",
    "Consolidated technical response dossier authoring and structured rebuttal letters",
    "Cross-section consistency check prior to final electronic resubmission via GHAD",
  ],
  principleTitle: "Response Logic:",
  principleText:
    "Our response logic is: Question -> Root Regulatory Concern -> Evidence Gap -> Corrective Strategy -> Consolidated Response. We do not answer only the wording of the question if the underlying issue is broader.",
  faqs: [
    {
      q: "Can NKB Regovanta step in on an SFDA deficiency filed by another consultant?",
      a: "Yes. We frequently audit pending GHAD submissions, review the original dossier alongside the deficiency notice, identify overlooked gaps, and prepare structured technical responses for resubmission through your authorized AR.",
    },
    {
      q: "Does every SFDA testing query require brand-new laboratory work?",
      a: "Not always. When scientifically valid, existing global reports, bridging analyses, updated worst-case rationales, or literature justifications can resolve the evaluator's concern without repeating full testing.",
    },
    {
      q: "Why should we run a cross-section consistency check before replying?",
      a: "Updating one document (such as an IFU claim or risk table) without harmonizing the Essential Principles checklist, device description, and GHAD application fields commonly triggers a fresh round of follow-up queries.",
    },
    {
      q: "Do you guarantee SFDA approval after submitting a deficiency response?",
      a: "No. Approval decisions remain solely with the Saudi Food and Drug Authority. Our role is to build complete, scientifically rigorous, and consistent response packages addressing every observation clearly.",
    },
  ],
  relatedLinks: [
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
    },
    {
      label: "SFDA Classification & Strategy",
      to: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    },
  ],
  bottomCtaTitle: "Resolve SFDA Technical Queries and Secure Timely MDMA Approval",
  bottomCtaDesc:
    "Our senior regulatory strategists deconstruct deficiency letters, draft evidence-based justifications, and close queries in GHAD.",
};

function SaudiQueriesPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
