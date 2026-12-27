import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-post-market-surveillance-pms-plans",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Post-Market Surveillance (PMS) Plans | NKB Regovanta" },
      {
        name: "description",
        content:
          "Structured Australia TGA Post-Market Surveillance (PMS) plans: complaint trending, MDIR vigilance links, Essential Principles maintenance, and continuous risk monitoring.",
      },
      { property: "og:title", content: "TGA Post-Market Surveillance (PMS) Plans | NKB Regovanta" },
      { property: "og:description", content: "Build audit-ready Australian PMS plans aligned with TGA ongoing compliance and MDIR vigilance." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-post-market-surveillance-pms-plans" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Post-Market Surveillance (PMS) Plans | NKB Regovanta" },
      { name: "twitter:description", content: "Build audit-ready Australian PMS plans aligned with TGA ongoing compliance and MDIR vigilance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/tga-post-market-surveillance-pms-plans" }],
  }),
  component: TgaPmsPlansPage,
});

function TgaPmsPlansPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · TGA Post-Market Compliance",
        h1: "TGA Post-Market Surveillance (PMS) Plans & Maintenance",
        heroSummary:
          "ARTG inclusion comes with continuous legal conditions requiring active monitoring of device safety, clinical performance, complaints, and overseas regulatory actions. NKB Regovanta builds practical Australian PMS plans seamlessly integrated into your global QMS.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA Post-Market Surveillance PMS Plans",
        ctaLabel: "Build Your Australian PMS Plan",
        overviewHeading: "Maintaining Essential Principles Conformity After Launch",
        overviewParagraphs: [
          "Under the Therapeutic Goods Act 1989 and TG (MD) Regulations 2002, Sponsors and manufacturers must systematically review post-market experience, retain complaint and distribution records, evaluate global safety alerts affecting Australian SKUs, and notify TGA of reportable incidents via MDIR.",
          "Our consultants connect Australian Sponsor duties directly to your ISO 13485 complaint, CAPA, risk management, and clinical evaluation cycles so safety signals are caught early and ARTG entries stay audit-ready.",
        ],
        highlightTitle: "Core Australian PMS Elements",
        highlightPoints: [
          "Proactive collection of Australian & global safety/complaint data",
          "Defined triggers for Medical Device Incident Reporting (MDIR)",
          "Recall & Uniform Recall Procedure (URPTG) escalation workflows",
          "Continuous feedback to ISO 14971 risk files & Essential Principles",
        ],
        pillarsHeading: "PMS Plan & Governance Services",
        pillarsSubheading:
          "Practical post-market monitoring without duplicating your EU or US surveillance systems.",
        pillars: [
          { title: "Australian PMS Plan Authoring", desc: "Extend global PMS plans cleanly with TGA statutory reporting rules, Sponsor responsibilities, and ARTG scopes." },
          { title: "Complaint & Trend Monitoring", desc: "Establish structured complaint classification, trending thresholds, and failure-mode review cycles." },
          { title: "Overseas Safety Alert Triage", desc: "Evaluate FDA recalls, EU FSCAs, and Health Canada alerts to determine impact on Australian ARTG entries." },
          { title: "Sponsor-Manufacturer SOP Sync", desc: "Define clear data-sharing, escalation, and record-retention interfaces between the OEM and Australian Sponsor." },
          { title: "Risk & Clinical Feedback Loops", desc: "Document how field findings update benefit-risk conclusions, IFUs, and Essential Principles compliance." },
          { title: "TGA Post-Market Review Support", desc: "Prepare evidence-backed responses when TGA initiates targeted post-market reviews of device categories." },
        ],
        checklistHeading: "Australian PMS Readiness Checklist",
        checklistItems: [
          "Approved PMS Plan referencing active ARTG entries & Sponsor duties",
          "Complaint handling & adverse-event reportability SOPs",
          "Defined MDIR vigilance & URPTG recall escalation matrix",
          "Tracking log for overseas regulatory actions affecting Australian SKUs",
          "Periodic review linking PMS trends to ISO 14971 & CAPA records",
        ],
        faqs: [
          {
            q: "Can we adapt our EU MDR PMS Plan for Australia?",
            a: "Yes. Global or EU MDR PMS Plans can be leveraged cleanly by adding an Australian addendum covering Sponsor duties, MDIR reporting, URPTG recalls, and ARTG entries.",
          },
          {
            q: "Does TGA monitor overseas safety events?",
            a: "Yes. Manufacturers and Sponsors must assess overseas recalls and regulatory actions affecting the same devices supplied in Australia.",
          },
          {
            q: "Are post-market obligations mandatory for Class I devices too?",
            a: "Yes. Class I devices remain fully subject to Essential Principles, complaint handling, incident reporting, and recall readiness obligations.",
          },
        ],
        relatedLinks: [
          { label: "Vigilance, MDIR & Recalls", to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
          { label: "ARTG Variations", to: "/services/australia/tga-artg-variations-and-significant-change-support" },
          { label: "Essential Principles & Tech Docs", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
        ],
      }}
    />
  );
}
