import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/uk-approved-body-and-conformity-assessment-readiness",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK Approved Body & Conformity Assessment Readiness | NKB Regovanta" },
      {
        name: "description",
        content:
          "Prepare for UKCA certification with a designated UK Approved Body under UK MDR 2002: scope checks, technical file readiness, mock audits, and deficiency remediation.",
      },
      { property: "og:title", content: "UK Approved Body & Conformity Assessment Readiness | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Scope matching, dossier readiness, mock audits, and deficiency defense for UK Approved Body UKCA assessments.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/uk-approved-body-and-conformity-assessment-readiness",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK Approved Body & Conformity Assessment Readiness | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Prepare for UKCA certification with a designated UK Approved Body under UK MDR 2002.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/uk-approved-body-and-conformity-assessment-readiness",
      },
    ],
  }),
  component: UkApprovedBodyPage,
});

function UkApprovedBodyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · UKCA Conformity Assessment",
        h1: "UK Approved Body & Conformity Assessment Readiness",
        heroSummary:
          "Devices requiring UKCA certification must pass conformity assessment with an MHRA-designated UK Approved Body. NKB Regovanta matches your scope, audits technical files and QMS documentation, runs mock inspections, and guides responses to assessment findings.",
        heroImage: ukHeroImg,
        heroImageAlt: "UK Approved Body Conformity Assessment Readiness",
        ctaLabel: "Prepare for Approved Body Audit",
        overviewHeading: "Passing UKCA Conformity Assessment on the First Cycle",
        overviewParagraphs: [
          "UK Approved Bodies evaluate both Quality Management Systems (ISO 13485 aligned with UK MDR 2002) and Technical Documentation for Class Is, Im, IIa, IIb, and III medical devices as well as higher-risk IVDs seeking the UKCA mark.",
          "Because designated Approved Body capacity is limited, submitting an incomplete or poorly indexed dossier triggers expensive deferrals. Our readiness audits mirror real reviewer checklists so your team enters assessment confident and organized.",
        ],
        highlightTitle: "Core Assessment Focus Areas",
        highlightPoints: [
          "Verified UK Approved Body designation scope for your product category",
          "Organized, bookmarked Technical File aligned with UK MDR 2002",
          "Integrated ISO 13485 QMS covering UKRP, PMS & vigilance SOPs",
          "Defensible clinical evaluation, risk & testing traceability",
        ],
        pillarsHeading: "Approved Body Readiness Services",
        pillarsSubheading:
          "End-to-end support from initial scope selection through UKCA certificate issuance.",
        pillars: [
          {
            title: "Approved Body Scope Matching",
            desc: "Verify MHRA-designated UK Approved Bodies hold exact scope coverage for your device class, technology, and sterilization type.",
          },
          {
            title: "Technical File Readiness Audit",
            desc: "Benchmark dossiers against UK MDR 2002 essential requirements, harmonized/designated standards, and evidence consistency.",
          },
          {
            title: "ISO 13485 QMS Pre-Assessment",
            desc: "Test whether procedures, CAPA records, supplier controls, and UK vigilance workflows withstand auditor scrutiny.",
          },
          {
            title: "Mock Audits & Team Coaching",
            desc: "Run realistic simulated assessments preparing technical, QA, and leadership owners for live auditor questions.",
          },
          {
            title: "Finding & CAPA Remediation",
            desc: "Author structured root-cause analyses, corrective evidence packages, and formal responses to close non-conformities.",
          },
          {
            title: "Ongoing Surveillance Readiness",
            desc: "Support annual surveillance reviews, significant change notifications, and certificate renewal submissions.",
          },
        ],
        checklistHeading: "UKCA Audit Readiness Checklist",
        checklistItems: [
          "Confirmed UK Approved Body designation matching device classification",
          "Complete, indexed Technical Documentation & Essential Requirements checklist",
          "Updated ISO 14971 risk management & clinical/performance evaluation",
          "ISO 13485 QMS incorporating UK MDR 2002 & UKRP procedures",
          "Current test reports referencing applicable designated standards",
          "Draft UKCA labeling, IFU & Declaration of Conformity",
        ],
        faqs: [
          {
            q: "Can a European Notified Body issue a UKCA certificate?",
            a: "No. UKCA certificates may only be issued by MHRA-designated UK Approved Bodies (though some international organizations operate separate designated entities in both regions).",
          },
          {
            q: "Do all Class IIa, IIb, and III devices need an Approved Body for UKCA?",
            a: "Yes. Every Class IIa, IIb, and III medical device (plus Class Is/Im and higher-risk IVDs) requires UK Approved Body conformity assessment before affixing the UKCA mark.",
          },
          {
            q: "How do UK designated standards relate to EU harmonized standards?",
            a: "UK designated standards largely align with international ISO/IEC/EN standards referenced in Europe, providing efficient technical-evidence leverage across both markets.",
          },
        ],
        relatedLinks: [
          { label: "UK MDR Technical Documentation", to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment" },
          { label: "UK QMS & MDR Alignment", to: "/services/uk/qms-implementation-and-uk-mdr-alignment" },
          { label: "CE Recognition & UKCA Strategy", to: "/services/uk/ce-recognition-and-ukca-market-access-strategy" },
          { label: "UK Regulatory & Clinical Writing", to: "/services/uk/uk-regulatory-and-clinical-writing-services" },
        ],
      }}
    />
  );
}
