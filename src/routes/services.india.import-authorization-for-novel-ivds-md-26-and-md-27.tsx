import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "What distinguishes a Novel or New IVD under MDR 2017?",
    answer:
      "Any In-Vitro Diagnostic kit or analyzer without an approved similar predicate already registered in India (including kits introducing new biomarkers, detection chemistry, or modified intended clinical purpose) is treated as a New IVD requiring dedicated Central Licensing Authority authorization before commercial sale.",
  },
  {
    question: "What is the relationship between Form MD-24/25, Form MD-26/27, and Form MD-28/29 for New IVDs?",
    answer:
      "Under MDR 2017, new IVDs first establish diagnostic accuracy through Clinical Performance Evaluation (applied in Form MD-24, granted in Form MD-25) using sample batches (MD-16/17 or MD-12/13). Applicants then file the compiled evaluation report and Fourth Schedule Part IV evidence with CDSCO (Form MD-28/MD-29 for New IVDs / MD-26/MD-27 pathway) prior to commercial Form MD-15 / MD-9 licensing.",
  },
  {
    question: "Is Clinical Performance Evaluation in India waived if a New IVD holds CE marking or US FDA approval?",
    answer:
      "No. For Class B, C, and D New In-Vitro Diagnostic kits, foreign regulatory approvals (US FDA, EU IVDR, UK, Canada, Japan, Australia) do not waive Indian Clinical Performance Evaluation requirements.",
  },
  {
    question: "What substantial-equivalence parameters are reviewed in novel IVD submissions?",
    answer:
      "Whenever partial predicate comparison is presented alongside new claims, CDSCO evaluates intended use, assay design, target analytes, specimen matrix, cut-off sensitivity/specificity, chemical formulation, software logic, manufacturing controls, and labelling compliance.",
  },
] as const;

export const Route = createFileRoute("/services/india/import-authorization-for-novel-ivds-md-26-and-md-27")({
  component: NovelIVDsPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CDSCO Novel IVD Import Authorization | NKB Regovanta" },
      {
        name: "description",
        content:
          "Obtain CDSCO MD-26 & MD-27 import authorization for novel IVD diagnostics in India. Expert Committee liaison, clinical protocol review, and SUGAM support.",
      },
      { property: "og:title", content: "CDSCO Novel IVD Import Authorization | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Obtain CDSCO MD-26 & MD-27 import authorization for novel IVD diagnostics in India. Expert Committee liaison, clinical protocol review, and SUGAM support.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO Novel IVD Import Authorization | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Obtain CDSCO MD-26 & MD-27 import authorization for novel IVD diagnostics in India. Expert Committee liaison, clinical protocol review, and SUGAM support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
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
              name: "CDSCO Novel IVD Import Authorization (MD-26 & MD-27)",
              description:
                "CDSCO import authorization under Forms MD-26, MD-27, MD-28 and MD-29 for novel and first-in-India IVD diagnostics.",
              url: "https://www.nkbregovanta.com/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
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
                  name: "Novel IVD Authorization",
                  item: "https://www.nkbregovanta.com/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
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

function NovelIVDsPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="First-Time-in-India Diagnostic Kits"
      backLink={{ label: "Back to Diagnostic Kits Guide", to: "/india-regulatory-services/diagnostic-kit" }}
      breadcrumbLabel="Novel IVD Authorization"
      title="Import & Approval Authorization for Novel In-Vitro Diagnostics in India (MD-26/27 & MD-28/29)"
      subtitle="Navigate Central Licensing Authority clearance for first-in-India diagnostic assays lacking an approved Indian predicate through Clinical Performance Evaluation (MD-24/25), Fourth Schedule analytical dossiers, and SEC review."
      timeline="3 to 6 Months (Post-CPE)"
      validity="Gateway to MD-15 / MD-9 Licence"
      govtFeeSummary="Second Schedule Statutory Fee"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Novel / First-Time-in-India IVD Authorization Overview"
      overviewParagraphs={[
        "Under India's Medical Devices Rules, 2017, any novel In-Vitro Diagnostic (IVD) reagent, rapid test kit, or molecular analyzer that lacks a registered substantial-equivalence predicate in India cannot be cleared directly via standard commercial import or manufacturing forms.",
        "Overseas manufacturers (via an Indian Authorized Agent) and domestic innovators first validate human specimen accuracy under Form MD-24 / Form MD-25 Clinical Performance Evaluation and sample Test Licences (Form MD-16/17 or MD-12/13), then submit Part IV Fourth Schedule technical evidence, risk management files, and CPE reports to CDSCO (Form MD-28 / MD-29 & MD-26 / MD-27) before proceeding to Form MD-15 or MD-9 commercial licensing.",
      ]}
      whoCanApply="Overseas IVD manufacturers represented by a qualified Indian Authorized Agent holding Form 20B/21B Wholesale Licences (or MD-42), as well as Indian diagnostic innovators introducing new biomarkers or assay platforms."
      comparisonCards={[
        {
          title: "Importers of Novel IVDs",
          description:
            "Appoint an Indian Authorized Agent, import trial kits under Form MD-16/17, complete Indian Clinical Performance Evaluation (MD-24/25), and secure CLA clearance prior to Form MD-15.",
        },
        {
          title: "Domestic Innovators of Novel IVDs",
          description:
            "Produce validation lots under Form MD-12/13, run Indian CPE studies under Form MD-24/25, and compile Fourth Schedule Part IV files prior to Form MD-9 commercial licensing.",
        },
      ]}
      flowchartTitle="Novel IVD Regulatory Clearance Flowchart"
      flowchartAriaLabel="Six-stage novel IVD approval flowchart covering predicate gap assessment, MD-16/17 test import, MD-24/25 Clinical Performance Evaluation, Fourth Schedule dossier submission, CDSCO SEC evaluation, and novel IVD authorization leading to Form MD-15"
      flowchartSteps={[
        { step: "STEP 01", title: "Predicate & Class Check", subtitle: "Verify First-in-India Status" },
        { step: "STEP 02", title: "Import Test Kits", subtitle: "Apply MD-16 -> Grant MD-17" },
        { step: "STEP 03", title: "Indian CPE Study", subtitle: "MD-24/25 Specimen Validation" },
        { step: "STEP 04", title: "Part IV Technical File", subtitle: "Analytical, ISO 14971 & CPE" },
        { step: "STEP 05", title: "CDSCO & SEC Appraisal", subtitle: "Novel IVD Clearance Issued" },
        { step: "STEP 06", title: "Commercial Licence", subtitle: "Proceed to Form MD-15 / MD-9", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Confirm Predicate Absence & Diagnostic Risk Classification",
          description:
            "Assess intended analyte, technology, and MDR 2017 Second/First Schedule classification to confirm whether a registered predicate kit exists in India.",
        },
        {
          title: "Step 2: Secure Clinical Performance Evaluation & Test Batch Permits",
          description:
            "Obtain Form MD-17 (imports) or Form MD-13 (manufacturers) for sample kits and complete human specimen Clinical Performance Evaluation under Form MD-24 / Form MD-25.",
        },
        {
          title: "Step 3: Compile Fourth Schedule Part IV Analytical & Clinical Dossier",
          description:
            "Assemble sensitivity, specificity, repeatability, reproducibility, linearity, cross-reactivity, ISO 14971 risk management, ISO 13485 QMS, and Free Sale Certificate proofs.",
        },
        {
          title: "Step 4: Submit Novel IVD Application & Coordinate SEC Queries",
          description:
            "File electronically via SUGAM through an Authorized Agent (for imports), present technical data before Subject Expert Committees where scheduled, and obtain novel authorization ahead of commercial MD-15 / MD-9 licensing.",
        },
      ]}
      feeBreakdown={[
        "Clinical Performance Evaluation Permission (Form MD-24): INR 25,000",
        "Sample Import Test Licence (Form MD-16): USD 100 per distinct IVD kit",
        "Applicable Second Schedule Novel IVD / Commercial MD-14 Fees upon submission",
      ]}
      validityNote="Novel IVD clearance establishes official predicate recognition in India so commercial import (Form MD-15) or manufacturing (Form MD-9) licences can be issued and maintained indefinitely on 5-year retention cycles."
      importantDocuments={[
        "Predicate Gap & Substantial Equivalence Justification",
        "Clinical Performance Evaluation Report (MD-25)",
        "Analytical Sensitivity, Specificity & Stability Data",
        "Device Master File & ISO 14971 Risk Management File",
        "ISO 13485 Certificate & Overseas FSC (Imports)",
        "Approved Indian Labels & Instructions for Use (IFU)",
      ]}
      essentialTips={[
        "Plan Indian Clinical Performance Evaluation timelines early, as foreign CE or FDA clearances do not exempt Class B, C, or D New IVDs from local CPE.",
        "Ensure analytical sensitivity, specificity, linearity, and stability claims in your DMF match your CPE study report and product insert verbatim.",
        "Appoint an independent Indian Authorized Agent holding Form 20B/21B Wholesale Licences before submitting import-route novel IVD applications.",
      ]}
      expertAdvice={[
        "Structure Fourth Schedule Part IV comparative tables clearly when only incremental assay improvements differentiate your kit from existing diagnostics.",
        "Synchronize Form MD-17 test-sample schedules with Ethics Committee and listed-lab specimen timelines to shorten overall launch duration.",
      ]}
      faqs={faqs}
      sidebarTitle="Launch Breakthrough IVDs in India"
      sidebarIntro="Novel diagnostics face rigorous scientific scrutiny across both analytical bench validation and Indian Clinical Performance Evaluation. NKB Regovanta coordinates the full multi-stage clearance cleanly."
      sidebarBullets={[
        "Predicate-gap & MDR IVD classification strategy",
        "Form MD-16/17 sample import & Form MD-24/25 CPE oversight",
        "Analytical sensitivity/specificity & ISO 14971 gap audits",
        "SEC presentation support through commercial MD-15 launch",
      ]}
      relatedServices={[
        { label: "Diagnostic Kits (IVD) Hub", to: "/india-regulatory-services/diagnostic-kit" },
        { label: "IVD Clinical Performance Eval (MD-24/25)", to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
        { label: "Test Licence to Import (MD-16 / MD-17)", to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17" },
        { label: "Authorized Agent in India", to: "/services/india/authorized-agent-in-india" },
        { label: "Import Licence MD-14 & MD-15", to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15" },
      ]}
    />
  );
}
