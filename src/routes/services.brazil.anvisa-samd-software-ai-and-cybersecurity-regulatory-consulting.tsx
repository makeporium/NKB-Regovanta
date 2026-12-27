import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA SaMD & Software Regulatory Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "SaMD regularization under RDC 657/2022 in Brazil - IEC 62304 compliance, cybersecurity, AI/ML clinical evidence, and algorithmic change control.",
      },
      { property: "og:title", content: "ANVISA SaMD & Software Regulatory Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SaMD regularization under RDC 657/2022 in Brazil - IEC 62304 compliance, cybersecurity, AI/ML clinical evidence, and algorithmic change control.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA SaMD & Software Regulatory Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SaMD regularization under RDC 657/2022 in Brazil - IEC 62304 compliance, cybersecurity, AI/ML clinical evidence, and algorithmic change control.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA SaMD, Software, AI & Cybersecurity Regulatory Consulting (RDC 657/2022)",
          description:
            "Software as a Medical Device regularization, IEC 62304 lifecycle, cybersecurity, and AI/ML clinical evidence support for ANVISA submissions in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilSoftwarePage,
});

function BrazilSoftwarePage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 657/2022 Digital Health",
        h1: "ANVISA SaMD, Software, AI & Cybersecurity Regulatory Consulting",
        heroSummary:
          "Software as a Medical Device is specifically regulated under RDC 657/2022. The first regulatory question is whether the software is a medical device and, if so, how its intended medical purpose, risk and functionality determine classification and regularization. Software changes also require disciplined lifecycle assessment because a new algorithm, claim or risk-control function can affect the approved regulatory basis.",
        ctaLabel: "Review Your Brazil Software Strategy",
        overviewHeading: "Understanding ANVISA RDC 657/2022 for Standalone Software & AI",
        overviewParagraphs: [
          "ANVISA RDC 657/2022 established Brazil's dedicated regulatory framework for Software as a Medical Device (SaMD), covering mobile applications, cloud-hosted SaaS platforms, AI/ML clinical decision software, and subscription-based medical software operating independently of physical hardware. Embedded software integral to a hardware device remains regulated with that hardware under RDC 751/2022.",
          "Exclusions under RDC 657/2022 include general wellness applications without medical claims, administrative or financial hospital management systems, and software handling purely demographic or epidemiological records without diagnostic or therapeutic intent. For in-scope SaMD, classification maps to Class I through Class IV under RDC 751/2022 (or RDC 830/2023 for IVD software), determining Notificação versus full Registro plus BGMP/CBPF obligations.",
          "Beyond administrative registration, ANVISA expects software-specific technical documentation aligned with RDC 848/2024: exact version numbering (replacing physical batch numbers for traceability), minimum hardware/cloud requirements, algorithm logic descriptions, interoperability specifications, valid clinical association evidence, cybersecurity threat modelling, and controlled update/patch SOPs. Virtually distributed SaMD may integrate Portuguese labeling and IFUs directly inside the software interface.",
        ],
        highlightTitle: "RDC 657/2022 Core Requirements",
        highlightPoints: [
          "Dedicated framework for standalone, cloud/SaaS, and mobile SaMD",
          "Class I-II Notificação vs Class III-IV Registro + BGMP/CBPF",
          "Mandatory software version tracking, architecture & algorithm dossier",
          "Cybersecurity, threat modelling, SBOM & controlled patch SOPs",
          "In-app / electronic Portuguese IFU permitted for virtual distribution",
        ],
        tableHeading: "ANVISA SaMD Scope, Classification & Dossier Matrix",
        tableHeaders: ["Regulatory Dimension", "RDC 657/2022 & Complementary Rules", "Key Submission Expectation"],
        tableRows: [
          { col1: "In-Scope SaMD", col2: "Prevention, diagnosis, monitoring, treatment, rehabilitation", col3: "Regularization under RDC 657/2022 + RDC 751/830" },
          { col1: "Out-of-Scope Software", col2: "General wellness, billing, admin, pure EHR storage", col3: "Documented non-device exclusion rationale" },
          { col1: "Class I & II SaMD", col2: "Low to moderate risk software", col3: "Solicita Notificação + full technical file held on record" },
          { col1: "Class III & IV SaMD", col2: "High to maximum risk diagnostic/therapeutic software", col3: "Full Registro review + BGMP / CBPF certification" },
          { col1: "Cybersecurity & Interoperability", col2: "RDC 657/2022 & RDC 848/2024 essential principles", col3: "Threat model, vulnerability controls, OS/cloud specs" },
          { col1: "Virtual IFU & Labeling", col2: "Download, SaaS, and app-store distribution", col3: "In-software Portuguese labeling & accessible e-IFU" },
        ],
        pillarsHeading: "SaMD, AI/ML & Cybersecurity Compliance Pillars",
        pillarsSubheading:
          "Structured engineering and regulatory documentation built around ANVISA's expectations for iterative software releases.",
        pillars: [
          { title: "Qualification & Exclusions", desc: "Confirm whether your app, SaaS platform, or AI module meets the SaMD definition or qualifies under RDC 657/2022 exclusions." },
          { title: "Risk Class & Pathway Mapping", desc: "Apply RDC 751/2022 or RDC 830/2023 rules to assign Class I-IV and select Notificação or Registro with clear BGMP planning." },
          { title: "IEC 62304 & V&V Architecture", desc: "Structure software architecture, data-flow diagrams, SOUP controls, and traceable unit, integration, and system V&V reports." },
          { title: "Cybersecurity & Threat Modelling", desc: "Document secure-by-design controls, authentication, encryption, SBOM vulnerability tracking, and penetration-test summaries." },
          { title: "AI/ML Clinical Association", desc: "Validate algorithm logic, dataset representativeness, scientific validity, and clinical performance against intended claims." },
          { title: "In-App Labeling & Patch Control", desc: "Configure virtual Portuguese labeling, version traceability, and SOPs governing bug fixes, updates, and AI model retraining." },
        ],
        triggers: [
          "Standalone software (SaMD), digital health platform, or software-enabled medical device entering Brazil",
          "Artificial intelligence (AI) / Machine Learning (ML) functionality is being incorporated for clinical use",
          "A software update or patch alters clinical diagnostic functionality, output metrics, or risk controls",
          "Cybersecurity risk evidence and SBOM documentation must be strengthened for ANVISA dossier submission",
        ],
        challenges: [
          "Does the claimed software function create a regulated medical-device intended purpose under ANVISA rules?",
          "Is the software risk class properly aligned to the clinical consequence of an erroneous output?",
          "Are software requirements fully traceable to verification tests and risk mitigation controls?",
          "Is the released software build version clearly identified in the submission forms and technical evidence?",
          "Could an algorithm parameter adjustment or cybersecurity update trigger a mandatory regulatory variation?",
        ],
        supportTitle: "Our Software & Cybersecurity Support Scope",
        supportItems: [
          "SaMD qualification and regulatory-status assessment under RDC 657/2022",
          "Intended clinical use, algorithmic purpose, and marketing claims review",
          "Risk classification strategy for software-based medical devices",
          "RDC 657/2022 regularization pathway determination (Notificação vs Cadastro)",
          "Software architecture, data-flow diagrams, and system description compilation",
          "IEC 62304-oriented software lifecycle documentation review (architecture, unit, integration, system testing)",
          "Software hazard analysis and risk management (ISO 14971)",
          "SOUP, third-party component, and open-source library vulnerability management",
          "Software verification and validation (V&V) test report review",
          "Cybersecurity risk-management evidence and threat modelling documentation",
          "Clinical and analytical performance evidence for software-driven diagnostic or treatment claims",
          "Version numbering and software configuration control governance",
          "Software change impact assessment for updates, patches, and AI model retraining",
          "Post-market software vigilance and defect tracking systems setup",
        ],
        principleTitle: "SaMD Assessment Philosophy:",
        principleText:
          "We assess the software as a regulated medical function, not just an IT product. We connect clinical purpose, classification, risk controls, software architecture, V&V, cybersecurity and post-market change management.",
        faqs: [
          {
            q: "Does RDC 657/2022 apply to cloud-based SaaS and mobile health apps?",
            a: "Yes. Standalone cloud platforms, SaaS subscriptions, and mobile apps intended for diagnosis, monitoring, prevention, treatment, or rehabilitation fall under RDC 657/2022 even without physical hardware.",
          },
          {
            q: "Can virtual SaMD use in-app Portuguese labeling instead of printed IFUs?",
            a: "Yes. When distributed virtually via app stores, downloads, or cloud platforms, RDC 657/2022 permits embedding labeling, warnings, and accessible Portuguese Instructions for Use directly inside the software interface.",
          },
          {
            q: "Is embedded firmware regulated under RDC 657/2022?",
            a: "No. Software strictly embedded as an integral part of a physical medical device is regulated together with the hardware device under RDC 751/2022 (or RDC 830/2023 for IVD instruments).",
          },
          {
            q: "How should AI/ML updates and security patches be managed?",
            a: "Maintain documented software maintenance and change-control SOPs under your QMS. Routine bug fixes or non-clinical patches are logged internally, while updates altering intended purpose, clinical performance, or risk controls require regulatory alteration assessment.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Testing Strategy & Labs", to: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
        ],
        bottomCtaTitle: "Regularize Your SaMD and AI Medical Software in Brazil",
        bottomCtaDesc:
          "Our software regulatory experts structure IEC 62304 lifecycles, prepare cybersecurity documentation, and navigate RDC 657/2022 requirements.",
      }}
    />
  );
}
