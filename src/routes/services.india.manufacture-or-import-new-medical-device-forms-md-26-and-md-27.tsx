import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL =
  "https://www.nkbregovanta.com/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27";
const PAGE_DESC =
  "CDSCO Form MD-26 and MD-27 permission to manufacture or import a new medical device without predicate in India. SEC clinical waiver, GHTF approvals, and filing.";

const faqs = [
  {
    question: "If risk classification differs between GHTF reference countries and India, which class applies?",
    answer:
      "Wherever a medical device falls into a different risk tier in India versus GHTF reference countries, CDSCO applies the higher risk classification under MDR 2017.",
  },
  {
    question: "What Periodic Safety Update Report (PSUR) schedule applies after Form MD-27 approval?",
    answer:
      "Following market launch after Form MD-27 grant, the licence holder must submit PSURs to the Central Licensing Authority every six months for the first two years, followed by annual submissions for two additional consecutive years.",
  },
  {
    question: "Who holds statutory Post-Marketing Surveillance (PMS) responsibility?",
    answer:
      "The Indian manufacturer or Authorized Agent holding the commercial manufacturing or import licence backed by Form MD-27 bears full statutory PMS reporting and vigilance accountability.",
  },
  {
    question: "Does CE marking alone waive clinical investigation for a New Medical Device without a predicate?",
    answer:
      "Not by itself. Clinical investigation in India may be waived only if the device has been approved and marketed in reference jurisdictions such as the UK, USA, Canada, or Japan (alongside Australia) for at least two years with satisfactory safety, performance, and pharmacovigilance data.",
  },
  {
    question: "Once a first applicant secures Form MD-27 approval for a new device, must a second importer repeat Form MD-26?",
    answer:
      "Once the first applicant establishes regulatory approval of the new medical device in India via Form MD-27, subsequent applicants can generally apply directly for standard commercial licensing referencing the approved category.",
  },
] as const;

export const Route = createFileRoute(
  "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27",
)({
  component: NewMedicalDeviceMD26MD27Page,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Manufacture or Import New Medical Device (MD-26/27) | NKB Regovanta" },
      { name: "description", content: "CDSCO Form MD-26 and MD-27 permission to manufacture or import a new medical device without predicate in India. SEC clinical waiver, GHTF approvals, and filing." },
      { property: "og:title", content: "Manufacture or Import New Medical Device (MD-26/27) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO Form MD-26 and MD-27 permission to manufacture or import a new medical device without predicate in India. SEC clinical waiver, GHTF approvals, and filing." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Manufacture or Import New Medical Device (MD-26/27) | NKB Regovanta" },
      { property: "twitter:description", content: "CDSCO Form MD-26 and MD-27 permission to manufacture or import a new medical device without predicate in India. SEC clinical waiver, GHTF approvals, and filing." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Permission to Manufacture or Import New Medical Device (Form MD-26 & MD-27)",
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
                { "@type": "ListItem", position: 3, name: "New Medical Device (MD-26/27)", item: PAGE_URL },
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

function NewMedicalDeviceMD26MD27Page() {
  return (
    <IndiaServiceDetailView
      eyebrow="First-Time-in-India Medical Devices"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="New Medical Device (MD-26/27)"
      title="Permission to Manufacture or Import a New Medical Device Without Predicate (Form MD-26 & MD-27)"
      subtitle="Clear CDSCO's Central Licensing Authority pathway for introducing first-time-in-India medical devices without an approved predicate via structured Form MD-26 filings, SEC waiver defense, and Form MD-27 clearance."
      timeline="2 to 3 Months"
      validity="Prerequisite to Commercial Licence"
      govtFeeSummary="INR 50,000"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="New Medical Device Approval Overview (Form MD-26 & MD-27)"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, any regulated medical device introduced into India for manufacture or import that does not have an approved substantial-equivalence predicate in the Indian market cannot proceed directly to standard Form MD-5, MD-9, or MD-15 licensing.",
        "Domestic manufacturers and overseas manufacturers (via an Indian Authorized Agent holding valid wholesale or manufacturing licences) must first file Form MD-26 with the Central Licensing Authority on CDSCO's SUGAM portal. Following technical appraisal and Subject Expert Committee (SEC) evaluation or clinical investigation clearance, CDSCO issues Form MD-27 authorizing commercial licence progression.",
      ]}
      whoCanApply="Indian medical device manufacturers launching original/novel devices, and overseas innovators represented by a licensed Indian Authorized Agent holding Form 20B/21B Wholesale or Manufacturing Licences."
      comparisonCards={[
        {
          title: "Local Clinical Investigation Route",
          description:
            "For brand-new global technologies lacking 2-year GHTF marketing history, sponsors conduct Indian pilot/pivotal trials (Form MD-22/MD-23) prior to Form MD-26 filing.",
        },
        {
          title: "SEC Clinical Waiver Route",
          description:
            "Devices holding active GHTF approvals (US FDA, EU CE, UK, Canada, Japan, Australia) and 2+ years of global safety & pharmacovigilance data can petition the SEC for waiver.",
        },
      ]}
      flowchartTitle="Form MD-26 to Form MD-27 New Medical Device Flowchart"
      flowchartAriaLabel="Six-stage Form MD-26 to Form MD-27 approval flowchart covering MDR classification, dossier assembly, SUGAM MD-26 filing, SEC evaluation or clinical waiver, Form MD-27 issuance, and commercial MD-5, MD-9 or MD-15 licensing"
      flowchartSteps={[
        { step: "STEP 01", title: "MDR & Class Audit", subtitle: "Verify Predicate Gap & Class A-D" },
        { step: "STEP 02", title: "Assemble Evidence File", subtitle: "Design, Risk, GHTF FSC & PMS" },
        { step: "STEP 03", title: "Submit Form MD-26", subtitle: "SUGAM Filing & INR 50,000 Fee" },
        { step: "STEP 04", title: "SEC Review / Waiver", subtitle: "Clinical Data or GHTF Waiver" },
        { step: "STEP 05", title: "Form MD-27 Granted", subtitle: "Permission in 2-3 Months" },
        { step: "STEP 06", title: "Commercial Licence", subtitle: "Proceed to MD-5, MD-9 or MD-15", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Confirm MDR Applicability & Risk Classification (Class A-D)",
          description:
            "Evaluate whether an Indian predicate truly does not exist and establish accurate MDR 2017 risk tiering across Class A, B, C, or D.",
        },
        {
          title: "Step 2: Compile Fourth Schedule Safety, Design & GHTF Regulatory Dossier",
          description:
            "Prepare design analysis, ISO 14971 risk management, biocompatibility, animal/clinical performance data, global regulatory approvals, and 2-year pharmacovigilance records.",
        },
        {
          title: "Step 3: Appoint Authorized Agent (If Importing) & Draft Form MD-26",
          description:
            "For imported novel devices, authorize an Indian representative holding Form 20B/21B wholesale licences, verify draft application data, and submit Form MD-26 online with INR 50,000 fees.",
        },
        {
          title: "Step 4: SEC Evaluation & Form MD-27 Grant",
          description:
            "Coordinate follow-ups with CDSCO and represent your clinical rationale before the Subject Expert Committee (SEC) for investigation waiver or data review through Form MD-27 approval.",
        },
      ]}
      feeBreakdown={[
        "Form MD-26 New Medical Device Permission Fee: INR 50,000",
        "Subsequent Form MD-5 / MD-9 / MD-15 commercial licence fees apply post MD-27 grant",
      ]}
      validityNote="MDR 2017 does not impose a separate short renewal cycle on Form MD-27 permission itself; once Form MD-27 is issued, it serves as the statutory gateway to securing and maintaining Form MD-5, MD-9, or MD-15 commercial licences."
      importantDocuments={[
        "Wholesale / Manufacturing Licence Copy",
        "Notarized Foreign Plant Registration (Imports)",
        "GHTF Free Sale Certificates (US/EU/UK/JP/CA/AU)",
        "Country Approvals with Issue Dates & Numbers",
        "Design Analysis & Pre-Clinical Verification Data",
        "ISO 10993 Biocompatibility Test Reports",
        "ISO 14971 Risk Management File",
        "Animal & Clinical Safety/Performance Data",
        "2-Year Global Sales History by Country",
        "Global Pharmacovigilance & Adverse Event Data",
      ]}
      essentialTips={[
        "Prepare a clear predicate-comparison matrix showing exactly how your device differs clinically or technologically before filing MD-26.",
        "If seeking a Clinical Investigation Waiver, provide uninterrupted 2-year marketing history, reference approvals (US/EU/UK/AU/CA/JP), and clean vigilance records.",
        "Double-check notarization/apostille validity on foreign manufacturing site certificates and Free Sale Certificates before portal upload.",
      ]}
      expertAdvice={[
        "Prepare a concise technical slide deck anticipating Subject Expert Committee (SEC) clinical safety questions prior to committee scheduling.",
        "Align Form MD-26 technical files with your downstream Device Master File (DMF) so post-MD-27 Form MD-9 or MD-15 issuance proceeds immediately.",
      ]}
      faqs={faqs}
      sidebarTitle="Launch Novel Medical Devices in India"
      sidebarIntro="Securing Form MD-27 without months of repeated SEC deferrals requires airtight clinical justification, GHTF equivalence records, and crisp risk-benefit narratives. NKB Regovanta manages the full pathway end-to-end."
      sidebarBullets={[
        "Predicate-gap & MDR 2017 risk classification assessment",
        "SEC Clinical Investigation Waiver dossier strategy",
        "Form MD-26 technical compilation & SUGAM filing",
        "Seamless post-MD-27 commercial licensing (MD-5/9/15)",
      ]}
      relatedServices={[
        { label: "Clinical Investigation Licence (MD-22 / MD-23)", to: "/services/india/clinical-investigation-license-india-forms-md-22-md-23" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "Authorized Agent in India", to: "/services/india/authorized-agent-in-india" },
        { label: "Medical Device Manufacturers Hub", to: "/india-regulatory-services/medical-device-for-manufacturer" },
      ]}
    />
  );
}
