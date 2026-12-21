import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "Is the CDSCO Free Sale Certificate (FSC) application process online?",
    answer:
      "Yes. Domestic manufacturers holding valid MDR manufacturing licences apply completely online for Free Sale Certificates (also called Certificates for Export) via CDSCO's online SUGAM Medical Device portal.",
  },
  {
    question: "What is the statutory government fee for a CDSCO Free Sale Certificate?",
    answer:
      "CDSCO levies INR 1,000 per distinct medical device or In-Vitro Diagnostic kit listed in the Free Sale Certificate application.",
  },
  {
    question: "How long does CDSCO take to issue a Free Sale Certificate, and how long is it valid?",
    answer:
      "CDSCO typically grants a Free Sale Certificate within 30 working days of online submission, and the certificate remains valid for as long as the underlying Indian manufacturing licence remains active.",
  },
  {
    question: "Can CDSCO issue a Free Sale Certificate for non-notified or unlicensed devices?",
    answer:
      "No. To obtain a statutory Free Sale Certificate from CDSCO, the applicant must hold an active manufacturing licence covering those regulated/notified medical devices or IVDs.",
  },
] as const;

export const Route = createFileRoute("/services/india/free-sale-certificate-fsc")({
  component: FreeSalePage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "CDSCO Free Sale Certificate (FSC) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Obtain a CDSCO Free Sale Certificate (FSC) for exporting medical devices and IVDs manufactured in India. Expert regulatory support from NKB Regovanta.",
      },
      { property: "og:title", content: "CDSCO Free Sale Certificate (FSC) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Obtain a CDSCO Free Sale Certificate (FSC) for exporting medical devices and IVDs manufactured in India. Expert regulatory support from NKB Regovanta.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/free-sale-certificate-fsc" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO Free Sale Certificate (FSC) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Obtain a CDSCO Free Sale Certificate (FSC) for exporting medical devices and IVDs manufactured in India. Expert regulatory support from NKB Regovanta.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/free-sale-certificate-fsc" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO Free Sale Certificate (FSC)",
              description: "Obtain a CDSCO Free Sale Certificate (FSC) for exporting medical devices and IVDs manufactured in India.",
              url: "https://www.nkbregovanta.com/services/india/free-sale-certificate-fsc",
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
                  name: "Free Sale Certificate (FSC)",
                  item: "https://www.nkbregovanta.com/services/india/free-sale-certificate-fsc",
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

function FreeSalePage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Export & Global Market Access"
      backLink={{ label: "Back to MD Importers Guide", to: "/india-regulatory-services/medical-device-for-importer" }}
      breadcrumbLabel="Free Sale Certificate (FSC)"
      title="Free Sale Certificate (FSC) from CDSCO for Medical Devices & IVDs in India"
      subtitle="Obtain official Certificate for Export (FSC) clearance within 30 working days on CDSCO SUGAM so Indian-licensed medical devices and diagnostic kits qualify cleanly for overseas tender and ministry registrations."
      timeline="30 Working Days"
      validity="Co-Terminus With Mfg Licence"
      govtFeeSummary="INR 1,000 per Distinct Device"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="CDSCO Free Sale Certificate (Certificate for Export) Overview"
      overviewParagraphs={[
        "A Free Sale Certificate (FSC) - also termed a Certificate for Export - is issued by CDSCO confirming that specific medical devices or In-Vitro Diagnostics manufactured in India are validly licensed, freely marketed without regulatory restriction, and compliant for international export.",
        "Foreign health ministries routinely mandate an apostilled/legalized Indian FSC as a threshold document when registering exported Indian devices abroad. Applications are processed completely electronically through the CDSCO SUGAM portal and are typically granted within 30 working days.",
      ]}
      whoCanApply="Any domestic Indian manufacturer or loan licensee holding a valid active MDR 2017 Manufacturing Licence (Form MD-5, MD-6, MD-9, or MD-10) covering the regulated devices proposed for export."
      comparisonCards={[
        {
          title: "Export Regulatory Proof",
          description:
            "Confirms domestic Indian regulatory standing directly to foreign ministries, clearing overseas import registrations and hospital tenders faster.",
        },
        {
          title: "Seamless SUGAM Issuance",
          description:
            "Processed online via CDSCO's Medical Device portal against approved product lists, Rs. 100 notarized non-complaint undertakings, and INR 1,000 per device.",
        },
      ]}
      flowchartTitle="CDSCO Free Sale Certificate (FSC) Flowchart"
      flowchartAriaLabel="Five-stage CDSCO Free Sale Certificate application flowchart from SUGAM registration and notarized undertaking preparation through checklist upload, INR 1,000 fee submission, and 30-day FSC issuance"
      flowchartSteps={[
        { step: "STEP 01", title: "Verify Active SUGAM", subtitle: "Linked to Valid Mfg Licence" },
        { step: "STEP 02", title: "Draft FSC Checklist", subtitle: "Cover Letter & Product Word List" },
        { step: "STEP 03", title: "Rs. 100 Undertaking", subtitle: "Notarized No-Complaint Affidavit" },
        { step: "STEP 04", title: "Pay INR 1,000 / Item", subtitle: "Online Portal Fee & Submit" },
        { step: "STEP 05", title: "FSC Issued", subtitle: "Granted in 30 Working Days", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Confirm Active SUGAM Account & Valid Manufacturing Licence",
          description:
            "Ensure your SUGAM profile reflects your valid Form MD-5, MD-6, MD-9, or MD-10 licence and exact approved product schedule.",
        },
        {
          title: "Step 2: Prepare Cover Letter, Product List & Rs. 100 Undertaking",
          description:
            "Execute a signed Cover Letter on company letterhead, a formatted Word document listing every export SKU, and a Rs. 100 stamp-paper notarized undertaking declaring zero market complaints or adverse events.",
        },
        {
          title: "Step 3: Upload FSC Dossier & Remit Statutory Fee",
          description:
            "Upload your manufacturing licence copy, approved product endorsement, and undertakings onto SUGAM alongside INR 1,000 per distinct device/IVD.",
        },
        {
          title: "Step 4: Submit & Download Approved FSC Within 30 Working Days",
          description:
            "Track application progression on SUGAM through electronic FSC issuance.",
        },
      ]}
      feeBreakdown={[
        "CDSCO Free Sale Certificate Fee: INR 1,000 per distinct medical device or IVD kit",
      ]}
      validityNote="A CDSCO Free Sale Certificate remains valid for as long as the underlying Manufacturing Licence stays active and uncancelled."
      importantDocuments={[
        "Signed & Stamped Cover Letter on Letterhead",
        "Notarized Undertaking on Rs. 100 Stamp Paper",
        "Valid MDR Manufacturing Licence Copy (MD-5/6/9/10)",
        "Approved Product Schedule / Endorsement List",
        "Formatted Word File Listing Devices for Export",
      ]}
      essentialTips={[
        "Hold an active MDR 2017 manufacturing licence first; FSC applications cannot succeed for unlicensed or non-notified items lacking CDSCO status.",
        "Execute the Rs. 100 non-judicial stamp paper undertaking clearly attesting to zero market complaints or unresolved adverse events.",
        "Verify exact spelling of every SKU and brand name against your approved product endorsement list before uploading.",
      ]}
      expertAdvice={[
        "Maintain consistent product naming between your Indian FSC and importing-country embassy legalization/apostille packets.",
        "Apply for FSCs simultaneously across bundled export markets to avoid repetitive INR 1,000 filings.",
      ]}
      faqs={faqs}
      sidebarTitle="Accelerate Export Clearances"
      sidebarIntro="Incorrectly worded stamp-paper undertakings or product list mismatches trigger avoidable delays on SUGAM. NKB Regovanta prepares compliant FSC filings cleanly for Indian medical device and IVD exporters."
      sidebarBullets={[
        "Approved product schedule & export SKU reconciliation",
        "Rs. 100 notarized non-complaint affidavit drafting",
        "Complete SUGAM FSC submission & 30-day follow-up",
        "Companion Neutral Code, MSC & NCC coordination",
      ]}
      relatedServices={[
        { label: "Neutral Code Certificate", to: "/services/india/neutral-code-certificate-special-code" },
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Class A & B Mfg Licence (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
      ]}
    />
  );
}
