import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/qms-implementation-and-uk-mdr-alignment",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "QMS Implementation & UK MDR 2002 Alignment | NKB Regovanta" },
      {
        name: "description",
        content:
          "ISO 13485 Quality Management System (QMS) implementation aligned with UK MDR 2002, MHRA post-market surveillance, UKRP interfaces, and Approved Body audit readiness.",
      },
      { property: "og:title", content: "QMS Implementation & UK MDR 2002 Alignment | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ISO 13485 QMS implementation aligned with UK MDR 2002, MHRA PMS expectations, and Approved Body audits.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/qms-implementation-and-uk-mdr-alignment",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "QMS Implementation & UK MDR 2002 Alignment | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ISO 13485 QMS implementation aligned with UK MDR 2002, MHRA PMS expectations, and Approved Body audits.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/qms-implementation-and-uk-mdr-alignment",
      },
    ],
  }),
  component: UkQmsPage,
});

function UkQmsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Services",
        eyebrow: "United Kingdom · ISO 13485 & UK MDR 2002",
        h1: "QMS Implementation & UK MDR Alignment",
        heroSummary:
          "Align your ISO 13485 Quality Management System with UK MDR 2002, Great Britain post-market surveillance obligations, UK Responsible Person (UKRP) interfaces, and UK Approved Body expectations without duplicating your global QMS.",
        heroImage: ukHeroImg,
        heroImageAlt: "ISO 13485 QMS Implementation and UK MDR 2002 Alignment",
        ctaLabel: "Discuss UK QMS Alignment",
        overviewHeading: "Building a UK-Ready Quality Management System",
        overviewParagraphs: [
          "Whether preparing for UKCA conformity assessment with a UK Approved Body or strengthening your internal controls under transitional CE recognition, manufacturers must maintain a robust QMS demonstrating ongoing safety, performance, and traceability for Great Britain.",
          "Rather than maintaining a separate standalone manual for the UK, NKB Regovanta integrates UK MDR 2002 specifics directly into your existing ISO 13485 QMS - covering UKRP communication procedures, DORS record control, UK vigilance and FSCA escalation, PMSR/PSUR outputs, and document retention rules.",
        ],
        highlightTitle: "Core UK QMS Integration Points",
        highlightPoints: [
          "Seamless integration into existing ISO 13485 & EU MDR procedures",
          "Defined UKRP communication, document access & escalation SOPs",
          "Updated post-market surveillance, vigilance & FSCA workflows",
          "Mock audit readiness for UK Approved Body conformity assessments",
        ],
        pillarsHeading: "UK QMS Implementation Services",
        pillarsSubheading:
          "Practical quality system alignment built for startups, growing brands, and multi-site global manufacturers.",
        pillars: [
          {
            title: "UK MDR QMS Gap Assessment",
            desc: "Audit existing Quality Manual, SOPs, and records against ISO 13485, UK MDR 2002, and Great Britain post-market obligations.",
          },
          {
            title: "SOP & Manual Integration",
            desc: "Draft or update targeted procedures for DORS registration control, UKRP liaison, labelling governance, and Declaration of Conformity management.",
          },
          {
            title: "PMS, Vigilance & FSCA Procedures",
            desc: "Embed UK-specific complaint handling, trend reporting, adverse incident evaluation, and Field Safety Corrective Action workflows.",
          },
          {
            title: "Risk Management Alignment",
            desc: "Connect ISO 14971 risk files directly with post-market signals, design changes, CAPA records, and clinical evidence reviews.",
          },
          {
            title: "Supplier & Outsourced Controls",
            desc: "Structure quality agreements, critical supplier evaluations, and manufacturing change notifications supporting UK technical files.",
          },
          {
            title: "Internal & Mock Approved Body Audits",
            desc: "Conduct simulated audits verifying objective evidence, traceability, and team readiness before formal certification reviews.",
          },
        ],
        checklistHeading: "Key QMS Deliverables for UK Compliance",
        checklistItems: [
          "UK MDR 2002 gap matrix with prioritized remediation roadmap",
          "Updated Quality Manual & UK regulatory addendum",
          "UKRP interface, DORS maintenance, and technical file access SOPs",
          "UK-aligned PMS, vigilance, FSCA, and CAPA procedures",
          "Internal audit checklist and inspection-readiness briefing",
        ],
        faqs: [
          {
            q: "Do we need a completely separate QMS for the UK market?",
            a: "No. Most manufacturers extend their existing ISO 13485 QMS with targeted UK MDR 2002 addenda and procedures covering UKRP duties, DORS listings, and Great Britain vigilance reporting.",
          },
          {
            q: "Is ISO 13485 required for UKCA certification?",
            a: "For devices requiring UK Approved Body conformity assessment, maintaining an audited ISO 13485-aligned Quality Management System is a foundational requirement.",
          },
          {
            q: "Can NKB Regovanta prepare our team for a UK Approved Body audit?",
            a: "Yes. We conduct gap reviews, close procedural deficiencies, run mock audits, and guide your team through non-conformity remediation.",
          },
        ],
        relatedLinks: [
          {
            label: "UK Approved Body Readiness",
            to: "/services/uk/uk-approved-body-and-conformity-assessment-readiness",
          },
          {
            label: "UK MDR Technical Documentation",
            to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
          },
          {
            label: "UK PMS, PMSR & PSUR",
            to: "/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
          },
          {
            label: "ISO 13485 Implementation",
            to: "/services/iso-13485-implementation-certification-consulting",
          },
        ],
      }}
    />
  );
}
