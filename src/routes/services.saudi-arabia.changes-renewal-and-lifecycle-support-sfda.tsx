import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Variations & MDMA Renewal Support | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA change notification and regulatory variation management in Saudi Arabia. MDMA amendments, site additions, renewals, and technical updates.",
      },
      { property: "og:title", content: "SFDA Variations & MDMA Renewal Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA change notification and regulatory variation management in Saudi Arabia. MDMA amendments, site additions, renewals, and technical updates.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Variations & MDMA Renewal Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA change notification and regulatory variation management in Saudi Arabia. MDMA amendments, site additions, renewals, and technical updates.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Change Management (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA post-registration change management for medical devices in Saudi Arabia - significant and non-significant changes, notifications, and re-registration.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiChangeManagementPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "Variations & Renewals",
  h1: "Changes, Renewal & Lifecycle Support (SFDA)",
  heroSummary:
    "A Change Can Affect the Regulatory Basis of the MDMA. Design, software, manufacturing, supplier, sterilization, labeling and intended-purpose changes should be assessed before implementation because they may affect technical documentation, marketing authorization information, QMS controls or local regulatory records.",
  ctaLabel: "Assess a Saudi Device Change",
  overviewHeading:
    "SFDA Change Notifications, MDMA Variations & Continuous Renewals",
  overviewParagraphs: [
    "Maintaining uninterrupted market access in Saudi Arabia requires disciplined lifecycle governance after initial MDMA approval. Engineering modifications, material substitutions, new manufacturing or sterilization sites, software patches, added model variants, labeling edits, and Authorized Representative updates can all alter the regulatory basis recorded in the GHAD portal.",
    "Shipping modified products before assessing whether SFDA requires a formal pre-approval variation, administrative notification, Saudi-DI UDI update, or internal technical file revision creates immediate customs clearance and compliance risks. Likewise, failing to track MDMA and establishment license renewal windows risks sudden supply disruption.",
    "NKB Regovanta acts as your ongoing SFDA lifecycle partner. We perform pre-change regulatory impact assessments, categorize notifications versus formal variations, update ISO 14971 risk and V&V dossiers, reconcile Arabic/English artwork and Saudi-DI records, and manage GHAD renewals ahead of expiry.",
  ],
  highlightTitle: "Protecting Market Continuity",
  highlightPoints: [
    "Pre-change screening avoids importing unapproved design, site, or label revisions.",
    "Clear categorization between internal updates, notifications, and formal variations.",
    "Synchronized updates across GHAD MDMAs, ISO 13485 certificates, and Saudi-DI UDI.",
    "Proactive renewal management prevents authorization lapses and port holds.",
  ],
  tableHeading: "Common Post-Approval Changes & SFDA Regulatory Impact",
  tableHeaders: ["Change Category", "Typical Trigger Example", "Primary Regulatory Action"],
  tableRows: [
    {
      col1: "Design / Material Change",
      col2: "Raw material swap, geometry change, new energy output",
      col3: "Safety/performance impact check, V&V/biocomp bridging, and variation assessment.",
    },
    {
      col1: "Manufacturing / Sterilizer",
      col2: "Site transfer, new contract sterilizer, critical supplier",
      col3: "Updated ISO 13485/process validation evidence and GHAD site amendment.",
    },
    {
      col1: "Software / AI Update",
      col2: "New algorithm release, UI workflow, security patch",
      col3: "Build control review, cybersecurity check, and significant vs minor classification.",
    },
    {
      col1: "Labeling & Claims",
      col2: "Updated IFU indication, warning, or Arabic text",
      col3: "Clinical claim check, artwork alignment, and change notification where required.",
    },
    {
      col1: "Administrative / AR Updates",
      col2: "Legal name, address, or Authorized Representative switch",
      col3: "Mandate/certificate updates, GHAD record revision, and Saudi-DI/label check.",
    },
    {
      col1: "MDMA & License Renewal",
      col2: "Approaching expiry of MDMA or establishment license",
      col3: "Advance dossier audit, current QMS verification, and timely GHAD renewal filing.",
    },
  ],
  pillarsHeading: "Six Pillars of SFDA Lifecycle Governance",
  pillarsSubheading:
    "Keeping authorized technical files, certificates, and commercial shipments synchronized as your product evolves.",
  pillars: [
    {
      title: "Pre-Change Impact Triage",
      desc: "Evaluate planned R&D, supplier, software, or commercial edits before cutover to prevent unapproved imports.",
    },
    {
      title: "Variation vs Notification Routing",
      desc: "Classify changes accurately against SFDA guidance to choose internal documentation, notification, or formal variation.",
    },
    {
      title: "Risk & Evidence Bridging",
      desc: "Update ISO 14971 risk files, V&V summaries, and biocompatibility or sterilization rationales for modified SKUs.",
    },
    {
      title: "Site & Certificate Sync",
      desc: "Align updated ISO 13485 certificates, legal entity names, and sterilized/outsourced site listings across GHAD.",
    },
    {
      title: "Labeling & UDI Control",
      desc: "Assess whether edits trigger Arabic/English artwork changes or updated Saudi-DI UDI records prior to shipping.",
    },
    {
      title: "Proactive Renewal Tracking",
      desc: "Audit dossiers, AR mandates, and valid certificates well ahead of MDMA and establishment license expiration.",
    },
  ],
  triggers: [
    "Design, raw material, or engineering specification changes planned for an MDMA-authorized device",
    "Manufacturing site transfer, contract sterilizer change, or critical component supplier replacement",
    "Releasing a software version update, cybersecurity patch, or new algorithmic capability",
    "Updating product labeling, packaging artwork, or expanding clinical intended use claims",
    "An MDMA marketing authorization or establishment license renewal date is approaching",
  ],
  challenges: [
    "Does the planned engineering change alter the established SFDA risk classification or intended use?",
    "Does the change require formal SFDA pre-approval prior to commercial distribution in the Kingdom?",
    "Do existing pre-clinical bench, biocompatibility, and sterilization test reports still represent the modified device?",
    "Are changes to legal manufacturer corporate data or site addresses reflected across all certificates?",
    "Is the MDMA renewal application initiated well in advance of the statutory expiration deadline?",
  ],
  supportTitle: "Our Lifecycle Change Management Scope",
  supportItems: [
    "Regulatory change impact assessment against SFDA regulations and guidance",
    "Change categorization and determination of notification vs formal variation requirements",
    "Technical file update strategy and verification/validation evidence gap closure",
    "Risk management file review and ISO 14971 benefit-risk re-evaluation",
    "Clinical evaluation and IVD performance evidence impact assessment",
    "Manufacturing site, sterilizer, and ISO 13485 QMS certificate change management",
    "Arabic/English label and IFU revision review and harmonization",
    "Saudi-DI UDI database update and trigger analysis",
    "MDMA marketing authorization renewal planning, drafting, and GHAD submission",
    "Authorized Representative mandate updates and commercial distributor amendments",
    "Post-market regulatory record and establishment license maintenance",
  ],
  principleTitle: "Lifecycle Assessment Rule:",
  principleText:
    "We ask whether the change alters the regulatory basis on which safety, performance, classification or authorization was demonstrated. That determines whether the action is a technical-file update, validation requirement, notification, authorization amendment or another regulatory step.",
  faqs: [
    {
      q: "Can minor product changes be implemented without updating SFDA?",
      a: "It depends on whether the edit impacts safety, performance, classification, intended purpose, labeling, site data, or authorized certificates. Always document a regulatory change impact assessment before implementation.",
    },
    {
      q: "What happens if we transfer manufacturing to a new plant or contract sterilizer?",
      a: "Manufacturing site and sterilization source changes directly affect authorization scope and QMS certificates. Supporting validation evidence and updated site documentation must be processed through GHAD before shipping product from the new site.",
    },
    {
      q: "Does adding a new indication or marketing claim trigger a formal variation?",
      a: "Yes. Expanding clinical intended use or claims changes the evidence basis of the MDMA and requires supporting clinical/performance data plus regulatory authorization before appearing on Saudi labels or promotions.",
    },
    {
      q: "What should be reviewed ahead of an MDMA renewal?",
      a: "Confirm active AR mandate validity, current ISO 13485 QMS certificates, accurate device model lists, any unreported lifecycle changes, up-to-date Arabic/English IFUs, and resolved post-market vigilance commitments.",
    },
  ],
  relatedLinks: [
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Labeling, IFU & Saudi-DI UDI",
      to: "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
    },
    {
      label: "Saudi Authorized Representative",
      to: "/services/saudi-arabia/authorized-representative",
    },
  ],
  bottomCtaTitle: "Manage SFDA MDMA Variations and Renewal Submissions",
  bottomCtaDesc:
    "Our regulatory strategists assess change impact, submit variation applications via GHAD, and manage MDMA renewals.",
};

function SaudiChangeManagementPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
