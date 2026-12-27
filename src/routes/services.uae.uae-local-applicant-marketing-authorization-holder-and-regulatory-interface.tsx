import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UAE Local Applicant & MAH Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "Licensed UAE medical warehouse and marketing office representation for MOHAP / EDE registration. MAH setup, regulatory agreements, and lifecycle governance.",
      },
      { property: "og:title", content: "UAE Local Applicant & MAH Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Licensed UAE medical warehouse and marketing office representation for MOHAP / EDE registration. MAH setup, regulatory agreements, and lifecycle governance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UAE Local Applicant & MAH Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Licensed UAE medical warehouse and marketing office representation for MOHAP / EDE registration. MAH setup, regulatory agreements, and lifecycle governance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "UAE Local Authorized Applicant & MAH Services",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "UAE Local Authorized Applicant and MAH services for medical device market access under MOHAP and Emirates Drug Establishment regulations.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAELocalApplicantPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "sapphire-split",
  eyebrow: "Licensed UAE Representation",
  h1: "UAE Local Applicant, Marketing Authorization Holder & Regulatory Interface",
  heroSummary:
    "Local Representation Is a Regulatory Control Point - Not Only an Address. MOHAP requires the Marketing Authorization Holder company and product manufacturing sites to be registered before product registration, and the applicant for medical-equipment registration must be an appropriately licensed medical warehouse or marketing office. This makes the local regulatory interface central to both submission and lifecycle compliance.",
  ctaLabel: "Strengthen Your UAE Local Regulatory Interface",
  overviewHeading:
    "Independent MAH Governance & Multi-Distributor Flexibility in the UAE",
  overviewParagraphs: [
    "International manufacturers without a licensed healthcare establishment in the UAE cannot submit product registrations directly. Federal rules require both the Marketing Authorization Holder (MAH) and manufacturing site(s) to be registered, while the local applicant filing the product dossier must be a licensed medical warehouse or marketing office authorized to interface with MOHAP and the Emirates Drug Establishment (EDE).",
    "Significantly, Federal Decree-Law No. (38) of 2024 reinforces supply-chain security by enabling manufacturers to structure multiple authorized distribution channels rather than locking registrations to a single exclusive commercial agent. Separating regulatory ownership from commercial distribution preserves your IP, dossier control, and negotiation flexibility.",
    "NKB Regovanta helps overseas manufacturers evaluate, qualify, and govern licensed UAE local applicants. We draft clear authorization and quality agreements, coordinate MAH and site registrations, manage official correspondence and vigilance escalation, and support clean transfers when commercial partnerships evolve.",
  ],
  highlightTitle: "Protecting Your UAE Regulatory Control",
  highlightPoints: [
    "Decouple federal registration governance from exclusive single-distributor contracts.",
    "Confirm active UAE medical warehouse or marketing office licensing scope.",
    "Formalize technical file access, change notification, and vigilance SLA clauses.",
    "Enable multiple authorized importers under Decree-Law No. 38 of 2024 principles.",
  ],
  tableHeading: "UAE Local Representation Roles & Accountabilities",
  tableHeaders: ["Stakeholder Role", "Primary Regulatory Function", "Key Control Requirement"],
  tableRows: [
    {
      col1: "Legal Manufacturer",
      col2: "Design, QMS, technical file, safety & change ownership",
      col3: "Provides timely updates on design changes, recalls, and certificate renewals.",
    },
    {
      col1: "Marketing Auth. Holder (MAH)",
      col2: "Holds company & site registration records federally",
      col3: "Registered corporate details matching FSC, DoC, and manufacturing site lists.",
    },
    {
      col1: "Local Applicant / Office",
      col2: "Submits filings and manages authority correspondence",
      col3: "Active UAE medical warehouse or marketing office license covering device scope.",
    },
    {
      col1: "Commercial Distributors",
      col2: "Importation, warehousing, hospital supply & complaints",
      col3: "Bound by quality agreements for batch traceability and incident escalation.",
    },
  ],
  pillarsHeading: "Six Pillars of Compliant UAE Local Representation",
  pillarsSubheading:
    "Structuring a resilient local interface that defends your product approvals, IP, and commercial agility across all Emirates.",
  pillars: [
    {
      title: "Applicant Qualification",
      desc: "Verify licensing scope, operating status, and technical capability before appointing a medical warehouse or marketing office.",
    },
    {
      title: "MAH & Site Registration",
      desc: "Complete federal company registration and manufacturing facility onboarding prior to product dossier submission.",
    },
    {
      title: "Agreement & IP Protection",
      desc: "Structure written mandate and quality agreements defining confidentiality, SLA timing, and termination/transfer rights.",
    },
    {
      title: "Authority Liaison Hub",
      desc: "Track official notifications, technical review questions, inspection notices, and renewal windows cleanly.",
    },
    {
      title: "Vigilance & Recall Interface",
      desc: "Connect global QA teams directly with local complaint intake, adverse event reporting, and FSCA execution.",
    },
    {
      title: "Agent Transition Planning",
      desc: "Manage orderly documentation handover and certificate transfers whenever commercial distribution models change.",
    },
  ],
  triggers: [
    "A foreign manufacturer without a commercial presence in the UAE requires an authorized local applicant",
    "Selecting and qualifying a licensed medical warehouse or marketing office to submit MOHAP registrations",
    "Establishing regulatory governance between the overseas manufacturer, MAH, and local distributors",
    "Restructuring or transferring MOHAP product registrations between commercial agents in the UAE",
  ],
  challenges: [
    "Does the local applicant hold an active MOHAP license for a medical warehouse or marketing office?",
    "Does the regulatory agreement protect manufacturer IP while fulfilling statutory reporting duties?",
    "Can the local applicant produce technical files immediately upon official MOHAP inspector request?",
    "How quickly must the manufacturer notify the local applicant of design changes, safety alerts, or global recalls?",
    "Are commercial distributor arrangements kept distinct from regulatory registration ownership?",
  ],
  supportTitle: "Our Local MAH & Representation Scope",
  supportItems: [
    "Local applicant / Marketing Authorization Holder (MAH) eligibility and readiness assessment",
    "MOHAP company registration and manufacturing-site registration coordination",
    "Licensed medical warehouse and marketing office operating scope review",
    "Manufacturer-Local Applicant authorization agreement and regulatory mandate alignment",
    "Controlled access protocols for technical files, clinical evaluations, and quality documentation",
    "MOHAP official correspondence and technical query coordination",
    "Customer complaint intake, adverse event vigilance, and market-action escalation pathways",
    "Lifecycle variation, regulatory amendment, and 5-year registration renewal communication",
    "Control of local product records, manufacturer data, and commercial importation permissions",
    "Regulatory handover and transfer planning when commercial distribution arrangements change",
  ],
  principleTitle: "Governance Philosophy:",
  principleText:
    "We establish who owns each regulatory action, what information must be available locally, how quickly safety or change information must flow, and how local records remain synchronized with the manufacturer's controlled technical documentation.",
  faqs: [
    {
      q: "Who can act as the local applicant for UAE medical device registration?",
      a: "The applicant must be an appropriately licensed UAE medical warehouse or marketing office registered inside the federal authority portal alongside the MAH company and manufacturing site.",
    },
    {
      q: "Can manufacturers appoint more than one distributor in the UAE?",
      a: "Federal Decree-Law No. 38 of 2024 promotes supply-chain flexibility by allowing multiple authorized distribution channels rather than confining products to one exclusive agent, provided licensing and quality agreements stay aligned.",
    },
    {
      q: "Why avoid giving full dossier control to a single sales distributor?",
      a: "If commercial terms change or sales underperform, tied registrations can stall market supply. Clear separation of regulatory governance and contractual transfer rights protects long-term market continuity.",
    },
    {
      q: "What obligations persist after product approval is granted?",
      a: "Ongoing duties include receiving authority notices, forwarding adverse events and complaints, supporting FSCAs or recalls, keeping licenses current, maintaining records, and coordinating variations and 5-year renewals.",
    },
  ],
  relatedLinks: [
    {
      label: "Medical Warehouse & Supply Chain",
      to: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    },
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "Post-Market Vigilance & FSCA",
      to: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    },
    {
      label: "Changes, Variations & Renewals",
      to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    },
  ],
  bottomCtaTitle: "Establish Independent UAE Local Applicant & MAH Governance",
  bottomCtaDesc:
    "Our specialists coordinate licensed medical warehouse interfaces, manage federal communications, and safeguard product registrations.",
};

function UAELocalApplicantPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
