import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute("/services/new-zealand/wand-notification")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ WAND Notification & Medsafe Database | NKB Regovanta" },
      {
        name: "description",
        content:
          "WAND database filing with Medsafe in NZ - 30-day statutory notifications, GMDN descriptors, and product identifier entry for medical devices.",
      },
      { property: "og:title", content: "NZ WAND Notification & Medsafe Database | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "WAND database filing with Medsafe in NZ - 30-day statutory notifications, GMDN descriptors, and product identifier entry for medical devices.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/new-zealand/wand-notification",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ WAND Notification & Medsafe Database | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "WAND database filing with Medsafe in NZ - 30-day statutory notifications, GMDN descriptors, and product identifier entry for medical devices.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/wand-notification",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand WAND Notification & Medsafe Database Filing",
          description:
            "End-to-end WAND database notification filing, GMDN coding, 30-day statutory compliance, and amendment management for medical device sponsors in New Zealand.",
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
  component: NZWandNotificationPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "silver-fern",
  eyebrow: "Medsafe WAND Database",
  h1: "WAND Notification & Sponsor Readiness (Medsafe)",
  heroSummary:
    "WAND Notification Is a Legal Notification - Not a Product Approval. For most medical devices, the New Zealand Sponsor must notify prescribed information to the Web Assisted Notification of Devices (WAND) database within 30 calendar days of becoming the sponsor. The sponsor is also responsible for ensuring that notified information remains accurate and is corrected when it changes.",
  ctaLabel: "Prepare Your WAND Notification",
  overviewHeading:
    "Accurate 30-Day WAND Database Filing Under the 2003 Regulations",
  overviewParagraphs: [
    "Under the Medicines (Database of Medical Devices) Regulations 2003 - remaining fully in force following repeal of the Therapeutic Products Act 2023 - every New Zealand Sponsor supplying non-exempt medical devices must enter prescribed notification details into Medsafe's Web Assisted Notification of Devices (WAND) database within 30 calendar days of first supply or import.",
    "Because WAND does not perform pre-market technical approval, the legal burden rests completely on the Sponsor to verify every submitted field: legal manufacturer name and address, Schedule 2 risk class, accurate GMDN descriptor, intended purpose, and mandatory product identifiers (make, model, catalogue codes) for Class IIb, Class III, and AIMD devices.",
    "NKB Regovanta prepares, verifies, and audits complete WAND submissions - including multi-importer notification alignment and post-notification amendment workflows - so your sponsor entries remain fully defensible during any Medsafe compliance inquiry.",
  ],
  highlightTitle: "Essential WAND Compliance Rules",
  highlightPoints: [
    "Mandatory notification within 30 calendar days of becoming the NZ Sponsor.",
    "WAND listing does not equal Medsafe approval or safety endorsement.",
    "Each importer-device combination typically requires its own sponsor entry.",
    "Inaccurate or outdated WAND fields must be corrected promptly by the sponsor.",
  ],
  tableHeading: "WAND Notification Dataset & Verification Checklist",
  tableHeaders: ["WAND Field Group", "Required Information", "Quality Control Check"],
  tableRows: [
    {
      col1: "Sponsor Account",
      col2: "Resident NZ entity details & delegated administrators",
      col3: "Matches Companies Office legal name, NZ address, and active contact.",
    },
    {
      col1: "Manufacturer Details",
      col2: "Legal manufacturer name & physical manufacturing site",
      col3: "Identical to ISO 13485, CE DoC, and primary packaging labels.",
    },
    {
      col1: "Risk Classification",
      col2: "Schedule 2 class (I, Is/Im, IIa, IIb, III, AIMD)",
      col3: "Independently verified under NZ rules, not copied blindly from overseas.",
    },
    {
      col1: "GMDN & Description",
      col2: "GMDN code, preferred term & intended purpose",
      col3: "Accurately mirrors IFU indications and technology scope.",
    },
    {
      col1: "Product Identifiers",
      col2: "Make, model, catalogue/part codes (Class IIb/III/AIMD)",
      col3: "Exact SKU alignment across shipping invoices and device artwork.",
    },
    {
      col1: "Post-Filing Updates",
      col2: "Corrections, additions, sponsor/address updates",
      col3: "Maintained continuously as models, sites, or sponsors evolve.",
    },
  ],
  pillarsHeading: "Six Pillars of Our WAND Notification Service",
  pillarsSubheading:
    "Making sure every electronic entry stands up to regulatory scrutiny long after database confirmation.",
  pillars: [
    {
      title: "30-Day Clock Tracking",
      desc: "Align import arrivals with sponsor onboarding so mandatory notifications never miss statutory deadlines.",
    },
    {
      title: "GMDN & Class Verification",
      desc: "Double-check Schedule 2 risk tiers and GMDN preferred terms before committing permanent database records.",
    },
    {
      title: "Manufacturer Data Sync",
      desc: "Reconcile legal manufacturer corporate names and site addresses identically against global certificates.",
    },
    {
      title: "Higher-Risk Identifiers",
      desc: "Validate required product make, model, and catalogue identifiers for Class IIb, III, and AIMD entries.",
    },
    {
      title: "Multi-Importer Mapping",
      desc: "Coordinate parallel WAND entries cleanly where multiple independent NZ importers distribute the same device.",
    },
    {
      title: "Ongoing Record Hygiene",
      desc: "Track amendments, discontinuations, and sponsor administrator changes to keep WAND continuously accurate.",
    },
  ],
  triggers: [
    "A New Zealand Sponsor must notify a medical device or SaMD to the Medsafe WAND database within 30 calendar days",
    "Transitioning an existing product line or adding new models, sizes, or catalogue codes to WAND",
    "Correcting or updating manufacturer, sponsor, intended purpose, or classification data in WAND",
    "Establishing multi-importer WAND notification records for the same foreign-manufactured device",
  ],
  challenges: [
    "Has the notification been submitted within 30 calendar days of the device first arriving in New Zealand?",
    "Does the declared GMDN descriptor accurately match the intended clinical use of the product?",
    "Are manufacturer legal name and address details identical to overseas regulatory certificates?",
    "For Class IIb, III, and AIMD devices, are all required product identifiers accurately entered in WAND?",
    "Is there a documented process to notify Medsafe promptly whenever notified WAND information changes?",
  ],
  supportTitle: "Our WAND Notification Support Scope",
  supportItems: [
    "WAND sponsor account setup, delegation, and administrator readiness",
    "Manufacturer corporate detail and manufacturing site verification",
    "Device notification strategy and model family grouping assessment",
    "Risk-class (Schedule 2) and GMDN preferred term review",
    "Product identifier (make, model, catalogue/part number) review for higher-risk devices",
    "WAND electronic form compilation, data-entry, and submission support",
    "Post-notification verification and confirmation record archiving",
    "WAND database correction and update support when device details change",
    "Sponsor detail, corporate address, or authorized administrator change filings",
    "Statutory 30-day timeline compliance management for imported consignments",
  ],
  principleTitle: "Quality Check Rule:",
  principleText:
    "We quality-check the regulatory basis behind each WAND field. The objective is not just to complete the database entry, but to ensure the sponsor can stand behind the classification, GMDN, manufacturer details, intended purpose and device information declared in WAND.",
  faqs: [
    {
      q: "Does a WAND notification prove Medsafe approved my device?",
      a: "No. WAND is strictly a notification database. Listing confirms the sponsor notified required details; it does not represent Medsafe endorsement, approval, or technical evaluation.",
    },
    {
      q: "When does the 30-day WAND notification clock start for imports?",
      a: "Medsafe interprets the 30 calendar day notification window as starting when the device first arrives in New Zealand for supply.",
    },
    {
      q: "If two importers bring in the same device, does one WAND entry cover both?",
      a: "No. WAND notifications are specific to each sponsor-device combination, so each qualifying importer carries its own notification obligation.",
    },
    {
      q: "Are IVDs required to be notified in WAND?",
      a: "No. IVDs are currently exempt from mandatory WAND notification, though voluntary notification is available and other Medicines Act obligations still apply.",
    },
  ],
  relatedLinks: [
    {
      label: "Classification & Schedule 2",
      to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    },
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
    {
      label: "Change & Lifecycle Support",
      to: "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
    },
    {
      label: "Importer & Supply Chain",
      to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    },
  ],
  bottomCtaTitle: "Notify Your Medical Devices to Medsafe's WAND Database",
  bottomCtaDesc:
    "Our New Zealand regulatory specialists manage WAND database submissions, verify GMDN descriptors, and ensure statutory compliance.",
};

function NZWandNotificationPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
