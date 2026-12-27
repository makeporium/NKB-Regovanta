import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/class-d-ivdr")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR Class D Consulting & EURL Verification | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU IVDR (2017/746) Class D regulatory consulting covering Common Specifications (EU) 2022/1107, EU Reference Laboratory (EURL) verification, batch release, and Notified Body audits.",
      },
      { property: "og:title", content: "EU IVDR Class D Consulting & EURL Verification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "EU IVDR Class D strategy, Common Specifications, EURL verification, batch release, and Notified Body conformity assessment.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/class-d-ivdr" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EU IVDR Class D Consulting & EURL Verification | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "EU IVDR Class D strategy, Common Specifications, EURL verification, batch release, and Notified Body conformity assessment.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/class-d-ivdr" }],
  }),
  component: EUClassDIVDRPage,
});

function EUClassDIVDRPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · EU IVDR 2017/746 · Class D",
        h1: "EU IVDR Class D Strategy & EURL Verification",
        heroSummary:
          "Class D in vitro diagnostic devices - including blood screening assays and tests for life-threatening infectious pathogens - undergo the highest regulatory scrutiny in Europe. NKB Regovanta sequences analytical and clinical performance evidence, Common Specifications, Notified Body conformity assessment, and EU Reference Laboratory (EURL) verification.",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Class D Strategy and EURL Verification Support",
        ctaLabel: "Build Your Class D Strategy",
        overviewHeading: "Why Class D IVDs Face Europe's Highest Scrutiny",
        overviewParagraphs: [
          "Under Annex VIII Rules 1 and 2 of Regulation (EU) 2017/746 (IVDR), Class D encompasses devices where an incorrect result poses a high individual and public health risk - such as assays detecting transmissible agents in blood, tissue, or organ donations, blood grouping reagents, and tests for life-threatening pathogens.",
          "Unlike lower-risk classes, Class D IVDs require concurrent Notified Body technical documentation assessment (Annex IX or Annex X/XI), strict alignment with European Common Specifications (Commission Implementing Regulation (EU) 2022/1107) where applicable, performance verification and batch testing via designated EU Reference Laboratories (EURLs), and annual PMPF and PSUR updates.",
        ],
        highlightTitle: "Critical Class D Planning Questions",
        highlightPoints: [
          "Is the Rule 1 / Rule 2 classification rationale aligned with the exact intended purpose?",
          "Does a European Common Specification (CS) apply to your target analyte?",
          "Does the device fall within the scope of an operational EU Reference Laboratory (EURL)?",
          "Are study materials, multiple lots, and reference methods ready for highest-tier review?",
        ],
        pillarsHeading: "Class D IVDR Strategy & Verification Services",
        pillarsSubheading:
          "Comprehensive technical, laboratory, and conformity assessment support tailored to high-risk IVDs.",
        pillars: [
          {
            title: "Rule 1 & Rule 2 Classification Rationale",
            desc: "Establish a defensible Class D classification memo aligned strictly with intended purpose, clinical claims, and blood/donor or pathogen-risk boundaries.",
          },
          {
            title: "Common Specifications (CS) Alignment",
            desc: "Map analytical sensitivity, specificity, seroconversion panels, and performance thresholds directly to Implementing Regulation (EU) 2022/1107.",
          },
          {
            title: "EURL Verification Coordination",
            desc: "Plan performance verification protocols, certified reference materials, lot consistency evidence, and concurrent Notified Body / EURL submission packages.",
          },
          {
            title: "Batch Release & Verification Protocols",
            desc: "Design ongoing batch-testing procedures, lot release acceptance criteria, and quality documentation where EURL batch verification applies.",
          },
          {
            title: "Performance Evaluation & Specimen Banks",
            desc: "Structure scientific validity, analytical, and clinical performance evidence backed by robust, well-characterized clinical specimen banks.",
          },
          {
            title: "Change Control, Annual PMPF & PSUR",
            desc: "Manage high-risk change-impact notifications to the Notified Body plus ongoing annual PMPF evaluation reports and annual PSUR submissions.",
          },
        ],
        tableHeading: "Key Class D Conformity & Verification Elements",
        tableHeaders: ["Element", "Statutory Requirement", "Strategic Focus"],
        tableRows: [
          {
            col1: "Classification",
            col2: "IVDR Annex VIII Rules 1 & 2",
            col3: "Exact intended purpose & claim boundary lock",
          },
          {
            col1: "Conformity Route",
            col2: "Annex IX or Annex X/XI",
            col3: "Concurrent Notified Body QMS & dossier review",
          },
          {
            col1: "Common Specifications",
            col2: "Implementing Regulation (EU) 2022/1107",
            col3: "Meeting mandatory sensitivity & specificity panels",
          },
          {
            col1: "EURL Involvement",
            col2: "Designated EU Reference Laboratory",
            col3: "Performance verification & ongoing batch release",
          },
          {
            col1: "Post-Market Output",
            col2: "Annual PMPF & Annual PSUR",
            col3: "Continuous benefit-risk & lot-trend oversight",
          },
        ],
        checklistHeading: "Class D Readiness Checklist",
        checklistItems: [
          "Defensible Rule 1 / Rule 2 classification rationale & intended purpose statement",
          "Gap assessment against applicable European Common Specifications (EU) 2022/1107",
          "EURL scope check and planned performance verification protocol",
          "Certified reference materials, reference measurement procedures & multi-lot data",
          "Batch testing and release procedures integrated into ISO 13485 QMS",
          "High-risk change-control SOP and mandatory Notified Body notification triggers",
          "Annual PMPF evaluation plan and annual PSUR authoring structure",
        ],
        faqs: [
          {
            q: "When is an EU Reference Laboratory (EURL) required for a Class D IVD?",
            a: "EURL verification is required when a Class D device falls within the scope of an operational, EU-designated Reference Laboratory and the applicable verification procedure applies.",
          },
          {
            q: "Are Common Specifications mandatory for Class D IVDs?",
            a: "Where Commission Implementing Regulation (EU) 2022/1107 covers your analyte, meeting those Common Specifications is mandatory unless a fully equivalent safety and performance justification is accepted.",
          },
          {
            q: "How often must Class D IVDR PSURs be updated?",
            a: "Class D devices require annual Periodic Safety Update Reports (PSURs) along with continuous Post-Market Performance Follow-Up (PMPF) updates submitted to the Notified Body.",
          },
        ],
        relatedLinks: [
          {
            label: "EU IVDR 2017/746 Overview",
            to: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
          },
          {
            label: "IVDR Performance Evaluation (PER)",
            to: "/services/eu/ivdr-performance-evaluation",
          },
          {
            label: "IVDR Analytical Performance",
            to: "/services/eu/ivdr-analytical-performance",
          },
          {
            label: "IVDR Clinical Performance",
            to: "/services/eu/ivdr-clinical-performance",
          },
        ],
      }}
    />
  );
}
