import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5";
const PAGE_DESC =
  "Obtain CDSCO MD-3 and MD-5 manufacturing licenses for Class A & B medical devices in India. State Licensing Authority audit & document support.";

const faqs = [
  {
    question: "Can a manufacturer choose the Notified Body for Class A or Class B site audits?",
    answer:
      "No. Under Rule 13 of MDR 2017, a registered Notified Body accredited under sub-rule (1) is assigned as advised by the State Licensing Authority to audit Class B manufacturing facilities for Quality Management System conformance.",
  },
  {
    question: "If a facility follows ISO or IEC standards, must it still follow BIS standards?",
    answer:
      "Yes. Medical devices must first conform to Bureau of Indian Standards (BIS) benchmarks notified by the Central Government. Where no relevant BIS standard exists, devices follow ISO, IEC, or pharmacopoeial standards, or validated manufacturer standards if neither exists.",
  },
  {
    question: "Is a signed Fifth Schedule compliance undertaking mandatory for Form MD-3?",
    answer:
      "Yes. Under the Fourth Schedule of MDR 2017, manufacturers must submit a signed undertaking confirming that the manufacturing premises comply with all Fifth Schedule Quality Management System provisions when manufacturing Class B, C, or D devices.",
  },
  {
    question: "How does the regulatory transition apply to non-notified devices brought under MDR 2017?",
    answer:
      "Once a product category enters the notified MDR framework, commercial business continuity requires obtaining a valid manufacturing licence in Form MD-5 (or G.S.R. 777(E) registration for eligible non-sterile Class A devices).",
  },
  {
    question: "Is local clinical evaluation waived for existing marketed devices notified later?",
    answer:
      "Each product is reviewed on a case-by-case basis according to its intended clinical use and supporting safety and effectiveness data, with the Subject Expert Committee (SEC) consulted where required.",
  },
] as const;

export const Route = createFileRoute("/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5")({
  component: MfgClassABPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Class A & B Manufacturing License (MD-5) | NKB Regovanta" },
      { name: "description", content: "Obtain CDSCO MD-3 and MD-5 manufacturing licenses for Class A & B medical devices in India. State Licensing Authority audit & document support." },
      { property: "og:title", content: "Class A & B Manufacturing License (MD-5) | NKB Regovanta" },
      { property: "og:description", content: "Obtain CDSCO MD-3 and MD-5 manufacturing licenses for Class A & B medical devices in India. State Licensing Authority audit & document support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Class A & B Manufacturing License (MD-5) | NKB Regovanta" },
      { name: "twitter:description", content: "Obtain CDSCO MD-3 and MD-5 manufacturing licenses for Class A & B medical devices in India. State Licensing Authority audit & document support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Class A & B Medical Device Manufacturing License (MD-3 & MD-5)",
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
                { "@type": "ListItem", position: 3, name: "Class A & B Mfg (MD-3/5)", item: PAGE_URL },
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

function MfgClassABPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="State Licensing Authority (MDR 2017)"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="Class A & B Mfg (MD-3/5)"
      title="Permission to Manufacture Class A & B Medical Devices & IVDs (Form MD-3 & MD-5)"
      subtitle="Navigate State Licensing Authority (SLA) manufacturing approvals under MDR 2017 through compliant SUGAM Form MD-3 filings, Fifth Schedule Plant Master Files, Notified Body audits, and Form MD-5 licence issuance."
      timeline="4 to 5 Months"
      validity="Perpetual (5-Year Retention)"
      govtFeeSummary="INR 5,000 Site + INR 500/Device"
      authoritySummary="State Licensing Authority (SLA)"
      overviewTitle="Class A & B Manufacturing Licence Overview (MD-3 & MD-5)"
      overviewParagraphs={[
        "Any domestic company established in India intending to manufacture Class A or Class B medical devices or In-Vitro Diagnostics (IVDs) for commercial sale or distribution must secure a manufacturing licence from its concerned State Licensing Authority (SLA) under the Medical Devices Rules, 2017.",
        "Applications are filed online via Form MD-3 on the Ministry of Health and Family Welfare's SUGAM portal. Following document verification and Notified Body site inspection (mandatory for Class B devices and IVDs), the SLA grants the manufacturing licence in Form MD-5.",
      ]}
      whoCanApply="Any proprietor, partnership firm, LLP, or company owning or leasing an eligible manufacturing facility in India with qualified technical staff seeking to manufacture Class A or Class B medical devices or IVD diagnostic kits."
      comparisonCards={[
        {
          title: "Class A: Low Risk Devices & IVDs",
          description: "Devices and laboratory reagents posing minimal potential hazard to patients or operators.",
          bullets: [
            "Medical Devices: Bandages, tongue depressors, surgical drapes, simple non-invasive items",
            "IVDs: Specimen receptacles, general laboratory reagents, washing buffers",
            "Note: Class A non-sterile / non-measuring medical devices follow G.S.R. 777(E) registration",
          ],
        },
        {
          title: "Class B: Low-Moderate Risk Devices & IVDs",
          description: "Products requiring formal Fifth Schedule QMS controls and Notified Body site audit prior to MD-5.",
          bullets: [
            "Medical Devices: Stethoscopes, clinical thermometers, hypodermic needles, suction cannulas",
            "IVDs: Pregnancy test kits, blood glucose strips, cholesterol & fertility assays",
            "Subject to Notified Body audit & IVD Performance Evaluation Report where applicable",
          ],
        },
      ]}
      flowchartTitle="Form MD-3 to Form MD-5 Manufacturing Flowchart"
      flowchartAriaLabel="Five-stage Form MD-3 to Form MD-5 manufacturing approval flowchart covering document collection, SUGAM submission, SLA scrutiny, Class B Notified Body site audit, and Form MD-5 grant"
      flowchartSteps={[
        { step: "STEP 01", title: "Compile Dossier", subtitle: "PMF, DMF, QMS & MD-13 Data" },
        { step: "STEP 02", title: "Submit Form MD-3", subtitle: "SUGAM Online Filing & Fees" },
        { step: "STEP 03", title: "SLA Document Review", subtitle: "Technical & Legal Verification" },
        { step: "STEP 04", title: "Site Audit (Class B)", subtitle: "CDSCO Notified Body Inspection" },
        { step: "STEP 05", title: "Form MD-5 Granted", subtitle: "SLA Issues Licence (4-5 Mos)", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Assemble Facility, Ownership, Test Licence & QC Documents",
          description:
            "Gather Cover Letter, firm constitution records, site ownership/tenancy agreement, valid Test Licence (Form MD-13), validated QC testing data, and IVD Performance Evaluation Reports (for IVD kits).",
        },
        {
          title: "Step 2: File Form MD-3 on the CDSCO SUGAM Online Portal",
          description:
            "Submit Form MD-3 electronically to your State Licensing Authority along with Plant Master File (PMF), Device Master File (DMF), ISO 13485 / Fifth Schedule QMS files, and INR 5,000 + INR 500/device fees.",
        },
        {
          title: "Step 3: SLA Application Scrutiny & Query Resolution",
          description:
            "The State Licensing Authority reviews completeness of technical specifications, qualified personnel credentials, and legal undertakings.",
        },
        {
          title: "Step 4: Undergo Notified Body Inspection (Class B)",
          description:
            "Allow the SLA-designated Notified Body to audit your manufacturing unit and verify adherence to Fifth Schedule Quality Management System standards.",
        },
        {
          title: "Step 5: Issuance of Manufacturing Licence in Form MD-5",
          description:
            "Following satisfactory document and audit clearance, the State Licensing Authority grants Form MD-5 within 4 to 5 months.",
        },
      ]}
      feeBreakdown={[
        "Single Manufacturing Site Fee (Class A or Class B): INR 5,000",
        "Each Distinct Medical Device or In-Vitro Diagnostic Kit: INR 500",
      ]}
      validityNote="A granted Form MD-5 licence remains valid perpetually, provided the statutory retention fee under the Second Schedule is deposited before completion of every 5 years from the issue date, unless suspended or cancelled by the SLA."
      importantDocuments={[
        "Plant Master File (PMF) - MDR 2017 Format",
        "Device Master File (DMF) per Product",
        "Quality Management System (ISO 13485 / Fifth Schedule)",
        "Valid Test Licence (Form MD-13) & QC Reports",
        "IVD Performance Evaluation Report (for IVDs)",
        "Cover Letter & Firm Constitution Records",
        "Establishment Ownership / Tenancy Agreement",
        "Signed Fifth Schedule Compliance Undertaking",
      ]}
      essentialTips={[
        "Ensure manufacturing premises for Class B devices satisfy every QMS clause laid down in the Fifth Schedule of MDR 2017 before triggering audit.",
        "Format your Device Master File (DMF) and Plant/Site Master File (PMF) strictly according to the Fourth Schedule appendices of MDR 2017.",
        "Confirm all technical product standards and labels conform to MDR 2017 Chapter VI provisions to prevent multi-round SLA queries.",
      ]}
      expertAdvice={[
        "Generate all quality control validation data strictly from batches produced under a valid Form MD-13 Test Licence before applying for Form MD-3.",
        "Track your 5-year retention deadline proactively on SUGAM so permanent MD-5 validity never lapses inadvertently.",
      ]}
      faqs={faqs}
      sidebarTitle="Simplify Your MD-3 Application"
      sidebarIntro="While Class A and B devices carry lower clinical risk, incomplete Plant Master Files or unaligned QMS records stall State FDA approvals for months. NKB Regovanta handles end-to-end MD-3 dossier assembly and inspection readiness."
      sidebarBullets={[
        "MDR 2017 Plant Master File (40+ documents) & DMF preparation",
        "ISO 13485 & Fifth Schedule QMS mock audit",
        "Test Licence (MD-12/13) & QC data alignment",
        "SLA communication & Notified Body audit support",
      ]}
      relatedServices={[
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Loan Licence Class A & B (MD-4 / MD-6)", to: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6" },
        { label: "Test Licence to Manufacture (MD-12 / MD-13)", to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13" },
        { label: "Class A Registration G.S.R. 777(E)", to: "/services/india/class-a-manufacturing-registration-gsr-777e" },
      ]}
    />
  );
}
