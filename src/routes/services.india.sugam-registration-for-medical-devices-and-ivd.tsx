import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/sugam-registration-for-medical-devices-and-ivd";
const PAGE_DESC =
  "CDSCO SUGAM portal registration for medical devices and IVDs in India. Account setup, corporate undertaking, document verification, and 5-7 day clearance.";

const faqs = [
  {
    question: "Can both Medical Devices and In-Vitro Diagnostics (IVDs) be registered via the same SUGAM portal?",
    answer:
      "Yes. CDSCO's SUGAM Medical Device online portal processes licensing, registration numbers, Test Licences, and Free Sale Certificates for both Medical Devices and In-Vitro Diagnostic kits.",
  },
  {
    question: "Do domestic manufacturers need to submit Authorized Agent details during SUGAM setup?",
    answer:
      "No. Authorized Agent details apply only when importing overseas medical devices or IVDs into India. Indian domestic manufacturers register using their own Indian company credentials and site records.",
  },
  {
    question: "Is a Wholesale or Manufacturing Licence mandatory for SUGAM registration?",
    answer:
      "Yes. Importers/Authorized Agents must furnish a valid Wholesale Drug Licence (Form 20B/21B or MD-42), while domestic manufacturers upload applicable manufacturing/site documents.",
  },
  {
    question: "Must both manufacturers and importers upload a Certificate of Incorporation (COI)?",
    answer:
      "Yes. Both domestic manufacturers and Indian importers/agents must submit COI alongside GST, IEC (for importers), Aadhaar/PAN of the Authorized Person, and a matching signed Undertaking.",
  },
  {
    question: "How does CDSCO deliver deficiency queries and licence notifications from SUGAM?",
    answer:
      "All statutory notifications, inspection queries, and approval communications from CDSCO are transmitted to the registered corporate email address linked to the SUGAM account.",
  },
] as const;

export const Route = createFileRoute("/services/india/sugam-registration-for-medical-devices-and-ivd")({
  component: SugamRegistrationPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "SUGAM Registration for Medical Devices & IVD | NKB Regovanta" },
      { name: "description", content: "CDSCO SUGAM portal registration for medical devices and IVDs in India. Account setup, corporate undertaking, document verification, and 5-7 day clearance." },
      { property: "og:title", content: "SUGAM Registration for Medical Devices & IVD | NKB Regovanta" },
      { property: "og:description", content: "CDSCO SUGAM portal registration for medical devices and IVDs in India. Account setup, corporate undertaking, document verification, and 5-7 day clearance." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/sugam-registration-for-medical-devices-and-ivd" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SUGAM Registration for Medical Devices & IVD | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO SUGAM portal registration for medical devices and IVDs in India. Account setup, corporate undertaking, document verification, and 5-7 day clearance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/sugam-registration-for-medical-devices-and-ivd" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "SUGAM Portal Registration for Medical Devices and IVDs",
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
                { "@type": "ListItem", position: 3, name: "SUGAM Registration", item: PAGE_URL },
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

function SugamRegistrationPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="CDSCO Online Medical Device Portal"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="SUGAM Registration"
      title="SUGAM Registration for Medical Devices & In-Vitro Diagnostics in India"
      subtitle="Establish your verified organizational account on CDSCO's SUGAM portal to file manufacturing licences, loan licences, test licences, import permits, and Free Sale Certificates without administrative rejection."
      timeline="5 to 7 Working Days"
      validity="No Fixed Portal Expiry"
      govtFeeSummary="Nil (Portal Sign-Up)"
      authoritySummary="CDSCO (Medical Device Division)"
      overviewTitle="CDSCO SUGAM Portal Registration Overview"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, every domestic manufacturer, Indian importer, or Authorized Agent seeking manufacturing permissions, import licences, clinical evaluation permits, or Free Sale Certificates must first register on CDSCO's dedicated online SUGAM Medical Device portal (cdscomdonline.gov.in).",
        "SUGAM provides the digital backbone for dossier uploads, fee challan payments, query tracking, regulatory correspondence, and downloading granted licences. Once digital records are submitted online, supporting hard-copy verifications and a Cover Letter are vetted by CDSCO's Medical Device Division prior to organizational activation.",
      ]}
      whoCanApply="Indian medical device or IVD manufacturers holding a valid manufacturing or proposed plant entity, domestic importers holding Form 20B/21B Wholesale Licences (or Form MD-42), and Authorized Agents representing overseas manufacturers."
      comparisonCards={[
        {
          title: "Domestic Manufacturers (MDs & IVDs)",
          description:
            "Register corporate credentials to submit Form MD-3/MD-5, Form MD-4/MD-6, Form MD-7/MD-9, Form MD-8/MD-10, Form MD-12/MD-13, and Free Sale Certificate applications.",
          bullets: [
            "Supports Class A, B, C & D manufacturing workflows",
            "Enables State FDA (SLA) & CDSCO (CLA) portal routing",
            "Tracks plant inspection & query response deadlines",
          ],
        },
        {
          title: "Importers & Authorized Agents",
          description:
            "Register Indian legal entity and Form 20B/21B Wholesale Drug Licence credentials to file Form MD-14/MD-15 import licences and post-approval changes.",
          bullets: [
            "Requires verified Form 20B/21B or MD-42 wholesale copy",
            "Consolidates multiple overseas sites under one agent profile",
            "Direct access to CDSCO query replies & downloaded permits",
          ],
        },
      ]}
      flowchartTitle="SUGAM Account Onboarding Flowchart"
      flowchartAriaLabel="Four-stage CDSCO SUGAM registration flowchart from portal sign-up and undertaking preparation to hard-copy verification and account activation"
      flowchartSteps={[
        { step: "STEP 01", title: "Create User Login", subtitle: "cdscomdonline.gov.in Sign-Up" },
        { step: "STEP 02", title: "Undertaking & Proofs", subtitle: "Sign Undertaking, ID & COI/GST" },
        { step: "STEP 03", title: "Hard-Copy Submission", subtitle: "Cover Letter to CDSCO Division" },
        { step: "STEP 04", title: "SUGAM Activated", subtitle: "Verified in 5-7 Working Days", highlight: true },
      ]}
      howToApplyIntro="Applicants complete digital registration on the CDSCO online portal followed by prompt physical document verification:"
      applySteps={[
        {
          title: "Step 1: Register Organizational Credentials on SUGAM",
          description:
            "Create a primary applicant login ID and password under the Manufacturer or Importer/Authorized Agent role on the CDSCO online portal (cdscomdonline.gov.in/NewMedDev/Homepage).",
        },
        {
          title: "Step 2: Upload Signed Corporate Undertaking & Statutory Proofs",
          description:
            "Upload self-attested copies of the prescribed Undertaking displaying exact legal company name and registered address, along with Certificate of Incorporation (COI), GST certificate, and Import Export Code (IEC).",
        },
        {
          title: "Step 3: Attach Authorized Signatory ID & Wholesale/Plant Licence",
          description:
            "Upload Aadhaar or PAN proof of the Authorized Signatory alongside your valid Wholesale Drug Licence (Form 20B/21B or Form MD-42 for importers) or manufacturing licence/premise records.",
        },
        {
          title: "Step 4: Submit Physical Hard Copies to CDSCO Medical Device Division",
          description:
            "Deliver the signed Cover Letter and matching physical copies of all uploaded records to CDSCO for verification. Upon matching address and credential checks, CDSCO activates the SUGAM account.",
        },
      ]}
      feeBreakdown={[
        "Portal Account Creation & Activation: INR 0 (No government portal registration fee)",
        "Subsequent statutory fees apply per licence application (e.g., MD-3, MD-7, MD-12, MD-14)",
      ]}
      validityNote="An approved SUGAM corporate login does not carry a fixed expiration date; however, uploaded Wholesale Licences, Manufacturing Licences, and Authorized Signatory authorizations must be kept current whenever corporate addresses or directors change."
      importantDocuments={[
        "Signed & Notarized Corporate Undertaking",
        "Official Cover Letter Addressed to CDSCO",
        "Annexure Sheet with Entity Particulars",
        "Aadhaar Card / PAN Card of Authorized Person",
        "Certificate of Incorporation (COI)",
        "IEC & GST Registration Certificates",
        "Wholesale Licence (Form 20B / 21B or MD-42)",
        "Manufacturing Licence / Site Premise Proof",
      ]}
      essentialTips={[
        "Ensure the corporate address on your signed Undertaking matches COI, GST, IEC, and Wholesale Licence word-for-word to prevent instant query rejections.",
        "Importers must already possess valid Form 20B and Form 21B Wholesale Drug Licences (or Form MD-42) before initiating SUGAM registration.",
        "COI, IEC, and GST certificates must be crisp, legible, and self-attested by the authorized signatory.",
      ]}
      expertAdvice={[
        "Always cross-verify signatory Board Resolution / Power of Attorney dates with Aadhaar/PAN names before dispatching physical hard copies to CDSCO.",
        "Keep both digital and hard-copy acknowledgement receipts archived cleanly so any change in authorized user or premise can be amended smoothly.",
      ]}
      faqs={faqs}
      sidebarTitle="Launch SUGAM Without Rejections"
      sidebarIntro="Minor mismatches between corporate addresses, Form 20B/21B entries, and signed undertakings frequently stall SUGAM activation for weeks. NKB Regovanta prepares and verifies the complete onboarding kit."
      sidebarBullets={[
        "Word-for-word COI/GST/IEC & Undertaking alignment",
        "Cover letter & Annexure dossier formatting",
        "Physical hard-copy coordination with CDSCO",
        "Seamless transition directly into MD-3, MD-7, MD-12 or MD-14 filings",
      ]}
      relatedServices={[
        { label: "Class A & B Mfg Licence (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
        { label: "Medical Device Manufacturers Hub", to: "/india-regulatory-services/medical-device-for-manufacturer" },
        { label: "IVD Manufacturers Hub", to: "/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer" },
      ]}
    />
  );
}
