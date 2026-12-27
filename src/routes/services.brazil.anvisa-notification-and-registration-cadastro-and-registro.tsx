import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Device Registration (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA Notificação and Registro submissions via Solicita - dossier compilation, legal manufacturer alignment, and exigência defense for Brazil.",
      },
      { property: "og:title", content: "ANVISA Device Registration (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA Notificação and Registro submissions via Solicita - dossier compilation, legal manufacturer alignment, and exigência defense for Brazil.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Device Registration (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA Notificação and Registro submissions via Solicita - dossier compilation, legal manufacturer alignment, and exigência defense for Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-notification-and-registration-cadastro-and-registro",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Medical Device Notification & Registration (Cadastro/Registro)",
          description:
            "Class I-II Notificação and Class III-IV Registro pre-market submission support for medical devices and IVDs in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilRegistrationPage,
});

function BrazilRegistrationPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "Solicita Pre-Market Applications",
        h1: "ANVISA Notification & Registration (Cadastro & Registro)",
        heroSummary:
          "ANVISA uses different pre-market routes according to risk. Class I and II devices generally follow notification, while Class III and IV devices require registration and technical review. The submission must be consistent across the application form, legal manufacturer, Brazilian holder, intended use, models, technical name, classification, labeling and supporting evidence.",
        ctaLabel: "Prepare Your ANVISA Submission",
        overviewHeading: "Comparing Notificação vs Registro Submissions in Solicita",
        overviewParagraphs: [
          "Under RDC 751/2022 (and RDC 830/2023 for IVDs), Brazil divides pre-market regularization into two distinct tracks submitted electronically through ANVISA's Solicita portal by an authorized Brazil Registration Holder (BRH) holding a valid AFE.",
          "Class I and Class II devices follow the simplified Notificação regime (replacing older Cadastro procedures for most low-to-moderate risk products), where complete technical dossiers are retained on file rather than routinely undergoing pre-market review. Class III and Class IV devices require full Registro approval, involving in-depth ANVISA technical dossier review, mandatory BGMP/CBPF certification, and responses to any official exigências prior to publication in Brazil's Official Gazette (DOU).",
          "Every field across the electronic petition, legal manufacturer authorization, model list, Portuguese labeling/IFU, technical dossier, INMETRO certificate (where applicable), and CBPF must match verbatim to avoid administrative rejection or review delays.",
        ],
        highlightTitle: "Submission Consistency Checks",
        highlightPoints: [
          "Exact petition subject code matched to device class & filing type",
          "Model lists & part numbers harmonized across dossier, IFU & forms",
          "Apostilled manufacturer authorizations & BRH AFE scope verified",
          "Portuguese IFU, labels & declarations aligned with RDC 848/2024",
          "Proactive tracking through DOU publication & revalidação cycles",
        ],
        tableHeading: "ANVISA Submission Pathway Comparison",
        tableHeaders: ["Attribute", "Notificação (Class I & II)", "Registro (Class III & IV)"],
        tableRows: [
          { col1: "Pre-Market Dossier Review", col2: "Simplified electronic filing (post-market audit eligible)", col3: "Full ANVISA technical & safety review" },
          { col1: "BGMP / CBPF Certificate", col2: "Not required pre-market (QMS compliance still mandatory)", col3: "Mandatory CBPF / MDSAP leverage per RDC 687/2022" },
          { col1: "Technical Dossier (RDC 848)", col2: "Must be complete and held on file by BRH/manufacturer", col3: "Uploaded and reviewed inside Solicita" },
          { col1: "Portal & Publication", col2: "Solicita filing & DOU publication", col3: "Solicita review, exigência cycle & DOU deferimento" },
        ],
        pillarsHeading: "Pre-Market Submission Pillars",
        pillarsSubheading:
          "Coordinated filing execution from petition subject-code selection through final Official Gazette approval.",
        pillars: [
          { title: "Pathway & Subject Codes", desc: "Verify Notificação vs Registro eligibility and select accurate Solicita petition codes for each filing." },
          { title: "Family & Grouping Strategy", desc: "Structure compliant families, systems, and kits under RDC 751/2022 and RDC 830/2023 grouping rules." },
          { title: "Legal & AFE Alignment", desc: "Audit apostilled Power of Attorney, Letter of Authorization, legal manufacturer details, and BRH AFE scope." },
          { title: "Dossier & IFU Assembly", desc: "Compile technical summaries, declarations, and Portuguese labels/IFUs with strict cross-document consistency." },
          { title: "Solicita Filing & Tracking", desc: "Submit complete electronic petitions and track administrative and technical review stages transparently." },
          { title: "Exigência & Revalidação", desc: "Respond with evidence-backed justifications to technical queries and track ongoing renewal deadlines." },
        ],
        triggers: [
          "Launching a Class I, II, III or IV medical device in Brazil",
          "Transferring or restructuring a product portfolio under a Brazilian registration holder (BRH)",
          "Adding new models, commercial configurations, or family members to an existing authorization",
          "Moving from an older Brazilian authorization structure to the current RDC 751/2022 regulatory framework",
        ],
        challenges: [
          "Is the selected petition subject code correct for the product and intended change?",
          "Do the model list and commercial configurations match the technical dossier exactly?",
          "Does the Brazilian holder have the correct corporate operating authorization (AFE) scope for the activity?",
          "Is the dossier complete enough to survive an in-depth technical review or subsequent compliance audit?",
          "Are there contradictions between the Portuguese IFU, application form, and underlying performance evidence?",
        ],
        supportTitle: "Our Pre-Market Support Includes",
        supportItems: [
          "Notificação application strategy for Class I and II devices (RDC 751/2022)",
          "Registration (Registro/Cadastro) strategy for Class III and IV devices",
          "Application and petition planning in ANVISA's electronic Solicita system",
          "Technical dossier compilation according to Brazilian structure",
          "Legal manufacturer and Brazilian registration holder (BRH) data alignment",
          "Grouping and family assessment for optimal dossier submission",
          "Declarations, authorizations, and power-of-attorney documentation",
          "Labeling, Portuguese IFU package review, and e-labelling strategy",
          "Submission coordination and real-time petition status follow-up",
          "ANVISA technical query and official exigência response formulation",
          "Revalidation planning and renewal tracking for registered products",
        ],
        principleTitle: "Application Quality Principle:",
        principleText:
          "We build the application from the source evidence outward. Before submission, we cross-check the legal manufacturer, Brazilian holder, device name, technical name, models, intended use, risk class, certificates, dossier and label so ANVISA receives one coherent regulatory position.",
        faqs: [
          {
            q: "Who can submit an application inside ANVISA's Solicita portal?",
            a: "Only a legally established Brazilian entity holding a valid Operating Authorization (AFE) covering the device category - acting as the Brazil Registration Holder (BRH) - may submit petitions in Solicita.",
          },
          {
            q: "What happened to the old Cadastro pathway under RDC 751/2022?",
            a: "RDC 751/2022 consolidated low- and moderate-risk Class I and II medical devices under the simplified Notificação regime, while Class III and IV devices continue under Registro.",
          },
          {
            q: "Does a Class I/II Notificação require a complete technical dossier?",
            a: "Yes. Although it does not undergo routine pre-market technical review, the BRH and manufacturer must retain a full, RDC 848/2024-compliant dossier available for ANVISA audit.",
          },
          {
            q: "Can foreign certificates and authorizations be submitted in English?",
            a: "Official declarations, authorizations, and labeling require controlled Portuguese documentation/translations as prescribed by ANVISA, with consularization/apostille rules applied to legal letters.",
          },
        ],
        relatedLinks: [
          { label: "Notificação Pathway", to: "/services/brazil/anvisa-notificacao-pathway-brazil" },
          { label: "Registro Pathway", to: "/services/brazil/anvisa-registro-pathway-brazil" },
          { label: "Brazil Registration Holder", to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
          { label: "Exigência Response Strategy", to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
        ],
        bottomCtaTitle: "File Your ANVISA Notification or Registration with Confidence",
        bottomCtaDesc:
          "Our team prepares complete electronic dossiers in Solicita, tracks petition progress, and defends against ANVISA exigências.",
      }}
    />
  );
}
