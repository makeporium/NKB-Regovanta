import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Tecnovigilância (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Brazil tecnovigilância PMS systems, ANVISA adverse event reporting (NOTIVISA), complaint triage, field safety actions, and recalls for medical devices.",
      },
      { property: "og:title", content: "ANVISA Tecnovigilância (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Brazil tecnovigilância PMS systems, ANVISA adverse event reporting (NOTIVISA), complaint triage, field safety actions, and recalls for medical devices.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Tecnovigilância (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Brazil tecnovigilância PMS systems, ANVISA adverse event reporting (NOTIVISA), complaint triage, field safety actions, and recalls for medical devices.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Tecnovigilância, Adverse Event Reporting & Post-Market Surveillance",
          description:
            "Post-market surveillance, NOTIVISA adverse event reporting, FSCA execution, and recall coordination for medical devices in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilTecnovigilancePage,
});

function BrazilTecnovigilancePage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "NOTIVISA & Post-Market Vigilance",
        h1: "ANVISA Tecnovigilância & Post-Market Surveillance",
        heroSummary:
          "Tecnovigilance is ANVISA's post-market surveillance system for adverse events and technical complaints involving medical devices and IVDs. Market authorization does not end the regulatory obligation; the Brazilian holder and manufacturer must be able to detect safety signals, investigate complaints, implement corrective action and execute field actions when necessary.",
        ctaLabel: "Strengthen Your Brazil Tecnovigilance System",
        overviewHeading: "Operating Compliant Tecnovigilância Under RDC 67/2009",
        overviewParagraphs: [
          "Brazil's Tecnovigilância framework (anchored by RDC 67/2009 and linked to RDC 665/2022 QMS controls) mandates continuous post-market monitoring by the Brazil Registration Holder (BRH) and legal manufacturer for both adverse events and technical complaints (Queixa Técnica).",
          "Qualifying incidents must be reported electronically through ANVISA's NOTIVISA system, while safety risks affecting distributed stock require structured Field Actions (Ações de Campo / FSCA) and sanitary Alerts coordinated with ANVISA. Establishing clear manufacturer-to-BRH escalation SOPs keeps global recalls, ISO 14971 risk files, and Brazilian reporting completely aligned.",
        ],
        highlightTitle: "Tecnovigilância Obligations",
        highlightPoints: [
          "Governed by RDC 67/2009 and integrated with RDC 665/2022 QMS",
          "Mandatory NOTIVISA filing for serious events & Queixa Técnica",
          "Formal Field Actions (Ações de Campo) & sanitary Alerts",
          "Clear escalation timelines between distributors, BRH & OEM",
          "Closed-loop feedback to CAPA, ISO 14971 & Portuguese IFU",
        ],
        tableHeading: "ANVISA Tecnovigilância Event & Action Framework",
        tableHeaders: ["Event Type", "System / Mechanism", "Required Oversight"],
        tableRows: [
          { col1: "Serious Adverse Event / Death", col2: "NOTIVISA urgent notification", col3: "Immediate escalation, investigation & CAPA" },
          { col1: "Other Adverse Events / QT", col2: "NOTIVISA / Formulário de Tecnovigilância", col3: "Reportability log & root-cause analysis" },
          { col1: "Global Recall / FSCA", col2: "Ação de Campo & sanitary Alert", col3: "Brazilian lot check & customer safety notice" },
          { col1: "Recurring Signal / Trend", col2: "Annual trend analysis & QMS review", col3: "ISO 14971 update & preventive action" },
        ],
        pillarsHeading: "Post-Market Surveillance & Vigilance Pillars",
        pillarsSubheading:
          "Connected safety governance linking Brazilian hospitals, local holders, and global manufacturing QA.",
        pillars: [
          { title: "PMS & Vigilance SOPs", desc: "Build RDC 67/2009 procedures aligned with global ISO 13485 complaint-handling workflows." },
          { title: "Triage & Reportability", desc: "Distinguish Queixa Técnica defects from adverse events with auditable decision records." },
          { title: "NOTIVISA Submissions", desc: "Prepare, verify, and track electronic vigilance reports and follow-up updates with ANVISA." },
          { title: "CAPA & Risk Feedback", desc: "Connect root-cause engineering investigations directly to CAPA closure and ISO 14971 files." },
          { title: "Field Actions & Recalls", desc: "Coordinate Ações de Campo, customer alerts, lot reconciliation, and effectiveness checks." },
          { title: "Trend & Signal Reviews", desc: "Run ongoing complaint trend monitoring and annual surveillance summaries for inspections." },
        ],
        triggers: [
          "Medical devices or IVDs are actively commercialized in Brazil requiring formal post-market oversight",
          "A serious adverse event, patient injury, or critical technical complaint has occurred in Brazil or globally",
          "A global recall, field safety corrective action (FSCA), or safety alert affects Brazilian distributed units",
          "ANVISA issues an official post-market audit notice or requests complaint investigation data",
        ],
        challenges: [
          "Is the technical complaint or adverse event reportable under Brazilian tecnovigilância timelines?",
          "Does a global corrective action or safety notice apply to the Brazilian product population?",
          "Are investigation conclusions supported by objective pre-clinical and engineering evidence?",
          "Has the device risk management file been updated with newly detected post-market hazards?",
          "Are field-action customer communications and affected-lot traceability fully documented for ANVISA?",
        ],
        supportTitle: "Our Tecnovigilância Support Scope",
        supportItems: [
          "Post-market surveillance (PMS) system review and Brazilian standard operating procedure setup",
          "Customer complaint intake, triage, and technical defect classification",
          "Adverse-event and technical-complaint reportability assessment under ANVISA regulations",
          "Manufacturer-to-Brazilian-Holder (BRH) escalation and communication workflow implementation",
          "Investigation, root-cause analysis, and engineering evidence review",
          "Risk-management file feedback and ISO 14971 residual risk re-evaluation",
          "CAPA linkage, corrective action execution, and effectiveness verification",
          "ANVISA electronic notification via NOTIVISA and Formulário de Tecnovigilância",
          "Field Safety Corrective Action (FSCA) strategy, customer health alerts, and recall execution",
          "Global safety signal assessment and Brazilian population risk evaluation",
          "Corrective labeling, packaging artwork, and IFU warning updates following safety findings",
          "Annual post-market trend analysis and safety surveillance report authoring",
        ],
        principleTitle: "Connected Vigilance Chain:",
        principleText:
          "We connect the post-market chain rather than treating each complaint as an isolated record: Complaint / Event -> Investigation -> Risk -> CAPA -> Field Action / Reporting -> Technical Documentation and Labeling Update.",
        faqs: [
          {
            q: "Who is responsible for submitting NOTIVISA reports in Brazil?",
            a: "The Brazil Registration Holder (BRH) holds the statutory duty to submit notifications to ANVISA via NOTIVISA, supported by technical investigations from the legal manufacturer.",
          },
          {
            q: "What is the difference between a Queixa Técnica and an Adverse Event?",
            a: "A Queixa Técnica is a suspected product defect, deviation, or packaging/labeling issue (even without patient injury), whereas an Adverse Event involves an unintended injury or clinical outcome.",
          },
          {
            q: "Do overseas recalls trigger obligations in Brazil?",
            a: "Yes. Any global Field Safety Corrective Action or recall must be evaluated promptly to determine whether affected lots were imported or distributed in Brazil.",
          },
          {
            q: "Is Tecnovigilância audited during BGMP or MDSAP inspections?",
            a: "Yes. ANVISA and MDSAP auditors regularly verify complaint escalation logs, NOTIVISA records, CAPA closure, and field-action traceability.",
          },
        ],
        relatedLinks: [
          { label: "Technovigilance Services", to: "/services/brazil/anvisa-technovigilance-services-brazil" },
          { label: "Brazil Registration Holder", to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
          { label: "BGMP & CBPF (RDC 665)", to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
        ],
        bottomCtaTitle: "Maintain Rigorous Tecnovigilância and Post-Market Compliance",
        bottomCtaDesc:
          "Our vigilance specialists evaluate incident reportability, lodge NOTIVISA notifications, and coordinate recall actions with ANVISA.",
      }}
    />
  );
}
