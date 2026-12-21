import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "How long does CDSCO take to approve a Major post-approval change?",
    answer:
      "Under the Sixth Schedule of MDR 2017, the Central Licensing Authority (CDSCO) typically evaluates Major change notifications within 60 days; if no approval or rejection is communicated within 60 days, such change is deemed approved unless earlier objected.",
  },
  {
    question: "Does a minor label update (e.g., an international partner's country licence number) require prior CDSCO notification?",
    answer:
      "Yes. Any label revision other than minor changes in font size, font type, colour, or layout design is categorized as a Major change under the Sixth Schedule and requires prior CDSCO approval before placing updated packs on the Indian market.",
  },
  {
    question: "Will changing the Indian Authorized Agent require a post-approval change or a brand-new licence?",
    answer:
      "A change in the Indian Authorized Agent for imported medical devices or IVDs requires submitting a fresh Import Licence application rather than a simple post-approval change amendment.",
  },
  {
    question: "What are the main Major post-approval changes for IVDs and Medical Devices?",
    answer:
      "Major changes requiring prior authority approval include changes to construction material, design affecting intended use/performance/stability, intended use, sterilization method, approved shelf-life, domestic/overseas manufacturer name or site address, labels (beyond colour/font), primary packaging material, or quality-impacting manufacturing/testing equipment.",
  },
  {
    question: "Is there any government fee for submitting a Sixth Schedule post-approval change notification?",
    answer:
      "No statutory government fee is levied by CDSCO for post-approval change notifications filed under MDR 2017.",
  },
] as const;

export const Route = createFileRoute("/services/india/post-approval-changes-medical-devices-and-ivd")({
  component: PostApprovalChangesPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Post-Approval Changes for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "description",
        content:
          "CDSCO Sixth Schedule post-approval changes for medical devices and IVDs in India. Major vs minor notifications, shelf-life, labels, and site updates.",
      },
      { property: "og:title", content: "Post-Approval Changes for Medical Devices & IVDs | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "CDSCO Sixth Schedule post-approval changes for medical devices and IVDs in India. Major vs minor notifications, shelf-life, labels, and site updates.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/post-approval-changes-medical-devices-and-ivd",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Post-Approval Changes for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "CDSCO Sixth Schedule post-approval changes for medical devices and IVDs in India. Major vs minor notifications, shelf-life, labels, and site updates.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/post-approval-changes-medical-devices-and-ivd",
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
              name: "CDSCO Post-Approval Changes for Medical Devices and In-Vitro Diagnostics",
              description:
                "CDSCO Sixth Schedule post-approval change notifications and amendments for approved medical devices and IVDs in India.",
              url: "https://www.nkbregovanta.com/services/india/post-approval-changes-medical-devices-and-ivd",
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
                  name: "Post-Approval Changes",
                  item: "https://www.nkbregovanta.com/services/india/post-approval-changes-medical-devices-and-ivd",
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

function PostApprovalChangesPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="MDR 2017 Sixth Schedule Lifecycle Governance"
      backLink={{ label: "Back to Diagnostic Kits Guide", to: "/india-regulatory-services/diagnostic-kit" }}
      breadcrumbLabel="Post-Approval Changes"
      title="Post-Approval Changes for Medical Devices & In-Vitro Diagnostics in India"
      subtitle="Manage Major and Minor lifecycle updates to approved Form MD-15 import licences and MD-5/6/9/10 manufacturing licences cleanly under the MDR 2017 Sixth Schedule without risking customs holds or suspension."
      timeline="60 Days (Major) / 30 Days Notify (Minor)"
      validity="Co-Terminus With Active Licence"
      govtFeeSummary="Nil (No Notification Fee)"
      authoritySummary="CDSCO / State Licensing Authority"
      overviewTitle="Sixth Schedule Post-Approval Change Management"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017 (Sixth Schedule), any domestic manufacturer or Indian Authorized Agent implementing technical, labelling, packaging, manufacturing site, or shelf-life modifications to an already approved medical device or In-Vitro Diagnostic (IVD) kit must notify or obtain prior approval from the licensing authority before placing modified stock on the Indian market.",
        "MDR 2017 divides post-approval modifications into Major Changes (requiring prior CDSCO/SLA approval within 60 days before implementation) and Minor Changes (permitting implementation alongside formal notification to the authority within 30 days).",
      ]}
      whoCanApply="Indian manufacturers holding valid Form MD-5, MD-6, MD-9, or MD-10 licences, and Authorized Indian Agents managing valid Form MD-15 import licences for overseas manufacturers."
      comparisonCards={[
        {
          title: "Major Changes (Prior Approval - 60 Days)",
          description:
            "Modifications impacting safety, performance, shelf-life, intended use, or core statutory identity require prior CDSCO clearance:",
          bullets: [
            "Materials of construction, sterilization method, or approved shelf-life",
            "Design, intended use, primary packaging, or quality-critical processes",
            "Manufacturer name/address changes & text label updates (non-cosmetic)",
          ],
        },
        {
          title: "Minor Changes (30-Day Post Notification)",
          description:
            "Controlled updates not affecting quality, safety, intended use, performance, or stability must be reported within 30 days:",
          bullets: [
            "Non-critical design tweaks without clinical/performance impact",
            "Process, equipment, or QC refinements not altering device quality",
            "Secondary outer carton changes excluding primary sterile packaging",
          ],
        },
      ]}
      flowchartTitle="Sixth Schedule Post-Approval Change Flowchart"
      flowchartAriaLabel="Five-stage Sixth Schedule post-approval change flowchart covering change impact classification, before-and-after comparison table preparation, GHTF reference proof assembly, SUGAM notification filing, and 30-day or 60-day regulatory clearance"
      flowchartSteps={[
        { step: "STEP 01", title: "Impact Classification", subtitle: "Major vs Minor (6th Schedule)" },
        { step: "STEP 02", title: "Comparison Matrix", subtitle: "Existing vs Proposed + Rationale" },
        { step: "STEP 03", title: "GHTF & Validation", subtitle: "Reference Approvals & Stability" },
        { step: "STEP 04", title: "SUGAM Submission", subtitle: "Upload Under Active Licence" },
        { step: "STEP 05", title: "Cleared Implementation", subtitle: "60-Day Approval / 30-Day Notice", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Audit Change Impact Against Sixth Schedule Rules",
          description:
            "Evaluate every engineering, labelling, shelf-life, packaging, or supplier modification against MDR 2017 Sixth Schedule criteria to classify it accurately as Major or Minor.",
        },
        {
          title: "Step 2: Build Side-by-Side Comparison Table & Rationale",
          description:
            "Draft a crisp parameter-by-parameter Comparison Table documenting approved versus proposed specifications alongside scientific/stability justification.",
        },
        {
          title: "Step 3: Attach Existing Licence, GHTF Approvals & Validation Data",
          description:
            "Include active Form MD-15 / MD-5 / MD-9 licence copies, GHTF country change approvals (for imports), revised labels/IFU, and stability/verification reports.",
        },
        {
          title: "Step 4: File Online on SUGAM & Track Endorsement",
          description:
            "Submit via the SUGAM portal with zero statutory fee (note: Major changes wait up to 60 days before Indian release; Minor changes must be notified within 30 days).",
        },
      ]}
      feeBreakdown={[
        "Post-Approval Change Notification Fee (Major or Minor): INR 0",
        "Note: Changing the Indian Authorized Agent or adding wholly new sites triggers a fresh Form MD-14 / MD-15 filing under Schedule II fees.",
      ]}
      validityNote="Post-approval endorsements amend and remain co-terminus with your existing active Import Licence (Form MD-15) or Manufacturing Licence (MD-5/6/9/10). Modified stock cannot legally enter India prior to clearing Major change timelines."
      importantDocuments={[
        "Valid Import (MD-15) or Manufacturing Licence Copy",
        "Detailed Parameter-by-Parameter Comparison Table",
        "Technical / Scientific Rationale for Each Change",
        "GHTF Country Change Approval Certificate (Imports)",
        "Updated Stability / Verification Data (Shelf-Life/Design)",
        "Revised Device Labels, Pack Artwork & IFU",
      ]}
      essentialTips={[
        "Never ship modified packs, extended expiry dates, or changed primary packaging into India before obtaining clearance for Sixth Schedule Major changes.",
        "Submit GHTF country change approvals and MDR 2017 formatted supporting data so CDSCO examiners can endorse updates without repeated queries.",
        "Keep a clear Comparison Table listing 'Approved vs. Proposed' plus exact justification for every affected parameter.",
      ]}
      expertAdvice={[
        "Notify Minor changes strictly within 30 days of implementation and retain full change-control records in your QMS for inspection.",
        "Always check whether an overseas entity restructuring or Authorized Agent switch triggers a fresh licence requirement rather than a post-approval variation.",
      ]}
      faqs={faqs}
      sidebarTitle="Keep Approved Licences Compliant"
      sidebarIntro="Unnotified shelf-life extensions, artwork edits, or site updates routinely cause customs holds at Indian ports. NKB Regovanta manages Sixth Schedule filings seamlessly for global brands and domestic plants."
      sidebarBullets={[
        "Major vs. Minor Sixth Schedule regulatory triage",
        "CDSCO-ready before/after Comparison Matrices",
        "GHTF reference proof & stability package review",
        "End-to-end SUGAM submission & Authorized Agent support",
      ]}
      relatedServices={[
        { label: "Diagnostic Kits (IVD) Hub", to: "/india-regulatory-services/diagnostic-kit" },
        { label: "Authorized Agent in India", to: "/services/india/authorized-agent-in-india" },
        { label: "Import Licence MD-14 & MD-15", to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15" },
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
      ]}
    />
  );
}
