import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR Clinical Evaluation & CER Strategy | NKB Regovanta" },
      {
        name: "description",
        content:
          "MEDDEV 2.7/1 Rev. 4 and EU MDR Annex XIV compliant Clinical Evaluation Plans (CEP), Reports (CER), equivalence appraisals, literature searches, and PMCF alignment.",
      },
      { property: "og:title", content: "EU MDR Clinical Evaluation & CER Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Author defensible EU MDR CEP, CER, equivalence rationales, and PMCF-linked clinical evidence for Notified Body review.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR Clinical Evaluation & CER Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Author defensible EU MDR CEP, CER, equivalence rationales, and PMCF-linked clinical evidence.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
      },
    ],
  }),
  component: EUCerStrategyPage,
});

function EUCerStrategyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · EU MDR Annex XIV & MEDDEV 2.7/1 Rev. 4",
        h1: "EU MDR Clinical Evaluation & CER Strategy",
        heroSummary:
          "Clinical Evaluation is one of the most heavily scrutinized parts of every Notified Body submission under EU MDR (2017/745). NKB Regovanta builds rigorous Clinical Evaluation Plans (CEP), Reports (CER), reproducible literature searches, equivalence justifications, and PMCF-integrated updates.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR Clinical Evaluation and CER Strategy",
        ctaLabel: "Discuss Your CER Strategy",
        overviewHeading: "Defensible Clinical Evidence Built for Notified Body Scrutiny",
        overviewParagraphs: [
          "Under EU MDR Article 61 and Annex XIV, manufacturers must plan, conduct, and continuously update a clinical evaluation demonstrating safety, clinical performance, and an acceptable benefit-risk profile for every medical device class.",
          "Shortcuts such as non-reproducible searches, weak equivalence arguments without technical-file access, or outdated clinical claims are top triggers for Notified Body rejections. Our medical writers and regulatory specialists align your CER seamlessly with ISO 14971 risk files, IFUs, SSCPs, and PMCF activities.",
        ],
        highlightTitle: "Core CER Quality Benchmarks",
        highlightPoints: [
          "Reproducible PICO-based systematic literature search protocols",
          "Objective appraisal grading for scientific validity & relevance",
          "Strict EU MDR equivalence evaluation (technical, biological, clinical)",
          "Full alignment with risk file, IFU, SSCP, and ongoing PMCF/PSUR",
        ],
        pillarsHeading: "Clinical Evaluation Services",
        pillarsSubheading:
          "End-to-end support from initial clinical gap assessment to CER defense during Notified Body review.",
        pillars: [
          {
            title: "Clinical Evidence Gap Analysis",
            desc: "Audit existing clinical data, literature, and legacy CERs against EU MDR Annex XIV and MDCG 2020-5/2020-6 expectations.",
          },
          {
            title: "Clinical Evaluation Plan (CEP)",
            desc: "Define intended clinical benefits, safety parameters, endpoints, equivalence criteria, and ongoing update strategy.",
          },
          {
            title: "Systematic Literature Search & Appraisal",
            desc: "Execute transparent searches across PubMed, Embase, and Cochrane with documented inclusion/exclusion screening logs.",
          },
          {
            title: "Equivalence & Well-Established Tech",
            desc: "Build defensible technical, biological, and clinical equivalence tables or Article 61(6b) well-established technology rationales.",
          },
          {
            title: "CER Authoring & SSCP Alignment",
            desc: "Write complete Clinical Evaluation Reports synthesizing state-of-the-art benchmarks, benefit-risk conclusions, and SSCP drafts.",
          },
          {
            title: "NB Clinical Query Defense & Updates",
            desc: "Resolve clinical reviewer deficiency questions and integrate annual PMS/PMCF data into living CER revisions.",
          },
        ],
        checklistHeading: "CER Submission Readiness Checklist",
        checklistItems: [
          "Signed Clinical Evaluation Plan (CEP) aligned with Annex XIV Part A",
          "Complete state-of-the-art literature review with reproducible search strings",
          "Appraisal matrix scoring methodological quality & weighting of every paper",
          "Equivalence justification (with contract/file access where applicable)",
          "Quantitative safety & performance outcome benchmarking",
          "Integrated PMS/PMCF findings and updated benefit-risk conclusion",
        ],
        faqs: [
          {
            q: "Can we claim equivalence to a competitor's device under EU MDR?",
            a: "For implantable and Class III devices, claiming equivalence requires a contract granting full, ongoing access to the competitor's technical documentation (unless exempted under legacy rules).",
          },
          {
            q: "How often must a CER be updated?",
            a: "Updates depend on device risk class and significant new clinical or safety data from PMS/PMCF - generally annually for higher-risk devices and every 2 to 5 years for lower-risk portfolios.",
          },
          {
            q: "Who can sign off as a CER evaluator?",
            a: "Qualified clinical/scientific evaluators with documented degree credentials, regulatory/methodological knowledge, and relevant medical device experience as detailed in MEDDEV 2.7/1 Rev. 4.",
          },
        ],
        relatedLinks: [
          {
            label: "PMCF Strategy & Execution",
            to: "/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution",
          },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          {
            label: "NB Technical Review & Deficiencies",
            to: "/services/eu/eu-notified-body-technical-review-and-deficiency-response",
          },
          { label: "EU MDR 2017/745 Overview", to: "/services/eu/eu-mdr-2017-745-regulatory-consulting" },
        ],
      }}
    />
  );
}
