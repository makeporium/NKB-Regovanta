import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "Which medical devices qualify for expedited Class A Self-Registration under G.S.R. 777(E)?",
    answer:
      "Only low-risk Class A medical devices that are strictly BOTH non-sterile AND non-measuring (such as tongue depressors, non-sterile bandages, crutches, manual stethoscopes, bedpans, and cotton balls) qualify for G.S.R. 777(E) registration on the SUGAM portal.",
  },
  {
    question: "Do sterile or measuring Class A devices or Class A IVDs use G.S.R. 777(E) self-registration?",
    answer:
      "No. Sterile or measuring Class A devices, as well as regulated IVDs beyond exempted accessory categories, require standard Form MD-14 / MD-15 import licensing or Form MD-3 / MD-5 domestic manufacturing licensing.",
  },
  {
    question: "Is there any government fee for G.S.R. 777(E) Class A registration on SUGAM?",
    answer:
      "No statutory government fee applies to Class A non-sterile, non-measuring self-registration under G.S.R. 777(E), and a Registration File Number is generated directly upon portal submission.",
  },
  {
    question: "What documents must importers keep ready for Class A import registration?",
    answer:
      "Importers must prepare product generic names, materials, intended use, a valid Free Sale Certificate (FSC) from the country of origin, ISO 13485 compliance records, and a signed portal self-declaration undertaking.",
  },
] as const;

export const Route = createFileRoute("/services/india/class-a-import-registration-as-per-gsr-777e")({
  component: ClassAImportPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Class A Import Registration (GSR 777(E)) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert CDSCO consulting for Class A medical device import under GSR 777(E). Fast-track registration for non-sterile and non-measuring devices in India.",
      },
      { property: "og:title", content: "Class A Import Registration (GSR 777(E)) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert CDSCO consulting for Class A medical device import under GSR 777(E). Fast-track registration for non-sterile and non-measuring devices in India.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/class-a-import-registration-as-per-gsr-777e",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Class A Import Registration (GSR 777(E)) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Expert CDSCO consulting for Class A medical device import under GSR 777(E). Fast-track registration for non-sterile and non-measuring devices in India.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/class-a-import-registration-as-per-gsr-777e",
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
              name: "Class A Import Registration (GSR 777(E))",
              description: "Expert CDSCO consulting for Class A medical device import registration under GSR 777(E) in India.",
              url: "https://www.nkbregovanta.com/services/india/class-a-import-registration-as-per-gsr-777e",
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
                  name: "Class A Registration GSR 777(E)",
                  item: "https://www.nkbregovanta.com/services/india/class-a-import-registration-as-per-gsr-777e",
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

function ClassAImportPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Fast-Track Class A Notification (G.S.R. 777(E))"
      backLink={{ label: "Back to MD Importers Guide", to: "/india-regulatory-services/medical-device-for-importer" }}
      breadcrumbLabel="Class A Import GSR 777(E)"
      title="Class A Non-Sterile & Non-Measuring Device Registration in India (G.S.R. 777(E))"
      subtitle="Accelerate market entry for eligible low-risk non-sterile, non-measuring Class A medical devices through CDSCO's online SUGAM Self-Registration pathway with compliant ISO 13485, Free Sale Certificate, and portal documentation."
      timeline="Immediate File Number (Post-Filing)"
      validity="Subject to Active Compliance"
      govtFeeSummary="Nil (Self-Registration)"
      authoritySummary="CDSCO (Online Portal)"
      overviewTitle="Class A Non-Sterile & Non-Measuring Registration Overview"
      overviewParagraphs={[
        "Under Ministry of Health and Family Welfare notification G.S.R. 777(E), low-risk Class A medical devices that are strictly BOTH non-sterile AND non-measuring are exempted from lengthy full-scale licensing inspections and instead utilize CDSCO's fast-track online Self-Registration pathway on SUGAM.",
        "Eligible importers and domestic manufacturers upload company particulars, device specifications (such as tongue depressors, manual stethoscopes, bandages, bedpans, crutches, or examination gloves), ISO 13485 records, Free Sale Certificates (for imports), and self-declarations to receive an immediate Registration File Number for legal customs clearance.",
      ]}
      whoCanApply="Indian entities importing eligible non-sterile, non-measuring Class A devices from overseas OEMs (supported by a country-of-origin Free Sale Certificate) as well as domestic Indian Class A manufacturers."
      comparisonCards={[
        {
          title: "Eligible Class A Devices (Self-Registration)",
          description: "Must be strictly Low Risk + Non-Sterile + Non-Measuring:",
          bullets: [
            "Tongue depressors, bedpans, crutches, cotton balls",
            "Non-sterile bandages, surgical drapes, examination gloves",
            "Mechanical/non-measuring diagnostic aids & stethoscopes",
          ],
        },
        {
          title: "Excluded Devices (Require MD-14 / MD-5)",
          description: "Sterile items, quantitative measuring instruments, or Class B/C/D devices cannot use G.S.R. 777(E):",
          bullets: [
            "Digital/measuring thermometers or BP monitors -> Form MD-14/15",
            "Pre-sterilized drapes/bandages -> Standard MDR Licensing",
            "Diagnostic reagent kits (IVDs) -> Separate MDR IVD pathways",
          ],
        },
      ]}
      flowchartTitle="G.S.R. 777(E) Class A Self-Registration Flowchart"
      flowchartAriaLabel="Four-stage G.S.R. 777(E) Class A self-registration flowchart verifying non-sterile and non-measuring eligibility, compiling ISO 13485 and FSC proofs, submitting SUGAM declaration, and receiving Registration File Number"
      flowchartSteps={[
        { step: "STEP 01", title: "Confirm Class A Rules", subtitle: "Non-Sterile & Non-Measuring Only" },
        { step: "STEP 02", title: "Verify FSC & ISO 13485", subtitle: "Device Brief, Materials & CoO FSC" },
        { step: "STEP 03", title: "SUGAM Self-Filing", subtitle: "Upload Data & Undertaking (No Fee)" },
        { step: "STEP 04", title: "File Number Generated", subtitle: "Legal Import & Distribution", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Verify Strict Non-Sterile & Non-Measuring Classification",
          description:
            "Audit MDR 2017 First Schedule criteria and product claims to confirm the device carries neither sterilization claims nor quantitative measurement functions.",
        },
        {
          title: "Step 2: Register on SUGAM & Prepare Device Specifications",
          description:
            "Complete corporate SUGAM onboarding and compile generic name, brand name, materials of construction, dimensions, intended use, and shelf-life specifications.",
        },
        {
          title: "Step 3: Attach ISO 13485, Free Sale Certificate & Undertaking",
          description:
            "For imported Class A devices, upload a valid Free Sale Certificate from the country of origin alongside ISO 13485 certification and signed MDR self-declaration.",
        },
        {
          title: "Step 4: Submit Online & Download Registration File Number",
          description:
            "Submit via the SUGAM G.S.R. 777(E) module to obtain your active registration file number for customs clearance.",
        },
      ]}
      feeBreakdown={[
        "G.S.R. 777(E) Class A Self-Registration Fee: INR 0 (No statutory government fee)",
        "Note: Reclassification as sterile, measuring, or Class B/C triggers standard Schedule II MD-14 or MD-3 fees.",
      ]}
      validityNote="While G.S.R. 777(E) registration generates an active portal file number without fixed 5-year renewal fees, registrants must maintain continuous QMS, post-market safety records, and immediate accuracy whenever SKUs change."
      importantDocuments={[
        "SUGAM Portal Corporate Profile & Undertaking",
        "Product Specification (Materials & Intended Use)",
        "ISO 13485 Quality Management Certificate",
        "Free Sale Certificate from Country of Origin (Imports)",
        "Self-Declaration Confirming Class A Eligibility",
      ]}
      essentialTips={[
        "Verify intended use carefully before self-registering: adding diagnostic measurement or sterile claims invalidates G.S.R. 777(E) eligibility and invites customs seizure.",
        "Always confirm unclear regulatory status with a CDSCO Clarification NOC before filing under expedited Class A notifications.",
        "Keep signed FSC and ISO 13485 copies readily accessible for port customs verification alongside the generated File Number.",
      ]}
      expertAdvice={[
        "Cross-check every SKU model code and pack configuration on your portal self-declaration against customs commercial invoices prior to dispatch.",
        "Remember that Indian wholesale distribution still requires Form MD-42 or compliant wholesale credentials even for Class A products.",
      ]}
      faqs={faqs}
      sidebarTitle="Confirm Class A Eligibility First"
      sidebarIntro="Misclassifying a sterile or measuring Class A device under G.S.R. 777(E) creates serious compliance risk at port customs. NKB Regovanta verifies First Schedule eligibility and executes error-free SUGAM registrations."
      sidebarBullets={[
        "MDR First Schedule non-sterile / non-measuring triage",
        "Country-of-origin FSC & ISO 13485 compliance checks",
        "Complete SUGAM G.S.R. 777(E) portal self-registration",
        "Companion Form MD-42 & Clarification NOC support",
      ]}
      relatedServices={[
        { label: "MD Importers Hub (MD-14 / MD-15)", to: "/india-regulatory-services/medical-device-for-importer" },
        { label: "MD-42 Registration Certificate", to: "/services/india/md-42-medical-device-registration-certificate" },
        { label: "Class A Mfg Registration GSR 777(E)", to: "/services/india/class-a-manufacturing-registration-gsr-777e" },
        { label: "Clarification Letter / NOC for MD & IVD", to: "/services/india/clarification-letter-noc-for-medical-devices-and-ivd" },
      ]}
    />
  );
}
