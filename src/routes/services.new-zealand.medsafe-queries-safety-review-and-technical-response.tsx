import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Medsafe Inquiries & Technical Response | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic response formulation for Medsafe inquiries, safety reviews, and audits in New Zealand - root-cause analysis and evidence coordination.",
      },
      { property: "og:title", content: "Medsafe Inquiries & Technical Response | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Strategic response formulation for Medsafe inquiries, safety reviews, and audits in New Zealand - root-cause analysis and evidence coordination.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medsafe Inquiries & Technical Response | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Strategic response formulation for Medsafe inquiries, safety reviews, and audits in New Zealand - root-cause analysis and evidence coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Medsafe Queries, Safety Review & Technical Response Support (New Zealand)",
          description:
            "Expert support for Medsafe regulatory inquiries, safety reviews, and compliance audit responses for medical device sponsors in New Zealand.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "New Zealand" },
        }),
      },
    ],
  }),
  component: NZMedsafeQueriesPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "tasman-banner",
  eyebrow: "Safety Review & Response",
  h1: "Medsafe Queries, Safety Review & Technical Response",
  heroSummary:
    "The Best Response Addresses the Safety Concern Behind the Request. Medsafe may seek information where there are concerns about a device, its safety, sponsor compliance, a recall or post-market event. A strong response should identify the underlying regulatory question, assemble the relevant evidence and ensure the sponsor and manufacturer provide one consistent position.",
  ctaLabel: "Prepare Your Medsafe Response",
  overviewHeading:
    "Structured, Evidence-Backed Responses to Medsafe Safety Inquiries",
  overviewParagraphs: [
    "Because New Zealand operates a post-market-focused framework, an official Medsafe inquiry or safety review often signals heightened scrutiny into device evidence, sponsor records, overseas recalls, adverse events, or marketing claims. Uncoordinated or surface-level replies between the sponsor and overseas manufacturer can escalate routine reviews into supply restrictions.",
    "Resolving inquiries cleanly requires diagnosing the true safety or regulatory concern behind each question, verifying consistency across ISO 14971 risk files, clinical evidence, WAND entries, and commercial labels, and delivering one unified, scientifically referenced position.",
    "NKB Regovanta leads rapid response coordination between New Zealand Sponsors and global manufacturers - deconstructing questions item by item, compiling technical citations, drafting CAPA plans where warranted, and ensuring responses meet requested deadlines.",
  ],
  highlightTitle: "Keys to Defensible Medsafe Replies",
  highlightPoints: [
    "Unified narrative aligned cleanly between NZ Sponsor and overseas manufacturer.",
    "Root-cause analysis addressing underlying safety or compliance questions.",
    "Objective citations referencing verifiable test data, risk files, or literature.",
    "Cross-document reconciliation covering WAND, labels, brochures, and IFUs.",
  ],
  tableHeading: "Common Medsafe Inquiry Types & Response Strategy",
  tableHeaders: ["Inquiry Category", "Core Authority Focus", "Structured Response Action"],
  tableRows: [
    {
      col1: "Safety / Adverse Event",
      col2: "Patient harm, malfunction & root cause",
      col3: "Investigation summary, ISO 14971 update & 10-day vigilance alignment.",
    },
    {
      col1: "WAND / Classification",
      col2: "Incorrect GMDN, risk class, or missing entry",
      col3: "Schedule 2 rationale, descriptor correction & filing verification.",
    },
    {
      col1: "Evidence Substantiation",
      col2: "Missing pre-clinical or clinical proof",
      col3: "Indexed CER, test report citations, or focused supplemental testing plan.",
    },
    {
      col1: "Advertising & Claims",
      col2: "Section 58 breaches or unbacked promises",
      col3: "Claim audit, tracked redlines, and immediate website/brochure correction.",
    },
    {
      col1: "Recall / Alert Follow-up",
      col2: "NZ batch exposure & customer reach",
      col3: "Distribution trace reconciliation, FSN proof & Recall Code closure.",
    },
  ],
  pillarsHeading: "Six Pillars of Our Medsafe Response Methodology",
  pillarsSubheading:
    "Turning urgent regulatory letters into clear, evidence-based closure packages.",
  pillars: [
    {
      title: "Inquiry Deconstruction",
      desc: "Map each Medsafe question to its safety basis, affected technical record, and requested deadline.",
    },
    {
      title: "Root-Cause Diagnosis",
      desc: "Uncover whether the prompt stems from evidence gaps, mislabeling, WAND errors, or complaint trends.",
    },
    {
      title: "Sponsor-Factory Alignment",
      desc: "Coordinate one consistent statement across the New Zealand Sponsor, distributors, and overseas manufacturer.",
    },
    {
      title: "Evidence & Literature Back-Up",
      desc: "Leverage valid existing international reports and scientific literature before commissioning new testing.",
    },
    {
      title: "CAPA & Risk Closure",
      desc: "Formulate realistic corrective actions updating ISO 14971 risk tables, IFUs, and WAND entries.",
    },
    {
      title: "Cross-Document QA",
      desc: "Verify final letters and redlined attachments contain zero internal contradictions before submission.",
    },
  ],
  triggers: [
    "Medsafe issues a formal inquiry or request for information regarding a device supplied in New Zealand",
    "A product safety concern, adverse event report, or international alert prompts a Medsafe review",
    "Medsafe requests technical documentation, clinical evidence, or risk management files from the sponsor",
    "Responding to quality system, distribution traceability, or labeling compliance audits",
  ],
  challenges: [
    "Does the drafted response answer Medsafe's core safety question directly rather than evasively?",
    "Is every technical statement supported by verifiable laboratory data, standards, or clinical literature?",
    "Do revised documents remain strictly consistent across all technical file sections and product labels?",
    "Can existing international evidence be scientifically justified to resolve Medsafe concerns?",
    "Is the complete response package finalized and submitted within the timeframe requested by Medsafe?",
  ],
  supportTitle: "Our Medsafe Response Methodology",
  supportItems: [
    "Question-by-question regulatory and safety analysis of the Medsafe inquiry",
    "Root-cause analysis to identify the underlying safety or regulatory concern behind the request",
    "Sponsor and manufacturer evidence coordination and gap assessment",
    "Technical-file cross-referencing and objective evidence compilation",
    "Clinical evaluation and performance justification authoring",
    "Risk-management linkage and benefit-risk documentation updates under ISO 14971",
    "Complaint and incident investigation evidence review",
    "Labeling, package insert, and intended-purpose reconciliation",
    "Laboratory test-report adequacy review and protocol re-evaluation",
    "Corrective action (CAPA) formulation and recall/field-action response support",
    "Consolidated technical response drafting and structured rebuttal letters",
    "Cross-document consistency review prior to official Medsafe submission",
  ],
  principleTitle: "Response Logic:",
  principleText:
    "We use the logic: Request -> Underlying Safety / Regulatory Concern -> Evidence Gap -> Corrective Strategy -> Consolidated Response. We avoid answering only the surface wording when the real issue is evidence sufficiency, safety, classification or sponsor control.",
  faqs: [
    {
      q: "Why coordinate the sponsor and overseas manufacturer before replying to Medsafe?",
      a: "Conflicting statements from a local importer and the factory undermine credibility. A single reconciled response backed by controlled engineering evidence protects both parties.",
    },
    {
      q: "Can existing EU, TGA, or FDA evidence resolve a Medsafe inquiry?",
      a: "Often yes, provided the data directly matches the exact device configuration, claims, and safety question raised in New Zealand.",
    },
    {
      q: "What happens if an inquiry reveals a genuine advertising or WAND discrepancy?",
      a: "Document immediate containment (correcting web pages, brochures, or WAND entries), state root cause transparently, and verify controls preventing recurrence.",
    },
    {
      q: "Do you guarantee a specific regulatory outcome from Medsafe?",
      a: "No. Regulatory decisions remain solely with Medsafe. Our focus is assembling accurate, consistent, and scientifically substantiated responses that address every concern thoroughly.",
    },
  ],
  relatedLinks: [
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
    {
      label: "Post-Market & Recalls",
      to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    },
    {
      label: "QMS & Compliance Readiness",
      to: "/services/new-zealand/qms-compliance",
    },
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
  ],
  bottomCtaTitle: "Resolve Medsafe Regulatory Queries and Safety Inquiries",
  bottomCtaDesc:
    "Our senior regulatory strategists deconstruct inquiries, draft evidence-based justifications, and close Medsafe requests.",
};

function NZMedsafeQueriesPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
