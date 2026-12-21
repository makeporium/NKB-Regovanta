import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25";
const PAGE_DESC =
  "CDSCO consulting for IVD Clinical Performance Evaluation under Forms MD-24 & MD-25 in India. Protocol review, ethics liaison, and approval support.";

const faqs = [
  {
    question: "What qualifies as a New In-Vitro Diagnostic (IVD) under MDR 2017?",
    answer:
      "A New IVD under sub-clause (A) of clause (zb) is any in-vitro diagnostic kit or reagent that has not yet been approved by the Central Licensing Authority for manufacture, import, or commercial sale in India and therefore requires performance validation on relevant analytes and parameters.",
  },
  {
    question: "Is Clinical Performance Evaluation mandatory for Class A New IVDs?",
    answer:
      "Typically no. Class A New IVDs usually do not require formal Clinical Performance Evaluation unless the Central Licensing Authority explicitly directs evaluation based on the device's intended purpose or risk.",
  },
  {
    question: "Does foreign regulatory approval (US FDA, EU CE, UK, Canada, Japan, Australia) waive CPE in India for Class B, C, or D New IVDs?",
    answer:
      "No. Unlike certain non-IVD medical device SEC pathways, Class B, C, and D New IVDs do not receive automatic exemption based on foreign approvals - Clinical Performance Evaluation must be completed in India.",
  },
  {
    question: "What minimum performance parameters are checked for Malaria, TB, Dengue, Cancer, HIV, or Syphilis kits?",
    answer:
      "Evaluations must verify minimum criteria including clinical sensitivity, clinical specificity, repeatability, reproducibility, accuracy, linearity, and variance in alignment with the manufacturer's product insert, IFU, and Certificate of Analysis (COA).",
  },
  {
    question: "Can CDSCO suspend or cancel a granted Form MD-25 CPE permission?",
    answer:
      "Yes. CDSCO may partially or completely suspend or cancel Form MD-25 permission if the manufacturer, importer, or trial site fails to adhere to any statutory conditions or ethical safeguards.",
  },
] as const;

export const Route = createFileRoute("/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25")({
  component: IVDClinicalPerformancePage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CDSCO IVD Clinical Performance (MD-24/25) | NKB Regovanta" },
      { name: "description", content: "CDSCO consulting for IVD Clinical Performance Evaluation under Forms MD-24 & MD-25 in India. Protocol review, ethics liaison, and approval support." },
      { property: "og:title", content: "CDSCO IVD Clinical Performance (MD-24/25) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO consulting for IVD Clinical Performance Evaluation under Forms MD-24 & MD-25 in India. Protocol review, ethics liaison, and approval support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO IVD Clinical Performance (MD-24/25) | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO consulting for IVD Clinical Performance Evaluation under Forms MD-24 & MD-25 in India. Protocol review, ethics liaison, and approval support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO IVD Clinical Performance Evaluation",
              description: PAGE_DESC,
              url: PAGE_URL,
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
                { "@type": "ListItem", position: 3, name: "IVD Performance Eval (MD-24/25)", item: PAGE_URL },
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

function IVDClinicalPerformancePage() {
  return (
    <IndiaServiceDetailView
      eyebrow="New In-Vitro Diagnostics Approval"
      backLink={{ label: "Back to IVD Manufacturers Guide", to: "/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer" }}
      breadcrumbLabel="IVD CPE (MD-24/25)"
      title="Permission to Conduct Clinical Performance Evaluation of New IVDs (Form MD-24 & MD-25)"
      subtitle="Obtain Central Licensing Authority (CDSCO) authorization to evaluate diagnostic sensitivity, specificity, and clinical accuracy on human specimens prior to launching new In-Vitro Diagnostic kits in India."
      timeline="1 to 2 Months"
      validity="Study Authorization (Initiate Within 1 Yr)"
      govtFeeSummary="INR 25,000"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="IVD Clinical Performance Evaluation Overview (MD-24 & MD-25)"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, domestic manufacturers and importers intending to introduce a new In-Vitro Diagnostic (IVD) kit without a similar predicate in India must validate clinical sensitivity, specificity, and safety on human specimens through a Clinical Performance Evaluation (CPE).",
        "Applicants apply online via Form MD-24 to the Central Licensing Authority (CDSCO) through the SUGAM Medical Device portal. Following technical review of analytical bench data, Ethics Committee clearances, and the Performance Evaluation Plan (PEP), CDSCO grants evaluation permission in Form MD-25 within 1 to 2 months.",
      ]}
      whoCanApply="Any domestic IVD manufacturer, foreign diagnostic company (through its Indian Authorized Agent), or authorized CRO intending to evaluate a new IVD assay or diagnostic kit across Indian clinical testing laboratories."
      comparisonCards={[
        {
          title: "Form MD-24: CPE Application",
          description:
            "Electronic application submitted to CDSCO containing Performance Evaluation Plan, Ethics Committee approval, investigator undertakings, and analytical verification data.",
        },
        {
          title: "Form MD-25: Granted CPE Permission",
          description:
            "Central Licensing Authority authorization permitting multi-center or single-center specimen performance testing under MDR 2017 safeguards.",
        },
      ]}
      flowchartTitle="Form MD-24 to Form MD-25 CPE Flowchart"
      flowchartAriaLabel="Five-stage Form MD-24 to Form MD-25 IVD clinical performance evaluation flowchart covering analytical verification, protocol and Ethics Committee approval, Form MD-24 SUGAM filing, CDSCO review, and Form MD-25 grant"
      flowchartSteps={[
        { step: "STEP 01", title: "Analytical Verification", subtitle: "Sensitivity, Specificity & Stability" },
        { step: "STEP 02", title: "PEP & Ethics Approval", subtitle: "Plan, CRF & Registered EC Letter" },
        { step: "STEP 03", title: "File Form MD-24", subtitle: "SUGAM Upload & INR 25,000 Fee" },
        { step: "STEP 04", title: "CDSCO Technical Review", subtitle: "Protocol Appraisal (1-2 Months)" },
        { step: "STEP 05", title: "Form MD-25 Granted", subtitle: "Conduct Specimen Evaluation", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Generate In-House Analytical Performance Data & Draft PEP",
          description:
            "Compile sensitivity, specificity, stability, reproducibility, and repeatability data alongside a complete Performance Evaluation Plan (PEP) and Case Report Form (CRF).",
        },
        {
          title: "Step 2: Secure Registered Ethics Committee Approval & Investigator Undertakings",
          description:
            "Obtain written Ethics Committee approval and signed investigator undertakings from participating CDSCO-eligible clinical sites or laboratories.",
        },
        {
          title: "Step 3: Submit Form MD-24 With Fee on SUGAM Portal",
          description:
            "Address Form MD-24 to the Central Licensing Authority (CDSCO), upload product descriptions, labels, and analytical validation files, and pay INR 25,000.",
        },
        {
          title: "Step 4: CDSCO Scrutiny & Form MD-25 Issuance",
          description:
            "Resolve any protocol clarifications raised during the 1 to 2 month appraisal window to obtain Form MD-25 permission.",
        },
      ]}
      feeBreakdown={[
        "Clinical Performance Evaluation Permission Fee (Form MD-24): INR 25,000",
        "Accompanying Test Licence for study kits (Form MD-12 / MD-16): INR 500 per kit",
      ]}
      validityNote="Form MD-25 authorizes conduct of the approved IVD Clinical Performance Evaluation (with study commencement expected within 1 year under standard MDR terms), after which the compiled evaluation report supports New IVD licensing."
      importantDocuments={[
        "Signed Undertaking by Principal Investigators",
        "Ethics Committee Approval Letter",
        "Clinical Performance Evaluation Plan (PEP)",
        "In-House Sensitivity, Specificity & Stability Data",
        "Reproducibility & Repeatability Studies",
        "Complete Product Description, Labels & IFU",
        "Case Report Form (CRF) & Consent Forms",
      ]}
      essentialTips={[
        "Obtain signed undertakings from all qualified investigators before uploading Form MD-24 on SUGAM.",
        "Ensure in-house analytical data robustly documents sensitivity, specificity, reproducibility, repeatability, and reagent stability.",
        "Acquire a Form MD-13 (manufacture) or Form MD-17 (import) Test Licence beforehand for supplying evaluation batches to clinical sites.",
      ]}
      expertAdvice={[
        "Match specimen sample sizes and comparator assay selection in your PEP to current CDSCO expectations for that infectious or metabolic analyte.",
        "Track Ethics Committee registration validity and investigator CVs carefully to avoid administrative holds before technical review starts.",
      ]}
      faqs={faqs}
      sidebarTitle="Accelerate IVD CPE Approvals"
      sidebarIntro="Incomplete in-house stability logs or undersized clinical evaluation plans routinely delay MD-25 grants. NKB Regovanta prepares compliant MD-24 dossiers and coordinates Ethics Committee and CDSCO reviews cleanly."
      sidebarBullets={[
        "Performance Evaluation Plan (PEP) & CRF review",
        "Analytical validation dossier gap analysis",
        "Investigator undertaking & Ethics Committee coordination",
        "End-to-end SUGAM Form MD-24 filing through MD-25 grant",
      ]}
      relatedServices={[
        { label: "IVD Manufacturers Hub", to: "/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer" },
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "India ISO 13485 Assistance", to: "/services/india/iso-13485-certification-assistance" },
      ]}
    />
  );
}
