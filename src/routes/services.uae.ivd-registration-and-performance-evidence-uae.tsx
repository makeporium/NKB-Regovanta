import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/ivd-registration-and-performance-evidence-uae",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP IVD Registration Services (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "IVD registration with UAE MOHAP & EDE. Analytical and clinical performance evidence, stability studies, calibrator traceability, and dossier submission.",
      },
      { property: "og:title", content: "MOHAP IVD Registration Services (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "IVD registration with UAE MOHAP & EDE. Analytical and clinical performance evidence, stability studies, calibrator traceability, and dossier submission.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/ivd-registration-and-performance-evidence-uae",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP IVD Registration Services (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "IVD registration with UAE MOHAP & EDE. Analytical and clinical performance evidence, stability studies, calibrator traceability, and dossier submission.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/ivd-registration-and-performance-evidence-uae",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE IVD Registration and Licensing (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "UAE regulatory consulting for in vitro diagnostic devices under MOHAP and Emirates Drug Establishment - IVD registration, technical files, and post-market compliance.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEIVDPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "sapphire-split",
  eyebrow: "In Vitro Diagnostics",
  h1: "IVD Registration & Performance Evidence (UAE)",
  heroSummary:
    "IVD Registration Requires Evidence That Supports the Intended Diagnostic Claim. For IVDs, the regulatory file should connect the intended use, analyte or marker, specimen type, target population, technology, analytical performance, clinical performance, labeling and post-market controls. Existing EU, US or other market evidence can be useful, but it must support the IVD that will actually be marketed in the UAE.",
  ctaLabel: "Build Your UAE IVD Strategy",
  overviewHeading:
    "Analytical & Clinical Performance Readiness for UAE IVD Registration",
  overviewParagraphs: [
    "In vitro diagnostic (IVD) reagents, rapid tests, calibrators, controls, and automated analyzers are regulated under Federal Decree-Law No. (38) of 2024 (MOHAP transitioning to the Emirates Drug Establishment). Unlike conventional hardware, IVD approvals depend squarely on proving analytical validity, diagnostic accuracy, reagent stability, and calibrator traceability across every claimed specimen type and clinical setting.",
    "Whether submitting a central laboratory immunoassay, a hospital point-of-care cartridge, or a lay-user self-test kit, UAE reviewers verify that sensitivity, specificity, cross-reactivity, interferent panels, measuring range, open-vial/transport stability (aligned with UAE climate and cold-chain realities), and bilingual Arabic/English package inserts stay fully harmonized.",
    "NKB Regovanta evaluates existing EU IVDR performance evaluation reports (PER) and US FDA diagnostic clearances to uncover data gaps before submission, coordinating additional validation where needed and compiling defensible UAE IVD registration dossiers.",
  ],
  highlightTitle: "Critical UAE IVD File Checks",
  highlightPoints: [
    "Every labeled specimen matrix (serum, plasma, whole blood, swab) must be validated.",
    "Reagent shelf life and cold-chain stability must reflect UAE transport conditions.",
    "Self-test and point-of-care kits carry heightened Arabic IFU and usability scrutiny.",
    "Calibrator traceability and lot-to-lot controls must match package insert claims.",
  ],
  tableHeading: "UAE IVD Performance Evidence Matrix",
  tableHeaders: ["Study Domain", "Key Metrics Reviewed", "Registration Check"],
  tableRows: [
    {
      col1: "Analytical Sensitivity",
      col2: "LoB, LoD, LoQ, functional sensitivity",
      col3: "Validated on every claimed specimen type and instrument platform.",
    },
    {
      col1: "Analytical Specificity",
      col2: "Cross-reactivity & interferent panels",
      col3: "Covers relevant pathogens, drugs, hemolysis, icterus, and lipemia.",
    },
    {
      col1: "Trueness & Precision",
      col2: "Accuracy, repeatability, reproducibility, linearity",
      col3: "Includes high-dose hook effect checks and reference material traceability.",
    },
    {
      col1: "Clinical Concordance",
      col2: "Clinical sensitivity, specificity, PPA/NPA, cut-off",
      col3: "Representative patient cohorts tested against justified comparator methods.",
    },
    {
      col1: "Stability & Logistics",
      col2: "Shelf life, open-vial, freeze-thaw, shipping",
      col3: "Supports labeled storage temperatures under UAE ambient/cold-chain climate.",
    },
    {
      col1: "Labeling & Package Insert",
      col2: "Arabic/English IFU, warnings & symbols",
      col3: "Lay-user vs professional clarity and control/interpretation guidance.",
    },
  ],
  pillarsHeading: "Six Pillars of Our UAE IVD Registration Strategy",
  pillarsSubheading:
    "Aligning diagnostic evidence, climate stability, and bilingual labeling for smooth federal approval.",
  pillars: [
    {
      title: "IVD Risk Classification",
      desc: "Determine Class I-IV placement based on individual and public-health impact under UAE rules.",
    },
    {
      title: "Claim & Matrix Alignment",
      desc: "Lock down analyte, clinical setting, target population, and specimen matrices prior to gap review.",
    },
    {
      title: "Analytical Evidence Audit",
      desc: "Review LoD/LoQ, linearity, precision, hook effect, cross-reactivity, and interferent raw summaries.",
    },
    {
      title: "Clinical Concordance Review",
      desc: "Check comparator justification, cohort sizing, and statistical cut-offs supporting diagnostic claims.",
    },
    {
      title: "Stability & Cold-Chain Proof",
      desc: "Verify transport, open-vial, and shelf-life protocols suit Emirates storage and distribution realities.",
    },
    {
      title: "Bilingual Inserts & Vigilance",
      desc: "Harmonize Arabic/English package inserts alongside post-market lot-performance surveillance.",
    },
  ],
  triggers: [
    "Commercializing a new in vitro diagnostic (IVD) reagent, kit, or instrument in the UAE market",
    "Transitioning an existing CE-marked (IVDR) or FDA-cleared diagnostic assay to MOHAP registration",
    "Expanding clinical intended uses, specimen matrices, diagnostic cut-offs, or target patient populations",
    "Addressing a MOHAP technical evaluation query regarding analytical sensitivity, specificity, or clinical accuracy",
  ],
  challenges: [
    "Are all specimen types (e.g. serum, plasma, whole blood, urine) claimed on the UAE label supported by validation studies?",
    "Do diagnostic sensitivity and specificity claims derive from an appropriately sized, representative clinical cohort?",
    "Are analytical cut-offs, cross-reactivity panels, and common interferents fully documented with raw data?",
    "Does the clinical evidence support every intended-use clinical setting (point-of-care, self-test, hospital laboratory)?",
    "Are reagent stability, calibrator traceability, and control values defended under UAE climate storage conditions?",
  ],
  supportTitle: "Our IVD Regulatory Support Scope",
  supportItems: [
    "IVD qualification and Class I, II, III, and IV risk classification under MOHAP rules",
    "Intended clinical purpose, analyte/biomarker, specimen type, and assay format review",
    "Performance-evidence gap assessment against international and MOHAP technical guidance",
    "Analytical sensitivity, Limit of Detection (LoD), and Limit of Quantitation (LoQ) evaluation",
    "Analytical specificity, cross-reactivity, and potential endogenous/exogenous interferent testing review",
    "Accuracy / trueness and precision (repeatability and reproducibility) study evaluation",
    "Measuring range, linearity, and high-dose hook effect documentation",
    "Cut-off determination and clinical decision threshold statistical justification",
    "Specimen stability, transport stability, and in-use / open-vial reagent stability studies",
    "Clinical sensitivity, clinical specificity, and diagnostic concordance evaluation",
    "Comparator method and gold standard reference method justification",
    "Performance study gap assessment and accredited laboratory coordination",
    "Bilingual English and Arabic IVD labeling, packaging artwork, and package insert review",
    "Post-market performance monitoring, vigilance, and diagnostic variation assessment",
  ],
  principleTitle: "Performance Rationale:",
  principleText:
    "We ask whether each performance claim is supported by appropriate evidence and whether the tested specimens, comparator, population and acceptance criteria are aligned with the intended UAE use. The goal is a coherent performance argument, not a stack of disconnected reports.",
  faqs: [
    {
      q: "Can EU IVDR performance evaluation reports (PER) be used for UAE registration?",
      a: "Yes. IVDR scientific validity, analytical performance, and clinical performance reports provide a solid baseline, provided specimen matrices, climate stability claims, reference approvals, and package inserts match the UAE submission.",
    },
    {
      q: "Does adding a new specimen type after registration require regulatory review?",
      a: "Yes. Expanding from serum/plasma to whole blood, saliva, or swabs changes validated performance scope and should be assessed for variation filing and updated performance data.",
    },
    {
      q: "Are Arabic instructions mandatory for home-use or self-testing IVDs?",
      a: "Yes. Self-test kits intended for lay users require clear Arabic instructions alongside English and standardized symbols to ensure safe specimen collection and result interpretation.",
    },
    {
      q: "Are analyzers and reagents registered together or separately?",
      a: "That depends on whether reagents are dedicated to a closed instrument system or marketed independently across open platforms. Grouping strategy should be confirmed upfront during classification.",
    },
  ],
  relatedLinks: [
    {
      label: "Regulatory Strategy & Classification",
      to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "Labeling, IFU & Market Claims",
      to: "/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
    },
  ],
  bottomCtaTitle: "Register In Vitro Diagnostics with UAE MOHAP / EDE",
  bottomCtaDesc:
    "Our diagnostic specialists evaluate analytical performance evidence, validate clinical concordance, and compile UAE registration dossiers.",
};

function UAEIVDPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
