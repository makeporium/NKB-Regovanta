import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Medsafe WAND Change Management | NKB Regovanta" },
      {
        name: "description",
        content:
          "Medical device change management for New Zealand - WAND updates, sponsor variations, engineering revisions, and lifecycle governance under Medsafe.",
      },
      { property: "og:title", content: "Medsafe WAND Change Management | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Medical device change management for New Zealand - WAND updates, sponsor variations, engineering revisions, and lifecycle governance under Medsafe.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medsafe WAND Change Management | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Medical device change management for New Zealand - WAND updates, sponsor variations, engineering revisions, and lifecycle governance under Medsafe.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand WAND Changes, Variations & Lifecycle Support",
          description:
            "WAND database updates, sponsor record variations, and medical device lifecycle change management under Medsafe regulations in New Zealand.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "New Zealand" },
        }),
      },
    ],
  }),
  component: NZChangeManagementPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "silver-fern",
  eyebrow: "WAND Updates & Lifecycle",
  h1: "Change, Notification & Lifecycle Support (New Zealand)",
  heroSummary:
    "Changes Can Affect WAND Data, Classification and the Sponsor Declaration. Device, manufacturer, sponsor, intended-purpose and product-information changes should be assessed before implementation because they may affect the New Zealand classification, WAND record, technical evidence, labelling or post-market controls.",
  ctaLabel: "Assess a New Zealand Device Change",
  overviewHeading:
    "Maintaining Accurate WAND Entries & Substantiated Technical Files",
  overviewParagraphs: [
    "Under the Medicines (Database of Medical Devices) Regulations 2003, New Zealand Sponsors carry an ongoing legal duty to keep notified WAND information accurate. Whenever an engineering change, material swap, manufacturing site move, software update, GMDN revision, or corporate restructuring alters declared facts, records must be corrected promptly.",
    "Beyond database accuracy, significant device modifications can invalidate existing Schedule 2 risk classifications, biocompatibility or sterilization reports, ISO 14971 risk controls, or product IFUs. Assessing changes before modified batches arrive in New Zealand prevents non-compliant supply.",
    "NKB Regovanta serves as your lifecycle governance partner - running pre-change impact assessments, updating technical files and risk rationales, submitting WAND amendments or new notifications, and synchronizing sponsor/importer changes cleanly.",
  ],
  highlightTitle: "Protecting Ongoing WAND Accuracy",
  highlightPoints: [
    "Pre-change screening avoids shipping modified SKUs under stale WAND records.",
    "Clear decision separating internal updates, WAND edits, or new notifications.",
    "Technical files, ISO 14971 risk, and IFUs stay synchronized with manufacturing.",
    "Smooth sponsor, manufacturer name, and corporate address updates in Medsafe.",
  ],
  tableHeading: "Common New Zealand Device Changes & Regulatory Impact",
  tableHeaders: ["Change Type", "Typical Trigger", "Required Lifecycle Action"],
  tableRows: [
    {
      col1: "Design / Material Edit",
      col2: "Raw material change, geometry update, new specs",
      col3: "Safety/risk impact review, bridging V&V/biocomp & class re-check.",
    },
    {
      col1: "Manufacturing / Sterilizer",
      col2: "Plant move, contract sterilizer, critical supplier",
      col3: "Validation evidence update, QMS sync & WAND site correction.",
    },
    {
      col1: "Software / AI Release",
      col2: "New algorithm, UI workflow, security patch",
      col3: "Version lock check, cybersecurity review & WAND record update if needed.",
    },
    {
      col1: "Intended Use / Labels",
      col2: "Expanded indications, claims, or warning revisions",
      col3: "Schedule 2 re-check, Section 58 ad review & GMDN/WAND update.",
    },
    {
      col1: "Corporate / Sponsor Edit",
      col2: "Legal name change, address, or new NZ Sponsor",
      col3: "Prompt WAND database update or new sponsor-specific notification.",
    },
  ],
  pillarsHeading: "Six Pillars of NZ Lifecycle Change Control",
  pillarsSubheading:
    "Keeping WAND entries, sponsor declarations, and substantiation files current throughout commercial supply.",
  pillars: [
    {
      title: "Pre-Change Triage",
      desc: "Evaluate engineering, supplier, software, and labeling edits before modified goods reach NZ ports.",
    },
    {
      title: "Amendment vs New Entry",
      desc: "Decide accurately whether a change requires editing an existing WAND record or filing a fresh notification.",
    },
    {
      title: "Risk & V&V Bridging",
      desc: "Update ISO 14971 risk analyses, verification rationales, and sterilization/biocomp summaries cleanly.",
    },
    {
      title: "GMDN & Class Review",
      desc: "Confirm expanded claims or technologies have not shifted Schedule 2 risk tiers or GMDN descriptors.",
    },
    {
      title: "Sponsor & Entity Updates",
      desc: "Process legal manufacturer renames, site changes, and NZ Sponsor administrator transitions promptly.",
    },
    {
      title: "Continuous Record Sync",
      desc: "Archive change rationales so sponsors can answer Medsafe inquiries with one coherent history.",
    },
  ],
  triggers: [
    "Design, raw material, or engineering specification changes planned for a device notified in WAND",
    "Manufacturing site transfer, contract sterilizer change, or critical component supplier change",
    "Releasing a software version update, algorithmic revision, or cybersecurity patch",
    "Updating product labeling, packaging artwork, or expanding clinical intended use claims",
    "A change in New Zealand Sponsor, importer corporate details, or local distributor arrangements",
  ],
  challenges: [
    "Does the planned engineering change alter the established Schedule 2 risk classification or intended purpose?",
    "Does the change require an update to existing WAND records within statutory regulatory timeframes?",
    "Do existing pre-clinical bench, biocompatibility, and sterilization test reports still represent the modified device?",
    "Are changes to legal manufacturer corporate data or site addresses reflected across all technical records?",
    "Is notified WAND information corrected promptly when it becomes inaccurate, in line with sponsor obligations?",
  ],
  supportTitle: "Our Lifecycle Change Management Scope",
  supportItems: [
    "Regulatory change impact assessment against New Zealand legal requirements and Medsafe guidance",
    "Change categorization and determination of WAND notification amendment vs new notification",
    "Technical file update strategy and verification/validation evidence gap closure",
    "Risk management file review and ISO 14971 benefit-risk re-evaluation",
    "Clinical evaluation and IVD performance evidence impact assessment",
    "Manufacturing site, sterilizer, and ISO 13485 QMS certificate change management",
    "Label and IFU revision review and harmonization with technical evidence",
    "GMDN code / device-description change assessment and WAND record correction",
    "Sponsor and importer change management in the Medsafe database",
    "Post-market regulatory record maintenance and lifecycle governance",
  ],
  principleTitle: "Lifecycle Assessment Rule:",
  principleText:
    "We determine whether the change requires technical-evidence updates, a new or amended WAND notification, correction of sponsor/manufacturer data, revised labelling, additional validation or another lifecycle action. WAND information that becomes inaccurate should be corrected promptly in accordance with sponsor obligations.",
  faqs: [
    {
      q: "Must sponsors update WAND when manufacturer details change?",
      a: "Yes. Sponsors are required to ensure notified WAND information stays accurate and correct inaccurate entries promptly.",
    },
    {
      q: "Does changing the New Zealand Sponsor transfer the old WAND entry automatically?",
      a: "No. Because WAND notifications are tied to the sponsor-device combination, the incoming sponsor must ensure its own active WAND notification is properly established.",
    },
    {
      q: "Could adding a new clinical claim change Schedule 2 classification?",
      a: "Yes. Expanding indications, patient population, or diagnostic claims can elevate a device's risk class and require updated evidence, GMDN checks, and WAND updates.",
    },
    {
      q: "Should discontinued devices be marked inactive in WAND?",
      a: "Yes. Maintaining accurate supply status keeps Medsafe records clean while sponsors still retain historic distribution and safety records.",
    },
  ],
  relatedLinks: [
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "Classification & Schedule 2",
      to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    },
    {
      label: "Labelling, IFU & Advertising",
      to: "/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
    },
  ],
  bottomCtaTitle: "Manage WAND Database Variations and Lifecycle Compliance",
  bottomCtaDesc:
    "Our regulatory strategists assess change impact, submit WAND database updates, and maintain sponsor compliance.",
};

function NZChangeManagementPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
