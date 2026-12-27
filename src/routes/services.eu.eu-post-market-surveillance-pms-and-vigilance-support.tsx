import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Post-Market Surveillance (PMS) & Vigilance | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU MDR and IVDR Post-Market Surveillance (PMS) consulting: PMS Plans, PMSRs, PSURs, PMCF/PMPF integration, vigilance reporting, FSCA, and CAPA lifecycle support.",
      },
      {
        property: "og:title",
        content: "EU Post-Market Surveillance (PMS) & Vigilance | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "EU MDR/IVDR PMS Plans, PMSRs, PSURs, vigilance reporting, and FSCA management to retain CE marking.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-post-market-surveillance-pms-and-vigilance-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EU Post-Market Surveillance (PMS) & Vigilance | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "EU MDR/IVDR PMS Plans, PMSRs, PSURs, vigilance reporting, and FSCA management to retain CE marking.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-post-market-surveillance-pms-and-vigilance-support",
      },
    ],
  }),
  component: EUPmsVigilancePage,
});

function EUPmsVigilancePage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · PMS, PSUR & Vigilance",
        h1: "EU Post-Market Surveillance (PMS) & Vigilance Support",
        heroSummary:
          "Retaining CE marking under EU MDR (2017/745) and IVDR (2017/746) requires a proactive, continuous Post-Market Surveillance system. NKB Regovanta connects complaint tracking, vigilance reporting, risk management updates, PSUR/PMSR authoring, and PMCF/PMPF follow-ups into one audit-ready lifecycle.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR Post-Market Surveillance and Vigilance Support",
        ctaLabel: "Discuss EU PMS Support",
        overviewHeading: "Keeping Your CE Mark Audit-Ready After Launch",
        overviewParagraphs: [
          "Under EU MDR Articles 83-86 and EU IVDR Articles 78-81, manufacturers must systematically gather, record, and analyze quality, performance, and safety data throughout a device's commercial lifetime. Post-market findings must feed directly back into risk management, clinical or performance evaluations, IFUs, and CAPA processes.",
          "Our specialists structure practical, proportionate PMS workflows tailored to your device class - reducing Notified Body audit findings while protecting patients and commercial continuity across Europe.",
        ],
        highlightTitle: "Core EU PMS Obligations",
        highlightPoints: [
          "Proactive Post-Market Surveillance Plan (PMSP) per device family",
          "PMSR (Class I / A-B) or Periodic Safety Update Report (PSUR)",
          "Serious incident evaluation, vigilance reporting & trend reports",
          "Field Safety Corrective Actions (FSCA) & Field Safety Notices (FSN)",
        ],
        pillarsHeading: "End-to-End PMS & Vigilance Services",
        pillarsSubheading:
          "Integrated safety monitoring, periodic reporting, and authority escalation across all classes.",
        pillars: [
          {
            title: "PMS Plan (PMSP) Authoring",
            desc: "Define proactive data sources, signal thresholds, complaint trending methods, literature monitoring, and feedback loops to risk and clinical files.",
          },
          {
            title: "PMSR & PSUR Compilation",
            desc: "Draft compliant Post-Market Surveillance Reports and Periodic Safety Update Reports summarizing benefit-risk conclusions, sales volume, and CAPA actions.",
          },
          {
            title: "Vigilance & Serious Incident Reporting",
            desc: "Evaluate reportability criteria, draft Manufacturer Incident Reports (MIR), and coordinate notifications with Competent Authorities and your EAR.",
          },
          {
            title: "FSCA & Field Safety Notices (FSN)",
            desc: "Structure corrective field actions, customer-facing FSN drafts, effectiveness checks, and closure documentation.",
          },
          {
            title: "PMCF & PMPF Integration",
            desc: "Connect Post-Market Clinical Follow-Up (MDR) and Performance Follow-Up (IVDR) activities directly with CER/PER lifecycle updates.",
          },
          {
            title: "CAPA & Risk File Feedback",
            desc: "Ensure confirmed field trends trigger timely updates across ISO 14971 risk files, Technical Documentation, and labelling.",
          },
        ],
        checklistHeading: "PMS System Readiness Checklist",
        checklistItems: [
          "Approved PMS Plan (PMSP) aligned with device risk class & intended use",
          "SOPs linking complaints, vigilance, trend reporting, and CAPA",
          "Defined PMCF / PMPF strategy (or documented rationale if not applicable)",
          "Scheduled PMSR or PSUR authoring & review cycle",
          "Documented coordination workflow with your EU Authorized Representative",
          "Traceable feedback loop updating CER/PER, risk files & SSCP (where required)",
        ],
        faqs: [
          {
            q: "What is the difference between a PMSR and a PSUR under EU MDR?",
            a: "A PMSR applies to Class I medical devices and summarizes post-market data and corrective actions. A PSUR is required for Class IIa, IIb, and III devices and includes benefit-risk conclusions, PMCF findings, and estimated population exposure.",
          },
          {
            q: "Does PMS data need to update the Clinical Evaluation Report?",
            a: "Yes. EU MDR requires ongoing post-market findings to feed continuously into the CER and ISO 14971 risk management file.",
          },
          {
            q: "Can NKB Regovanta coordinate with our EU Authorized Representative during a vigilance event?",
            a: "Yes. We help prepare incident reports, FSN text, and trend analyses so your manufacturer team and EAR respond accurately and consistently.",
          },
        ],
        relatedLinks: [
          {
            label: "PMCF Strategy & Execution",
            to: "/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution",
          },
          {
            label: "IVDR PMPF Strategy",
            to: "/services/eu/ivdr-pmpf",
          },
          {
            label: "EU MDR CER Strategy",
            to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
          },
          {
            label: "EU Authorized Representative (EAR)",
            to: "/services/eu/european-authorized-representative-ec-rep-ear-services",
          },
        ],
      }}
    />
  );
}
