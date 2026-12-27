import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Changes & Renewals (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE variation notifications and medical device renewals in UAE. Design changes, site transfers, renewals, and technical file updates.",
      },
      { property: "og:title", content: "MOHAP Changes & Renewals (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE variation notifications and medical device renewals in UAE. Design changes, site transfers, renewals, and technical file updates.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Changes & Renewals (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE variation notifications and medical device renewals in UAE. Design changes, site transfers, renewals, and technical file updates.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Change Management (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Post-registration change management, variation submissions, and 5-year renewals for medical devices in the UAE.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEChangeManagementPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "ivory-arch",
  eyebrow: "Variations & Renewals",
  h1: "Changes, Variations, Renewal & Lifecycle Support (UAE)",
  heroSummary:
    "Changes Should Be Assessed Before They Reach the UAE Market. Design, software, manufacturing, supplier, sterilization, labeling and intended-purpose changes can affect the evidence supporting the registered product and may require updates to product, company or local regulatory records.",
  ctaLabel: "Assess a UAE Device Change",
  overviewHeading:
    "Proactive Variation Filing, EDE Transition & 5-Year Renewal Control",
  overviewParagraphs: [
    "Once a medical device or IVD achieves federal registration in the UAE, ongoing commercial supply depends on managing every modification before modified lots reach customs. Design updates, material changes, contract sterilizer transfers, new manufacturing sites, software revisions, bilingual IFU edits, and MAH/distributor updates can all trigger formal notifications or variation applications.",
    "Under Federal Decree-Law No. (38) of 2024, manufacturers transitioning legacy MOHAP registrations into the Emirates Drug Establishment (EDE) framework must also monitor certificate validity dates, renewed Free Sale Certificates, ISO 13485 renewals, and 5-year product registration renewal deadlines carefully to avoid unexpected import stops.",
    "NKB Regovanta provides continuous lifecycle governance. We triage proposed engineering and commercial changes upfront, prepare updated ISO 14971 risk and V&V bridging packages, compile electronic variations, reconcile site/certificate records, and execute timely 5-year renewals.",
  ],
  highlightTitle: "Protecting Uninterrupted UAE Supply",
  highlightPoints: [
    "Pre-shipment impact checks prevent customs holds caused by unapproved revisions.",
    "Clear categorization of internal technical-file updates vs formal variations.",
    "Synchronized certificate renewals covering FSC, ISO 13485, and local licenses.",
    "Structured migration readiness from legacy MOHAP files into the EDE framework.",
  ],
  tableHeading: "Common UAE Post-Approval Changes & Regulatory Actions",
  tableHeaders: ["Change Type", "Typical Trigger", "Required Regulatory Path"],
  tableRows: [
    {
      col1: "Design / Material Edit",
      col2: "Raw material swap, geometry change, energy specs",
      col3: "Safety/performance impact check, bridging data, and variation assessment.",
    },
    {
      col1: "Site / Sterilizer Transfer",
      col2: "New manufacturing facility or sterilization vendor",
      col3: "Updated ISO 13485 scope, validation evidence, and site record amendment.",
    },
    {
      col1: "Software / AI Release",
      col2: "Algorithm revision, UI workflow, security patch",
      col3: "Build tracking, cybersecurity review, and significant vs minor filing.",
    },
    {
      col1: "Labeling & Claims",
      col2: "Updated IFU indications, warnings, or Arabic text",
      col3: "Clinical claim check, artwork update, and variation/notification check.",
    },
    {
      col1: "Corporate / MAH Changes",
      col2: "Legal name, address, or authorized applicant switch",
      col3: "Mandate/certificate updates, company record edits, and transfer planning.",
    },
    {
      col1: "5-Year Renewal",
      col2: "Approaching certificate expiry date",
      col3: "Advance dossier audit, renewed FSC/QMS, and electronic renewal submission.",
    },
  ],
  pillarsHeading: "Six Pillars of UAE Lifecycle Management",
  pillarsSubheading:
    "Keeping authorized registrations, certificates, and commercial shipments synchronized as products evolve.",
  pillars: [
    {
      title: "Pre-Change Impact Triage",
      desc: "Assess planned engineering, supplier, software, or packaging edits before cutover reaches Emirates ports.",
    },
    {
      title: "Notification vs Variation",
      desc: "Route each change accurately between internal QMS records, administrative updates, and formal variations.",
    },
    {
      title: "Bridging Evidence Build",
      desc: "Update ISO 14971 risk files, V&V summaries, and biocompatibility or sterilization justifications cleanly.",
    },
    {
      title: "Certificate Sync Control",
      desc: "Maintain current Free Sale Certificates, CE DoCs, ISO 13485 scopes, and legalized corporate updates.",
    },
    {
      title: "Artwork & Catalogue Sync",
      desc: "Keep model lists, SKU codes, Arabic/English IFUs, and brochures fully aligned with active certificates.",
    },
    {
      title: "5-Year Renewal Readiness",
      desc: "Initiate renewal audits and electronic filings proactively ahead of expiration and EDE transition milestones.",
    },
  ],
  triggers: [
    "Design, raw material, or engineering specification changes planned for a MOHAP-registered device",
    "Manufacturing site relocation, contract sterilizer change, or critical supplier change",
    "Releasing a software version update, algorithmic revision, or cybersecurity patch",
    "Updating product labeling, packaging artwork, or expanding clinical intended use claims",
    "A 5-year MOHAP medical equipment registration certificate renewal date is approaching",
  ],
  challenges: [
    "Does the planned engineering change alter the established MOHAP risk classification or intended purpose?",
    "Does the change require formal MOHAP pre-approval prior to commercial distribution in the UAE?",
    "Do existing pre-clinical bench, biocompatibility, and sterilization test reports still represent the modified device?",
    "Are changes to legal manufacturer corporate data or site addresses reflected across all certificates?",
    "Is the registration renewal application initiated well in advance of the statutory certificate expiration deadline?",
  ],
  supportTitle: "Our Lifecycle Change Management Scope",
  supportItems: [
    "Regulatory change impact assessment against MOHAP regulations and UAE guidance",
    "Change categorization and determination of notification vs formal variation requirements",
    "Technical file update strategy and verification/validation evidence gap closure",
    "Risk management file review and ISO 14971 benefit-risk re-evaluation",
    "Clinical evaluation and IVD performance evidence impact assessment",
    "Manufacturing site, sterilizer, and ISO 13485 QMS certificate change management",
    "Bilingual Arabic/English label and IFU revision review and harmonization",
    "Free Sale Certificate (FSC) renewal and authentication management",
    "MOHAP product registration renewal planning, drafting, and electronic portal submission",
    "Marketing Authorization Holder mandate updates and commercial distributor amendments",
    "Post-market regulatory record and establishment license maintenance",
  ],
  principleTitle: "Lifecycle Assessment Rule:",
  principleText:
    "We ask whether the change alters the regulatory basis on which classification, safety, performance or registration was established. That determines whether the action is a technical-file update, additional validation, local record change, renewal action or another regulatory submission.",
  faqs: [
    {
      q: "Can minor product updates ship to the UAE without regulatory review?",
      a: "Only after a documented change impact assessment confirms the edit does not affect classification, safety, performance, labeling, registered models, manufacturing site data, or certificate scopes.",
    },
    {
      q: "How do legacy MOHAP registrations interact with the EDE transition?",
      a: "Under Federal Decree-Law No. 38 of 2024, existing MOHAP portfolios migrate within structured federal transition periods toward the Emirates Drug Establishment framework while remaining subject to ongoing compliance.",
    },
    {
      q: "What should be prepared ahead of a 5-year renewal?",
      a: "Verify active local applicant licensing, current ISO 13485 certificates, authenticated Free Sale Certificates, accurate model lists, up-to-date bilingual IFUs, and any unreported lifecycle variations.",
    },
    {
      q: "Does transferring production to a new factory trigger a formal filing?",
      a: "Yes. Manufacturing site additions or relocations change the authorized certificate scope and require updated QMS certificates, validation records, and site registration amendments before importing from the new facility.",
    },
  ],
  relatedLinks: [
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "Local Applicant & MAH Services",
      to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    },
    {
      label: "Labeling, IFU & Market Claims",
      to: "/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
    },
  ],
  bottomCtaTitle: "Manage UAE Variations and Registration Renewals with Confidence",
  bottomCtaDesc:
    "Our regulatory team evaluates device changes, compiles variation submissions, and manages 5-year renewals cleanly.",
};

function UAEChangeManagementPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
