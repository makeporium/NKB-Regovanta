import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA IVD Registration Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "IVD classification (RDC 830/2023), analytical/clinical performance evidence, package inserts, and ANVISA submissions for diagnostic devices in Brazil.",
      },
      { property: "og:title", content: "ANVISA IVD Registration Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "IVD classification (RDC 830/2023), analytical/clinical performance evidence, package inserts, and ANVISA submissions for diagnostic devices in Brazil.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA IVD Registration Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "IVD classification (RDC 830/2023), analytical/clinical performance evidence, package inserts, and ANVISA submissions for diagnostic devices in Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA IVD Registration & Performance Evidence (RDC 830/2023)",
          description:
            "IVD classification, analytical and clinical performance evidence, and ANVISA registration support for in vitro diagnostics in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilIVDPage,
});

function BrazilIVDPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 830/2023 IVD Framework",
        h1: "ANVISA IVD Registration & Performance Evidence (RDC 830/2023)",
        heroSummary:
          "IVDs in Brazil are regulated under RDC 830/2023, which updated risk classification, notification/registration procedures, changes, revalidation, cancellation, labeling and instructions for use. The regulatory pathway must connect the intended use, analyte, specimen, target population, risk class and performance claims to the analytical and clinical evidence available.",
        ctaLabel: "Build Your ANVISA IVD Strategy",
        overviewHeading: "Navigating Brazil's Modernized IVD Rules (RDC 830/2023)",
        overviewParagraphs: [
          "RDC 830/2023 aligned Brazil's In Vitro Diagnostic framework with international risk-based principles, governing Class I to Class IV IVD reagents, calibrators, controls, instruments, and diagnostic software across Notificação and full Registro pathways.",
          "Paired with RDC 848/2024 Essential Safety and Performance Requirements and RDC 665/2022 BGMP rules, ANVISA expects complete traceability between intended clinical purpose, claimed specimen matrix, analytical performance (LoD, LoQ, precision, cross-reactivity, stability), clinical diagnostic accuracy against validated reference comparators, and Portuguese package inserts.",
        ],
        highlightTitle: "RDC 830/2023 IVD Priorities",
        highlightPoints: [
          "Risk-based Class I-IV framework harmonized with IMDRF principles",
          "Class I-II Notificação vs Class III-IV Registro + CBPF",
          "Analytical & clinical performance aligned to exact specimen matrix",
          "Updated rules for IVD grouping, changes, revalidation & IFU",
          "Special scrutiny for self-testing, PoC & blood-screening assays",
        ],
        tableHeading: "ANVISA IVD Risk Classification & Pathway Matrix",
        tableHeaders: ["IVD Class", "Risk & Assay Profile", "Pathway & Evidence Depth"],
        tableRows: [
          { col1: "Class I IVD", col2: "Low individual & public risk (general lab reagents/instruments)", col3: "Notificação + dossier retained on file" },
          { col1: "Class II IVD", col2: "Moderate individual / low public risk", col3: "Notificação + analytical validation & Portuguese IFU" },
          { col1: "Class III IVD", col2: "High individual / moderate public risk (incl. many self-tests)", col3: "Registro + CBPF + clinical & analytical performance" },
          { col1: "Class IV IVD", col2: "Maximum public-health risk (blood/transmissible screening)", col3: "Registro + CBPF + highest diagnostic scrutiny" },
        ],
        pillarsHeading: "IVD Regulatory & Performance Pillars",
        pillarsSubheading:
          "Diagnostic regulatory consulting bridging EU IVDR / FDA studies to Brazilian RDC 830/2023 submissions.",
        pillars: [
          { title: "RDC 830/2023 Classification", desc: "Classify analytes, self-tests, near-patient kits, and instruments accurately from Class I to IV." },
          { title: "Analytical Performance", desc: "Evaluate LoD/LoQ, specificity, interferents, linearity, hook effect, precision, and specimen stability." },
          { title: "Clinical Performance & Comparators", desc: "Substantiate diagnostic sensitivity/specificity with justified cohorts and reference comparators." },
          { title: "IVD Dossier & RDC 848", desc: "Structure technical files connecting assay claims, reagent/instrument pairing, and performance reports." },
          { title: "Portuguese Package Inserts", desc: "Review IVD labels, limitations, storage temperatures, stability claims, and e-IFU eligibility." },
          { title: "Lifecycle & Revalidation", desc: "Manage IVD alterations, reagent lot updates, Tecnovigilância, and statutory revalidation filings." },
        ],
        triggers: [
          "Launching a Class I, II, III, or IV IVD in the Brazilian market",
          "An IVD has been reclassified under the modernized RDC 830/2023 framework",
          "A performance claim, validated specimen type, target population, or intended clinical use is changing",
          "Existing EU IVDR or US FDA analytical and clinical performance evidence needs assessment for Brazilian submission",
        ],
        challenges: [
          "Are the specimen types tested the exact same as those claimed on the Brazilian label?",
          "Do diagnostic sensitivity and specificity claims come from an appropriate population and comparator?",
          "Are cut-off, interference, and cross-reactivity claims adequately supported by objective data?",
          "Does the evidence support every intended-use population, user environment, or clinical setting?",
          "Have reclassification implications under RDC 830/2023 been fully addressed?",
        ],
        extraHighlight: {
          title: "Performance Evidence Parameters Reviewed",
          body: "Analytical sensitivity (LoD/LoQ), specificity, cross-reactivity and interferents, accuracy/trueness and precision (repeatability & reproducibility), measuring range/linearity and hook effect, cut-off determination, specimen stability (transport, refrigeration & freeze-thaw), clinical sensitivity/specificity against an established reference method, and comparator concordance.",
        },
        supportTitle: "Our IVD Support & Performance Scope",
        supportItems: [
          "IVD qualification and Class I-IV risk classification under RDC 830/2023",
          "Intended use, analyte detection, specimen type, and clinical setting review",
          "Notificação versus Registro pathway strategy for diagnostic products",
          "Performance evidence gap assessment against Brazilian requirements",
          "Analytical performance evaluation strategy (sensitivity, specificity, LoD, LoQ, precision, cross-reactivity)",
          "Clinical performance evaluation strategy and comparator method benchmarking",
          "Performance study planning and protocol authoring",
          "Laboratory coordination with accredited clinical testing centers",
          "Technical dossier compilation according to RDC 830/2023 structure",
          "Portuguese labeling, package insert, and IFU review",
          "Post-market surveillance, tecnovigilância, and adverse incident reporting",
          "IVD change management, variation filing, and revalidation assessment",
        ],
        principleTitle: "Clinical Substantiation Rule:",
        principleText:
          "We build the IVD submission around the clinical question the test is intended to answer. Every major claim should be traceable to appropriate analytical or clinical performance evidence.",
        faqs: [
          {
            q: "Can EU IVDR performance evaluation reports be reused in Brazil?",
            a: "Yes. Existing IVDR analytical and clinical performance reports provide strong evidence, provided specimen types, cut-offs, stability data, and claims match the Brazilian submission.",
          },
          {
            q: "Do Class III and IV IVDs require BGMP/CBPF certification?",
            a: "Yes. Manufacturing sites for Class III and IV IVDs (including critical subcontracted processes under RDC 687/2022) require CBPF or qualifying MDSAP certification.",
          },
          {
            q: "How are calibrators, controls, and IVD software handled under RDC 830/2023?",
            a: "They are classified according to intended diagnostic role and relationship to the primary assay system; standalone diagnostic software also intersects with RDC 657/2022.",
          },
          {
            q: "Are stability and transport studies mandatory for IVD reagents?",
            a: "Yes. Shelf-life, in-use/on-board stability, transport, and freeze-thaw conditions must be validated objectively to substantiate storage instructions on Portuguese labels.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil" },
          { label: "Testing Strategy & Labs", to: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Portuguese Labeling & SIUD", to: "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance" },
        ],
        bottomCtaTitle: "Authorize Your In Vitro Diagnostic with ANVISA",
        bottomCtaDesc:
          "Our diagnostic specialists evaluate analytical performance studies, clinical accuracy, and Portuguese package inserts for RDC 830/2023 compliance.",
      }}
    />
  );
}
