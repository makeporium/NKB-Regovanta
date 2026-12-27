import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-australian-sponsor-services-and-governance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Australian Sponsor Services & Governance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Comprehensive Australian Sponsor governance for TGA compliance: ARTG lifecycle control, statutory record retention, MDIR vigilance, recalls, and TGA liaison.",
      },
      { property: "og:title", content: "TGA Australian Sponsor Services & Governance | NKB Regovanta" },
      { property: "og:description", content: "Structured Australian Sponsor governance, ARTG compliance, vigilance, and TGA liaison services." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-australian-sponsor-services-and-governance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Australian Sponsor Services & Governance | NKB Regovanta" },
      { name: "twitter:description", content: "Structured Australian Sponsor governance, ARTG compliance, vigilance, and TGA liaison." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/tga-australian-sponsor-services-and-governance" }],
  }),
  component: TgaSponsorServicesPage,
});

function TgaSponsorServicesPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · Sponsor Governance",
        h1: "Australian Sponsor Services & Governance",
        heroSummary:
          "Under Australia's Therapeutic Goods Act 1989, the Australian Sponsor carries ongoing statutory accountability for ARTG entries, Essential Principles access, TGA liaison, vigilance reporting, and recall execution. NKB Regovanta establishes clear, auditable Sponsor governance.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA Sponsor Services and Governance",
        ctaLabel: "Discuss Sponsor Governance",
        overviewHeading: "Structured Accountability Between Manufacturer & Sponsor",
        overviewParagraphs: [
          "Every overseas manufacturer entering Australia must legally appoint a resident Australian Sponsor. Beyond filing ARTG applications, the Sponsor must hold ongoing agreements granting access to complete conformity evidence, supply details on Essential Principle 13 labels, maintain distribution traceability, and interact directly with TGA inspectors.",
          "Poorly defined Sponsor-manufacturer agreements expose both parties to compliance gaps during audits, recalls, or adverse incidents. We establish clear SOPs, escalation matrices, and document governance protecting your Australian market continuity.",
        ],
        highlightTitle: "Core Sponsor Legal Duties",
        highlightPoints: [
          "Maintain valid ARTG entries & Manufacturer Evidence records",
          "Ensure Essential Principles evidence is accessible on TGA request",
          "Execute MDIR vigilance reporting & URPTG recall duties",
          "Display Sponsor name & address under Essential Principle 13.2",
        ],
        pillarsHeading: "Sponsor Governance Services",
        pillarsSubheading:
          "Practical legal, operational, and documentation controls supporting overseas manufacturers.",
        pillars: [
          { title: "Sponsor Agreements & Mandates", desc: "Draft clear regulatory agreements detailing ARTG ownership, record access, confidentiality, and termination transfers." },
          { title: "Ongoing ARTG Portfolio Audits", desc: "Reconcile active ARTG entries, certificates, variants, and annual charges continuously." },
          { title: "TGA Inspection & Request Liaison", desc: "Serve as the organized point of contact coordinating prompt responses to TGA correspondence." },
          { title: "Distribution & Importer Oversight", desc: "Define clean workflows linking Sponsors, importers, and wholesalers for traceability and batch tracking." },
          { title: "Vigilance & Recall Interfaces", desc: "Maintain tested escalation procedures for serious incidents, overseas safety alerts, and Australian recalls." },
          { title: "Sponsor Transfer Management", desc: "Execute seamless ARTG transfers when consolidating distributors or shifting to an independent Sponsor." },
        ],
        checklistHeading: "Sponsor Governance Checklist",
        checklistItems: [
          "Signed Australian Sponsor written agreement with confidentiality terms",
          "Up-to-date registry of active ARTG entries & certificate expiry dates",
          "Verified procedure for rapid Technical File retrieval on TGA request",
          "Approved EP 13 labelling displaying Sponsor name & Australian address",
          "Documented MDIR incident, overseas-alert & URPTG recall SOPs",
        ],
        faqs: [
          {
            q: "Can one manufacturer have multiple Australian Sponsors?",
            a: "Yes, for different products or commercial agreements, though each individual ARTG entry is held by exactly one named Australian Sponsor.",
          },
          {
            q: "What records must the Sponsor keep accessible?",
            a: "Distribution records, customer complaints, incident reports, current Declarations of Conformity, Manufacturer Evidence, and rapid access to technical documentation.",
          },
          {
            q: "Is an importer automatically the Australian Sponsor?",
            a: "Only if designated to hold the ARTG entry. Otherwise, an independent Sponsor holds the ARTG while importers/distributors operate under supply agreements.",
          },
        ],
        relatedLinks: [
          { label: "Independent TGA Sponsor", to: "/services/australia/independent-tga-sponsor-representation" },
          { label: "Importer & Distributor Compliance", to: "/services/australia/australia-importer-distributor-and-supply-chain-compliance" },
          { label: "Vigilance, MDIR & Recalls", to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
        ],
      }}
    />
  );
}
