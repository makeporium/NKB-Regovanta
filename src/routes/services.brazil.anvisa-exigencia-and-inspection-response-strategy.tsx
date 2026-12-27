import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-exigencia-and-inspection-response-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Exigência & Inspection Response | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA exigência response formulation, root-cause analysis, BGMP inspection CAPA packages, and technical query resolution for Brazil device submissions.",
      },
      { property: "og:title", content: "ANVISA Exigência & Inspection Response | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA exigência response formulation, root-cause analysis, BGMP inspection CAPA packages, and technical query resolution for Brazil device submissions.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Exigência & Inspection Response | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA exigência response formulation, root-cause analysis, BGMP inspection CAPA packages, and technical query resolution for Brazil device submissions.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-exigencia-and-inspection-response-strategy",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Queries, Exigências & Inspection Response Strategy",
          description:
            "ANVISA exigência response, BGMP inspection CAPA, and technical query resolution for Brazil medical device registrations.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilAnvisaQueriesPage,
});

function BrazilAnvisaQueriesPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "Exigência & Inspection Defense",
        h1: "ANVISA Exigência & Inspection Response Strategy",
        heroSummary:
          "ANVISA questions should be answered by addressing the regulatory concern behind the request, not by simply adding documents. A technically complete but poorly structured response can create additional review cycles if it does not explain why the evidence resolves the specific issue raised.",
        ctaLabel: "Plan Your ANVISA Response Strategy",
        overviewHeading: "Resolving Technical Deficiencies & BGMP Inspection Findings",
        overviewParagraphs: [
          "During Class III/IV Registro review, CBPF/BGMP desk reviews, on-site inspections, or post-market audits, ANVISA issues formal exigências (official technical deficiency notices) carrying strict statutory response deadlines managed inside Solicita.",
          "Incomplete replies, unindexed document dumps, or piecemeal edits that contradict other sections of the dossier frequently trigger second-round queries or indeferimento (rejection). Our senior regulatory specialists dissect each question to uncover the root regulatory concern, coordinate cross-functional R&D, QA, and clinical contributors, and submit one coherent, indexed response package.",
        ],
        highlightTitle: "Defense Execution Priorities",
        highlightPoints: [
          "Root-cause dissection of every single ANVISA exigência item",
          "Cross-document harmonization preventing secondary contradictions",
          "Evidence-backed scientific justifications avoiding unnecessary re-testing",
          "Systemic CAPA packaging for BGMP / CBPF inspection findings",
          "Indexed executive cover letters ready for Solicita lodgement",
        ],
        tableHeading: "Common ANVISA Query Categories & Response Approach",
        tableHeaders: ["Query Category", "Typical Underlying Concern", "Recommended Response Focus"],
        tableRows: [
          { col1: "Classification & Grouping", col2: "Incorrect nome técnico or mixed family models", col3: "Rule-by-rule RDC 751/830 rationale or split filing" },
          { col1: "Safety & Performance Testing", col2: "Standard edition, worst-case or report gap", col3: "Gap bridge memo or targeted accredited re-test" },
          { col1: "Clinical & IVD Evidence", col2: "Claims exceed clinical or comparator data", col3: "Updated CER/PER evidence or narrowed IFU claims" },
          { col1: "Portuguese IFU & Artwork", col2: "Translation drift or missing mandatory warnings", col3: "Redlined artwork aligned with dossier & RDC 751" },
          { col1: "BGMP / CBPF Observations", col2: "Weak records, CAPA, or supplier controls", col3: "Root cause, objective evidence & effectiveness check" },
        ],
        pillarsHeading: "Exigência & Audit Defense Pillars",
        pillarsSubheading:
          "Structured, cross-functional response workflows protecting approval timelines and active registrations.",
        pillars: [
          { title: "Question Deconstruction", desc: "Analyze each ANVISA item line by line to separate administrative issues from root technical gaps." },
          { title: "Evidence-Gap Strategy", desc: "Determine whether scientific rationale closes the issue or targeted supplemental testing is warranted." },
          { title: "Dossier Harmonization", desc: "Update technical files, risk files, and Portuguese IFUs together so zero new contradictions emerge." },
          { title: "BGMP CAPA Packages", desc: "Draft root-cause investigations, corrective evidence, and effectiveness plans for inspection observations." },
          { title: "Indexed Cover Roadmaps", desc: "Build reviewer-friendly response matrices mapping every question directly to updated annex pages." },
          { title: "Solicita Filing QC", desc: "Verify electronic attachments, translations, BRH sign-offs, and petition deadlines prior to submission." },
        ],
        triggers: [
          "An official ANVISA exigência or technical deficiency letter has been received",
          "A Class III or IV registration dossier has been questioned during pre-market technical review",
          "BGMP / CBPF on-site inspection non-conformances require root-cause analysis and formal CAPA response",
          "ANVISA requests clarification on testing, labeling, classification, clinical data, or manufacturing controls",
        ],
        challenges: [
          "Does the response answer the actual regulatory question directly and defensibly?",
          "Is every technical statement supported by underlying objective study data?",
          "Do revised documents remain strictly consistent with the remainder of the technical dossier?",
          "Is new laboratory testing genuinely required or can existing evidence be scientifically justified?",
          "Does the corrective action address systemic quality root causes rather than only the single observed finding?",
        ],
        supportTitle: "Our Response Support Methodology",
        supportItems: [
          "Question-by-question regulatory and technical assessment of ANVISA's query",
          "Root-cause analysis of the underlying regulatory concern",
          "Evidence-gap determination and scientific justification strategy",
          "Cross-functional response planning across R&D, clinical, quality, and regulatory teams",
          "Dossier section revision and document harmonization",
          "Supplementary test-report and study protocol review",
          "Portuguese labeling, package artwork, and IFU correction strategy",
          "Risk-management file and clinical/performance evidence cross-referencing",
          "CAPA response package support for BGMP inspection observations",
          "Final response package quality check and electronic submission via Solicita",
        ],
        principleTitle: "Senior Regulatory Methodology:",
        principleText:
          "We first determine why ANVISA is asking the question. Is the issue missing evidence, inconsistent documentation, insufficient testing, weak classification rationale, certificate-scope mismatch, or an actual product/compliance gap? The response strategy is then built around closing that specific concern.",
        faqs: [
          {
            q: "What happens if an ANVISA exigência is not answered completely?",
            a: "Missing or unconvincing evidence can lead to formal rejection (indeferimento) of the petition, requiring a brand-new submission, updated fees, and lost commercial market time.",
          },
          {
            q: "Should we attach full raw files to every exigência reply?",
            a: "No. Reviewers need concise, direct answers backed by indexed excerpts and controlled revised files - unindexed bulk PDFs make it harder to verify compliance.",
          },
          {
            q: "Can existing EU or US clinical data resolve ANVISA exigências?",
            a: "Yes, provided the data matches the exact Brazilian model, intended use, and claims and is clearly bridged inside your scientific justification.",
          },
          {
            q: "How do BGMP inspection responses differ from product exigências?",
            a: "BGMP/CBPF observations focus on systemic QMS implementation, requiring documented root-cause analysis, corrective and preventive actions, objective records, and effectiveness verification.",
          },
        ],
        relatedLinks: [
          { label: "BGMP & CBPF (RDC 665)", to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Testing Strategy & Labs", to: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination" },
        ],
        bottomCtaTitle: "Resolve ANVISA Exigências with Expert Regulatory Justification",
        bottomCtaDesc:
          "Our team deconstructs technical queries, prepares evidence-based response packages, and secures timely approvals.",
      }}
    />
  );
}
