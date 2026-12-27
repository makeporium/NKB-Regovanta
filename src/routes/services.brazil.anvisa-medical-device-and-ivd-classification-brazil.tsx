import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Device Classification (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA risk classification for medical devices and IVDs (RDC 751/2022 & 830/2023), technical names, and Notificação vs Registro pathways in Brazil.",
      },
      { property: "og:title", content: "ANVISA Device Classification (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA risk classification for medical devices and IVDs (RDC 751/2022 & 830/2023), technical names, and Notificação vs Registro pathways in Brazil.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-medical-device-and-ivd-classification-brazil" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Device Classification (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA risk classification for medical devices and IVDs (RDC 751/2022 & 830/2023), technical names, and Notificação vs Registro pathways in Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-medical-device-and-ivd-classification-brazil",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Brazil Medical Device & IVD Classification (RDC 751/2022)",
          description:
            "Risk classification, technical name strategy, and Notificação vs Cadastro/Registro pathway assessment for Brazil medical devices and IVDs.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilClassificationPage,
});

function BrazilClassificationPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 751/2022 & RDC 830/2023",
        h1: "ANVISA Medical Device & IVD Classification (Brazil)",
        heroSummary:
          "Correct classification is the foundation of the Brazilian submission. Under RDC 751/2022, medical devices are classified from Class I to IV according to risk. The classification determines whether the product follows notification or registration, the level of evidence expected, BGMP implications and the way changes will be controlled after market entry.",
        ctaLabel: "Define Your ANVISA Regulatory Pathway",
        overviewHeading: "How Brazil Applies 22 Modernized Classification Rules",
        overviewParagraphs: [
          "RDC 751/2022 replaced Brazil's legacy RDC 185/2001 framework with 22 modernized risk-classification rules closely aligned with EU MDR and IMDRF principles. It explicitly covers invasive, non-invasive, active, implantable, nanomaterial, aesthetic, and software-based medical devices across Class I (low risk), Class II (medium risk), Class III (high risk), and Class IV (maximum risk).",
          "In Vitro Diagnostics (IVDs) are governed separately under RDC 830/2023 across Classes I to IV based on individual and public-health risk from incorrect results. Alongside risk class, manufacturers must validate the exact Brazilian technical name (nome técnico), which controls ANVISA's grouping rules (family, system, kit, or single product) and petition subject codes in Solicita.",
          "Getting classification and grouping right upfront avoids costly reclassification exigências, unexpected CBPF/BGMP audit requirements, duplicate filing fees, and mismatched global-to-Brazilian labeling claims.",
        ],
        highlightTitle: "Why Classification Drives Everything",
        highlightPoints: [
          "22 modernized rules under RDC 751/2022 (aligned with IMDRF / EU MDR)",
          "Separate IVD risk-based framework under RDC 830/2023",
          "Determines Notificação (Class I/II) vs Registro (Class III/IV)",
          "Controls CBPF/BGMP applicability and SIUD UDI phased compliance",
          "Nome técnico dictates product grouping and family eligibility",
        ],
        tableHeading: "ANVISA Classification & Market-Access Overview",
        tableHeaders: ["Risk Class", "Typical Device / IVD Profile", "Regularization & BGMP Route"],
        tableRows: [
          { col1: "Class I (Low Risk)", col2: "Non-invasive, manual instruments, general lab reagents", col3: "Notificação (Solicita) - technical dossier held on file" },
          { col1: "Class II (Medium Risk)", col2: "Active monitoring, short-term invasive, moderate IVDs", col3: "Notificação (Solicita) - may require INMETRO where applicable" },
          { col1: "Class III (High Risk)", col2: "Long-term invasive, active therapeutic, high-risk IVDs", col3: "Registro (full review) + mandatory BGMP / CBPF" },
          { col1: "Class IV (Maximum Risk)", col2: "Life-sustaining, implants, blood-screening IVDs", col3: "Registro (highest scrutiny) + mandatory BGMP / CBPF" },
        ],
        pillarsHeading: "Classification & Grouping Pillars",
        pillarsSubheading:
          "Rule-by-rule evaluation connecting intended use, engineering design, and nome técnico selection.",
        pillars: [
          { title: "Product Qualification", desc: "Distinguish regulated medical devices, IVDs, SaMD, accessories, combination products, and cosmetics/drugs." },
          { title: "RDC 751/2022 Rule Analysis", desc: "Evaluate all 22 classification rules covering invasiveness, duration, active energy, implants, and nanomaterials." },
          { title: "RDC 830/2023 IVD Analysis", desc: "Classify analytes, self-tests, near-patient kits, and screening assays by individual and public-health risk." },
          { title: "Nome Técnico & Grouping", desc: "Select the official ANVISA technical name and test family/system/kit grouping to cut redundant filings." },
          { title: "Pathway & CBPF Mapping", desc: "Confirm Notificação vs Registro eligibility, INMETRO scope, and BGMP/CBPF or MDSAP requirements." },
          { title: "Written Rationale Memo", desc: "Deliver defensible classification documentation aligned with intended use and Portuguese IFU claims." },
        ],
        triggers: [
          "A new medical device or IVD is being introduced in the Brazilian market",
          "The intended use or clinical claims differ from an existing US/EU global registration",
          "The manufacturer is uncertain whether the product is a medical device, accessory, SaMD or IVD",
          "A product family needs to be grouped appropriately for Brazilian regularization",
          "An existing classification may be affected by a design, software or intended-use change",
        ],
        challenges: [
          "Does the intended use support the proposed risk class?",
          "Does the Brazilian technical name align with the device actually being marketed?",
          "Are all models legitimately grouped under the same family or notification/registration?",
          "Will a planned claim or feature move the device into a higher-risk rule?",
          "Does the current global evidence actually support the Brazilian configuration?",
        ],
        supportTitle: "Our Support Includes",
        supportItems: [
          "Product qualification and Brazilian regulatory status assessment",
          "Intended purpose, clinical indications and marketing claims review",
          "Class I, II, III, and IV risk classification under RDC 751/2022",
          "IVD risk classification under RDC 830/2023",
          "Accessory, system and family grouping considerations",
          "Brazilian technical-name (nome técnico) and grouping strategy",
          "Notificação versus Cadastro / Registro pathway assessment",
          "Initial BGMP / CBPF applicability and timeline assessment",
          "Regulatory evidence roadmap and technical dossier gap analysis",
        ],
        principleTitle: "ANVISA Classification Principle:",
        principleText:
          "We do not treat classification as a checkbox. We trace the classification decision into the entire Brazilian pathway: registration regime, dossier depth, manufacturing certification (CBPF), labeling, post-market controls and change obligations.",
        faqs: [
          {
            q: "Are ANVISA classes identical to EU MDR classes?",
            a: "RDC 751/2022 is closely aligned with EU MDR/IMDRF, but Brazil uses Roman numerals I, II, III, and IV (rather than IIa/IIb) and retains Brazil-specific rules, technical names, and grouping criteria.",
          },
          {
            q: "What is the Brazilian nome técnico?",
            a: "It is ANVISA's official standardized generic technical name assigned to each regularized device type. It determines grouping eligibility, dossier expectations, and Solicita subject codes.",
          },
          {
            q: "Can Class I and II accessories be grouped with a Class III main device?",
            a: "Grouping depends on ANVISA's specific family/system rules under RDC 751/2022 and whether accessories are dedicated exclusively to the registered device or marketed independently.",
          },
          {
            q: "Does changing software or marketing claims affect classification?",
            a: "Yes. Adding diagnostic, therapeutic, or autonomous decision claims can trigger a higher-risk rule under RDC 751/2022 or RDC 657/2022 and move a device from Notificação into Registro.",
          },
        ],
        relatedLinks: [
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "IVD Registration (RDC 830)", to: "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023" },
          { label: "SaMD & AI (RDC 657)", to: "/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting" },
          { label: "Notificação Pathway", to: "/services/brazil/anvisa-notificacao-pathway-brazil" },
        ],
        bottomCtaTitle: "Establish Your ANVISA Risk Classification and Pathway",
        bottomCtaDesc:
          "Our Brazilian regulatory specialists classify your devices under RDC 751/2022, map nome técnico codes, and determine Notificação vs Registro.",
      }}
    />
  );
}
