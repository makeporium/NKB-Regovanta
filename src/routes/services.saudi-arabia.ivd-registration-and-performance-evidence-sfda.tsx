import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA IVD Registration & Performance | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA IVD registration and performance evidence in Saudi Arabia. Class A-D classification, analytical studies, Arabic labeling, and GHAD portal submissions.",
      },
      { property: "og:title", content: "SFDA IVD Registration & Performance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA IVD registration and performance evidence in Saudi Arabia. Class A-D classification, analytical studies, Arabic labeling, and GHAD portal submissions.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA IVD Registration & Performance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA IVD registration and performance evidence in Saudi Arabia. Class A-D classification, analytical studies, Arabic labeling, and GHAD portal submissions.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA IVD Registration and Licensing (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA regulatory consulting for in vitro diagnostic devices in Saudi Arabia - IVD registration, GMDN coding, technical documentation, and post-market compliance.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiIVDPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "Class A-D In Vitro Diagnostics",
  h1: "IVD Registration & Performance Evidence (SFDA)",
  heroSummary:
    "IVDs Require a Dedicated Performance-Evidence Strategy. SFDA classifies IVD medical devices as Class A, B, C or D based on individual and public-health risk. The regulatory strategy should connect the intended purpose, analyte or marker, specimen type, target population, classification, analytical performance, clinical performance and post-market obligations.",
  ctaLabel: "Build Your Saudi IVD Strategy",
  overviewHeading:
    "SFDA IVD Marketing Authorization & Annex 4 Performance Dossiers",
  overviewParagraphs: [
    "In vitro diagnostic (IVD) medical devices face dedicated technical evaluation expectations under SFDA MDS-REQ 1 Annex 4. Unlike hardware medical devices, IVD authorization hinges heavily on defensible analytical performance and clinical concordance evidence covering the exact analyte or biomarker, assay format, specimen matrices, intended user environment (central lab, point-of-care, or self-testing), and diagnostic cut-off thresholds.",
    "Across Classes A, B, C, and D, SFDA scrutinizes sensitivity and specificity datasets, cross-reactivity and interference panels, calibrator traceability, reagent open-vial/transport stability (especially under Kingdom climate and cold-chain conditions), and bilingual Arabic/English labeling for lay-user or professional use.",
    "NKB Regovanta evaluates existing EU IVDR or US FDA diagnostic files to uncover statistical, specimen-matrix, or stability gaps before filing in GHAD. We guide IVD classification, performance study protocols, dossier compilation, Arabic package insert alignment, and ongoing diagnostic vigilance.",
  ],
  highlightTitle: "Core IVD Authorization Essentials",
  highlightPoints: [
    "MDS-REQ 1 Annex 4 technical file structure tailored specifically to diagnostic assays.",
    "Every claimed specimen type (serum, plasma, whole blood, swab) must be validated.",
    "Reagent transport and in-use stability must reflect Saudi ambient/cold-chain realities.",
    "Self-testing and point-of-care IVDs carry heightened Arabic IFU and usability scrutiny.",
  ],
  tableHeading: "SFDA IVD Evidence Expectations Across Study Domains",
  tableHeaders: ["Evidence Category", "Key Parameters Evaluated", "Dossier Alignment Check"],
  tableRows: [
    {
      col1: "Analytical Sensitivity",
      col2: "LoB, LoD, LoQ, and functional sensitivity",
      col3: "Validated across all claimed specimen matrices and instrument platforms.",
    },
    {
      col1: "Analytical Specificity",
      col2: "Cross-reactivity, endogenous/exogenous interferents",
      col3: "Panels include clinically relevant pathogens, drugs, and hemolysis/lipemia.",
    },
    {
      col1: "Accuracy & Precision",
      col2: "Trueness, repeatability, intermediate precision, linearity",
      col3: "Includes high-dose hook effect checks and reference calibrator traceability.",
    },
    {
      col1: "Clinical Performance",
      col2: "Clinical sensitivity, specificity, PPA/NPA, cut-off stats",
      col3: "Representative cohorts compared against justified gold-standard reference methods.",
    },
    {
      col1: "Stability & Cold Chain",
      col2: "Shelf life, open-vial/in-use, shipping/freeze-thaw",
      col3: "Supports storage temperatures and expiration dating declared on Arabic/English labels.",
    },
    {
      col1: "Labeling & Setting",
      col2: "Professional vs POC vs self-test package inserts",
      col3: "Mandatory warnings, control interpretation, and bilingual Arabic clarity.",
    },
  ],
  pillarsHeading: "Six Pillars of Our SFDA IVD Registration Approach",
  pillarsSubheading:
    "Aligning diagnostic chemistry, clinical concordance data, and GHAD dossier presentation for Saudi market approval.",
  pillars: [
    {
      title: "IVD Risk Classification",
      desc: "Determine exact Class A, B, C, or D placement using individual and public-health risk criteria under SFDA rules.",
    },
    {
      title: "Intended-Use Verification",
      desc: "Lock down analyte, clinical setting, target population, and specimen matrices before auditing study evidence.",
    },
    {
      title: "Analytical Performance Audit",
      desc: "Review LoD/LoQ, linearity, hook effect, precision, cross-reactivity, and interferent datasets against assay claims.",
    },
    {
      title: "Clinical Concordance Strategy",
      desc: "Verify comparator methods, cohort statistics, and cut-off rationale supporting diagnostic sensitivity and specificity.",
    },
    {
      title: "Stability & Climate Readiness",
      desc: "Assess reagent shelf life, transport simulation, and open-vial controls suitable for Saudi logistics chains.",
    },
    {
      title: "Bilingual IVD Labeling & PMS",
      desc: "Reconcile package inserts, calibration notes, and post-market lot-performance monitoring obligations.",
    },
  ],
  triggers: [
    "Commercializing a new Class A, B, C, or D in vitro diagnostic (IVD) medical device in Saudi Arabia",
    "Transitioning an existing CE-marked (IVDR) or FDA-cleared diagnostic test to the SFDA GHAD portal",
    "Expanding clinical intended uses, specimen types, diagnostic cut-offs, or target patient populations",
    "Addressing an SFDA technical deficiency regarding analytical sensitivity, specificity, or clinical accuracy",
  ],
  challenges: [
    "Are the specimen types (e.g. serum, plasma, capillary blood, saliva) validated in performance studies identical to label claims?",
    "Do diagnostic sensitivity and specificity claims derive from a statistically powered, representative clinical cohort?",
    "Are analytical cut-offs, cross-reactivity panels, and common interferents fully documented with raw data?",
    "Does the clinical evidence support every intended-use clinical setting (point-of-care, self-test, central lab)?",
    "Are reagent stability, calibrator traceability, and control values defended under Saudi climate storage conditions?",
  ],
  supportTitle: "Our IVD Regulatory Support Scope",
  supportItems: [
    "IVD qualification and Class A, B, C, and D risk classification under SFDA rules",
    "Intended clinical purpose, analyte/biomarker, specimen type, and assay format review",
    "Performance-evidence gap assessment against SFDA technical guidance",
    "Analytical sensitivity and Limit of Detection (LoD) / Limit of Quantitation (LoQ) evaluation",
    "Analytical specificity, cross-reactivity, and endogenous/exogenous interference evaluation",
    "Accuracy / trueness and precision (repeatability and intermediate precision) testing review",
    "Measuring range, linearity, and high-dose hook effect documentation",
    "Cut-off determination and clinical decision threshold statistical justification",
    "Specimen stability, transport stability, and in-use / open-vial reagent stability studies",
    "Clinical sensitivity, clinical specificity, and diagnostic concordance evaluation",
    "Comparator method and gold standard reference method justification",
    "Clinical performance study protocol authoring and laboratory coordination",
    "Bilingual Arabic and English IVD labeling, packaging artwork, and package insert review",
    "Post-market performance monitoring, vigilance, and diagnostic variation assessment",
  ],
  principleTitle: "Performance Focus:",
  principleText:
    "Our focus is not whether a performance report exists. We evaluate whether the analytical and clinical evidence actually supports the intended purpose and claims for the IVD that will be marketed in Saudi Arabia.",
  faqs: [
    {
      q: "How are IVDs classified under SFDA regulations?",
      a: "SFDA classifies IVDs into Classes A, B, C, and D based on the combined individual patient risk and public-health risk of an incorrect diagnostic result, mirroring IMDRF/GHTF principles.",
    },
    {
      q: "Can IVDR performance evaluation reports (PER) be reused for SFDA?",
      a: "Yes, EU IVDR scientific validity, analytical performance, and clinical performance reports serve as strong core inputs, provided they are mapped to MDS-REQ 1 Annex 4 and matched to Saudi labeling claims and stability conditions.",
    },
    {
      q: "What if our assay adds a new specimen type after MDMA approval?",
      a: "Adding a specimen matrix (such as capillary whole blood or saliva) alters analytical and clinical performance scope and requires supporting validation data plus regulatory change assessment before commercialization.",
    },
    {
      q: "Are Arabic instructions mandatory for self-testing IVDs in Saudi Arabia?",
      a: "Yes. Devices intended for lay users or self-testing require clear Arabic labeling and Instructions for Use alongside aligned symbols and storage instructions so users can perform and interpret tests safely.",
    },
  ],
  relatedLinks: [
    {
      label: "SFDA Classification & Strategy",
      to: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "Labeling, IFU & Saudi-DI UDI",
      to: "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
    },
  ],
  bottomCtaTitle: "Obtain SFDA Marketing Authorization for In Vitro Diagnostics",
  bottomCtaDesc:
    "Our diagnostic specialists evaluate analytical performance evidence, validate clinical concordance, and compile MDMA submissions in GHAD.",
};

function SaudiIVDPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
