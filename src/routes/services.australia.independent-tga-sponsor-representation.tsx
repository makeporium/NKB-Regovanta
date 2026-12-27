import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/independent-tga-sponsor-representation",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Independent TGA Australian Sponsor Representation | NKB Regovanta" },
      {
        name: "description",
        content:
          "Independent regulatory-only Australian Sponsor representation for TGA ARTG entries: unbiased governance, technical file confidentiality, and multi-distributor freedom.",
      },
      { property: "og:title", content: "Independent TGA Australian Sponsor Representation | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Regulatory-only Australian Sponsor representation protecting your ARTG entries, IP, and multi-distributor strategy.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/independent-tga-sponsor-representation" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Independent TGA Australian Sponsor Representation | NKB Regovanta" },
      { name: "twitter:description", content: "Regulatory-only Australian Sponsor representation protecting your ARTG entries and multi-distributor strategy." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/independent-tga-sponsor-representation" }],
  }),
  component: IndependentTgaSponsorPage,
});

function IndependentTgaSponsorPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · Independent Sponsor",
        h1: "Independent TGA Sponsor Representation",
        heroSummary:
          "Separating commercial distribution from legal ARTG ownership gives overseas manufacturers full control over Australian market access. An independent Australian Sponsor safeguards your technical documentation, handles TGA correspondence, and lets you appoint or change distributors freely.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Independent TGA Australian Sponsor Representation",
        ctaLabel: "Appoint an Independent Sponsor",
        overviewHeading: "Why Overseas Manufacturers Choose an Independent Sponsor",
        overviewParagraphs: [
          "Under the Therapeutic Goods Act 1989, every medical device and IVD supplied in Australia must be linked to a legal entity residing in Australia - the Australian Sponsor. When a commercial distributor holds the ARTG entry, changing distributors often means transferring or re-lodging ARTG entries and sharing confidential design dossiers.",
          "An independent, regulatory-only Sponsor removes commercial conflicts of interest: you retain strict confidentiality over your technical documentation, keep stable EP 13 Sponsor labelling across multiple sales channels, and rely on dedicated regulatory experts for audits, vigilance, and recalls.",
        ],
        highlightTitle: "Commercial & Regulatory Advantages",
        highlightPoints: [
          "Full freedom to appoint, add, or replace Australian distributors",
          "Zero commercial conflict or sharing of proprietary tech files",
          "Stable Sponsor name/address on EP 13 labels & IFUs",
          "Dedicated MDIR vigilance, recall & audit liaison",
        ],
        pillarsHeading: "Independent Sponsor Responsibilities",
        pillarsSubheading:
          "Unbiased legal representation built for global medtech and IVD brands expanding across Australia.",
        pillars: [
          { title: "ARTG Entry Holding & Governance", desc: "Act as the named Sponsor on ARTG entries inside TGA Business Services while preserving manufacturer control." },
          { title: "Manufacturer Evidence Verification", desc: "Maintain current EU, MDSAP, FDA, or Health Canada certificates supporting every active ARTG entry." },
          { title: "Essential Principles Record Access", desc: "Ensure compliant, rapid access to technical files and clinical data whenever the TGA issues a request." },
          { title: "MDIR Vigilance & Incident Reporting", desc: "Coordinate adverse-event reportability triage, official submissions, and safety correspondence." },
          { title: "Recall & URPTG Coordination", desc: "Serve as the primary regulatory contact managing corrective actions and Australian recall communications." },
          { title: "Distributor Onboarding Flexibility", desc: "Enable multiple importers and wholesalers to supply legally under one stable ARTG entry." },
        ],
        checklistHeading: "Sponsor Onboarding Checklist",
        checklistItems: [
          "Executed independent Australian Sponsor written agreement",
          "Confirmed device risk classes & GMDN codes across your portfolio",
          "Valid Manufacturer Evidence certificates (EU/MDSAP/FDA/HC)",
          "Signed Australian Declaration of Conformity & EP checklist",
          "Defined adverse-event, complaint & recall escalation contacts",
        ],
        faqs: [
          {
            q: "Can we switch from a distributor Sponsor to an independent Sponsor?",
            a: "Yes. Existing ARTG entries can be transferred to a new Sponsor via TGA Business Services using a documented transfer notification and Sponsor agreement.",
          },
          {
            q: "Do our distributors still need their own ARTG entry?",
            a: "No. Once an independent Sponsor holds the active ARTG inclusion, authorized Australian distributors can import and supply the product under compliant supply-chain agreements.",
          },
          {
            q: "Does the independent Sponsor's name go on our Australian label?",
            a: "Yes. Under Essential Principle 13.2, the Australian Sponsor's name and address must be supplied with the device (on the label, packaging, or accompanying leaflet).",
          },
        ],
        relatedLinks: [
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
          { label: "Importer & Distributor Compliance", to: "/services/australia/australia-importer-distributor-and-supply-chain-compliance" },
          { label: "Vigilance, MDIR & Recalls", to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
        ],
      }}
    />
  );
}
