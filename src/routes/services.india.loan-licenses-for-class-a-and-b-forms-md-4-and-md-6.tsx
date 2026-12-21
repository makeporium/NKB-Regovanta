import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6";
const PAGE_DESC =
  "Obtain CDSCO MD-4 and MD-6 loan manufacturing licenses for Class A & B medical devices in India. End-to-end SLA application & facility audit support.";

const faqs = [
  {
    question: "What is the timeline for site auditing by Notified Bodies for Class A & B loan licences?",
    answer:
      "Under the Third Schedule of MDR 2017, the registered Notified Body conducts the QMS inspection of the host manufacturing premises within 90 days from the date of application.",
  },
  {
    question: "Can a manufacturer select its preferred Notified Body for the audit?",
    answer:
      "No. Under Rule 13 of MDR 2017, the accredited Notified Body is designated according to State Licensing Authority procedures to verify QMS conformance at the manufacturing site; applicants cannot hand-pick the auditor.",
  },
  {
    question: "If a Form MD-4 loan licence application is rejected, what is the appeal timeline?",
    answer:
      "An aggrieved applicant may file an appeal before the State Government within 45 days of receiving written rejection reasons, after which the appellate authority investigates and disposes of the matter within 60 days after hearing the appellant.",
  },
  {
    question: "What statutory fee applies to a Class A or B Form MD-4 Loan Licence?",
    answer:
      "Under the Second Schedule, the statutory SLA fee for Form MD-4 is INR 5,000 for the manufacturing site plus INR 500 for each distinct Class A or Class B medical device or IVD listed.",
  },
] as const;

export const Route = createFileRoute("/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6")({
  component: LoanClassABPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Class A & B Loan License India (MD-4/6) | NKB Regovanta" },
      { name: "description", content: "Obtain CDSCO MD-4 and MD-6 loan manufacturing licenses for Class A & B medical devices in India. End-to-end SLA application & facility audit support." },
      { property: "og:title", content: "Class A & B Loan License India (MD-4/6) | NKB Regovanta" },
      { property: "og:description", content: "Obtain CDSCO MD-4 and MD-6 loan manufacturing licenses for Class A & B medical devices in India. End-to-end SLA application & facility audit support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Class A & B Loan License India (MD-4/6) | NKB Regovanta" },
      { property: "twitter:description", content: "Obtain CDSCO MD-4 and MD-6 loan manufacturing licenses for Class A & B medical devices in India. End-to-end SLA application & facility audit support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO Loan License for Class A & B Devices (MD-4 & MD-6)",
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
                { "@type": "ListItem", position: 3, name: "Class A & B Loan (MD-4/6)", item: PAGE_URL },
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

function LoanClassABPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Contract Manufacturing Pathway (SLA)"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Class A & B Loan (MD-4/6)"
      title="Loan Licence to Manufacture Class A & B Medical Devices & IVDs (Form MD-4 & MD-6)"
      subtitle="Scale production rapidly without heavy facility CAPEX by licensing your Class A or Class B medical devices and diagnostic kits at an already approved MDR 2017 Indian plant via Form MD-4 and Form MD-6."
      timeline="2 to 5 Months"
      validity="Perpetual (5-Year Retention)"
      govtFeeSummary="INR 5,000 Site + INR 500/Device"
      authoritySummary="State Licensing Authority (SLA)"
      overviewTitle="Form MD-4 & Form MD-6 Loan Licence Overview"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, any company intending to manufacture Class A or Class B medical devices (including low-to-moderate risk In-Vitro Diagnostics) using the spare capacity and infrastructure of another licensed Indian manufacturer must obtain a Loan Manufacturing Licence.",
        "The applicant submits Form MD-4 online via CDSCO's SUGAM portal to the concerned State Licensing Authority (SLA). Following technical verification and Notified Body facility confirmation, the SLA grants the legal loan manufacturing authorization in Form MD-6.",
      ]}
      whoCanApply="Any Indian legal entity, startup, or marketing brand entering into a compliant contract-manufacturing agreement with a domestic facility already licensed under MDR 2017 for equivalent or higher-class devices."
      comparisonCards={[
        {
          title: "Form MD-4: Online Application",
          description:
            "Submitted on CDSCO SUGAM attaching loanee-licensor agreements, host licence proof, Plant & Device Master Files, and validation records.",
        },
        {
          title: "Form MD-6: Granted Loan Licence",
          description:
            "Legal State FDA authorization permitting commercial sale and distribution of Class A or Class B devices manufactured at the approved loaned site.",
        },
      ]}
      flowchartTitle="Form MD-4 to Form MD-6 Loan Licence Flowchart"
      flowchartAriaLabel="Five-stage Form MD-4 to Form MD-6 loan manufacturing flowchart from SUGAM registration and contract drafting through checklist upload, fee payment, and SLA Form MD-6 approval"
      flowchartSteps={[
        { step: "STEP 01", title: "Host Plant & SUGAM", subtitle: "Verify Host MD-5/9 & Sign Up" },
        { step: "STEP 02", title: "Draft Form MD-4 & Pact", subtitle: "Loanee-Licensor Consent Files" },
        { step: "STEP 03", title: "Upload MD-4 Checklist", subtitle: "PMF, DMF, ISO & MD-13 Data" },
        { step: "STEP 04", title: "Fee & Portal Submit", subtitle: "INR 5,000 + INR 500/Device" },
        { step: "STEP 05", title: "Form MD-6 Granted", subtitle: "SLA Scrutiny & Audit Clearance", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Complete Applicant SUGAM Registration & Site Consent",
          description:
            "Verify your corporate SUGAM portal credentials and execute formal loan-manufacturing consent and quality technical agreements with the primary licensed plant.",
        },
        {
          title: "Step 2: Draft Form MD-4 Application & Device Technical Dossier",
          description:
            "Prepare Device Master File (DMF), intended use, specimen labels/IFU, verification & validation reports, and reference the host site's valid Plant Master File (PMF).",
        },
        {
          title: "Step 3: Upload Complete Form MD-4 Checklist",
          description:
            "Upload site ownership/tenancy consent, Test Licence (Form MD-13), ISO 13485 QMS certificates, firm constitution details, and technical undertakings.",
        },
        {
          title: "Step 4: Process Statutory Fee & Submit to SLA",
          description:
            "Deposit INR 5,000 site fee plus INR 500 per distinct device/IVD and submit Form MD-4 to the State Licensing Authority.",
        },
        {
          title: "Step 5: Notified Body Verification & Form MD-6 Grant",
          description:
            "Coordinate any required Notified Body inspection or SLA clarification until Form MD-6 is issued.",
        },
      ]}
      feeBreakdown={[
        "Single Site Loan Licence Application (Class A or Class B): INR 5,000",
        "Each Distinct Class A or Class B Device / IVD Kit: INR 500",
      ]}
      validityNote="A Form MD-6 Loan Licence remains valid in perpetuity subject to timely deposit of Second Schedule retention fees prior to completion of every 5 years from issue date (and remaining linked to an active host plant licence)."
      importantDocuments={[
        "Signed Loanee-Licensor Agreement & Consent",
        "Host Facility Valid MDR Licence Copy",
        "Establishment Ownership / Tenancy Proof",
        "Test Licence (Form MD-13) & Validation Data",
        "ISO 13485 Quality Management System Certificate",
        "Plant Master File (PMF) - Host Premises",
        "Device Master File (DMF) per Product",
        "Device Specimen Labels & IFU",
      ]}
      essentialTips={[
        "Verify the host manufacturer holds an active MDR 2017 licence for an equivalent or higher risk class before executing commercial contracts.",
        "Acquire a Form MD-13 Test Licence and generate product verification & validation reports prior to submitting Form MD-4.",
        "If the SLA flags deficiencies during document scrutiny, formal written rejection/query reasons are issued within 45 days of application.",
      ]}
      expertAdvice={[
        "Clearly demarcate quality responsibility, complaint handling, and post-market vigilance duties inside the Loanee-Licensor Technical Agreement.",
        "Match every label element (manufacturer name vs. loanee marketing authorization) cleanly to Rule 44 MDR 2017 marking rules.",
      ]}
      faqs={faqs}
      sidebarTitle="Launch Fast via Loan Licensing"
      sidebarIntro="Avoid heavy plant setup delays while keeping full regulatory compliance. NKB Regovanta structures airtight loanee-licensor agreements, compiles MD-4 files, and coordinates SLA/Notified Body clearances."
      sidebarBullets={[
        "Host site MDR licence & capacity compliance audit",
        "Loanee-Licensor Technical & Quality Agreements",
        "MDR 2017 Plant & Device Master File compilation",
        "End-to-end SLA query handling & Form MD-6 issuance",
      ]}
      relatedServices={[
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Standard Mfg Licence (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
        { label: "Loan Licence Class C & D (MD-8 / MD-10)", to: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
      ]}
    />
  );
}
