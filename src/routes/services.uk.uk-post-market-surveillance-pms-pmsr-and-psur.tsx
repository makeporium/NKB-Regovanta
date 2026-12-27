import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK Post-Market Surveillance (PMS, PMSR & PSUR) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Great Britain Post-Market Surveillance (PMS) consulting aligned with UK MDR amendments: PMS Plans, PMSRs, PSURs, trend reporting, and MHRA audit readiness.",
      },
      { property: "og:title", content: "UK Post-Market Surveillance (PMS, PMSR & PSUR) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Structure UK MDR-aligned PMS Plans, PMSRs, PSURs, trend analyses, and safety monitoring for Great Britain.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK Post-Market Surveillance (PMS, PMSR & PSUR) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Structure UK MDR-aligned PMS Plans, PMSRs, PSURs, and trend reporting for Great Britain.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
      },
    ],
  }),
  component: UkPmsPage,
});

function UkPmsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · UK PMS, PMSR & PSUR",
        h1: "UK Post-Market Surveillance (PMS, PMSR & PSUR)",
        heroSummary:
          "Strengthened Great Britain Post-Market Surveillance rules under UK MDR 2002 require proactive safety monitoring, formal PMS Plans, periodic PMSR/PSUR outputs, and traceable links to risk management and CAPA. NKB Regovanta builds audit-ready UK PMS systems.",
        heroImage: ukHeroImg,
        heroImageAlt: "UK Post-Market Surveillance PMS PMSR and PSUR Support",
        ctaLabel: "Upgrade Your UK PMS System",
        overviewHeading: "Proactive Lifecycle Safety Monitoring for Great Britain",
        overviewParagraphs: [
          "The MHRA expects manufacturers placing medical devices and IVDs on the Great Britain market to maintain a proactive, proportionate Post-Market Surveillance (PMS) system throughout the lifetime of every device - covering complaint trends, similar-device alerts, literature reviews, and Field Safety Corrective Actions.",
          "Our specialists align your existing EU/global PMS procedures seamlessly with UK-specific PMS Plan, Post-Market Surveillance Report (PMSR), and Periodic Safety Update Report (PSUR) mandates so you stay compliant without redundant workflows.",
        ],
        highlightTitle: "Key UK PMS Deliverables",
        highlightPoints: [
          "Proactive UK-aligned Post-Market Surveillance Plan (PMSP)",
          "PMSR compilation for lower-risk device portfolios",
          "PSUR authoring integrating sales, trend & safety summaries",
          "Direct escalation linkage to UKRP, vigilance & CAPA",
        ],
        pillarsHeading: "UK PMS Consulting Services",
        pillarsSubheading:
          "Complete safety surveillance architecture designed for ongoing MHRA and Approved Body inspections.",
        pillars: [
          {
            title: "UK PMS System Gap Assessment",
            desc: "Benchmark current complaint, vigilance, and PMS procedures against strengthened Great Britain UK MDR PMS requirements.",
          },
          {
            title: "PMS Plan Authoring",
            desc: "Define active data sources, signal thresholds, trend methodologies, similar-device reviews, and benefit-risk reassessment triggers.",
          },
          {
            title: "PMSR & PSUR Preparation",
            desc: "Draft concise, evidence-backed PMSRs and PSURs incorporating incident analyses, FSCA summaries, and sales exposure data.",
          },
          {
            title: "Trend & Signal Analysis",
            desc: "Establish statistical thresholds distinguishing isolated events from reportable increases in severity or frequency.",
          },
          {
            title: "Risk, Clinical & Label Feedback",
            desc: "Document traceable updates feeding verified field findings back into ISO 14971 risk files, CERs/PERs, and IFU warnings.",
          },
          {
            title: "UKRP & MHRA Reporting Sync",
            desc: "Align internal escalation duties with your UK Responsible Person so MHRA requests receive accurate, timely records.",
          },
        ],
        checklistHeading: "UK PMS Readiness Checklist",
        checklistItems: [
          "Approved UK-aligned Post-Market Surveillance Plan per device family",
          "Complaint & adverse-incident trending SOP with defined thresholds",
          "Scheduled PMSR or PSUR authoring workflow and sign-off roles",
          "Direct coordination matrix with your UK Responsible Person (UKRP)",
          "Traceable feedback loop updating risk, clinical & labeling records",
        ],
        faqs: [
          {
            q: "Can we leverage an EU MDR PSUR for Great Britain?",
            a: "Yes, an EU MDR PSUR often serves as a strong foundation, provided UK-specific sales data, Great Britain incident summaries, and UK MDR references are clearly incorporated.",
          },
          {
            q: "Does PMS apply to devices using transitional CE recognition?",
            a: "Yes. Every device placed on the Great Britain market - whether UKCA-marked or CE-marked - must comply with applicable Great Britain PMS requirements.",
          },
          {
            q: "Who holds responsibility for maintaining UK PMS records?",
            a: "The legal manufacturer holds primary responsibility, working in close coordination with the designated UK Responsible Person (UKRP) for MHRA liaison.",
          },
        ],
        relatedLinks: [
          { label: "UK Vigilance & FSCA", to: "/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca" },
          { label: "UK Responsible Person (UKRP)", to: "/services/uk/uk-responsible-person-ukrp-services" },
          { label: "UK QMS & MDR Alignment", to: "/services/uk/qms-implementation-and-uk-mdr-alignment" },
          { label: "UK Regulatory & Clinical Writing", to: "/services/uk/uk-regulatory-and-clinical-writing-services" },
        ],
      }}
    />
  );
}
