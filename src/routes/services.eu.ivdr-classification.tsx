import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ivdr-classification")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU IVDR Annex VIII Classification (Rules 1-7) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Defensible EU IVDR (2017/746) Annex VIII classification across Rules 1-7 for Class A, B, C, and D diagnostics, including near-patient, self-testing, and companion diagnostics.",
      },
      { property: "og:title", content: "EU IVDR Annex VIII Classification (Rules 1-7) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Rule-by-rule EU IVDR Annex VIII classification rationales for Class A, B, C, and D diagnostic devices.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ivdr-classification" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU IVDR Annex VIII Classification (Rules 1-7) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Rule-by-rule EU IVDR Annex VIII classification rationales for Class A, B, C, and D IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ivdr-classification" }],
  }),
  component: EUIvdrClassificationPage,
});

function EUIvdrClassificationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-ivdr-2017-746-regulatory-consulting",
        backLabel: "Back to EU IVDR Overview",
        eyebrow: "European Union · IVDR Annex VIII Rules 1-7",
        h1: "EU IVDR Classification (Class A, B, C & D)",
        heroSummary:
          "Regulation (EU) 2017/746 replaced the legacy IVDD list-based approach with seven risk-based classification rules - moving most diagnostics into Classes B, C, and D requiring Notified Body conformity assessment. NKB Regovanta establishes defensible MDCG 2020-16 rationales.",
        heroImage: euHeroImg,
        heroImageAlt: "EU IVDR Annex VIII Classification Rules 1 to 7",
        ctaLabel: "Verify Your IVDR Class",
        overviewHeading: "Applying Annex VIII Rules 1-7 With Precision",
        overviewParagraphs: [
          "Under EU IVDR, classification evaluates both individual patient risk and public health risk based on exact intended purpose, target analyte, user context (central lab, near-patient / point-of-care, or self-testing), and the consequences of an incorrect result.",
          "Whenever more than one rule applies, the strictest rule yielding the highest class governs. Misclassifying an assay early wastes months preparing the wrong conformity route or targeting an un-scoped Notified Body.",
        ],
        highlightTitle: "Key IVDR Classification Shifts",
        highlightPoints: [
          "Rule 1-2: Blood/donor screening & life-threatening agents (Class D)",
          "Rule 3: Cancer screening, STIs, genetic & companion diagnostics (Class C)",
          "Rule 4: Self-testing & near-patient tests (typically Class C or B)",
          "Rule 5-7: General lab instruments, reagents & residual rules (Class A / B)",
        ],
        pillarsHeading: "IVDR Classification Services",
        pillarsSubheading:
          "Clear, audit-ready classification memos aligned with MDCG 2020-16 Rev. 3 principles.",
        pillars: [
          {
            title: "Intended Purpose & Claim Lock",
            desc: "Audit marketing claims, IFU wording, and target populations to prevent accidental up-classification from ambiguous terminology.",
          },
          {
            title: "Rule 1-7 Evaluation Matrix",
            desc: "Apply every Annex VIII rule systematically, citing exact MDCG 2020-16 examples for your analyte and diagnostic context.",
          },
          {
            title: "Self-Test & Near-Patient Review",
            desc: "Assess extra lay-user, usability, and Notified Body certificate obligations triggered by point-of-care or home-test claims.",
          },
          {
            title: "Companion Diagnostics (CDx)",
            desc: "Map medicinal-product consultation requirements alongside Class C conformity assessment for companion diagnostics.",
          },
          {
            title: "Controls, Calibrators & Accessories",
            desc: "Classify standalone reagents, instruments, calibrators, and software according to Rule 5, Rule 6, and software guidance.",
          },
          {
            title: "Portfolio Transition Mapping",
            desc: "Group legacy IVDD SKUs cleanly by IVDR risk class to prioritize Notified Body filings and transition readiness.",
          },
        ],
        tableHeading: "EU IVDR Risk Class & Conformity Overview",
        tableHeaders: ["IVDR Class", "Risk Profile", "Conformity Pathway"],
        tableRows: [
          {
            col1: "Class A",
            col2: "Low individual & low public health risk",
            col3: "Self-declaration (NB only if sterile)",
          },
          {
            col1: "Class B",
            col2: "Moderate individual or low public health risk",
            col3: "Notified Body QMS + sampling review",
          },
          {
            col1: "Class C",
            col2: "High individual or moderate public health risk",
            col3: "Notified Body QMS + Technical File review",
          },
          {
            col1: "Class D",
            col2: "High individual & high public health risk",
            col3: "Notified Body + Common Specs / EURL",
          },
        ],
        checklistHeading: "Classification Memo Deliverables",
        checklistItems: [
          "Exact intended purpose statement aligned with IFU & labeling",
          "Systematic Rule 1 through Rule 7 applicability matrix",
          "MDCG 2020-16 justification referencing comparable diagnostic categories",
          "Conformity assessment route & Notified Body IVR/IVS code mapping",
          "Clear identification of Class D EURL or CDx consultation triggers",
        ],
        faqs: [
          {
            q: "Are general laboratory instruments Class A under IVDR?",
            a: "Instruments specifically intended by the manufacturer for IVD use generally fall under Rule 5 as Class A, unless they carry independent higher-risk diagnostic functions.",
          },
          {
            q: "How are pregnancy and fertility self-tests classified?",
            a: "Under Rule 4(b), self-testing devices for pregnancy detection, fertility testing, and cholesterol determination fall into Class B rather than Class C.",
          },
          {
            q: "Do software algorithms analyzing IVD results qualify under IVDR?",
            a: "Yes. Software driving or influencing an IVD output is classified according to the same IVDR rules matching the diagnostic purpose.",
          },
        ],
        relatedLinks: [
          { label: "EU IVDR 2017/746 Overview", to: "/services/eu/eu-ivdr-2017-746-regulatory-consulting" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
          { label: "IVDR Performance Evaluation (PER)", to: "/services/eu/ivdr-performance-evaluation" },
          { label: "EU Qualification & Classification", to: "/services/eu/eu-mdr-and-ivdr-qualification-and-classification" },
        ],
      }}
    />
  );
}
