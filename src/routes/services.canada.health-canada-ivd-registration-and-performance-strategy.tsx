import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-ivd-registration-and-performance-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada IVD Registration & Performance Strategy | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada In Vitro Diagnostic (IVD) licensing under SOR/98-282: Class I-IV classification, analytical & clinical performance evidence, assay validation, and bilingual labelling.",
      },
      {
        property: "og:title",
        content: "Health Canada IVD Registration & Performance Strategy | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Health Canada IVD licensing under SOR/98-282 covering Class I-IV classification, analytical/clinical evidence, and bilingual labelling.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-ivd-registration-and-performance-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Health Canada IVD Registration & Performance Strategy | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Health Canada IVD licensing under SOR/98-282 covering Class I-IV classification, analytical/clinical evidence, and bilingual labelling.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-ivd-registration-and-performance-strategy",
      },
    ],
  }),
  component: CanadaIvdPage,
});

function CanadaIvdPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Health Canada IVD Licensing",
        h1: "Health Canada IVD Registration & Performance Strategy",
        heroSummary:
          "In Vitro Diagnostic Devices (IVDDs) in Canada face specialized risk classification rules under SOR/98-282 Schedule 1 Part 2, rigorous analytical and clinical performance evidence expectations, and strict bilingual EN/FR labelling. NKB Regovanta builds audit-ready IVD dossiers for Class I through Class IV diagnostics.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada IVD Registration and Performance Evidence Strategy",
        ctaLabel: "Discuss Your IVD Strategy",
        overviewHeading: "How Health Canada Regulates In Vitro Diagnostics (IVDs)",
        overviewParagraphs: [
          "Under Canada's Medical Devices Regulations (SOR/98-282), In Vitro Diagnostic Devices (IVDDs) - including reagents, instruments, calibrators, controls, and diagnostic test kits - are classified using rules specific to analyte risk, public health impact, user context (laboratory, near-patient / point-of-care, or self-testing), and the consequences of a false positive or false negative result.",
          "Class I IVDs sold directly generally require a Medical Device Establishment Licence (MDEL), while Class II, III, and IV IVDs require a Medical Device Licence (MDL) backed by a valid MDSAP certificate and progressively deeper scientific, analytical, and clinical performance evidence.",
        ],
        highlightTitle: "Core IVD Regulatory Drivers",
        highlightPoints: [
          "Schedule 1 Part 2 classification based on clinical & public health risk",
          "Near-patient (PoC) and self-testing claims trigger heightened scrutiny",
          "Donor/transfusion screening and serious infectious diseases sit in Class IV",
          "Full bilingual English and French labelling & IFU compliance required",
        ],
        pillarsHeading: "End-to-End Canadian IVD Services",
        pillarsSubheading:
          "From initial rule-based classification to analytical validation, MDL submission, and bilingual artwork.",
        pillars: [
          {
            title: "IVD Classification & Pathway Assessment",
            desc: "Apply SOR/98-282 Schedule 1 Part 2 rules to confirm Class I, II, III, or IV status and define the exact MDL/MDEL and MDSAP licensing route.",
          },
          {
            title: "Analytical Performance Strategy",
            desc: "Structure sensitivity, specificity, precision, repeatability, reproducibility, LoD/LoB/LoQ, linearity, cross-reactivity, and interfering substance studies.",
          },
          {
            title: "Clinical Performance & Evidence",
            desc: "Compile diagnostic accuracy studies, comparator method justification, specimen matrix coverage, and clinical utility evidence aligned with intended use.",
          },
          {
            title: "Stability & Specimen Validation",
            desc: "Review real-time, accelerated, open-vial, in-use, and transport stability protocols alongside sample handling and storage claims.",
          },
          {
            title: "Software & Analyzer Integration",
            desc: "Coordinate IEC 62304 software lifecycle, cybersecurity, and instrument-reagent system documentation for automated diagnostic platforms.",
          },
          {
            title: "Bilingual EN/FR IVD Labelling",
            desc: "Verify reagents, calibrators, outer kits, ISO 15223-1 symbols, assay limitations, and Instructions for Use satisfy Canadian English and French rules.",
          },
        ],
        tableHeading: "Health Canada IVD Risk Classes (SOR/98-282 Schedule 1 Part 2)",
        tableHeaders: ["IVD Class", "Typical Risk Profile & Examples", "Licensing & QMS Route"],
        tableRows: [
          {
            col1: "Class I",
            col2: "Low individual & public health risk (general lab reagents, specimen receptacles)",
            col3: "MDEL (if selling directly / importing)",
          },
          {
            col1: "Class II",
            col2: "Moderate individual risk, low public health risk (most clinical chemistry & routine assays)",
            col3: "MDL + MDSAP Certificate",
          },
          {
            col1: "Class III",
            col2: "High individual or moderate public health risk (cancer screening, STIs, self-test kits)",
            col3: "MDL + MDSAP + Detailed Evidence",
          },
          {
            col1: "Class IV",
            col2: "High individual & public health risk (blood donor screening, HIV, Hepatitis B/C)",
            col3: "MDL + MDSAP + Full Clinical/Analytical Review",
          },
        ],
        checklistHeading: "IVD Dossier & Evidence Checklist",
        checklistItems: [
          "Written Schedule 1 Part 2 classification rationale covering analyte & user context",
          "Device description, kit configuration, calibrators, controls, and intended use",
          "Valid MDSAP certificate matching the legal manufacturer and sites (Class II-IV)",
          "Analytical performance summaries (accuracy, precision, LoD, interferences)",
          "Clinical performance evidence and specimen validation reports (Class III-IV)",
          "Real-time/in-use stability and transport validation data",
          "English and French bilingual labels, IFU, symbols, and assay limitations",
        ],
        faqs: [
          {
            q: "Can existing EU IVDR or US FDA IVD data be leveraged for Health Canada?",
            a: "Yes. Analytical and clinical performance datasets can often be leveraged effectively, provided they align with your Canadian intended use, user environment, and SOR/98-282 classification.",
          },
          {
            q: "Do near-patient or self-testing IVDs have extra requirements?",
            a: "Yes. Point-of-care and self-testing devices require usability and lay-user study evidence demonstrating safe, accurate performance outside a central laboratory.",
          },
          {
            q: "Is bilingual English and French labelling mandatory for professional-use IVDs?",
            a: "Canadian labelling rules require compliant bilingual presentation on consumer/self-test devices and specific statutory elements across medical device and IVD supply chains; verifying exact requirements per product class prevents screening holds.",
          },
        ],
        relatedLinks: [
          {
            label: "Health Canada Device Classification",
            to: "/services/canada/health-canada-medical-device-and-ivd-classification",
          },
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "Bilingual EN/FR Labelling",
            to: "/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
          },
          {
            label: "MDSAP Canada Readiness",
            to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
          },
        ],
      }}
    />
  );
}
