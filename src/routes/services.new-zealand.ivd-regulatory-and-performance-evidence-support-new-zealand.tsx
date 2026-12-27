import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "New Zealand IVD Regulatory Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "IVD regulatory compliance, voluntary WAND notification, performance evidence, and Medsafe compliance for in vitro diagnostics in New Zealand.",
      },
      { property: "og:title", content: "New Zealand IVD Regulatory Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "IVD regulatory compliance, voluntary WAND notification, performance evidence, and Medsafe compliance for in vitro diagnostics in New Zealand.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "New Zealand IVD Regulatory Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "IVD regulatory compliance, voluntary WAND notification, performance evidence, and Medsafe compliance for in vitro diagnostics in New Zealand.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand IVD Regulatory & Performance Evidence Support",
          description:
            "IVD regulatory compliance, voluntary WAND notification, and analytical/clinical performance evidence support for in vitro diagnostic manufacturers in New Zealand.",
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
  component: NZIVDPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "tasman-banner",
  eyebrow: "WAND Exemption & Performance Evidence",
  h1: "IVD Regulatory & Performance Evidence Support (New Zealand)",
  heroSummary:
    "IVDs Are Exempt From Mandatory WAND Notification - Not From New Zealand Law. In-vitro diagnostic devices are currently exempt from mandatory WAND notification, although voluntary notification is possible. They remain medical devices under the Medicines Act and must still meet applicable safety, sponsor, labelling, advertising, complaint, recall and post-market responsibilities.",
  ctaLabel: "Build Your NZ IVD Strategy",
  overviewHeading:
    "Medicines Act IVD Compliance & Optional Voluntary WAND Notification",
  overviewParagraphs: [
    "Under New Zealand's Medicines (Database of Medical Devices) Regulations 2003 - continuing unchanged following repeal of the Therapeutic Products Act 2023 - in vitro diagnostic (IVD) reagents, rapid tests, calibrators, and analyzers are currently exempt from mandatory WAND notification. However, IVDs are NOT exempt from the Medicines Act 1981.",
    "Sponsors supplying IVDs in New Zealand remain fully accountable for truthful diagnostic claims, Section 58 advertising compliance, clear labeling and IFUs, analytical and clinical performance evidence (LoD/LoQ, sensitivity, specificity, interferents, stability), complaint tracking, adverse-event reporting, and recall readiness.",
    "NKB Regovanta helps IVD manufacturers decide whether voluntary WAND notification adds commercial tender value, audits existing EU IVDR or TGA performance evaluation files for gaps, and structures sponsor-accessible evidence packages protecting New Zealand launches.",
  ],
  highlightTitle: "Core NZ IVD Compliance Facts",
  highlightPoints: [
    "Currently exempt from mandatory WAND entry; voluntary notification remains available.",
    "Fully subject to Medicines Act safety, labeling, advertising, and recall obligations.",
    "Every claimed specimen type must be substantiated by analytical/clinical data.",
    "EU IVDR or TGA performance dossiers map smoothly without forcing foreign classes.",
  ],
  tableHeading: "New Zealand IVD Performance Evidence Domains",
  tableHeaders: ["Evidence Category", "Key Parameters Reviewed", "Compliance Check"],
  tableRows: [
    {
      col1: "Regulatory Status",
      col2: "Medicines Act 1981 & WAND Exemption",
      col3: "Voluntary WAND vs non-notified status decision & GMDN term alignment.",
    },
    {
      col1: "Analytical Sensitivity",
      col2: "LoB, LoD, LoQ & measuring range",
      col3: "Covers all claimed specimen matrices and compatible analyzers.",
    },
    {
      col1: "Analytical Specificity",
      col2: "Cross-reactivity & interferent panels",
      col3: "Includes clinically relevant pathogens, drugs, hemolysis & lipemia.",
    },
    {
      col1: "Precision & Accuracy",
      col2: "Trueness, repeatability, reproducibility, linearity",
      col3: "High-dose hook effect check and calibrator traceability records.",
    },
    {
      col1: "Clinical Concordance",
      col2: "Clinical sensitivity, specificity & cut-offs",
      col3: "Representative cohorts validated against justified comparator methods.",
    },
    {
      col1: "Stability & Inserts",
      col2: "Shelf life, open-vial & transport stability",
      col3: "Matches labeled storage specs, IFU instructions & NZ sponsor info.",
    },
  ],
  pillarsHeading: "Six Pillars of Our NZ IVD Support",
  pillarsSubheading:
    "Substantiating every diagnostic claim cleanly while keeping New Zealand compliance proportionate and audit-ready.",
  pillars: [
    {
      title: "WAND Strategy Decision",
      desc: "Assess whether voluntary WAND notification benefits hospital procurement, customs clarity, or distributor onboarding.",
    },
    {
      title: "Specimen & Claim Audit",
      desc: "Confirm every claimed matrix, analyte, cut-off, and user setting matches completed validation studies.",
    },
    {
      title: "Analytical Evidence Review",
      desc: "Verify LoD/LoQ, linearity, hook effect, cross-reactivity, precision, and interference raw summaries.",
    },
    {
      title: "Clinical Performance Check",
      desc: "Evaluate comparator choices, cohort power, and predictive-value calculations backing diagnostic accuracy.",
    },
    {
      title: "Stability & Labeling QA",
      desc: "Reconcile cold-chain, shipping, and open-vial data with IFU wording and NZ advertising restrictions.",
    },
    {
      title: "IVD Vigilance Readiness",
      desc: "Maintain complaint intake, lot-performance tracking, and Recall Code readiness across New Zealand customers.",
    },
  ],
  triggers: [
    "Commercializing an in vitro diagnostic (IVD) reagent, kit, or instrument in the New Zealand market",
    "Assessing whether to utilize voluntary WAND notification or maintain non-notified status for exempt IVDs",
    "Expanding clinical intended uses, specimen types, diagnostic cut-offs, or target patient populations",
    "Ensuring IVD analytical and clinical performance evidence satisfies Medsafe safety expectations",
  ],
  challenges: [
    "Are all specimen types (e.g. serum, plasma, capillary blood, urine) claimed on the label validated by studies?",
    "Do diagnostic sensitivity and specificity claims derive from a statistically powered, representative clinical cohort?",
    "Are analytical cut-offs, cross-reactivity panels, and common interferents fully documented with raw data?",
    "Does the clinical evidence support every intended-use clinical setting (point-of-care, self-test, hospital laboratory)?",
    "Are reagent stability, calibrator traceability, and control values defended under New Zealand transport conditions?",
  ],
  supportTitle: "Our IVD Regulatory Support Scope",
  supportItems: [
    "IVD regulatory status assessment under the Medicines Act 1981",
    "Assessment of voluntary WAND notification strategy and GMDN coding",
    "Intended clinical purpose, analyte/biomarker, specimen type, and target user review",
    "Analytical performance evidence review (sensitivity, specificity, LoD, LoQ)",
    "Clinical performance evidence review (clinical sensitivity, specificity, predictive values)",
    "Precision, repeatability, and reproducibility study evaluation",
    "Interference testing (endogenous/exogenous) and cross-reactivity evaluation",
    "Measuring range, linearity, cut-off determination, and high-dose hook effect documentation",
    "Specimen stability, transport stability, and in-use / open-vial reagent stability studies",
    "Comparator method and reference gold standard justification",
    "Performance study gap assessment and accredited laboratory coordination",
    "IVD labeling, packaging artwork, and Instructions for Use (IFU) review",
    "Post-market performance monitoring, vigilance, and recall readiness",
  ],
  principleTitle: "Performance Rationale:",
  principleText:
    "We do not force an EU IVDR or Australian IVD class onto the current New Zealand WAND framework. We focus on the legal status in New Zealand and whether the available analytical and clinical evidence actually supports the intended purpose and claims of the IVD being supplied.",
  faqs: [
    {
      q: "Are IVDs required to be notified in WAND?",
      a: "No. IVDs are currently exempt from mandatory WAND notification in New Zealand, although sponsors may opt for voluntary notification.",
    },
    {
      q: "If an IVD is WAND-exempt, do Medicines Act rules still apply?",
      a: "Yes. Sponsor safety duties, truthful performance substantiation, Section 58 advertising restrictions, distribution records, adverse-event reporting, and recall readiness remain applicable.",
    },
    {
      q: "Can EU IVDR or TGA performance evidence be used in New Zealand?",
      a: "Yes. Existing international analytical and clinical performance reports serve as strong evidence, provided specimen matrices, claims, and IFU warnings match the product supplied in New Zealand.",
    },
    {
      q: "Why might a supplier choose voluntary WAND notification?",
      a: "Hospital procurement tenders, distributor checklists, or internal regulatory harmonization programs sometimes appreciate having a voluntary WAND listing alongside complete technical evidence.",
    },
  ],
  relatedLinks: [
    {
      label: "Classification & Schedule 2",
      to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    },
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
    {
      label: "Testing Strategy & Lab Support",
      to: "/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
    },
    {
      label: "Post-Market & Recalls",
      to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    },
  ],
  bottomCtaTitle: "Substantiate In Vitro Diagnostics in New Zealand",
  bottomCtaDesc:
    "Our diagnostic specialists evaluate analytical performance evidence, validate clinical concordance, and manage voluntary WAND listings.",
};

function NZIVDPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
