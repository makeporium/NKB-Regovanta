import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia TGA IVD Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA IVD regulatory strategy: Class 1-4 classification, analytical and clinical performance evidence (PER), Class 4 annual reporting, and ARTG inclusion for in vitro diagnostics.",
      },
      { property: "og:title", content: "Australia TGA IVD Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA IVD regulatory strategy: Class 1-4 classification, analytical and clinical performance evidence, and ARTG inclusion for in vitro diagnostics.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia TGA IVD Consultant | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA IVD regulatory strategy: Class 1-4 classification, analytical and clinical performance evidence, and ARTG inclusion for in vitro diagnostics.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Australia TGA IVD Regulatory Strategy",
          description:
            "IVD classification, analytical and clinical performance evaluations, and ARTG inclusion support.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Australia",
          },
        }),
      },
    ],
  }),
  component: AustraliaIVDPage,
});

function AustraliaIVDPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - In Vitro Diagnostics (Class 1 to 4)",
        h1: "TGA IVD Regulatory Strategy & ARTG Inclusion",
        heroSummary:
          "Australian IVD regulation is risk-based and tied directly to intended purpose, analyte significance, and the individual or public-health harm of an incorrect result. Successful market access requires aligning your ARTG inclusion pathway with a defensible analytical and clinical performance-evidence strategy.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA IVD Regulatory Strategy and ARTG Inclusion",
        ctaLabel: "Build Your IVD Strategy",
        overviewHeading: "From Schedule 2A Classification to Post-Market Reporting",
        overviewParagraphs: [
          "Whether launching a laboratory assay, point-of-care test, near-patient system, self-testing kit, or high-risk Class 4 blood-screening IVD, TGA expects the evidence package to match the exact specimen matrix, reagent/instrument configuration, cut-off criteria, and intended patient population stated on the label.",
          "Our diagnostic regulatory team connects Schedule 2A classification, Manufacturer Evidence selection, kind-of-medical-device grouping, performance study strategy, and post-market vigilance (including Class 4 annual reporting readiness) into one coordinated program.",
        ],
        highlightTitle: "IVD Pitfalls We Challenge Early",
        highlightPoints: [
          "Performance claims unsupported by the validated specimen type or study cohort",
          "Clinical performance studies using weak comparators or reference methods",
          "Unjustified cut-off values or clinical acceptance criteria",
          "Assay configurations tested differing from the final commercial kit",
        ],
        pillarsHeading: "IVD Regulatory & Evidence Services",
        pillarsSubheading:
          "End-to-end TGA consulting tailored for diagnostic manufacturers and global IVD sponsors.",
        pillars: [
          {
            title: "Schedule 2A Classification & Grouping",
            desc: "Determine Class 1 to 4 risk class, analyte/specimen claims, self-test scrutiny, and optimal ARTG kind-of-device grouping.",
          },
          {
            title: "Manufacturer Evidence & ARTG Filing",
            desc: "Align EU IVDR, MDSAP, or overseas approvals with TGA Business Services filings and Essential Principles checklists.",
          },
          {
            title: "Analytical Performance Strategy",
            desc: "Design and review sensitivity, specificity, LoD, LoQ, precision, linearity, interference, and cross-reactivity validation.",
          },
          {
            title: "Clinical Performance & Lab Coordination",
            desc: "Structure diagnostic accuracy studies, comparator selection, protocol authoring, and accredited lab coordination.",
          },
          {
            title: "IFU, Package Insert & AusUDID",
            desc: "Review IVD labelling, clinical limitations, storage/stability claims, and phased AusUDID readiness obligations.",
          },
          {
            title: "Class 4 Oversight & Vigilance",
            desc: "Establish Class 4 annual reporting workflows, IRIS adverse incident reporting, and lifecycle design change control.",
          },
        ],
        tableHeading: "TGA IVD Risk Classification Overview",
        tableHeaders: ["IVD Class", "Typical Risk Profile", "Key Regulatory Focus"],
        tableRows: [
          {
            col1: "Class 1 IVD",
            col2: "Low individual & public-health risk (e.g., general lab reagents/instruments)",
            col3: "Auto-included with Manufacturer Declaration of Conformity",
          },
          {
            col1: "Class 2 IVD",
            col2: "Moderate individual / low public-health risk",
            col3: "Manufacturer Evidence + ARTG assessment & EP compliance",
          },
          {
            col1: "Class 3 IVD",
            col2: "High individual / moderate public-health risk (incl. many self-tests)",
            col3: "Expanded performance evidence & potential mandatory audit",
          },
          {
            col1: "Class 4 IVD",
            col2: "High public-health risk (e.g., blood/transmissible agent screening)",
            col3: "Highest scrutiny, preliminary review & annual reporting",
          },
        ],
        checklistHeading: "IVD Market Access Deliverables",
        checklistItems: [
          "Written Schedule 2A classification and intended-purpose risk memo",
          "Manufacturer Evidence and IVDR/overseas certificate eligibility review",
          "Analytical and clinical performance evidence gap matrix",
          "Comparator method and cut-off justification review",
          "Australian IVD labelling, IFU, and claim consistency audit",
          "Post-market vigilance, IRIS, and Class 4 annual reporting plan",
        ],
        faqs: [
          {
            q: "How does TGA determine an IVD's risk class?",
            a: "Under Schedule 2A, classification depends on the intended purpose of the assay and the potential risk to individual patient management and public health if the device produces an incorrect result.",
          },
          {
            q: "Are self-testing and point-of-care IVDs treated differently?",
            a: "Yes. Self-testing and near-patient/point-of-care assays trigger specific classification rules, usability expectations, and stricter performance and IFU clarity requirements.",
          },
          {
            q: "What additional ongoing obligation applies to Class 4 IVDs?",
            a: "Class 4 IVDs carry heightened scrutiny including mandatory annual post-market reporting workflows managed through the Australian Sponsor.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/australia/tga-medical-device-and-ivd-classification" },
          { label: "Testing Strategy & Lab Coordination", to: "/services/australia/tga-testing-strategy-and-laboratory-coordination-australia" },
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
          { label: "Post-Market Vigilance & MDIR", to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
        ],
      }}
    />
  );
}
