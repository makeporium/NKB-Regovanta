import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Queries & Deficiency Response (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic response formulation for UAE MOHAP & EDE technical queries and deficiency letters. Root-cause analysis, dossier revisions, and time-bound closure.",
      },
      { property: "og:title", content: "MOHAP Queries & Deficiency Response (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Strategic response formulation for UAE MOHAP & EDE technical queries and deficiency letters. Root-cause analysis, dossier revisions, and time-bound closure.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Queries & Deficiency Response (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Strategic response formulation for UAE MOHAP & EDE technical queries and deficiency letters. Root-cause analysis, dossier revisions, and time-bound closure.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Query and Deficiency Response (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Technical query and deficiency response consulting for medical device registrations in the UAE - root-cause analysis and structured rebuttals.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEMohapQueriesPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "sapphire-split",
  eyebrow: "Deficiency Resolution & Rebuttal",
  h1: "MOHAP Queries, Deficiency Response & Technical Review Support",
  heroSummary:
    "The Best Response Addresses the Regulatory Concern Behind the Question. A MOHAP technical query may request one document, but the underlying concern can be broader: classification, certificate scope, insufficient safety/efficacy evidence, labeling inconsistency, product-family mismatch, missing analysis or unsupported claims. NKB Regovanta first identifies the underlying regulatory concern and then develops the response strategy.",
  ctaLabel: "Review Your MOHAP Deficiency",
  overviewHeading:
    "Evidence-Backed Technical Committee Responses & Deficiency Closure",
  overviewParagraphs: [
    "Receiving a technical evaluation query or deficiency notice in the UAE federal portal requires surgical, root-cause precision. Narrow or hurriedly drafted replies often leave core committee objections unresolved, triggering repeat review cycles, sample holds, or stalled commercial launches.",
    "Deficiencies typically stem from certificate-scope gaps, Free Sale Certificate model mismatches, outdated ISO/IEC test reports, unsubstantiated brochure or IFU claims, clinical evaluation weaknesses on Class III/IV devices, or missing Arabic labeling alignment. Fixing one attachment without reconciling cross-referenced files frequently creates secondary contradictions.",
    "NKB Regovanta deconstructs each evaluator comment line by line, diagnoses the underlying compliance concern, drafts scientific justifications (or scopes targeted lab testing only where genuinely necessary), checks cross-section document consistency, and packages consolidated electronic responses cleanly.",
  ],
  highlightTitle: "Keys to Clean Deficiency Closure",
  highlightPoints: [
    "Root-cause analysis uncovers the broader concern behind brief portal comments.",
    "Every rebuttal cites verifiable laboratory data, standards, or clinical literature.",
    "Cross-file consistency checks eliminate contradictions across revised attachments.",
    "Clearly indexed response binders streamline reviewer verification and closure.",
  ],
  tableHeading: "Common UAE Deficiency Categories & Resolution Approach",
  tableHeaders: ["Query Category", "Typical Committee Concern", "Resolution Deliverable"],
  tableRows: [
    {
      col1: "Certificates & FSC",
      col2: "Expired ISO 13485, missing legalization, SKU omission",
      col3: "Authenticated renewals, scope letters, and reconciled entity/site listings.",
    },
    {
      col1: "Classification & Grouping",
      col2: "Wrong risk tier or inconsistent accessory bundle",
      col3: "Rule-based classification rationale or cleanly split accessory filings.",
    },
    {
      col1: "Safety & Test Evidence",
      col2: "Missing standards, CoA, or physical sample request",
      col3: "Gap analysis, worst-case justification, sample/CoA staging, or targeted tests.",
    },
    {
      col1: "Clinical & IVD Claims",
      col2: "Insufficient data backing stated indications",
      col3: "Strengthened CER/PER appraisal, literature review, or narrowed claims.",
    },
    {
      col1: "Risk & ISO 14971",
      col2: "Unlinked hazards or missing warning alignment",
      col3: "Updated benefit-risk traceability tied directly to IFU residual-risk notes.",
    },
    {
      col1: "Labeling & Arabic IFU",
      col2: "Brochure overclaim, missing Arabic, wrong symbols",
      col3: "Tracked redlines reconciled identically across cartons, IFUs, and forms.",
    },
  ],
  pillarsHeading: "Six Pillars of Our Deficiency Response Methodology",
  pillarsSubheading:
    "Resolving pending federal queries decisively so applications progress cleanly without unnecessary rework.",
  pillars: [
    {
      title: "Line-by-Line Audit",
      desc: "Map every authority observation to its regulatory expectation, affected dossier file, and urgency.",
    },
    {
      title: "Root-Cause Diagnosis",
      desc: "Look past surface wording to fix underlying classification, certificate, or evidence-linkage flaws.",
    },
    {
      title: "Evidence-First Rebuttals",
      desc: "Use valid existing international reports and peer-reviewed science where defensible to avoid retesting.",
    },
    {
      title: "Sample & Lab Coordination",
      desc: "Where physical samples, CoAs, or new testing are needed, coordinate accredited execution cleanly.",
    },
    {
      title: "Cross-File Reconciliation",
      desc: "Verify revised documents match DoCs, model lists, risk tables, brochures, and Arabic IFUs.",
    },
    {
      title: "Indexed Portal Resubmission",
      desc: "Assemble structured cover letters, redlines, and clearly labelled attachments prior to electronic upload.",
    },
  ],
  triggers: [
    "An official MOHAP deficiency letter or technical query has been issued in the electronic portal",
    "A medical equipment registration application faces scientific, clinical, or quality objections from the committee",
    "MOHAP has requested physical samples, Certificate of Analysis (CoA), or laboratory test validation data",
    "Responding to quality system, warehouse compliance, or sterilization inquiries within strict statutory windows",
  ],
  challenges: [
    "Does the drafted response answer the MOHAP evaluator's core concern directly rather than evasively?",
    "Is every technical statement supported by verifiable laboratory data, standards, or clinical literature?",
    "Do revised documents remain strictly consistent across all technical file sections and Arabic labels?",
    "Can existing international evidence be scientifically justified to avoid unnecessary repeat testing?",
    "Is the complete response package finalized and submitted well before the statutory MOHAP deadline?",
  ],
  supportTitle: "Our Deficiency Response Methodology",
  supportItems: [
    "Question-by-question regulatory and technical analysis of the MOHAP inquiry",
    "Root-cause analysis to identify the underlying regulatory concern behind the question",
    "Technical-file cross-referencing and objective evidence-gap assessment",
    "Clinical evaluation and IVD performance justification authoring",
    "Risk-management linkage and benefit-risk documentation updates under ISO 14971",
    "Certificate-scope, manufacturing site, and model-family reconciliation",
    "Labeling, package insert, and Arabic IFU wording harmonization",
    "Laboratory test-report adequacy review and protocol re-evaluation",
    "Supplementary testing strategy and execution coordination where required",
    "Consolidated technical response dossier authoring and structured rebuttal letters",
    "Cross-section consistency check prior to final electronic resubmission in the MOHAP portal",
  ],
  principleTitle: "Response Logic:",
  principleText:
    "Our response logic is: Question -> Root Regulatory Concern -> Evidence Gap -> Corrective Strategy -> Consolidated Response. We do not answer only the wording of the question if the underlying issue is larger.",
  faqs: [
    {
      q: "Can you rescue a stalled UAE application filed by another representative?",
      a: "Yes. We review the original dossier alongside the official query notice, locate hidden inconsistencies or missing evidence, and prepare a consolidated response package for resubmission through your authorized local applicant.",
    },
    {
      q: "Do all testing queries require repeating studies from scratch?",
      a: "Not always. Scientifically defensible worst-case rationales, existing global reports, or bridging justifications often address reviewer concerns without duplicating complete test campaigns.",
    },
    {
      q: "Why audit unaffected dossier sections before replying?",
      a: "Modifying a claim, model code, or IFU warning without updating related forms, risk files, and brochures commonly triggers fresh secondary queries during re-evaluation.",
    },
    {
      q: "Do you guarantee federal approval once a query response is filed?",
      a: "No. Approval decisions rest solely with the relevant UAE federal authority (MOHAP / EDE). We focus on delivering rigorous, evidence-backed, and internally consistent response packages.",
    },
  ],
  relatedLinks: [
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    },
    {
      label: "Regulatory Strategy & Classification",
      to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    },
  ],
  bottomCtaTitle: "Resolve UAE Inquiries and Secure Timely Device Registration",
  bottomCtaDesc:
    "Our senior regulatory strategists analyze deficiency letters, formulate scientific rebuttals, and close technical committee queries.",
};

function UAEMohapQueriesPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
