import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/testing-strategy-and-laboratory-coordination-uae",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Device Testing Strategy (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Pre-clinical testing strategy for UAE MOHAP & EDE registration. ISO 10993 biocompatibility, IEC 60601 electrical safety, EMC, and lab coordination.",
      },
      { property: "og:title", content: "MOHAP Device Testing Strategy (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-clinical testing strategy for UAE MOHAP & EDE registration. ISO 10993 biocompatibility, IEC 60601 electrical safety, EMC, and lab coordination.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/testing-strategy-and-laboratory-coordination-uae",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Device Testing Strategy (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-clinical testing strategy for UAE MOHAP & EDE registration. ISO 10993 biocompatibility, IEC 60601 electrical safety, EMC, and lab coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/testing-strategy-and-laboratory-coordination-uae",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Testing Strategy (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Pre-clinical testing strategy and laboratory coordination for medical devices seeking UAE registration - biocompatibility, electrical safety, and EMC.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAETestingStrategyPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "ivory-arch",
  eyebrow: "Laboratory & Protocol Design",
  h1: "Testing Strategy & Laboratory Coordination (UAE)",
  heroSummary:
    "Testing Should Be Designed Around the Regulatory Question. NKB Regovanta helps manufacturers determine what testing is required to support the UAE registration evidence package and whether existing global test reports can be leveraged. Where new testing is needed, we can coordinate with established laboratories and review protocols and reports from a regulatory perspective.",
  ctaLabel: "Build Your UAE Testing Strategy",
  overviewHeading:
    "Evidence-Based Pre-Clinical Testing Aligned with UAE MOHAP & EDE Reviews",
  overviewParagraphs: [
    "Unplanned laboratory testing can inflate budgets without actually closing the compliance gap raised by federal reviewers. Before commissioning studies, manufacturers should verify whether existing EU, US, or international reports already cover the finished UAE device configuration, recognized consensus standards, and claimed indications.",
    "Where gaps exist - whether in biocompatibility (ISO 10993), electrical safety and EMC (IEC 60601), sterilization, transit and shelf-life aging (ASTM/ISTA), software V&V (IEC 62304), cybersecurity, usability (IEC 62366-1), or physical sample/CoA requests - study protocols must specify justified worst-case models, batch identifiers, and clear acceptance criteria.",
    "NKB Regovanta designs the regulatory test strategy, coordinates strictly with selected independent ILAC-accredited (ISO/IEC 17025) and GLP-compliant external laboratories, and audits final reports for integration into UAE registration and, where applicable, separate MOIAT/ECAS filings.",
  ],
  highlightTitle: "Smarter Testing Governance",
  highlightPoints: [
    "Audit existing international reports first to eliminate redundant testing.",
    "Defend worst-case product selection across multi-model SKU families.",
    "Coordinate with independent ILAC-accredited external labs (not represented as in-house).",
    "Stage Certificates of Analysis (CoA) and samples when requested by reviewers.",
  ],
  tableHeading: "UAE Medical Device Testing Disciplines & Consensus Standards",
  tableHeaders: ["Testing Discipline", "Key Consensus Standards", "Dossier Alignment Check"],
  tableRows: [
    {
      col1: "Biocompatibility",
      col2: "ISO 10993 series (incl. -17 / -18)",
      col3: "BEP/BER endpoint selection, chemical characterization & contact duration.",
    },
    {
      col1: "Electrical Safety & EMC",
      col2: "IEC 60601-1 / -1-2 & particulars",
      col3: "Voltage/frequency ratings, EMC immunity & MOIAT/ECAS overlap check.",
    },
    {
      col1: "Sterilization & Packaging",
      col2: "ISO 11135 / 11137 / 11607 / ASTM D4169",
      col3: "Cycle validation, sterile barrier integrity, transit & aging reports.",
    },
    {
      col1: "Software & Cybersecurity",
      col2: "IEC 62304 / Security Testing",
      col3: "Build traceability, SOUP controls & vulnerability assessment.",
    },
    {
      col1: "Usability & Bench",
      col2: "IEC 62366-1 / Product Standards",
      col3: "Summative human factors, mechanical durability & brochure claims.",
    },
    {
      col1: "Samples & CoA",
      col2: "Batch-specific release records",
      col3: "Lot/serial alignment and finished commercial artwork matching dossier.",
    },
  ],
  pillarsHeading: "Six Pillars of Our UAE Testing Coordination",
  pillarsSubheading:
    "Making sure every study generates defensible, reviewer-ready data without wasted lab cycles.",
  pillars: [
    {
      title: "Global Report Gap Audit",
      desc: "Benchmark existing ISO, IEC, ASTM, and CLSI reports against current UAE expectations before commissioning work.",
    },
    {
      title: "Worst-Case Modeling",
      desc: "Establish engineering rationales proving selected test units represent full device families and configurations.",
    },
    {
      title: "Protocol Quality Review",
      desc: "Verify test methods, sample sizes, conditioning, and pass/fail criteria connect directly to design inputs.",
    },
    {
      title: "External Lab Placement",
      desc: "Coordinate scheduling and execution through selected ILAC-accredited and GLP-compliant external laboratories.",
    },
    {
      title: "CoA & Sample Readiness",
      desc: "Prepare batch Certificates of Analysis and representative physical samples when requested by UAE authorities.",
    },
    {
      title: "Report Integration Audit",
      desc: "Confirm exact model IDs, lot codes, software builds, and deviations are resolved before dossier upload.",
    },
  ],
  triggers: [
    "Existing global test reports do not fully cover the specific product configurations intended for the UAE",
    "MOHAP or technical evaluators request additional pre-clinical safety, electrical, biological, or chemical test data",
    "A complex product family or modular system requires a scientifically justified worst-case testing model",
    "IVD analytical or clinical performance evaluation studies are required to substantiate diagnostic claims",
    "A raw material, manufacturing process, software version, or sterilization method change requires new test evidence",
  ],
  challenges: [
    "Does the test protocol evaluate the actual finished commercial device or a scientifically justified worst case?",
    "Are test acceptance criteria directly tied to design inputs, risk controls, and clinical safety thresholds?",
    "Does the lab report clearly document exact model numbers, batch/lot identifiers, and software build versions?",
    "Can the testing data bridge minor engineering variations between international and UAE product lines?",
    "Will MOHAP evaluators be able to trace test results directly to the claims made in the product brochure and IFU?",
  ],
  supportTitle: "Testing Disciplines We Design & Coordinate",
  supportItems: [
    "Testing gap assessment against MOHAP recognized standards and international consensus benchmarks",
    "Applicable standard and test method determination (ISO, IEC, ASTM, CLSI, Pharmacopoeia)",
    "Worst-case device and configuration rationale documentation",
    "Sample size, batch selection, and statistical justification protocols",
    "Pre-test protocol review, acceptance criteria validation, and test article quarantine governance",
    "Coordination with accredited, ILAC-recognized, and GLP-compliant testing laboratories",
    "Biocompatibility and biological evaluation studies (ISO 10993 series)",
    "Chemical characterization and toxicological risk assessment (ISO 10993-17 / ISO 10993-18)",
    "Sterilization validation, bioburden testing, and sterile barrier packaging integrity testing",
    "Packaging transit simulation (ASTM D4169 / ISTA) and real-time/accelerated shelf-life aging studies",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing (IEC 60601 series)",
    "Bench, mechanical, durability, and functional performance testing",
    "Software verification, validation, and automated test execution review (IEC 62304)",
    "Cybersecurity vulnerability assessment and penetration testing evidence",
    "Usability and human factors testing (IEC 62366-1)",
    "MOHAP physical sample and Certificate of Analysis (CoA) readiness where requested",
    "Final laboratory test report regulatory review prior to MOHAP dossier integration",
  ],
  principleTitle: "Regulatory Testing Rationale:",
  principleText:
    "At protocol level, we challenge the worst-case device, sample selection, applicable standard, test method, acceptance criteria, deviations and whether the resulting report actually supports the intended use and regulatory claim. We do not simply refer the manufacturer to a laboratory.",
  faqs: [
    {
      q: "Does NKB Regovanta perform laboratory testing in-house?",
      a: "No. Testing is performed by selected independent accredited external laboratories (such as ISO/IEC 17025 / ILAC-recognized or GLP facilities). We build the strategy, review protocols, coordinate placement, and verify final reports for submission readiness.",
    },
    {
      q: "Can CB Scheme or IEC 60601 reports support both MOHAP/EDE and MOIAT/ECAS?",
      a: "Where properly scoped and issued by recognized accredited laboratories, overlapping electrical safety reports can often support both frameworks - provided ratings, models, and local technical requirements align cleanly.",
    },
    {
      q: "When might physical samples or a Certificate of Analysis be requested?",
      a: "Depending on device category, risk class, or evaluator questions, UAE authorities may ask for physical commercial samples and batch-specific Certificates of Analysis to verify labeling, quality, or laboratory findings.",
    },
    {
      q: "Can existing global reports cover a newly added model variant?",
      a: "Potentially yes, if a documented worst-case engineering justification proves materials, contact profile, sterilization, and electrical/performance risks remain bounded by previously tested configurations.",
    },
  ],
  relatedLinks: [
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "MOIAT / ECAS Applicability",
      to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    },
    {
      label: "IVD Registration & Performance",
      to: "/services/uae/ivd-registration-and-performance-evidence-uae",
    },
    {
      label: "Queries & Deficiency Response",
      to: "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
    },
  ],
  bottomCtaTitle: "Structure Pre-Clinical Testing for UAE MOHAP / EDE Approval",
  bottomCtaDesc:
    "Our testing strategists define study protocols, justify worst-case testing rationale, and coordinate accredited external laboratories.",
};

function UAETestingStrategyPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
