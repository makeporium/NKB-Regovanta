import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/clinical-investigation-license-india-forms-md-22-md-23";
const PAGE_DESC =
  "CDSCO Form MD-22 and MD-23 Clinical Investigation permission in India for investigational medical devices. CIP review, Ethics Committee coordination, and clearance.";

const faqs = [
  {
    question: "How soon must the clinical investigation begin after Form MD-23 permission is granted?",
    answer:
      "You must initiate the clinical investigation by enrolling the first participant within one year from the date Form MD-23 is issued. Failure to start within one year results in automatic cancellation of the permission, requiring a fresh filing.",
  },
  {
    question: "Is local clinical investigation automatically waived for existing marketed devices notified later?",
    answer:
      "No blanket waiver applies. Each product category is assessed case-by-case based on intended clinical use and available safety and effectiveness evidence, and CDSCO may consult the Subject Expert Committee (SEC).",
  },
  {
    question: "When can Indian clinical investigation be waived for an investigational medical device?",
    answer:
      "Under Rules 36(3) and 36(4) of MDR 2017, CE marking alone is insufficient; however, devices approved by regulatory authorities in the United Kingdom, United States, Australia, Canada, or Japan and marketed there for at least two years may qualify for investigation waiver if CDSCO is satisfied with clinical safety and pharmacovigilance data.",
  },
  {
    question: "What applies to imported investigational devices coming from countries outside Rules 36(3)?",
    answer:
      "Under Rule 36(4), Class C and Class D medical devices from non-listed jurisdictions require clinical safety and effectiveness validation through an Indian clinical investigation under Chapter VII. Class A and B devices require safety/performance validation data or local study support.",
  },
  {
    question: "Must every applicant secure separate investigational approval, or does one clearance cover all?",
    answer:
      "Each applicant/sponsor intending to conduct clinical investigation of an investigational medical device in India must obtain its own Form MD-22 / Form MD-23 authorization from CDSCO.",
  },
] as const;

export const Route = createFileRoute("/services/india/clinical-investigation-license-india-forms-md-22-md-23")({
  component: ClinicalInvestigationLicensePage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Clinical Investigation Licence India (MD-22/23) | NKB Regovanta" },
      { name: "description", content: "CDSCO Form MD-22 and MD-23 Clinical Investigation permission in India for investigational medical devices. CIP review, Ethics Committee coordination, and clearance." },
      { property: "og:title", content: "Clinical Investigation Licence India (MD-22/23) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO Form MD-22 and MD-23 Clinical Investigation permission in India for investigational medical devices. CIP review, Ethics Committee coordination, and clearance." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/clinical-investigation-license-india-forms-md-22-md-23" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Clinical Investigation Licence India (MD-22/23) | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO Form MD-22 and MD-23 Clinical Investigation permission in India for investigational medical devices. CIP review, Ethics Committee coordination, and clearance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/clinical-investigation-license-india-forms-md-22-md-23" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Clinical Investigation Permission for Investigational Medical Devices (Form MD-22 & MD-23)",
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
                { "@type": "ListItem", position: 3, name: "Clinical Investigation (MD-22/23)", item: PAGE_URL },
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

function ClinicalInvestigationLicensePage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Investigational Medical Device Trials"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Clinical Investigation (MD-22/23)"
      title="Permission to Conduct Clinical Investigation of Medical Devices (Form MD-22 & MD-23)"
      subtitle="Obtain Central Licensing Authority (CDSCO) authorization to initiate pilot or pivotal clinical investigations for investigational medical devices in India with complete CIP, biocompatibility, and Ethics Committee alignment."
      timeline="1 to 2 Months"
      validity="Active Through Approved Study"
      govtFeeSummary="INR 1,00,000 (Pilot / Pivotal)"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Clinical Investigation Permission Overview (MD-22 & MD-23)"
      overviewParagraphs={[
        "Any new medical device lacking an approved predicate in India (or introducing material changes to design or intended use) must demonstrate human safety and clinical performance prior to commercial manufacturing or import approval unless eligible for an SEC clinical waiver.",
        "Manufacturers and importers submit an application on CDSCO's online SUGAM portal in Form MD-22 alongside non-clinical safety testing, Ethics Committee permissions, and the Clinical Investigation Plan (CIP). Upon scientific and regulatory appraisal, the Central Licensing Authority grants official study authorization in Form MD-23.",
      ]}
      whoCanApply="Indian medical device manufacturers, sponsor organizations, or Authorized Agents acting for overseas innovators seeking to run pilot or pivotal clinical investigations on investigational medical devices at Indian clinical sites."
      comparisonCards={[
        {
          title: "Form MD-22: Investigation Application",
          description:
            "Online dossier submitted to CDSCO containing Clinical Investigation Plan, Case Report Forms, investigator undertakings, biocompatibility reports, and EC approvals.",
        },
        {
          title: "Form MD-23: CDSCO Permission",
          description:
            "Statutory clearance authorizing enrollment and clinical evaluation across approved trial sites, valid until investigation completion unless suspended or revoked.",
        },
      ]}
      flowchartTitle="Form MD-22 to Form MD-23 Clinical Investigation Flowchart"
      flowchartAriaLabel="Five-stage Form MD-22 to Form MD-23 medical device clinical investigation approval flowchart covering pre-clinical testing, ethics committee approval, SUGAM submission, CDSCO review, and Form MD-23 clearance"
      flowchartSteps={[
        { step: "STEP 01", title: "Pre-Clinical & Lab Data", subtitle: "Biocompatibility & Safety Tests" },
        { step: "STEP 02", title: "CIP & Ethics Approval", subtitle: "Registered EC Clearance Letter" },
        { step: "STEP 03", title: "File Form MD-22", subtitle: "Submit Dossier & INR 1L Fee" },
        { step: "STEP 04", title: "CDSCO & SEC Review", subtitle: "Technical Appraisal (1-2 Months)" },
        { step: "STEP 05", title: "Form MD-23 Granted", subtitle: "Authorized Clinical Study Start", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Complete Pre-Clinical Safety & Biocompatibility Testing",
          description:
            "Compile design input/output documentation, mechanical and electrical test data, reliability studies, and ISO 10993 biocompatibility test reports.",
        },
        {
          title: "Step 2: Finalize Clinical Investigation Plan & Obtain Ethics Committee Approval",
          description:
            "Secure written Ethics Committee approval letters from CDSCO-registered Institutional Ethics Committees covering trial protocols and informed consent forms.",
        },
        {
          title: "Step 3: Prepare & Submit Form MD-22 on CDSCO SUGAM",
          description:
            "Address the application to the Central Licensing Authority (CDSCO), upload the complete Seventh Schedule dossier alongside specimen IFU/labels, and remit the INR 1,00,000 fee.",
        },
        {
          title: "Step 4: Address Queries & Secure Form MD-23",
          description:
            "Support technical reviews or Subject Expert Committee (SEC) presentations until CDSCO grants formal Clinical Investigation Permission in Form MD-23.",
        },
      ]}
      feeBreakdown={[
        "Pilot or Pivotal Clinical Investigation Permission (Form MD-22): INR 1,00,000",
        "Accompanying Test Licence for trial units (Form MD-12/MD-16): INR 500 per device (where applicable)",
      ]}
      validityNote="Once granted, Form MD-23 authorizes conduct of the approved investigation without an intermediate annual expiry, subject to adherence to protocol milestones, SAE reporting rules, and avoiding regulatory suspension."
      importantDocuments={[
        "Clinical Investigation Plan (CIP)",
        "Design Input & Design Output Files",
        "Biocompatibility Test Reports (ISO 10993)",
        "Mechanical & Electrical Safety Tests",
        "Reliability & Bench Performance Tests",
        "Registered Ethics Committee Approval Letter",
        "Investigator Undertakings & CVs",
        "Instructions for Use (IFU) & Device Labels",
      ]}
      essentialTips={[
        "Secure formal Ethics Committee approval letters before expecting smooth Form MD-22 technical progression.",
        "Complete all relevant ISO 10993 biocompatibility and electrical safety reports upfront; missing bench safety tests trigger automatic queries.",
        "Obtain a Form MD-13 (manufacture) or Form MD-17 (import) Test Licence beforehand if investigational units need to be produced or imported for trial sites.",
      ]}
      expertAdvice={[
        "Ensure primary efficacy endpoints and statistical sample-size justifications inside the CIP map clearly to the intended post-trial Form MD-26/MD-27 new device filing.",
        "Coordinate investigator brochure (IB), informed consent forms, and SAE reporting SOPs under MDR 2017 Seventh Schedule requirements before site initiation.",
      ]}
      faqs={faqs}
      sidebarTitle="Navigate MD-22 & MD-23 With Confidence"
      sidebarIntro="Designing compliant Clinical Investigation Plans and Seventh Schedule dossiers prevents multi-month SEC queries. NKB Regovanta guides sponsors through protocol validation, Ethics coordination, and CDSCO filings."
      sidebarBullets={[
        "Seventh Schedule CIP & Investigator Brochure review",
        "Pre-clinical biocompatibility & bench safety gap audit",
        "Ethics Committee & SUGAM MD-22 submission management",
        "Smooth progression to Form MD-26 / MD-27 New Device approval",
      ]}
      relatedServices={[
        { label: "New Medical Device Approval (MD-26 / MD-27)", to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
        { label: "IVD Clinical Performance Eval (MD-24 / MD-25)", to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
        { label: "Medical Device Manufacturers Hub", to: "/india-regulatory-services/medical-device-for-manufacturer" },
      ]}
    />
  );
}
