import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10";
const PAGE_DESC =
  "Obtain CDSCO MD-8 & MD-10 loan manufacturing licenses for Class C & D medical devices in India. End-to-end CLA application and facility audit support.";

const faqs = [
  {
    question: "What is CDSCO's schedule for inspecting Class C and D loan manufacturing premises?",
    answer:
      "Where an inspection is required for a Class C or Class D application, CDSCO schedules site verification within 60 days from Form MD-8 submission.",
  },
  {
    question: "Is a fresh site inspection mandatory if the host facility already manufactures the device?",
    answer:
      "No. Re-inspection of the loan manufacturing plant is generally not necessary if the primary host site is already authorized under an active MDR licence to manufacture that specific medical device or compatible category.",
  },
  {
    question: "Who comprises the statutory inspection team under MDR 2017?",
    answer:
      "Any required inspection is carried out by a team of at least two Medical Device Officers, potentially including a senior officer, domain expert, or accredited Notified Body.",
  },
  {
    question: "What are the statutory fees and validity terms for Form MD-8 / Form MD-10?",
    answer:
      "CDSCO charges INR 50,000 per site plus INR 1,000 per distinct Class C or D device/IVD. Granted Form MD-10 licences carry lifelong validity provided 5-year retention fees are paid timely.",
  },
] as const;

export const Route = createFileRoute("/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10")({
  component: LoanClassCDPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CDSCO Class C & D Loan Manufacturing | NKB Regovanta" },
      { name: "description", content: "Obtain CDSCO MD-8 & MD-10 loan manufacturing licenses for Class C & D medical devices in India. End-to-end CLA application and facility audit support." },
      { property: "og:title", content: "CDSCO Class C & D Loan Manufacturing | NKB Regovanta" },
      { property: "og:description", content: "Obtain CDSCO MD-8 & MD-10 loan manufacturing licenses for Class C & D medical devices in India. End-to-end CLA application and facility audit support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO Class C & D Loan Manufacturing | NKB Regovanta" },
      { name: "twitter:description", content: "Obtain CDSCO MD-8 & MD-10 loan manufacturing licenses for Class C & D medical devices in India. End-to-end CLA application and facility audit support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO Loan License for Class C & D Devices (MD-8 & MD-10)",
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
                { "@type": "ListItem", position: 3, name: "Class C & D Loan (MD-8/10)", item: PAGE_URL },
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

function LoanClassCDPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="High-Risk Contract Manufacturing (CLA)"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Class C & D Loan (MD-8/10)"
      title="Loan Licence to Manufacture Class C & D Medical Devices & IVDs (Form MD-8 & MD-10)"
      subtitle="Expand production of moderate-high and high-risk Class C and D medical devices or diagnostic kits using an approved third-party CDSCO-licensed plant under Form MD-8 and Form MD-10."
      timeline="4 to 5 Months"
      validity="Perpetual (5-Year Retention)"
      govtFeeSummary="INR 50,000 Site + INR 1,000/Device"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Form MD-8 & Form MD-10 Loan Licence Overview"
      overviewParagraphs={[
        "Manufacturing moderate-high (Class C) or high-risk (Class D) medical devices and critical In-Vitro Diagnostics demands specialized cleanrooms, validated sterilization lines, and Fifth Schedule QMS systems. Through a Loan Licence under MDR 2017, eligible firms can contract an existing CDSCO-licensed Indian facility to produce their devices legally.",
        "Applications are submitted electronically via Form MD-8 on CDSCO's online SUGAM portal to the Central Licensing Authority (CLA). Following technical evaluation and facility inspection verification, CDSCO issues the Loan Manufacturing Licence in Form MD-10 within approximately 4 to 5 months.",
      ]}
      whoCanApply="Indian medical device or diagnostic firms holding contractual consent from a host manufacturing plant already licensed by CDSCO for equivalent or higher-class Class C or Class D manufacturing."
      comparisonCards={[
        {
          title: "Form MD-8: Loan Application",
          description:
            "Online filing with the Central Licensing Authority detailing product master files, host plant consent, quality agreements, and test batch validation data.",
        },
        {
          title: "Form MD-10: Loan Licence",
          description:
            "CDSCO grant authorizing commercial manufacturing, labelling, and release of your Class C or Class D products from the host premises.",
        },
      ]}
      flowchartTitle="Form MD-8 to Form MD-10 Loan Licence Flowchart"
      flowchartAriaLabel="Five-stage Form MD-8 to Form MD-10 Class C and D loan manufacturing flowchart from SUGAM registration and MD-8 drafting through dossier upload, INR 50,000 fee submission, and CDSCO Form MD-10 grant"
      flowchartSteps={[
        { step: "STEP 01", title: "SUGAM & Host Audit", subtitle: "Verify Host MD-9 & Sign Up" },
        { step: "STEP 02", title: "Draft Form MD-8", subtitle: "Loanee-Licensor Agreement" },
        { step: "STEP 03", title: "Upload Checklist", subtitle: "PMF, DMF, ISO & MD-13 QC Data" },
        { step: "STEP 04", title: "Fee & Portal Submit", subtitle: "INR 50,000 + INR 1,000/Device" },
        { step: "STEP 05", title: "Form MD-10 Granted", subtitle: "CLA Review & Audit (4-5 Mos)", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Complete SUGAM Portal Registration",
          description:
            "Establish verified organizational SUGAM credentials and confirm the host plant holds an active Class C/D CDSCO licence.",
        },
        {
          title: "Step 2: Draft Form MD-8 in Prescribed Proforma",
          description:
            "Prepare Form MD-8 alongside notarized loanee-licensor consent agreements covering quality roles, batch release, and complaint handling.",
        },
        {
          title: "Step 3: Upload Mandatory Technical & Checklist Files",
          description:
            "Submit Plant Master File (PMF), Device Master File (DMF), ISO 13485 QMS files, Form MD-13 Test Licence validation reports, and specimen labels.",
        },
        {
          title: "Step 4: Remit Government Fees & Submit Online",
          description:
            "Pay INR 50,000 site fee plus INR 1,000 per distinct device/IVD and submit Form MD-8 electronically on SUGAM.",
        },
        {
          title: "Step 5: CLA Appraisal, Inspection Verification & Form MD-10 Grant",
          description:
            "Address CDSCO scrutiny and support any facility verification until issuance of Form MD-10.",
        },
      ]}
      feeBreakdown={[
        "Single Manufacturing Site Fee (Class C or Class D Loan): INR 50,000",
        "Each Distinct Class C or Class D Device / IVD Kit: INR 1,000",
      ]}
      validityNote="A granted Form MD-10 Loan Licence carries lifelong validity provided Second Schedule retention fees are paid before completion of every 5 years from issue date, unless suspended or cancelled by CDSCO."
      importantDocuments={[
        "Signed Loanee-Licensor Consent & Quality Pact",
        "Host Manufacturer's Valid Form MD-9 Copy",
        "Plant Master File (PMF) - Host Premises",
        "Device Master File (DMF) per Product",
        "Fifth Schedule QMS & ISO 13485 Records",
        "Valid Test Licence (MD-13) & QC Reports",
        "IVD Clinical Performance Report (if IVD)",
        "Constitution, Site Ownership & Label Files",
      ]}
      essentialTips={[
        "Ensure the host plant's QMS fully complies with the Fifth Schedule of MDR 2017 across cleanroom, sterilization, and batch testing controls.",
        "Align Device Master Files and Plant Master File formatting strictly to MDR 2017 appendices to prevent multi-month scrutiny stalls.",
        "Confirm all quality control data submitted with Form MD-8 was generated under a valid Test Licence (Form MD-13).",
      ]}
      expertAdvice={[
        "Define crystal-clear batch release, post-market surveillance (PMS), and field safety corrective action responsibilities in the host quality agreement.",
        "Check Rule 44 MDR 2017 label requirements so both legal manufacturer (loanee) and actual manufacturing address appear cleanly.",
      ]}
      faqs={faqs}
      sidebarTitle="Streamline Class C & D Loan Filings"
      sidebarIntro="Scrutiny for Class C and D loan licences is strict. Missing quality agreements or unaligned DMF files delay approval by months. NKB Regovanta manages agreements, technical files, and CLA coordination."
      sidebarBullets={[
        "Host plant Form MD-9 capacity & QMS gap verification",
        "Loanee-Licensor Technical & Quality Agreements",
        "MDR 2017 Plant & Device Master File preparation",
        "End-to-end SUGAM Form MD-8 submission & follow-up",
      ]}
      relatedServices={[
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Standard Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "Loan Licence Class A & B (MD-4 / MD-6)", to: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
      ]}
    />
  );
}
