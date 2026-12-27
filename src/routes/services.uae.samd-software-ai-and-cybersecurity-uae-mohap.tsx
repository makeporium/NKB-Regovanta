import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP SaMD & AI Software (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "SaMD and AI/ML medical software regulation in UAE. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MOHAP / EDE registration.",
      },
      { property: "og:title", content: "MOHAP SaMD & AI Software (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SaMD and AI/ML medical software regulation in UAE. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MOHAP / EDE registration.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP SaMD & AI Software (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SaMD and AI/ML medical software regulation in UAE. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MOHAP / EDE registration.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Software as a Medical Device (SaMD) Registration (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "UAE regulatory consulting for Software as a Medical Device - classification, IEC 62304 technical documentation, cybersecurity, and federal registration.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAESoftwarePage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "obsidian-skyline",
  eyebrow: "IEC 62304 & Digital Health",
  h1: "SaMD, Software, AI & Cybersecurity (UAE MOHAP)",
  heroSummary:
    "Software Strategy Begins With the Intended Medical Function. Software may be regulated as a medical device or form part of a hardware device. The UAE strategy should start with intended medical purpose and claims, then connect classification, software lifecycle evidence, cybersecurity, clinical/performance substantiation and post-market change control.",
  ctaLabel: "Review Your UAE Software Strategy",
  overviewHeading:
    "Digital Health, AI/ML & Connected Device Authorization in the UAE",
  overviewParagraphs: [
    "Federal Decree-Law No. (38) of 2024 explicitly broadens UAE medical product definitions to capture modern healthcare technologies including wearable sensors, cloud-based diagnostic platforms, clinical decision support (CDS), and AI-driven medical software (SaMD). Determining regulatory scope begins with intended clinical functionality rather than deployment format.",
    "Evaluators inspect IEC 62304 software lifecycle documentation, SOUP (Software of Unknown Provenance) management, ISO 14971 hazard analyses, Software Bill of Materials (SBOM), cybersecurity threat modelling, penetration testing summaries, UAE health data privacy alignment, and algorithmic performance validation proving clinical reliability.",
    "NKB Regovanta connects software engineering teams with UAE federal expectations. We establish classification, author bidirectional V&V traceability matrices, structure AI/ML transparency and retraining change-control rules, align bilingual e-IFUs, and manage federal registration filings cleanly.",
  ],
  highlightTitle: "Key UAE Digital Health Expectations",
  highlightPoints: [
    "Wearables, AI diagnostics, and standalone SaMD fall inside Decree-Law No. 38/2024.",
    "IEC 62304 architecture, SOUP controls, and bidirectional V&V traceability required.",
    "SBOM, threat modelling, cloud security, and UAE health-data privacy alignment.",
    "Released build version locked across dossier forms, release notes, and e-IFUs.",
  ],
  tableHeading: "UAE SaMD, AI & Cybersecurity Compliance Matrix",
  tableHeaders: ["Software Domain", "Standard / Framework", "Key Review Output"],
  tableRows: [
    {
      col1: "Qualification & Class",
      col2: "IMDRF SaMD / Decree-Law No. 38/2024",
      col3: "Intended medical function, output significance, and Class I-IV assignment.",
    },
    {
      col1: "SDLC & Architecture",
      col2: "IEC 62304",
      col3: "Software safety class, architecture diagrams, SOUP list, and unit/system tests.",
    },
    {
      col1: "Risk & Usability",
      col2: "ISO 14971 & IEC 62366-1",
      col3: "Erroneous-output hazard controls, human-factors validation, and UI warnings.",
    },
    {
      col1: "Cybersecurity & Privacy",
      col2: "SBOM, Threat Model & Health Data Rules",
      col3: "Encryption, auth controls, pen-test closure, and cloud residency interface checks.",
    },
    {
      col1: "AI / ML Governance",
      col2: "Algorithmic Transparency & Validation",
      col3: "Dataset provenance, subgroup accuracy, bias monitoring, and retraining controls.",
    },
    {
      col1: "Build & Update Control",
      col2: "Change Management & Release Notes",
      col3: "Version match across GHAD/UAE portal forms, e-IFU, and variation triggers.",
    },
  ],
  pillarsHeading: "Six Pillars of Our UAE SaMD & AI Strategy",
  pillarsSubheading:
    "Translating agile software releases and AI pipelines into defensible UAE medical device authorizations.",
  pillars: [
    {
      title: "Medical Function Triage",
      desc: "Distinguish regulated clinical/diagnostic algorithms from general wellness or hospital admin tools.",
    },
    {
      title: "IEC 62304 Documentation",
      desc: "Compile architecture views, external API interfaces, SOUP vulnerabilities, and V&V traceability matrices.",
    },
    {
      title: "Cybersecurity & SBOM",
      desc: "Prepare threat models, third-party library inventories, pen-test summaries, and vulnerability patch SOPs.",
    },
    {
      title: "AI/ML Clinical Validation",
      desc: "Document training/test splits, clinical concordance, drift tracking, and locked vs adaptive update limits.",
    },
    {
      title: "Health-Data Privacy Fit",
      desc: "Flag cloud hosting, encryption, and UAE health data protection considerations impacting clinical deployment.",
    },
    {
      title: "Version & Variation Control",
      desc: "Classify hotfixes, security patches, and algorithm upgrades against UAE regulatory variation triggers.",
    },
  ],
  triggers: [
    "Standalone software (SaMD), mobile medical apps, or cloud-based clinical platforms entering the UAE",
    "Incorporating Artificial Intelligence (AI) or Machine Learning (ML) algorithms for diagnostic or predictive purposes",
    "Releasing a significant software update, algorithmic revision, or cybersecurity firmware patch",
    "Compiling cybersecurity risk management documentation and Software Bill of Materials (SBOM) for MOHAP review",
  ],
  challenges: [
    "Does the software provide medical decision support that qualifies it as regulated medical equipment in the UAE?",
    "Is the software risk class commensurate with the severity of clinical impact resulting from an erroneous output?",
    "Are all software system requirements bidirectionally traceable to verification test cases and risk controls?",
    "Is the released software build version accurately documented across application forms and technical files?",
    "Could an ongoing AI model retraining pipeline trigger a mandatory regulatory variation with MOHAP?",
  ],
  supportTitle: "Our Software & AI Support Scope",
  supportItems: [
    "Software regulatory-status and intended-medical-purpose assessment under MOHAP guidelines",
    "SaMD / software risk classification strategy based on IMDRF framework and UAE rules",
    "IEC 62304 software lifecycle documentation compilation (architecture, unit, integration, system testing)",
    "Software architecture diagrams, data-flow models, and external interface descriptions",
    "Software of Unknown Provenance (SOUP) and third-party library vulnerability management",
    "Software hazard analysis and risk management under ISO 14971",
    "Software verification and validation (V&V) test report authoring and traceability matrix",
    "Cybersecurity risk management file, threat modelling, and vulnerability penetration evidence",
    "Data integrity, cloud security, and UAE health data privacy interface considerations",
    "Usability and human factors engineering documentation (IEC 62366-1)",
    "Clinical performance validation for software-driven diagnostic or treatment recommendations",
    "AI/ML algorithmic transparency, training data provenance, and change-control protocols",
    "Bilingual English/Arabic e-IFU alignment, release notes, and software version tracking",
    "Post-market software defect tracking, patch management, and vigilance procedures",
  ],
  principleTitle: "Medical Function Focus:",
  principleText:
    "We review software as a medical function, not merely as code. The evidence must connect the clinical or diagnostic claim to the software requirements, risks, validation and ongoing change-control strategy.",
  faqs: [
    {
      q: "Does Federal Decree-Law No. 38 of 2024 cover AI software and wearables?",
      a: "Yes. The decree-law explicitly expands UAE medical product definitions to capture modern digital health innovations including wearable technologies, AI-enabled diagnostics, and standalone SaMD.",
    },
    {
      q: "What cybersecurity artifacts are reviewed for connected medical devices?",
      a: "Expect review of threat modelling, architecture security controls, an accurate Software Bill of Materials (SBOM), SOUP vulnerability handling, penetration testing summaries, and post-market patching procedures.",
    },
    {
      q: "How should AI model retraining be handled after approval?",
      a: "Retraining can modify sensitivity, specificity, or intended behavior. Establish controlled change-management protocols and evaluate whether updated model releases require regulatory variation filings before clinical rollout.",
    },
    {
      q: "Is health data privacy addressed separately from device registration?",
      a: "Yes. Cloud-hosted SaMD platforms handling patient records must also consider applicable UAE health data protection and data-residency expectations alongside federal device registration.",
    },
  ],
  relatedLinks: [
    {
      label: "Regulatory Strategy & Classification",
      to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "Changes, Variations & Renewals",
      to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    },
    {
      label: "MOIAT / ECAS Applicability",
      to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    },
  ],
  bottomCtaTitle: "Authorize SaMD and AI Medical Software in the UAE",
  bottomCtaDesc:
    "Our digital health regulatory engineers prepare IEC 62304 documentation, cybersecurity risk files, and UAE registrations.",
};

function UAESoftwarePage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
