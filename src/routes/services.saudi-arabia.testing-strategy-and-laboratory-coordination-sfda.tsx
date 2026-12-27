import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Device Testing Strategy | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Pre-clinical testing strategy for SFDA MDMA. IEC 60601 electrical safety, EMC, ISO 10993 biocompatibility, and accredited laboratory coordination.",
      },
      { property: "og:title", content: "SFDA Device Testing Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-clinical testing strategy for SFDA MDMA. IEC 60601 electrical safety, EMC, ISO 10993 biocompatibility, and accredited laboratory coordination.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Device Testing Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-clinical testing strategy for SFDA MDMA. IEC 60601 electrical safety, EMC, ISO 10993 biocompatibility, and accredited laboratory coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Testing Strategy (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "Pre-clinical testing strategy and laboratory coordination for medical devices seeking SFDA registration in Saudi Arabia - biocompatibility, electrical safety, and EMC.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiTestingStrategyPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "Laboratory & Protocol Design",
  h1: "Testing Strategy & Laboratory Coordination (SFDA)",
  heroSummary:
    "Testing Should Be Designed to Close a Regulatory Evidence Gap. NKB Regovanta helps manufacturers determine which tests are required to support the SFDA pathway and how those studies should be designed so the resulting evidence is usable in the technical file. Where external testing is required, we can coordinate with established laboratories and review study protocols and reports from the perspective of the final MDMA dossier.",
  ctaLabel: "Build Your Saudi Testing Strategy",
  overviewHeading:
    "Targeted, Risk-Based Pre-Clinical Testing Aligned with SFDA Standards",
  overviewParagraphs: [
    "Pre-clinical testing represents one of the highest cost and rework risks in any SFDA Medical Devices Marketing Authorization (MDMA) program. Commissioning tests without first auditing existing global reports, SFDA-recognized consensus standard editions, and worst-case device family groupings often leads to redundant lab spend or study reports evaluators reject for lacking traceability to marketed Saudi configurations.",
    "SFDA technical reviewers examine whether biocompatibility (ISO 10993), electrical safety and EMC (IEC 60601), sterilization validation, sterile barrier and shelf-life studies (ASTM/ISTA, ISO 11607), usability (IEC 62366-1), software V&V (IEC 62304), and IVD analytical performance reports were performed on representative finished articles under accredited conditions (ILAC/ISO 17025 or GLP) using defensible acceptance criteria.",
    "NKB Regovanta maps every testing gap against MDS-REQ 1 Essential Principles before a sample enters the lab. We prepare worst-case rationales, review protocols and test-article controls, coordinate directly with selected accredited external laboratories, and verify final reports for MDMA dossier readiness.",
  ],
  highlightTitle: "How We Reduce Avoidable Retesting",
  highlightPoints: [
    "Gap-audit existing global reports before commissioning new laboratory work.",
    "Defend worst-case device selection scientifically across multi-model families.",
    "Verify current ISO, IEC, ASTM, and CLSI standard editions recognized by SFDA.",
    "Coordinate strictly with independent ILAC-accredited and GLP-compliant external labs.",
  ],
  tableHeading: "Core SFDA Pre-Clinical Testing Disciplines & Standards",
  tableHeaders: ["Testing Domain", "Primary Consensus Standards", "Dossier Integration Check"],
  tableRows: [
    {
      col1: "Biocompatibility & Toxicology",
      col2: "ISO 10993 series (incl. -17 / -18)",
      col3: "BEP/BER endpoint justification, chemical characterization, and finished-device contact profile.",
    },
    {
      col1: "Electrical Safety & EMC",
      col2: "IEC 60601-1 / -1-2 & particulars",
      col3: "Exact model ratings, power configuration, alarms, and electromagnetic immunity coverage.",
    },
    {
      col1: "Sterilization & Bioburden",
      col2: "ISO 11135 / ISO 11137 / ISO 11737",
      col3: "Validated cycle parameters, residuals, SAL assurance, and product family grouping.",
    },
    {
      col1: "Packaging & Shelf Life",
      col2: "ISO 11607 / ASTM D4169 / ISTA",
      col3: "Transit simulation, accelerated/real-time ageing, and sterile barrier integrity claims.",
    },
    {
      col1: "Software & Cybersecurity",
      col2: "IEC 62304 / Security Testing",
      col3: "Build-version match, V&V traceability, SOUP controls, and vulnerability verification.",
    },
    {
      col1: "Usability & Bench Performance",
      col2: "IEC 62366-1 / Product Standards",
      col3: "Summative human factors evidence, mechanical durability, and IFU claim substantiation.",
    },
  ],
  pillarsHeading: "Six Pillars of Our SFDA Testing Strategy",
  pillarsSubheading:
    "Aligning laboratory selection, sample governance, and protocol design directly with MDS-REQ 1 reviewer expectations.",
  pillars: [
    {
      title: "Standard Gap Assessment",
      desc: "Benchmark existing international test reports against active SFDA-recognized ISO, IEC, ASTM, and CLSI standards.",
    },
    {
      title: "Worst-Case Rationale",
      desc: "Document engineering justifications identifying the smallest representative test matrix covering an entire SKU family.",
    },
    {
      title: "Protocol & Criteria Review",
      desc: "Verify acceptance criteria, sample sizes, and conditioning steps tie back directly to design inputs and ISO 14971 risks.",
    },
    {
      title: "Accredited Lab Coordination",
      desc: "Facilitate placement and study oversight with selected ILAC-accredited (ISO 17025) and GLP-compliant external laboratories.",
    },
    {
      title: "Traceability & Sample Control",
      desc: "Confirm reports lock down exact model codes, lot/batch numbers, sterilization state, and software build versions.",
    },
    {
      title: "MDMA Report Readiness",
      desc: "Conduct regulatory reviews of draft and final reports so data integrates cleanly into the Essential Principles checklist.",
    },
  ],
  triggers: [
    "Existing global test reports do not fully cover the specific product configurations intended for Saudi Arabia",
    "SFDA has issued a deficiency notice requesting additional physical, electrical, biological, or chemical testing data",
    "A complex device family or multi-component system requires scientifically defended worst-case sample selection",
    "IVD analytical or clinical performance evaluation studies are required to substantiate diagnostic claims",
    "A change in raw materials, manufacturing process, software, or sterilization creates new testing requirements",
  ],
  challenges: [
    "Does the test protocol evaluate the actual finished commercial device or a justified worst-case model?",
    "Are test acceptance criteria directly tied to design inputs, risk controls, and clinical safety thresholds?",
    "Does the lab report clearly document exact model numbers, batch/lot identifiers, and software build versions?",
    "Can the testing data bridge minor engineering variations between international and Saudi product lines?",
    "Will SFDA evaluators be able to trace test results directly to the claims made in the Arabic/English IFU?",
  ],
  supportTitle: "Testing Disciplines We Design & Coordinate",
  supportItems: [
    "Testing gap assessment against SFDA recognized standards and international consensus benchmarks",
    "Applicable standard and test method determination (ISO, IEC, ASTM, CLSI, Pharmacopoeial monographs)",
    "Worst-case device and configuration rationale documentation",
    "Sample size, batch selection, and statistical justification protocols",
    "Pre-test protocol review, acceptance criteria validation, and test article quarantine governance",
    "Coordination with SFDA-recognized, ILAC-accredited, and GLP-compliant testing laboratories",
    "Biocompatibility and biological evaluation studies (ISO 10993 series)",
    "Chemical characterization and toxicological risk assessment (ISO 10993-17 / ISO 10993-18)",
    "Sterilization validation, bioburden testing, and sterile barrier integrity testing",
    "Packaging transit simulation (ASTM D4169 / ISTA) and real-time/accelerated shelf-life aging studies",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing (IEC 60601 series)",
    "Bench, mechanical, durability, and functional performance testing",
    "Software verification, validation, and automated test execution review (IEC 62304)",
    "Cybersecurity vulnerability assessment and penetration testing evidence",
    "Usability and human factors testing (IEC 62366-1)",
    "Final laboratory test report regulatory review prior to MDMA technical file integration",
  ],
  principleTitle: "Protocol Design Rule:",
  principleText:
    "At protocol level, we challenge the tested configuration, worst-case rationale, sample selection, applicable standard, acceptance criteria and whether the study actually answers the safety/performance question it is intended to support.",
  faqs: [
    {
      q: "Can existing EU or US test reports be reused for an SFDA MDMA application?",
      a: "Often yes, provided the reports come from competent accredited labs, apply current recognized standard editions, and evaluate the exact finished configuration (or a defended worst-case article) intended for Saudi Arabia.",
    },
    {
      q: "Does testing need to be conducted inside Saudi Arabia?",
      a: "Not necessarily. SFDA generally evaluates technical competence and accreditation status (such as ISO/IEC 17025 under ILAC or GLP compliance) alongside the completeness and traceability of the study report.",
    },
    {
      q: "Does NKB Regovanta run these tests in-house?",
      a: "No. Testing is performed by selected independent accredited external laboratories. We design the testing strategy, author gap/worst-case rationales, coordinate with the laboratories, and audit reports for MDMA submission readiness.",
    },
    {
      q: "When is a worst-case selection rationale accepted for a device family?",
      a: "When documented engineering analysis objectively proves the selected model represents the highest-risk geometry, material mass, patient contact, power profile, or sterile barrier challenge across all variants in the group.",
    },
  ],
  relatedLinks: [
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "IVD Registration & Performance",
      to: "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
    },
    {
      label: "SFDA Queries & Deficiency Response",
      to: "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
    },
  ],
  bottomCtaTitle: "Structure Pre-Clinical Testing for SFDA MDMA Approval",
  bottomCtaDesc:
    "Our testing strategists define study protocols, justify worst-case testing rationale, and manage accredited laboratories.",
};

function SaudiTestingStrategyPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
