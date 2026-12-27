import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK MDR 2002 Technical Documentation & Gap Assessment | NKB Regovanta" },
      {
        name: "description",
        content:
          "Build and audit UK MDR 2002 Technical Documentation for UKCA marking and MHRA inspections: Essential Requirements, ISO 14971 risk files, clinical evidence, and gap remediation.",
      },
      { property: "og:title", content: "UK MDR 2002 Technical Documentation & Gap Assessment | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Audit-ready Technical Files and gap remediation aligned with UK MDR 2002, designated standards, and MHRA expectations.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK MDR 2002 Technical Documentation & Gap Assessment | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Audit-ready Technical Files and gap remediation aligned with UK MDR 2002 and MHRA expectations.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
      },
    ],
  }),
  component: UkTechDocsPage,
});

function UkTechDocsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · UK MDR 2002 Dossiers",
        h1: "UK MDR Technical Documentation & Gap Assessment",
        heroSummary:
          "Whether preparing a UKCA submission for a UK Approved Body or ensuring your UK Responsible Person holds audit-ready records for MHRA inspection, NKB Regovanta compiles, adapts, and gap-assesses UK MDR 2002 Technical Documentation cleanly.",
        heroImage: ukHeroImg,
        heroImageAlt: "UK MDR 2002 Technical Documentation and Gap Assessment",
        ctaLabel: "Audit Your UK Technical File",
        overviewHeading: "Adapting Global Dossiers Efficiently for Great Britain",
        overviewParagraphs: [
          "Every device marketed in Great Britain must be supported by complete, accurate Technical Documentation proving conformity with UK MDR 2002 Essential Requirements, safety/performance standards, risk management, clinical/performance evidence, and labeling rules.",
          "Most global manufacturers already hold EU MDR/IVDR or US FDA files. Our specialists run focused gap assessments pinpointing exact UK-specific updates - UKCA Declarations of Conformity, UKRP labeling, designated standards, and PMS/vigilance references - so you avoid duplicating work.",
        ],
        highlightTitle: "Core Technical File Components",
        highlightPoints: [
          "Essential Requirements compliance checklist mapped to evidence",
          "Device description, drawings, manufacturing & material specs",
          "ISO 14971 risk file, biocompatibility & V&V test summaries",
          "Clinical / performance evaluation, UK labeling & PMS documentation",
        ],
        pillarsHeading: "Technical Documentation Services",
        pillarsSubheading:
          "Targeted gap closure and complete dossier authoring ready for Approved Body or MHRA review.",
        pillars: [
          {
            title: "EU-to-UK Dossier Gap Assessment",
            desc: "Compare existing EU MDR/IVDR or legacy MDD files directly against UK MDR 2002 requirements and highlight prioritized gaps.",
          },
          {
            title: "Essential Requirements Checklist",
            desc: "Build traceable compliance matrices linking every applicable requirement to designated standards and exact test report IDs.",
          },
          {
            title: "Risk & Biological Evaluation Sync",
            desc: "Align ISO 14971 hazard analyses and ISO 10993 biological evaluations cleanly with current device configurations and claims.",
          },
          {
            title: "Clinical & Performance Integration",
            desc: "Verify CERs or IVD PERs support UK intended purpose claims and connect directly with post-market surveillance outputs.",
          },
          {
            title: "DoC & UK Labeling Verification",
            desc: "Draft UKCA Declarations of Conformity and confirm UKRP details, conformity marks, and English-language IFUs align completely.",
          },
          {
            title: "UKRP Access & Record Packaging",
            desc: "Organize indexed, searchable digital dossiers ready for instant retrieval whenever the MHRA requests inspection.",
          },
        ],
        checklistHeading: "UK Technical File Readiness Checklist",
        checklistItems: [
          "Complete device description, SKU variants & intended purpose statement",
          "UK MDR 2002 Essential Requirements checklist with evidence links",
          "Signed UKCA Declaration of Conformity (where applicable)",
          "ISO 14971 risk file & accredited V&V / sterilization / shelf-life reports",
          "Clinical Evaluation (CER) or IVD Performance Evaluation (PER)",
          "Approved UK labeling, IFU, UKRP details & PMS documentation",
        ],
        faqs: [
          {
            q: "How long must UK Technical Documentation be retained?",
            a: "Manufacturers must retain technical documentation and Declarations of Conformity for at least 5 years after the last device is manufactured (and at least 15 years for implantable devices; 10 years is best practice aligning with EU rules).",
          },
          {
            q: "Can our UKRP request copies of our Technical File?",
            a: "Yes. Under Regulation 40, the UK Responsible Person must verify that Technical Documentation exists and be able to provide it to MHRA immediately upon request.",
          },
          {
            q: "Can an EU MDR Technical File be used directly in Great Britain?",
            a: "Underlying scientific and test evidence is widely reusable, but regulatory references, Declarations of Conformity, UKRP labeling, and UK vigilance procedures must be updated.",
          },
        ],
        relatedLinks: [
          { label: "UK Approved Body Readiness", to: "/services/uk/uk-approved-body-and-conformity-assessment-readiness" },
          { label: "UK Regulatory & Clinical Writing", to: "/services/uk/uk-regulatory-and-clinical-writing-services" },
          { label: "UKCA Labeling & Artwork", to: "/services/uk/ukca-labeling-and-artwork-compliance" },
          { label: "UK Responsible Person (UKRP)", to: "/services/uk/uk-responsible-person-ukrp-services" },
        ],
      }}
    />
  );
}
