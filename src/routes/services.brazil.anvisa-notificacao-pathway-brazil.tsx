import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-notificacao-pathway-brazil",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Notificação Pathway (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA Notificação consulting for Class I/II devices in Brazil - RDC 751/2022 pathway selection, Solicita filing, technical dossier readiness, and post-market obligations.",
      },
      { property: "og:title", content: "ANVISA Notificação Pathway (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA Notificação consulting for Class I/II devices in Brazil - pathway selection, filing strategy, documentation, and BGMP compliance support.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-notificacao-pathway-brazil" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Notificação Pathway (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA Notificação consulting for Class I/II devices in Brazil - pathway selection, filing strategy, documentation, and BGMP compliance support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-notificacao-pathway-brazil",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Notificação Pathway",
          description:
            "ANVISA Notificação pathway consulting for Class I and II medical device market entry in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: NotificacaoPathwayPage,
});

function NotificacaoPathwayPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 751/2022 - Class I & II Devices",
        h1: "ANVISA Notificação Pathway (Brazil)",
        heroSummary:
          "Under RDC 751/2022 (and RDC 830/2023 for IVDs), low- and moderate-risk Class I and Class II medical devices placed on the Brazilian market follow the simplified Notificação regime through ANVISA's electronic Solicita portal. While Notificação avoids routine pre-market technical dossier review, complete safety, performance, Portuguese labeling, and post-market obligations remain legally mandatory.",
        ctaLabel: "Plan Your Notificação Filing",
        overviewHeading: "How Brazil's Simplified Notificação Regime Works",
        overviewParagraphs: [
          "RDC 751/2022 consolidated Class I (low-risk) and Class II (moderate-risk) medical devices into the streamlined Notificação process - replacing legacy Cadastro filings for most lower-risk products - while RDC 830/2023 applies the equivalent risk-based notification route to Class I and II IVDs.",
          "Through an authorized Brazil Registration Holder (BRH), electronic notification is submitted in Solicita with standardized Brazilian nome técnico details, model lists, Portuguese labeling/IFU, and declarations. Importantly, manufacturers and BRHs must still retain a full RDC 848/2024 technical dossier, operate a compliant QMS (RDC 665/2022), manage INMETRO certificates where triggered, and fulfill ongoing Tecnovigilância and SIUD UDI obligations.",
        ],
        highlightTitle: "Notificação Key Facts",
        highlightPoints: [
          "Applies to Class I & II medical devices and IVDs",
          "No routine pre-market technical dossier review required",
          "Complete RDC 848/2024 technical dossier still held on file",
          "Subject to post-market ANVISA audit & Tecnovigilância",
          "INMETRO mandatory for applicable active/electrical products",
        ],
        tableHeading: "Class I vs Class II Notificação Overview",
        tableHeaders: ["Requirement", "Class I Notificação", "Class II Notificação"],
        tableRows: [
          { col1: "Risk Profile", col2: "Low risk (manual/non-invasive)", col3: "Moderate risk (active/short-term invasive)" },
          { col1: "BGMP / CBPF Pre-Market", col2: "Not required (QMS still mandatory)", col3: "Not required (QMS still mandatory)" },
          { col1: "Technical Dossier", col2: "Complete file retained on record", col3: "Complete file retained on record" },
          { col1: "Post-Market Controls", col2: "Tecnovigilância, SIUD & alterations", col3: "Tecnovigilância, SIUD & alterations" },
        ],
        pillarsHeading: "Notificação Readiness Pillars",
        pillarsSubheading:
          "Fast-track filing discipline ensuring simplified notifications withstand post-market ANVISA scrutiny.",
        pillars: [
          { title: "Eligibility & Rule Check", desc: "Confirm Class I/II qualification under RDC 751/2022 or RDC 830/2023 without hidden high-risk triggers." },
          { title: "Nome Técnico & Grouping", desc: "Assign accurate technical names and compliant family/kit structures inside Solicita." },
          { title: "BRH & AFE Verification", desc: "Validate local holder licensing, apostilled authorizations, and exact corporate entity alignment." },
          { title: "On-File Technical Dossier", desc: "Verify RDC 848/2024 safety/performance documentation and ISO 14971 risk files are audit-ready." },
          { title: "Portuguese IFU & INMETRO", desc: "Audit artwork, BRH details, symbols, and mandatory INMETRO certification scope where applicable." },
          { title: "Post-Market Governance", desc: "Set up Tecnovigilância reporting, SIUD UDI records, and alteration filings after launch." },
        ],
        triggers: [
          "Launching Class I or Class II medical devices or IVDs in Brazil",
          "Confirming whether a product family qualifies for Notificação instead of full Registro",
          "Migrating legacy Brazilian Cadastro listings to the current RDC 751/2022 framework",
          "Appointing a Brazil Registration Holder (BRH) with valid AFE authorization",
          "Preparing technical files to withstand post-market ANVISA verification audits",
        ],
        challenges: [
          "Misclassifying a Class II/III borderline device into Notificação without rule-based proof",
          "Submitting via Solicita without a complete underlying RDC 848/2024 technical dossier held on file",
          "Mismatches between Brazilian nome técnico, model list, BRH identity, and Portuguese IFU",
          "Assuming Notificação exempts the manufacturer from RDC 665/2022 QMS or Tecnovigilância duties",
          "Failing to file timely notification updates (alteração) or SIUD UDI records after launch",
        ],
        supportTitle: "Our Notificação Pathway Support Includes",
        supportItems: [
          "RDC 751/2022 & RDC 830/2023 risk classification and eligibility confirmation",
          "Brazilian technical name (nome técnico) selection and family/system grouping strategy",
          "Brazil Registration Holder (BRH) AFE and legal authorization verification",
          "Solicita electronic petition preparation, form alignment, and filing management",
          "Mandatory technical dossier verification held ready for ANVISA inspection (RDC 848/2024)",
          "Portuguese labeling, IFU, e-IFU, symbols, and BRH identification audit",
          "INMETRO certification applicability checks for active/electrical Class I & II devices",
          "RDC 591/2021 UDI and SIUD database readiness verification",
          "Post-market surveillance, Tecnovigilância, and alteration filing governance",
        ],
        principleTitle: "Notificação Compliance Standard:",
        principleText:
          "Simplified pre-market filing does not mean reduced compliance responsibility. ANVISA audits notified devices post-market, so every technical dossier, risk file, test report, and Portuguese label must remain complete and inspection-ready on day one.",
        faqs: [
          {
            q: "Does Notificação expire like Registro?",
            a: "Under current ANVISA rules, Notificação entries remain valid without periodic revalidação, provided corporate, labeling, safety, and alteration requirements are actively maintained.",
          },
          {
            q: "Can ANVISA audit a notified Class I or II device?",
            a: "Yes. ANVISA performs documentary and compliance audits post-market; missing technical dossiers or incorrect classifications can result in suspension or cancellation.",
          },
          {
            q: "Do Class II electrical devices need INMETRO?",
            a: "Yes, where a device falls inside mandatory INMETRO certification scope (such as IEC 60601-1 electromedical equipment), certification applies even on the Notificação route.",
          },
          {
            q: "Is a BRH required for Class I Notificação?",
            a: "Yes. Every overseas manufacturer must designate an authorized Brazilian entity (BRH) holding an active AFE to file and hold the notification.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil" },
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Registro Pathway (Class III/IV)", to: "/services/brazil/anvisa-registro-pathway-brazil" },
        ],
        bottomCtaTitle: "Ready to Notify Your Class I or II Device in Brazil?",
        bottomCtaDesc:
          "Consult our Brazil regulatory specialists to verify classification, compile your technical file, and submit accurately via Solicita.",
      }}
    />
  );
}
