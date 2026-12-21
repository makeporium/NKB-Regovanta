import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "Does ISO 13485:2016 certification fulfill Indian Good Manufacturing Practices (GMP)?",
    answer:
      "Not by itself. While ISO 13485:2016 is a voluntary international Quality Management System (QMS) standard for medical devices and IVDs, Indian MDR 2017 Fifth Schedule compliance is a statutory legal mandate enforced by CDSCO and State Licensing Authorities. Harmonizing both into a single QMS satisfies both audits seamlessly.",
  },
  {
    question: "Why is ISO 13485 important for Indian medical device and IVD manufacturers?",
    answer:
      "ISO 13485 applies tighter risk management, cleanroom control, sterilization validation, and product traceability safeguards than general quality standards, reducing clinical defects and accelerating CDSCO Form MD-5, MD-6, MD-9, and MD-10 licensing reviews.",
  },
  {
    question: "Is an existing ISO 9001 certificate sufficient for medical device or IVD manufacturing?",
    answer:
      "No. ISO 9001 lacks medical-device-specific controls such as risk management files, sterile barrier validation, technical Device Master File governance, and post-market vigilance. Regulatory authorities and notified bodies expect ISO 13485:2016 compliance.",
  },
  {
    question: "Which edition of ISO 13485 is currently recognized?",
    answer:
      "The current international standard is ISO 13485:2016 (released in March 2016), which serves as the benchmark for Indian Notified Body QMS assessments and export registrations.",
  },
  {
    question: "Who is eligible to apply for ISO 13485 certification in India?",
    answer:
      "Any Indian organization involved in designing, manufacturing, assembling, packaging, warehousing, or distributing medical devices and In-Vitro Diagnostics (IVDs) can establish an ISO 13485 QMS and undergo Accredited Notified Body certification.",
  },
  {
    question: "Does ISO 13485 impose product laboratory testing mandates?",
    answer:
      "ISO 13485 governs the Quality Management System rather than acting as a device-specific laboratory test standard; however, it requires documented verification, validation, and testing controls wherever applicable to your product risk class.",
  },
] as const;

export const Route = createFileRoute("/services/india/iso-13485-certification-assistance")({
  component: IndiaIso13485Page,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ISO 13485 Certification Assistance in India (MD & IVD) | NKB Regovanta" },
      {
        name: "description",
        content:
          "India ISO 13485:2016 certification consulting for medical device & IVD manufacturers. QMS setup, MDR 2017 Fifth Schedule alignment, and Notified Body audits.",
      },
      { property: "og:title", content: "ISO 13485 Certification Assistance in India (MD & IVD) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "India ISO 13485:2016 certification consulting for medical device & IVD manufacturers. QMS setup, MDR 2017 Fifth Schedule alignment, and Notified Body audits.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/iso-13485-certification-assistance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ISO 13485 Certification Assistance in India (MD & IVD) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "India ISO 13485:2016 certification consulting for medical device & IVD manufacturers. QMS setup, MDR 2017 Fifth Schedule alignment, and Notified Body audits.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/iso-13485-certification-assistance" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Medical Device & IVD ISO 13485 Certification Assistance in India",
              description:
                "India ISO 13485:2016 certification consulting for medical device & IVD manufacturers. QMS setup, MDR 2017 Fifth Schedule alignment, and Notified Body audits.",
              url: "https://www.nkbregovanta.com/services/india/iso-13485-certification-assistance",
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
                  name: "India ISO 13485 Assistance",
                  item: "https://www.nkbregovanta.com/services/india/iso-13485-certification-assistance",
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

function IndiaIso13485Page() {
  return (
    <IndiaServiceDetailView
      eyebrow="MDR 2017 Fifth Schedule & ISO 13485:2016"
      backLink={{ label: "Back to MD Manufacturers Guide", to: "/india-regulatory-services/medical-device-for-manufacturer" }}
      breadcrumbLabel="India ISO 13485 Assistance"
      title="ISO 13485 Certification Assistance for Medical Devices & IVDs in India"
      subtitle="Implement a practical, audit-ready ISO 13485:2016 Quality Management System harmonized directly with India's MDR 2017 Fifth Schedule for seamless Notified Body certification and CDSCO manufacturing approvals."
      timeline="6 to 9 Months"
      validity="Depends on Accredited NB (Typically 3 Yrs)"
      govtFeeSummary="Varies by Scope & Headcount"
      authoritySummary="Accredited Notified Body"
      overviewTitle="Medical Device & IVD ISO 13485 Certification Overview in India"
      overviewParagraphs={[
        "ISO 13485:2016 is the dedicated international Quality Management System (QMS) standard developed for medical device and In-Vitro Diagnostic (IVD) designers, manufacturers, contract sterilizers, suppliers, and distributors. Under India's Medical Devices Rules, 2017, maintaining notarized ISO 13485 certification and operating a Fifth Schedule QMS are foundational prerequisites for Form MD-3/MD-5, Form MD-4/MD-6, Form MD-7/MD-9, and Form MD-8/MD-10 licensing.",
        "Certification follows the Plan-Do-Check-Act (PDCA) lifecycle. Organizations document Quality Manuals, Standard Operating Procedures (SOPs), and Device/IVD files, operate real production records against those procedures, complete internal pre-assessment audits, and undergo formal Stage 1 and Stage 2 audits by an Accredited Notified Body (spanning 2 to 10+ audit days depending on site complexity).",
      ]}
      whoCanApply="Indian designers, domestic manufacturers, loan licensees, OEM component suppliers, testing labs, and authorized distributors handling Medical Devices or In-Vitro Diagnostics."
      comparisonCards={[
        {
          title: "ISO 13485:2016 Certification Focus",
          description:
            "Audited by an Accredited Notified Body across design controls, document traceability, CAPA, cleanroom monitoring, and post-market feedback loops.",
          bullets: [
            "6 to 9 months structured QMS rollout",
            "2 to 10 on-site Notified Body audit days based on org size",
            "Builds export readiness alongside domestic licensing",
          ],
        },
        {
          title: "MDR 2017 Fifth Schedule Harmonization",
          description:
            "Aligns Indian manufacturing site records so one integrated Quality Management System passes both Accredited NB reviews and State FDA / CDSCO inspections.",
          bullets: [
            "Supports MD-3 / MD-5 (Class A-B) & MD-7 / MD-9 (Class C-D)",
            "Supports MD-4 / MD-6 & MD-8 / MD-10 loan manufacturing",
            "Avoids maintaining duplicate conflicting QMS SOP sets",
          ],
        },
      ]}
      flowchartTitle="ISO 13485 PDCA & Notified Body Certification Flowchart"
      flowchartAriaLabel="Six-stage ISO 13485 certification flowchart in India covering scope definition, notified body selection, QMS setup, PDCA operation, internal pre-assessment audit, and Accredited Notified Body certification"
      flowchartSteps={[
        { step: "STEP 01", title: "Define Scope & Gap", subtitle: "Objectives & Product Coverage" },
        { step: "STEP 02", title: "Select Notified Body", subtitle: "Accredited Certification Partner" },
        { step: "STEP 03", title: "Build QMS & SOPs", subtitle: "Manuals, Risk & 5th Schedule" },
        { step: "STEP 04", title: "Operate PDCA Cycle", subtitle: "Execute & Record Live Batches" },
        { step: "STEP 05", title: "Internal & Pre-Audit", subtitle: "Close Gaps Before External Visit" },
        { step: "STEP 06", title: "NB Certification Audit", subtitle: "2-10 Days Audit & Certificate", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Define Certification Scope & Regulatory Objectives",
          description:
            "Map exact manufacturing sites, cleanrooms, sterile/non-sterile processes, and product families (Medical Devices or IVDs) to be certified.",
        },
        {
          title: "Step 2: Select an Accredited Notified Body",
          description:
            "Shortlist an accredited Notified Body whose accreditation scope covers your risk class and commercial market roadmap.",
        },
        {
          title: "Step 3: Establish QMS Architecture & Mandatory Procedures",
          description:
            "Author the Quality Manual, Medical Device / IVD Files, Document Control SOPs, Design & Development controls, and MDR 2017 Fifth Schedule procedures.",
        },
        {
          title: "Step 4: Implement the PDCA Cycle Across Operations",
          description:
            "Train plant teams, run real manufacturing/QC records in compliance with SOPs, and generate verifiable batch, calibration, and training logs.",
        },
        {
          title: "Step 5: Complete Internal & Mock Pre-Assessment Audits",
          description:
            "Conduct full internal audits and Management Review meetings to close minor/major non-conformities ahead of external assessment.",
        },
        {
          title: "Step 6: Undergo Notified Body Audit (2 to 10+ Days)",
          description:
            "Host Stage 1 documentation review and Stage 2 on-site audit by the Accredited Notified Body to secure your ISO 13485:2016 certificate.",
        },
      ]}
      feeBreakdown={[
        "Notified Body audit and certification fees depend on organization headcount, number of sites, cleanroom/sterilization scope, and product complexity.",
        "NKB Regovanta consulting fees cover gap analysis, SOP authoring, training, and mock audits tailored to your facility scale.",
      ]}
      validityNote="ISO 13485:2016 certificate validity and surveillance audit intervals are set by the issuing Accredited Notified Body (commonly a 3-year cycle with annual surveillance audits) and usually take 6 to 9 months to achieve initially."
      importantDocuments={[
        "Quality Management System Manual",
        "Medical Device / IVD Technical Files",
        "Document & Record Control Procedures",
        "Mandatory Personnel Training Procedures",
        "Design & Development Control Records",
        "Responsibility & Authority Matrices",
        "ISO 14971 Risk Management & CAPA SOPs",
        "Internal Audit & Management Review Records",
      ]}
      essentialTips={[
        "Initiate QMS setup 6 to 9 months ahead of target CDSCO Form MD-3, MD-4, MD-7, or MD-8 licence submission dates.",
        "Do not treat ISO 9001 certificates as a substitute - Indian device regulators and accredited auditors require dedicated ISO 13485:2016 compliance.",
        "Verify your Document Control, Design Control, and Training matrices trace seamlessly to actual batch manufacturing records.",
      ]}
      expertAdvice={[
        "Draft your ISO 13485 SOPs and MDR 2017 Fifth Schedule compliance records together from day one to avoid costly re-authoring before CDSCO inspection.",
        "Run at least one full Management Review cycle with closed CAPA actions before inviting the Accredited Notified Body for Stage 2.",
      ]}
      faqs={faqs}
      sidebarTitle="Achieve ISO 13485 Without Delays"
      sidebarIntro="Building QMS manuals that look good on paper yet fail plant-floor audits stalls CDSCO approvals. NKB Regovanta integrates ISO 13485:2016 directly into your daily operations and MDR 2017 Fifth Schedule controls."
      sidebarBullets={[
        "Plant-floor gap assessment & MDR Fifth Schedule mapping",
        "Complete Quality Manual, SOPs & Device/IVD File templates",
        "Team training, internal audit & CAPA closure guidance",
        "On-site coordination during Accredited Notified Body audits",
      ]}
      relatedServices={[
        { label: "Class A & B Mfg Licence (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
        { label: "Class C & D Mfg Licence (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
        { label: "Medical Device Manufacturers Hub", to: "/india-regulatory-services/medical-device-for-manufacturer" },
        { label: "IVD Manufacturers Hub", to: "/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer" },
      ]}
    />
  );
}
