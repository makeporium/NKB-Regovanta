import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "Can an importer list multiple testing, evaluation, or training sites in one Form MD-16 application?",
    answer:
      "Yes. Applicants can declare multiple intended test, clinical investigation, evaluation, demonstration, or training premises inside a single Form MD-16 application on SUGAM.",
  },
  {
    question: "What is the statutory validity and typical CDSCO timeline for Form MD-17?",
    answer:
      "Once submitted with justified quantities and fees on SUGAM, CDSCO typically grants Form MD-17 within 30 working days, and the Test Licence remains valid for 3 years strictly for non-commercial use.",
  },
  {
    question: "Within how many days can an applicant appeal if CDSCO cancels a Test Licence?",
    answer:
      "Under MDR 2017, a licence holder aggrieved by a cancellation order may appeal before the Central Licensing Authority / Central Government within 45 days of cancellation.",
  },
  {
    question: "Which diagnostic/laboratory products are generally outside MDR 2017 regulation?",
    answer:
      "Items strictly outside MDR 2017 clinical scope typically include genuine Research Use Only (RUO) reagents, accreditation QC panels/materials, food/water/sterility industrial QC testing kits, general microbiological culture media, stains/indicators, and food/water testing reagents.",
  },
] as const;

export const Route = createFileRoute("/services/india/test-license-for-ivd-devices-forms-md-16-md-17")({
  component: IVDTestingPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CDSCO IVD Test License (MD-16/17) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Apply for CDSCO Forms MD-16 and MD-17 to import limited quantities of IVD medical devices for non-commercial testing, evaluation, or demonstration.",
      },
      { property: "og:title", content: "CDSCO IVD Test License (MD-16/17) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Apply for CDSCO Forms MD-16 and MD-17 to import limited quantities of IVD medical devices for non-commercial testing, evaluation, or demonstration.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO IVD Test License (MD-16/17) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Apply for CDSCO Forms MD-16 and MD-17 to import limited quantities of IVD medical devices for non-commercial testing, evaluation, or demonstration.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO IVD Test License (MD-16 & MD-17)",
              description:
                "Apply for CDSCO Forms MD-16 and MD-17 to import limited quantities of IVD and medical devices for non-commercial testing, evaluation, or demonstration in India.",
              url: "https://www.nkbregovanta.com/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
              provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
              areaServed: { "@type": "Country", name: "India" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com/" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "India CDSCO",
                  item: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Test Licence to Import (MD-16/17)",
                  item: "https://www.nkbregovanta.com/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
                },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
});

function IVDTestingPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="MDR 2017 Import for Evaluation & Training"
      backLink={{ label: "Back to Diagnostic Kits Guide", to: "/india-regulatory-services/diagnostic-kit" }}
      breadcrumbLabel="Import Test Licence (MD-16/17)"
      title="Test Licence to Import Medical Devices & In-Vitro Diagnostics in India (Form MD-16 & MD-17)"
      subtitle="Clear customs legally for small quantities of Class A, B, C, or D medical devices and In-Vitro Diagnostic kits intended strictly for testing, clinical performance evaluation, demonstration, or training via Form MD-16 and Form MD-17."
      timeline="30 Working Days"
      validity="3 Years from Issue"
      govtFeeSummary="USD 100 per Distinct Product"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Form MD-16 & Form MD-17 Import Test Licence Overview"
      overviewParagraphs={[
        "Before completing full Form MD-15 commercial import registration, importers, CROs, and OEM representatives frequently need sample units of foreign Class A, B, C, or D medical devices or In-Vitro Diagnostic (IVD) kits in India for laboratory verification, Clinical Performance Evaluation, clinical trials, trade demonstrations, or surgeon/technician training.",
        "Under the Medical Devices Rules, 2017, applicants file Form MD-16 electronically through CDSCO's SUGAM portal specifying exact quantities and end-use premises. Upon verification, the Central Licensing Authority (CDSCO) grants Form MD-17 valid for 3 years exclusively for non-commercial activities.",
      ]}
      whoCanApply="Any Indian entity, research institution, CRO, manufacturer, or Authorized Agent importing small quantities of regulated medical devices or IVDs into India solely for testing, evaluation, demonstration, or training."
      comparisonCards={[
        {
          title: "Form MD-16: Import Test Application",
          description:
            "Submitted on SUGAM declaring product description, materials of construction, exact import quantity, batch justification, and named evaluation/training sites.",
        },
        {
          title: "Form MD-17: Granted Import Test Licence",
          description:
            "Official 3-year CDSCO import permit enabling customs clearance of sample consignments while prohibiting any commercial sale or clinical revenue distribution.",
        },
      ]}
      flowchartTitle="Form MD-16 to Form MD-17 Import Test Licence Flowchart"
      flowchartAriaLabel="Five-stage Form MD-16 to Form MD-17 import test licence flowchart covering SUGAM onboarding, Form MD-16 quantity drafting, technical checklist upload, USD 100 fee payment, and 30-day Form MD-17 issuance"
      flowchartSteps={[
        { step: "STEP 01", title: "SUGAM Registration", subtitle: "Active Portal Profile Verified" },
        { step: "STEP 02", title: "Draft Form MD-16", subtitle: "Justify Qty & Named Sites" },
        { step: "STEP 03", title: "Upload Checklist", subtitle: "Specs, Labels, IFU & Protocol" },
        { step: "STEP 04", title: "Remit Govt Fee", subtitle: "USD 100 per Distinct Product" },
        { step: "STEP 05", title: "Form MD-17 Granted", subtitle: "3-Yr Non-Commercial Import", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Verify SUGAM Registration & Quantify Exact Sample Volumes",
          description:
            "Confirm your corporate SUGAM account is active and calculate exact batch breakdowns covering testing consumption versus retained control units.",
        },
        {
          title: "Step 2: Draft Form MD-16 & Named Testing Premises",
          description:
            "Complete Form MD-16 detailing every evaluation lab, hospital, or demonstration site and enclose the approved Clinical Performance Evaluation / trial protocol where applicable.",
        },
        {
          title: "Step 3: Upload Technical Brief, Labels, IFU & Non-Commercial Undertaking",
          description:
            "Upload product description, materials of construction, design labels, Instructions for Use (IFU), and signed binding non-commercial undertakings.",
        },
        {
          title: "Step 4: Pay USD 100 per Product & Track CDSCO Clearance",
          description:
            "Submit Form MD-16 with statutory fees on SUGAM to secure Form MD-17 typically within 30 working days.",
        },
      ]}
      feeBreakdown={[
        "Import Test Licence Fee (Form MD-16): USD 100 per distinct medical device or IVD kit",
        "Applies uniformly across Class A, Class B, Class C, and Class D evaluation imports",
      ]}
      validityNote="A granted Form MD-17 Import Test Licence remains valid for 3 years. Commercial distribution is strictly prohibited, and unused/consumed stocks must remain traceable through batch logs and consignment statements."
      importantDocuments={[
        "Product / IVD Description & Intended Use",
        "Materials of Construction & Design Specs",
        "Specimen Labels & Instructions for Use (IFU)",
        "Exact Batch Quantity & Retention Justification",
        "Testing Lab / Clinical Evaluation Protocol (if CPE/CI)",
        "Signed Non-Commercial Use Undertaking",
        "Named Premises / Site List for Evaluation or Training",
      ]}
      essentialTips={[
        "Justify exact import quantities clearly by providing batch details, units consumed in testing, and units retained.",
        "Explicitly declare the exact name and address of every laboratory, hospital, or venue where testing, demonstration, or training will take place.",
        "Enclose the finalized clinical investigation plan or IVD evaluation protocol whenever importing units for formal human specimen studies.",
      ]}
      expertAdvice={[
        "Maintain an auditable import register recording import dates, batch quantities, overseas manufacturer names, and disposition of every Form MD-17 unit.",
        "Ensure every imported sample consignment carries a formal non-commercial invoice/statement matching exact product names and Form MD-17 quantities.",
      ]}
      faqs={faqs}
      sidebarTitle="Clear Evaluation Samples Smoothly"
      sidebarIntro="Customs routinely detains medical device and IVD demo/evaluation kits when quantity justifications or SUGAM undertakings are incomplete. NKB Regovanta secures Form MD-17 approvals cleanly within 30 working days."
      sidebarBullets={[
        "Defensible unit-by-unit sample quantity justification",
        "Clinical Evaluation / test protocol checklist alignment",
        "End-to-end SUGAM Form MD-16 filing & fee coordination",
        "Seamless progression to MD-24/25 CPE or MD-14/15 import",
      ]}
      relatedServices={[
        { label: "MD Importers Hub (MD-14 / MD-15)", to: "/india-regulatory-services/medical-device-for-importer" },
        { label: "Diagnostic Kits (IVD) Hub", to: "/india-regulatory-services/diagnostic-kit" },
        { label: "Import Licence MD-14 & MD-15", to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15" },
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "IVD Clinical Performance Eval (MD-24/25)", to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
      ]}
    />
  );
}
