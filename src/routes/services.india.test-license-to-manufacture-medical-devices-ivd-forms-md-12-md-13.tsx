import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL =
  "https://www.nkbregovanta.com/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13";
const PAGE_DESC =
  "CDSCO Form MD-12 and MD-13 Test Licence consulting in India for manufacturing small quantities of Class A, B, C, or D medical devices and IVDs for testing.";

const faqs = [
  {
    question: "Can multiple testing, evaluation, or training sites be listed in a single Form MD-12 application?",
    answer:
      "Yes. Under MDR 2017, applicants may list multiple intended sites where clinical investigation, testing, evaluation, demonstration, or training will occur within the same Form MD-12 application.",
  },
  {
    question: "What if devices manufactured under Form MD-13 need to be transported to another location?",
    answer:
      "Before shifting test-batch devices to any premises other than those specified on the issued Form MD-13 Test Licence, the Central Licensing Authority (CDSCO) must be informed in writing prior to dispatch.",
  },
  {
    question: "Does CDSCO inspect facilities holding a Test Manufacturing Licence?",
    answer:
      "Yes. CDSCO Medical Device Officers hold statutory authority to enter test-manufacturing premises with or without prior notice to verify that trial batches are strictly used only for approved testing, evaluation, investigation, or training.",
  },
  {
    question: "Within how many days can a holder appeal if a Test Licence is cancelled?",
    answer:
      "If Form MD-13 is cancelled, the affected licensee may file an appeal before the Central Government within 45 days from the date of the cancellation order; failure to appeal within that window renders cancellation permanent.",
  },
] as const;

export const Route = createFileRoute(
  "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13",
)({
  component: TestLicenseManufacturePage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Test Licence to Manufacture MD & IVD (MD-12/13) | NKB Regovanta" },
      { name: "description", content: "CDSCO Form MD-12 and MD-13 Test Licence consulting in India for manufacturing small quantities of Class A, B, C, or D medical devices and IVDs for testing." },
      { property: "og:title", content: "Test Licence to Manufacture MD & IVD (MD-12/13) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO Form MD-12 and MD-13 Test Licence consulting in India for manufacturing small quantities of Class A, B, C, or D medical devices and IVDs for testing." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Test Licence to Manufacture MD & IVD (MD-12/13) | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO Form MD-12 and MD-13 Test Licence consulting in India for manufacturing small quantities of Class A, B, C, or D medical devices and IVDs for testing." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Test Licence to Manufacture Medical Devices and IVDs (Form MD-12 & MD-13)",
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
                { "@type": "ListItem", position: 3, name: "Test Licence Mfg (MD-12/13)", item: PAGE_URL },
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

function TestLicenseManufacturePage() {
  return (
    <IndiaServiceDetailView
      eyebrow="MDR 2017 R&D, Testing & Evaluation"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Test Licence Mfg (MD-12/13)"
      title="Permission for Test Licence to Manufacture Medical Devices & IVDs (Form MD-12 & MD-13)"
      subtitle="Obtain CDSCO authorization within 30 days to produce small trial batches of Class A, B, C, or D medical devices and In-Vitro Diagnostics for validation testing, clinical evaluation, demonstration, or training."
      timeline="Up to 30 Days"
      validity="3 Years from Issue"
      govtFeeSummary="INR 500 per Distinct Device"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Form MD-12 & Form MD-13 Test Licence Overview"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, Indian firms developing or scaling up Class A, Class B, Class C, or Class D medical devices or diagnostic reagents must secure a Test Licence in Form MD-13 before manufacturing sample batches for analytical verification, laboratory validation, clinical investigation, demonstration, or staff training.",
        "Applications are submitted electronically via Form MD-12 to the Central Licensing Authority (CDSCO) through the online SUGAM portal. Generating QC and validation data under an approved MD-13 is an essential prerequisite when applying later for commercial manufacturing licences in Form MD-5, MD-6, MD-9, or MD-10.",
      ]}
      whoCanApply="Any domestic manufacturer or entity proposing to produce small non-commercial quantities of medical devices or IVD kits in India exclusively for clinical investigation, R&D testing, validation, examination, demonstration, or training."
      comparisonCards={[
        {
          title: "Form MD-12: Application Filing",
          description:
            "Online submission on CDSCO SUGAM stating intended non-commercial purpose, testing site locations, device materials, and exact unit-by-unit batch justification.",
        },
        {
          title: "Form MD-13: Granted Test Licence",
          description:
            "Official permission valid for 3 years authorizing limited-batch fabrication strictly for validation, quality control data generation, or clinical studies.",
        },
      ]}
      flowchartTitle="Form MD-12 to Form MD-13 Process Flowchart"
      flowchartAriaLabel="Five-stage Form MD-12 to Form MD-13 test manufacturing licence flowchart from SUGAM onboarding through batch justification and fee payment to 30-day grant"
      flowchartSteps={[
        { step: "STEP 01", title: "SUGAM Account Ready", subtitle: "Active Entity Portal Credentials" },
        { step: "STEP 02", title: "Draft Form MD-12", subtitle: "Specify Batch Qty & Testing Site" },
        { step: "STEP 03", title: "Technical Docs Upload", subtitle: "Device Brief, Staff & Floor Plan" },
        { step: "STEP 04", title: "Statutory Fee Payment", subtitle: "INR 500 per Distinct Device/IVD" },
        { step: "STEP 05", title: "Form MD-13 Granted", subtitle: "Valid 3 Years (30-Day Review)", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Verify Active SUGAM Portal Registration",
          description:
            "Confirm your corporate login and premise details are activated on CDSCO's online SUGAM Medical Device portal.",
        },
        {
          title: "Step 2: Draft Form MD-12 with Exact Batch Justification",
          description:
            "Prepare Form MD-12 detailing intended non-commercial purpose, exact facility address where testing/demonstration occurs, units to be tested, and units to be retained as control samples.",
        },
        {
          title: "Step 3: Compile Technical, Equipment & Facility Checklist",
          description:
            "Attach device/IVD intended use, materials of construction, design specifications, specimen labels/IFU, qualified personnel list, equipment list, and schematic premises layout.",
        },
        {
          title: "Step 4: Remit Fee & Submit Online on SUGAM",
          description:
            "Pay the INR 500 statutory fee per distinct medical device/IVD, submit Form MD-12 digitally, and respond to any CDSCO clarifications until Form MD-13 issuance.",
        },
      ]}
      feeBreakdown={[
        "Government Fee: INR 500 per distinct medical device or In-Vitro Diagnostic kit",
        "Applies uniformly across Class A, Class B, Class C, and Class D test batches",
      ]}
      validityNote="A granted Form MD-13 Test Licence remains valid for 3 years from issue date. No units produced under Form MD-13 may enter commercial sale; records of production, testing, and remaining stock must be maintained for inspection."
      importantDocuments={[
        "Device / IVD Description & Intended Use",
        "Materials of Construction & Design Specs",
        "Specimen Labels & Instructions for Use (IFU)",
        "Qualified Technical Personnel List",
        "Quality Certificates (where held)",
        "Manufacturing & Testing Equipment List",
        "Schematic Plan of Manufacturing Premises",
        "Batch Quantity & Testing Protocol Justification",
      ]}
      essentialTips={[
        "Justify exact batch numbers transparently: specify quantities manufactured, quantities consumed in destructive/analytical testing, and reserve sample quantities.",
        "Always finalize and name the exact testing facility, laboratory, or demonstration venue inside the Form MD-12 filing.",
        "If trial batches support clinical investigation or IVD clinical evaluation, enclose the corresponding investigation/evaluation protocol.",
      ]}
      expertAdvice={[
        "Maintain a bound activity register recording date of manufacture, batch size, laboratory dispatch, and disposition of every MD-13 sample unit.",
        "Accompany every transit consignment of MD-13 samples with a formal non-commercial statement/invoice showing exact device name and quantity.",
      ]}
      faqs={faqs}
      sidebarTitle="Fast-Track Your MD-13 Test Licence"
      sidebarIntro="Commercial manufacturing approvals depend on compliant validation batches produced under a valid Test Licence. NKB Regovanta prepares clear batch-justification dossiers so you obtain Form MD-13 within CDSCO's 30-day window."
      sidebarBullets={[
        "Batch-quantity justification & protocol alignment",
        "Complete device/IVD specification & label preparation",
        "End-to-end SUGAM Form MD-12 filing & query handling",
        "Seamless handover into MD-5 / MD-9 / MD-24 / MD-26 filings",
      ]}
      relatedServices={[
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Class A & B Mfg Licence (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "Clinical Performance Evaluation (MD-24/25)", to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
      ]}
    />
  );
}
