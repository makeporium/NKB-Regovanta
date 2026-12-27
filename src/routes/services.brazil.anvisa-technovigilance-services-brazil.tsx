import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-technovigilance-services-brazil",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Technovigilance (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA tecnovigilância consulting: adverse event monitoring, Queixa Técnica (QT), NOTIVISA reporting, field actions, and post-market surveillance for medical devices in Brazil.",
      },
      { property: "og:title", content: "ANVISA Technovigilance (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA tecnovigilância consulting: adverse event monitoring, Queixa Técnica (QT), NOTIVISA reporting, and post-market surveillance for medical devices.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-technovigilance-services-brazil" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Technovigilance (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA tecnovigilância consulting: adverse event monitoring, Queixa Técnica (QT), NOTIVISA reporting, and post-market surveillance for medical devices.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-technovigilance-services-brazil",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Tecnovigilância & Post-Market Surveillance",
          description:
            "Adverse event monitoring, NOTIVISA reporting, and tecnovigilância system implementation for medical devices in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: TechnovigilanceServicesPage,
});

function TechnovigilanceServicesPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "NOTIVISA & Queixa Técnica (QT) Compliance",
        h1: "ANVISA Technovigilance Services (Brazil)",
        heroSummary:
          "Brazil's Tecnovigilância framework requires medical device and IVD registration holders (BRHs) and manufacturers to actively monitor post-market performance, evaluate technical complaints (Queixa Técnica) and adverse events, report qualifying cases through ANVISA's NOTIVISA system, and execute Field Safety Corrective Actions (FSCA) and recalls when patient safety is affected.",
        ctaLabel: "Establish Technovigilance Compliance",
        overviewHeading: "Operationalizing Technovigilance & Queixa Técnica Workflows",
        overviewParagraphs: [
          "Technovigilance (Tecnovigilância) under RDC 67/2009 operates continuously across every Class I through Class IV device and IVD sold in Brazil. Registration holders must capture complaints from hospitals, clinicians, distributors, and patients, separate suspected technical defects (Queixa Técnica) from clinical adverse events, and transmit reportable cases to ANVISA through NOTIVISA.",
          "When global Field Safety Corrective Actions (FSCAs), product alerts, or recalls occur, Brazil requires formal Ação de Campo evaluation and customer notification tied directly to lot traceability, root-cause CAPA investigations, and updated ISO 14971 risk-management records.",
        ],
        highlightTitle: "Core Technovigilance Safeguards",
        highlightPoints: [
          "RDC 67/2009 procedures aligned with global QMS & MDSAP",
          "Queixa Técnica (QT) & adverse event triage decision trees",
          "NOTIVISA electronic notification & follow-up management",
          "Rapid Ação de Campo / recall assessment for global FSCAs",
          "Lot traceability & CAPA feedback into risk management files",
        ],
        tableHeading: "Key Technovigilance Reporting & Action Channels",
        tableHeaders: ["Signal Category", "Reporting Portal / Instrument", "Operational Action"],
        tableRows: [
          { col1: "Queixa Técnica (QT)", col2: "NOTIVISA electronic notification", col3: "Defect investigation, batch check & CAPA link" },
          { col1: "Serious Adverse Event", col2: "NOTIVISA urgent submission", col3: "Immediate escalation & root-cause reporting" },
          { col1: "Field Action / Recall", col2: "Ação de Campo & sanitary Alert", col3: "Customer alert, quarantine & reconciliation" },
          { col1: "Periodic Safety Trend", col2: "Internal QMS & annual report", col3: "Statistical monitoring & ISO 14971 update" },
        ],
        pillarsHeading: "Technovigilance Service Pillars",
        pillarsSubheading:
          "Structured post-market oversight connecting Brazilian commercial channels to global quality assurance.",
        pillars: [
          { title: "SOP & Escalation Setup", desc: "Author RDC 67/2009 vigilance SOPs integrating distributors, the BRH, and global OEM QA teams." },
          { title: "QT & AE Triage", desc: "Document clear, auditable reportability determinations separating technical defects from clinical events." },
          { title: "NOTIVISA Reporting", desc: "Prepare and submit electronic initial, follow-up, and closure vigilance reports via NOTIVISA." },
          { title: "Field Actions & Recalls", desc: "Execute Ações de Campo, safety alerts, and lot reconciliations across Brazilian healthcare accounts." },
          { title: "CAPA & Risk Loop", desc: "Connect root-cause engineering investigations to CAPA closure and ISO 14971 risk reviews." },
          { title: "Inspection Readiness", desc: "Maintain organized vigilance logs, complaint histories, and trend summaries for ANVISA audits." },
        ],
        triggers: [
          "Launching medical devices or IVDs requiring active Tecnovigilância procedures in Brazil",
          "Integrating global complaint handling with your Brazil Registration Holder (BRH) escalation SOP",
          "Evaluating Queixa Técnica (QT) or serious adverse event reportability for NOTIVISA filing",
          "Assessing whether an overseas recall or safety notice triggers a mandatory Brazilian field action",
          "Preparing post-market surveillance records for BGMP / MDSAP / ANVISA inspections",
        ],
        challenges: [
          "Delays passing customer complaints from local Brazilian distributors to the BRH and manufacturer",
          "Confusing Queixa Técnica (product defect) vs serious adverse event reporting obligations",
          "Missing objective investigation evidence or unclosed CAPA actions linked to ISO 14971",
          "Failing to evaluate global FSCAs promptly for affected lots distributed in Brazil",
          "Disconnected post-market findings that never update Portuguese IFUs or risk files",
        ],
        supportTitle: "Our Technovigilance Services Include",
        supportItems: [
          "Tecnovigilância SOP development aligned with ANVISA post-market rules and RDC 665/2022",
          "Queixa Técnica (QT) and adverse event intake, triage, and reportability determination",
          "NOTIVISA and Formulário de Tecnovigilância electronic notification support",
          "Manufacturer-to-BRH complaint escalation and safety governance workflows",
          "Root-cause investigation review, CAPA tracking, and effectiveness verification",
          "Field Safety Corrective Action (FSCA), safety alert, and Brazilian recall coordination",
          "Lot traceability verification and affected-customer notification templates",
          "Global safety signal review and ISO 14971 risk-management file updates",
          "Annual post-market trend analysis and periodic vigilance reporting support",
        ],
        principleTitle: "Continuous Patient-Safety Governance:",
        principleText:
          "Effective Tecnovigilância closes the loop between Brazilian healthcare users, the local BRH, and the legal manufacturer - turning every complaint or field signal into documented safety evaluation, CAPA, and timely ANVISA communication.",
        faqs: [
          {
            q: "Does Technovigilance apply to Class I and II notified devices?",
            a: "Yes. RDC 67/2009 applies to all regularized medical devices and IVDs in Brazil regardless of whether they hold Notificação or Registro.",
          },
          {
            q: "What is a Queixa Técnica (QT)?",
            a: "A QT refers to any suspected deviation in quality, performance, packaging, or labeling of a medical device - even if no patient injury occurred.",
          },
          {
            q: "How must distributors escalate complaints to the BRH?",
            a: "Distribution and quality agreements should mandate rapid complaint forwarding with lot numbers, defect descriptions, and sample retention instructions.",
          },
          {
            q: "What records do inspectors check for Technovigilance?",
            a: "ANVISA and MDSAP auditors review SOPs, complaint intake logs, reportability decisions, NOTIVISA receipts, CAPA closures, and Ação de Campo effectiveness reports.",
          },
        ],
        relatedLinks: [
          { label: "Tecnovigilância & PMS", to: "/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance" },
          { label: "Brazil Registration Holder", to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
          { label: "BGMP & CBPF (RDC 665)", to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
        ],
        bottomCtaTitle: "Stay Inspection-Ready Under ANVISA Tecnovigilância",
        bottomCtaDesc:
          "Consult our Brazil vigilance team to set up NOTIVISA workflows, evaluate Queixa Técnica events, and coordinate field safety actions.",
      }}
    />
  );
}
