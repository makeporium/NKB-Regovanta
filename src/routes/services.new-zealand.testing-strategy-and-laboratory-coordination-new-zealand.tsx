import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Device Testing Strategy & Lab Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Pre-clinical testing strategy for devices and IVDs in New Zealand - ISO 10993 biocompatibility, IEC 60601 electrical safety, and lab coordination.",
      },
      { property: "og:title", content: "NZ Device Testing Strategy & Lab Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-clinical testing strategy for devices and IVDs in New Zealand - ISO 10993 biocompatibility, IEC 60601 electrical safety, and lab coordination.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Device Testing Strategy & Lab Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-clinical testing strategy for devices and IVDs in New Zealand - ISO 10993 biocompatibility, IEC 60601 electrical safety, and lab coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Medical Device Testing Strategy & Laboratory Coordination",
          description:
            "Pre-clinical testing strategy, accredited laboratory coordination, and test gap analysis for medical devices and IVDs entering the New Zealand market.",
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
  component: NZTestingStrategyPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "silver-fern",
  eyebrow: "Laboratory & Protocol Design",
  h1: "Testing Strategy & Laboratory Coordination (New Zealand)",
  heroSummary:
    "Testing Should Generate Evidence the Sponsor Can Defend. NKB Regovanta helps manufacturers identify testing needed to support device safety, performance and risk controls for the New Zealand product. Where third-party testing is required, we can coordinate with established laboratories and review protocols and reports from the perspective of the final regulatory evidence package.",
  ctaLabel: "Build Your NZ Testing Strategy",
  overviewHeading:
    "Defensible Testing Plans & IANZ / ILAC Accredited Lab Coordination",
  overviewParagraphs: [
    "Even though routine WAND notification does not trigger pre-market lab review, a New Zealand Sponsor remains accountable for device safety if Medsafe questions a product or investigates an adverse event. Commissioning studies without first auditing existing global reports, worst-case device selections, and recognized consensus standards wastes budget and leaves blind spots.",
    "NKB Regovanta maps genuine safety and performance gaps across biocompatibility (ISO 10993), electrical safety and EMC (IEC 60601), sterilization, transit/shelf-life aging (ASTM D4169/ISTA, ISO 11607), software V&V (IEC 62304), cybersecurity, and usability (IEC 62366-1).",
    "Where new laboratory work is necessary, we coordinate strictly with selected independent IANZ/ILAC-recognized (ISO/IEC 17025) and GLP-compliant external laboratories - reviewing protocols and final reports so data stands up under Medsafe scrutiny.",
  ],
  highlightTitle: "Smarter Testing Governance",
  highlightPoints: [
    "Leverage valid existing global reports before commissioning new lab studies.",
    "Document worst-case engineering rationales covering multi-model SKU families.",
    "Independent IANZ / ILAC / GLP external laboratories (not represented as in-house).",
    "Verify lot codes, software builds, and pass/fail criteria link to risk controls.",
  ],
  tableHeading: "New Zealand Testing Disciplines & International Standards",
  tableHeaders: ["Testing Discipline", "Primary Consensus Standards", "Sponsor Readiness Check"],
  tableRows: [
    {
      col1: "Biocompatibility",
      col2: "ISO 10993 series (incl. -17 / -18)",
      col3: "BEP/BER endpoints, chemical characterization & contact profile.",
    },
    {
      col1: "Electrical Safety & EMC",
      col2: "IEC 60601-1 / -1-2 & particulars",
      col3: "NZ mains rating compatibility, alarms & electromagnetic immunity.",
    },
    {
      col1: "Sterilization & Packaging",
      col2: "ISO 11135 / 11137 / 11607 / ASTM D4169",
      col3: "Cycle validation, sterile barrier integrity & transit/aging proof.",
    },
    {
      col1: "Software & Cybersecurity",
      col2: "IEC 62304 / Security Testing",
      col3: "Build traceability, SOUP risk controls & pen-test summaries.",
    },
    {
      col1: "Usability & Bench",
      col2: "IEC 62366-1 / Product Standards",
      col3: "Human factors evaluation, durability & label claim substantiation.",
    },
  ],
  pillarsHeading: "Six Pillars of Our NZ Testing Strategy",
  pillarsSubheading:
    "Aligning test selection, external labs, and report traceability with sponsor defense obligations.",
  pillars: [
    {
      title: "Global Report Gap Audit",
      desc: "Check existing EU, TGA, or FDA test packages against NZ configurations and current standard editions.",
    },
    {
      title: "Worst-Case Rationale",
      desc: "Design the leanest scientifically defensible test matrix spanning full commercial device families.",
    },
    {
      title: "Protocol Verification",
      desc: "Ensure acceptance criteria, sample sizes, and conditioning align directly with ISO 14971 risk controls.",
    },
    {
      title: "Accredited Lab Placement",
      desc: "Coordinate scheduling with selected independent IANZ/ILAC-accredited and GLP external laboratories.",
    },
    {
      title: "Configuration Traceability",
      desc: "Confirm reports lock down exact SKU codes, lot/batch numbers, sterilization states, and software builds.",
    },
    {
      title: "Report Integration Audit",
      desc: "Resolve deviations and integrate passing reports cleanly inside the sponsor's technical evidence file.",
    },
  ],
  triggers: [
    "Existing global test reports do not fully cover the product configurations supplied to New Zealand",
    "Medsafe requests additional pre-clinical safety, electrical, biological, or chemical test data during an inquiry",
    "A complex product family or modular system requires a scientifically justified worst-case testing rationale",
    "IVD analytical or clinical performance evaluation studies are required to substantiate diagnostic claims",
    "A raw material, manufacturing process, software version, or sterilization method change requires new test evidence",
  ],
  challenges: [
    "Does the test protocol evaluate the actual finished commercial device or a scientifically justified worst case?",
    "Are test acceptance criteria directly tied to design inputs, risk controls, and clinical safety thresholds?",
    "Does the lab report clearly document exact model numbers, batch/lot identifiers, and software build versions?",
    "Can the testing data bridge minor engineering variations between international and New Zealand product lines?",
    "Will the sponsor be able to defend the test data if Medsafe initiates a product safety investigation?",
  ],
  supportTitle: "Testing Disciplines We Design & Coordinate",
  supportItems: [
    "Testing gap assessment against international standards and Medsafe safety expectations",
    "Applicable standard and test method determination (ISO, IEC, ASTM, CLSI, Pharmacopoeia)",
    "Worst-case device and configuration rationale documentation",
    "Sample size, batch selection, and statistical justification protocols",
    "Pre-test protocol review, acceptance criteria validation, and test article quarantine governance",
    "Coordination with accredited, IANZ/ILAC-recognized, and GLP-compliant testing laboratories",
    "Biocompatibility and biological evaluation studies (ISO 10993 series)",
    "Chemical characterization and toxicological risk assessment (ISO 10993-17 / ISO 10993-18)",
    "Sterilization validation, bioburden testing, and sterile barrier packaging integrity testing",
    "Packaging transit simulation (ASTM D4169 / ISTA) and real-time/accelerated shelf-life aging studies",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing (IEC 60601 series)",
    "Bench, mechanical, durability, and functional performance testing",
    "Software verification, validation, and automated test execution review (IEC 62304)",
    "Cybersecurity vulnerability assessment and penetration testing evidence",
    "Usability and human factors testing (IEC 62366-1)",
    "Final laboratory test report regulatory review prior to technical file integration",
  ],
  principleTitle: "Testing Rationale:",
  principleText:
    "Before testing starts, we challenge the tested configuration, worst-case rationale, sample selection, applicable standard, acceptance criteria and linkage to the risk or claim the study is intended to support. We do not simply arrange testing; we connect laboratory output to a defensible regulatory evidence strategy.",
  faqs: [
    {
      q: "Does NKB Regovanta run laboratory testing in-house?",
      a: "No. Testing is performed by selected independent accredited external laboratories (such as IANZ/ILAC ISO 17025 or GLP facilities). We design the strategy, coordinate studies, and review final reports.",
    },
    {
      q: "Can existing EU or TGA test reports be reused for New Zealand?",
      a: "Yes, provided the reports come from competent accredited labs, reference current standards, and evaluate the exact finished configuration (or justified worst case) supplied in New Zealand.",
    },
    {
      q: "Does electrical equipment need to consider NZ mains voltage ratings?",
      a: "Yes. Active devices must be verified for safe operation with New Zealand electrical supply parameters and any applicable electrical safety requirements.",
    },
    {
      q: "When is a worst-case selection rationale defensible?",
      a: "When documented engineering analysis demonstrates the tested model presents the highest material, biological, sterilization, electrical, or mechanical challenge across all variants.",
    },
  ],
  relatedLinks: [
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
    {
      label: "IVD Regulatory Support",
      to: "/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
    },
    {
      label: "Medsafe Inquiries & Response",
      to: "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
    },
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
  ],
  bottomCtaTitle: "Structure Testing That Your NZ Sponsor Can Defend",
  bottomCtaDesc:
    "Our testing strategists define study protocols, justify worst-case testing rationale, and coordinate accredited external laboratories.",
};

function NZTestingStrategyPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
