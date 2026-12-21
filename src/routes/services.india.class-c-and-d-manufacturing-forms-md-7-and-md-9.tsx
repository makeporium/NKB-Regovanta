import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9";
const PAGE_DESC =
  "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support.";

const faqs = [
  {
    question: "When does CDSCO inspect a Class C or Class D manufacturing site, and when is Form MD-9 granted?",
    answer:
      "Under MDR 2017 timelines, the Central Licensing Authority (CDSCO) conducts the manufacturing site inspection within 60 days from Form MD-7 submission. Once satisfied with inspection findings and dossier compliance, CDSCO may grant Form MD-9 within 45 days of receiving the inspection report.",
  },
  {
    question: "How many officers form the statutory inspection team under MDR 2017?",
    answer:
      "MDR 2017 prescribes an inspection team comprising at least two Medical Device Officers (including one senior Medical Device Officer), accompanied where needed by a technical expert or Notified Body representative.",
  },
  {
    question: "Is a signed Fifth Schedule undertaking mandatory for Class C and D applications?",
    answer:
      "Yes. Under the Fourth Schedule, every applicant filing Form MD-7 for Class C or Class D devices must upload a signed undertaking confirming that the manufacturing plant adheres strictly to Fifth Schedule Quality Management System mandates.",
  },
  {
    question: "Are Bureau of Indian Standards (BIS) benchmarks mandatory even if we hold ISO/IEC certifications?",
    answer:
      "Yes. Devices must first comply with applicable BIS standards established under the BIS Act, 1985. Only where no BIS standard has been notified can manufacturers rely on ISO, IEC, pharmacopoeial, or validated manufacturer standards.",
  },
  {
    question: "How are grandfathered or previously marketed devices regulated once notified?",
    answer:
      "Once a product category is notified under Section 3(b)(iv) of the Drugs and Cosmetics Act, 1940, manufacturers must transition completely into MDR 2017 licensing under Form MD-7 / Form MD-9.",
  },
  {
    question: "Can local clinical evaluation be waived for previously marketed devices notified later?",
    answer:
      "Waiver requests are evaluated individually on a case-to-case basis based on intended use and available safety and effectiveness evidence, often with consultation before the Subject Expert Committee (SEC).",
  },
  {
    question: "What is the statutory government fee and validity for Form MD-7 / MD-9?",
    answer:
      "CDSCO charges INR 50,000 per manufacturing site plus INR 1,000 per distinct Class C or D device/IVD. Once granted, Form MD-9 remains valid perpetually provided retention fees are paid every 5 years.",
  },
] as const;

export const Route = createFileRoute("/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9")({
  component: MfgClassCDPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { name: "description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { property: "og:title", content: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Class C & D Medical Device Manufacturing License (MD-7 & MD-9)",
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
                { "@type": "ListItem", position: 3, name: "Class C & D Mfg (MD-7/9)", item: PAGE_URL },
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

function MfgClassCDPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Central Licensing Authority (CDSCO)"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Class C & D Mfg (MD-7/9)"
      title="Permission to Manufacture Class C & D Medical Devices & IVDs (Form MD-7 & MD-9)"
      subtitle="Navigate stringent Central Licensing Authority (CDSCO) approvals for moderate-high and high-risk Class C and Class D medical devices and IVD kits with Fourth/Fifth Schedule technical files and joint inspection readiness."
      timeline="3 to 6 Months"
      validity="Perpetual (5-Year Retention)"
      govtFeeSummary="INR 50,000 Site + INR 1,000/Device"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Class C & D Manufacturing Licence Overview (MD-7 & MD-9)"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, manufacturing moderate-high risk (Class C) and high-risk (Class D) medical devices or critical In-Vitro Diagnostic kits for commercial distribution requires direct authorization from India's Central Licensing Authority (CDSCO).",
        "Manufacturers apply electronically via Form MD-7 on the online SUGAM portal accompanied by Fourth Schedule Plant and Device Master Files, Fifth Schedule QMS systems, valid Test Licence validation data, and (for IVDs) CDSCO-listed laboratory performance evaluation reports. Following technical appraisal and physical site inspection by CDSCO Medical Device Officers or experts, CDSCO issues Form MD-9.",
      ]}
      whoCanApply="Indian manufacturers operating cleanroom or compliant medical manufacturing premises equipped to satisfy Fifth Schedule QMS and ISO 13485 standards for Class C or Class D devices and diagnostic kits."
      comparisonCards={[
        {
          title: "Class C: Moderate-High Risk",
          description: "Devices and critical diagnostics subject to direct Central Licensing Authority review and plant audit.",
          bullets: [
            "Medical Devices: Blood bags, IV catheters, disposable perfusion sets, ablation devices",
            "IVDs: Cancer markers, infectious disease panels, specialized clinical assays",
          ],
        },
        {
          title: "Class D: High Risk",
          description: "Life-sustaining implants and critical blood-screening diagnostics under maximum CDSCO scrutiny.",
          bullets: [
            "Medical Devices: Heart valves, aneurysm clips, cortical electrodes, spine implants",
            "IVDs: HIV, Hepatitis B/C blood-screening kits, companion diagnostics",
          ],
        },
      ]}
      flowchartTitle="Form MD-7 to Form MD-9 Manufacturing Flowchart"
      flowchartAriaLabel="Six-stage Form MD-7 to Form MD-9 manufacturing approval flowchart covering MD-13 test batch generation, dossier preparation, SUGAM Form MD-7 filing, technical scrutiny, CDSCO joint site inspection, and Form MD-9 issuance"
      flowchartSteps={[
        { step: "STEP 01", title: "MD-13 & Validation", subtitle: "Test Batch QC & IVD Lab Eval" },
        { step: "STEP 02", title: "Assemble Master Files", subtitle: "PMF (40+ Docs), DMF & 5th Sch QMS" },
        { step: "STEP 03", title: "Submit Form MD-7", subtitle: "SUGAM Filing & Statutory Fees" },
        { step: "STEP 04", title: "CLA & Expert Review", subtitle: "Technical & Risk Scrutiny" },
        { step: "STEP 05", title: "CDSCO Site Audit", subtitle: "MDO / Notified Body Inspection" },
        { step: "STEP 06", title: "Form MD-9 Granted", subtitle: "Central Licence Issued", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Obtain Form MD-13 Test Licence & Generate Validation Data",
          description:
            "Produce trial lots under Form MD-13 to generate quality control reports and, for IVDs, conduct performance evaluation studies at a CDSCO-listed laboratory.",
        },
        {
          title: "Step 2: Compile Plant Master File (PMF), DMF & Fifth Schedule QMS",
          description:
            "Prepare MDR 2017 Fourth Schedule technical files, notarized quality certificate copies, firm constitution records, tenancy/ownership deeds, and signed Fifth Schedule undertakings.",
        },
        {
          title: "Step 3: Submit Form MD-7 Online on SUGAM With Statutory Fee",
          description:
            "File Form MD-7 addressed to the Central Licensing Authority (CDSCO) on the online Medical Device portal alongside INR 50,000 site fee and INR 1,000 per distinct device/IVD.",
        },
        {
          title: "Step 4: Facilitate CDSCO Technical Appraisal & Facility Inspection",
          description:
            "Respond to CDSCO expert scrutiny and host Medical Device Officers / Notified Body auditors during on-site QMS and cleanroom verification.",
        },
        {
          title: "Step 5: Issuance of Manufacturing Licence in Form MD-9",
          description:
            "Upon satisfactory closure of inspection observations and technical review, CDSCO grants Form MD-9.",
        },
      ]}
      feeBreakdown={[
        "Single Site Manufacturing Licence (Class C or Class D): INR 50,000",
        "Each Distinct Class C or Class D Medical Device / IVD Kit: INR 1,000",
      ]}
      validityNote="A valid Form MD-9 licence does not expire automatically; it remains active permanently provided the Second Schedule retention fee for the site and each approved device is paid prior to completion of every 5 years from issue."
      importantDocuments={[
        "Cover Letter & Signed Fifth Schedule Undertaking",
        "Plant Master File (PMF) - MDR 2017 Format",
        "Device Master File (DMF) & Risk Analysis",
        "Fifth Schedule QMS & Notarized ISO 13485",
        "Valid Test Licence (Form MD-13) & QC Test Reports",
        "IVD Performance Evaluation Report (Listed Lab)",
        "Firm Constitution & Premise Ownership/Lease",
        "Device Specimen Labels & Instructions for Use",
      ]}
      essentialTips={[
        "Format your Device Master Files and Plant Master File strictly per MDR 2017 Fourth Schedule; non-standard templates trigger protracted queries.",
        "For Class C & D IVDs, conduct performance evaluations at CDSCO-listed laboratories prior to submission for quick technical clearance.",
        "Verify every physical premise room, HVAC/cleanroom log, and calibration certificate matches the Plant Master File prior to CDSCO inspection.",
      ]}
      expertAdvice={[
        "Ensure QC data submitted with Form MD-7 clearly traces back to batches manufactured under an active Form MD-13 Test Licence.",
        "Any unapproved alteration in submitted legal documents or test reports can lead to outright CLA rejection - maintain version-controlled QMS records.",
      ]}
      faqs={faqs}
      sidebarTitle="Audit-Ready Class C & D Filings"
      sidebarIntro="Because Class C and Class D devices face intense CDSCO technical review and direct Medical Device Officer site inspections, every gap in your DMF or QMS stalls launch timelines. NKB Regovanta prepares audit-ready filings."
      sidebarBullets={[
        "Mock MDO / Fifth Schedule cleanroom & QMS audits",
        "MDR 2017 Fourth Schedule PMF & DMF authoring",
        "Form MD-12/13 test batch & lab performance coordination",
        "CDSCO expert query resolution through Form MD-9 grant",
      ]}
      relatedServices={[
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Loan Licence Class C & D (MD-8 / MD-10)", to: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
        { label: "New Medical Device Approval (MD-26 / MD-27)", to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27" },
      ]}
    />
  );
}
