import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK Vigilance & Field Safety Corrective Action (FSCA) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MHRA medical device vigilance reporting, MORE portal submissions, Field Safety Corrective Actions (FSCA), Field Safety Notices (FSN), and root-cause CAPA support.",
      },
      { property: "og:title", content: "UK Vigilance & FSCA Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Manage MHRA vigilance reporting, MORE submissions, FSCAs, and Field Safety Notices across Great Britain.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK Vigilance & FSCA Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Manage MHRA vigilance reporting, MORE submissions, FSCAs, and Field Safety Notices.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca",
      },
    ],
  }),
  component: UkVigilancePage,
});

function UkVigilancePage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · MHRA MORE Portal & Safety",
        h1: "UK Vigilance & Field Safety Corrective Action (FSCA)",
        heroSummary:
          "When adverse incidents or field safety risks occur in Great Britain, accurate evaluation, clear Field Safety Notices (FSNs), and structured MHRA MORE portal reporting protect patient safety and regulatory standing. NKB Regovanta supports every step.",
        heroImage: ukHeroImg,
        heroImageAlt: "UK Vigilance and Field Safety Corrective Action FSCA Support",
        ctaLabel: "Discuss UK Vigilance Support",
        overviewHeading: "Structured Safety Escalation Through the MHRA MORE Portal",
        overviewParagraphs: [
          "Manufacturers and UK Responsible Persons (UKRPs) must report qualifying serious incidents, adverse events, and Field Safety Corrective Actions (FSCAs) occurring in Great Britain directly to the MHRA via the Manufacturer's Online Reporting Environment (MORE).",
          "Delayed, unclear, or poorly investigated safety notifications expose brands to enforcement escalation and customer disruption. Our vigilance specialists handle reportability triage, root-cause documentation, FSN drafting, effectiveness tracking, and closure filings cleanly.",
        ],
        highlightTitle: "Core Vigilance Responsibilities",
        highlightPoints: [
          "Rapid reportability triage for Great Britain complaints & events",
          "Accurate initial, follow-up & final MORE portal submissions",
          "Clear customer-facing Field Safety Notice (FSN) authoring",
          "End-to-end FSCA execution, recall tracking & closure proof",
        ],
        pillarsHeading: "Vigilance & FSCA Services",
        pillarsSubheading:
          "Operational safety support protecting patients, distributors, and active UK market access.",
        pillars: [
          {
            title: "Reportability & Incident Triage",
            desc: "Evaluate incoming complaints against UK vigilance criteria to distinguish reportable serious incidents from routine inquiries.",
          },
          {
            title: "MORE Portal Reporting Support",
            desc: "Prepare and verify initial, follow-up, and final Manufacturer Incident Reports aligned with MHRA MORE data schemas.",
          },
          {
            title: "FSCA Planning & Execution",
            desc: "Coordinate product recalls, software patches, field modifications, or advisory notices affecting Great Britain users.",
          },
          {
            title: "Field Safety Notice (FSN) Drafting",
            desc: "Author clear, unambiguous FSN communications guiding hospitals, clinicians, and patients on required protective actions.",
          },
          {
            title: "Root-Cause & CAPA Documentation",
            desc: "Link technical investigations directly into ISO 13485 CAPA, ISO 14971 risk updates, and preventative design controls.",
          },
          {
            title: "UKRP & Authority Liaison",
            desc: "Manage follow-up safety questions from MHRA reviewers through verified closure and reconciliation.",
          },
        ],
        checklistHeading: "Vigilance & FSCA File Checklist",
        checklistItems: [
          "Documented UK reportability decision & incident triage record",
          "Complete MORE portal submission drafts & tracking references",
          "Approved Field Safety Notice (FSN) & distribution reconciliation log",
          "Root-cause investigation & linked CAPA closure evidence",
          "Updated ISO 14971 risk file & PMS trend analysis entries",
        ],
        faqs: [
          {
            q: "What is the MHRA MORE portal?",
            a: "MORE (Manufacturer's Online Reporting Environment) is the official MHRA platform used by manufacturers and UKRPs to submit vigilance incident reports, FSCAs, and trend reports.",
          },
          {
            q: "Must an FSCA occurring outside the UK still be evaluated for Great Britain?",
            a: "Yes. If the same device model or affected batch is supplied in Great Britain, manufacturers must assess whether UK users are impacted and notify MHRA accordingly.",
          },
          {
            q: "Can NKB Regovanta help draft customer-facing Field Safety Notices?",
            a: "Yes. We draft clear, compliant FSNs aligned with MHRA formatting expectations and coordinate reconciliation proof across affected customers.",
          },
        ],
        relatedLinks: [
          { label: "UK PMS, PMSR & PSUR", to: "/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur" },
          { label: "UK Responsible Person (UKRP)", to: "/services/uk/uk-responsible-person-ukrp-services" },
          { label: "MHRA Liaison Support", to: "/services/uk/mhra-liaison" },
          { label: "UK QMS & MDR Alignment", to: "/services/uk/qms-implementation-and-uk-mdr-alignment" },
        ],
      }}
    />
  );
}
