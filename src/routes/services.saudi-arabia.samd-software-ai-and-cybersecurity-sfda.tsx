import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA SaMD, AI & Software Consulting | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA SaMD, AI/ML, and software regulation in Saudi Arabia. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MDMA authorization.",
      },
      { property: "og:title", content: "SFDA SaMD, AI & Software Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA SaMD, AI/ML, and software regulation in Saudi Arabia. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MDMA authorization.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA SaMD, AI & Software Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA SaMD, AI/ML, and software regulation in Saudi Arabia. IEC 62304 lifecycles, cybersecurity risk management, SBOM, and MDMA authorization.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Software as a Medical Device (SaMD) Registration (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "SFDA regulatory consulting for Software as a Medical Device in Saudi Arabia - classification, technical documentation, cybersecurity, and registration.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiSoftwarePage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "IEC 62304 & Cybersecurity",
  h1: "SaMD, Software, AI & Cybersecurity (SFDA)",
  heroSummary:
    "Software Regulatory Strategy Begins With the Medical Function. Software may itself meet the medical-device definition or may form part of a hardware medical device. The Saudi strategy should therefore begin with intended medical purpose, software functionality and risk before deciding classification and evidence requirements.",
  ctaLabel: "Review Your Saudi Software Strategy",
  overviewHeading:
    "SFDA Digital Health, AI/ML & Connected Device Authorization",
  overviewParagraphs: [
    "Standalone medical apps, cloud diagnostic platforms, clinical decision support (CDS) tools, and AI/ML algorithms are actively regulated by the Saudi Food and Drug Authority (SFDA) when their intended functionality serves diagnosis, monitoring, triage, prediction, or treatment guidance. Embedded firmware and connected medical hardware likewise carry dedicated software lifecycle and cybersecurity expectations inside MDS-REQ 1 technical files.",
    "SFDA evaluates Software as a Medical Device (SaMD) using IMDRF risk-based significance principles alongside IEC 62304 software lifecycle documentation, ISO 14971 hazard analysis, Software Bill of Materials (SBOM) vulnerability management, threat modelling, penetration testing evidence, and clinical/analytical performance validation proving algorithm reliability across target patient populations.",
    "NKB Regovanta bridges engineering reality with Saudi regulatory obligations. We verify SaMD qualification, structure IEC 62304 architecture and bidirectional V&V traceability, document AI/ML training data provenance and change-control guardrails, compile cybersecurity files, and guide bilingual e-IFU and GHAD MDMA submissions.",
  ],
  highlightTitle: "Critical SFDA Digital Health Expectations",
  highlightPoints: [
    "Clear distinction between regulated medical functionality and general wellness software.",
    "IEC 62304 lifecycle evidence with full bidirectional traceability to V&V test cases.",
    "Cybersecurity threat models, SOUP tracking, SBOM, and patch-management controls.",
    "AI/ML transparency documenting training data provenance, drift monitoring, and lock/update rules.",
  ],
  tableHeading: "SFDA Software, AI & Cybersecurity Evidence Matrix",
  tableHeaders: ["Software Workstream", "Applicable Basis / Standard", "SFDA Reviewer Check"],
  tableRows: [
    {
      col1: "SaMD Qualification & Class",
      col2: "IMDRF SaMD / SFDA Guidance",
      col3: "Clinical significance of output (treat/diagnose/drive/inform) and healthcare situation severity.",
    },
    {
      col1: "Software Lifecycle (SDLC)",
      col2: "IEC 62304",
      col3: "Architecture diagrams, software safety class, SOUP list, and unit/integration/system tests.",
    },
    {
      col1: "Hazard & Risk Analysis",
      col2: "ISO 14971",
      col3: "Algorithmic failure modes, false-positive/negative harm, and human-interface risks.",
    },
    {
      col1: "Cybersecurity & SBOM",
      col2: "Pre-/Post-Market Security Guidance",
      col3: "Threat modelling, encryption, authentication, SBOM, and penetration test closure.",
    },
    {
      col1: "AI / ML Governance",
      col2: "Algorithmic Performance & Change Rules",
      col3: "Training/validation dataset provenance, bias checks, and controlled retraining protocols.",
    },
    {
      col1: "e-IFU & Build Control",
      col2: "MDS-REQ 1 & GHAD Tracking",
      col3: "Exact released software version matches MDMA dossier, release notes, and Arabic/English UI.",
    },
  ],
  pillarsHeading: "Six Pillars of Our SaMD & AI Regulatory Strategy",
  pillarsSubheading:
    "Integrating software engineering artifacts, cybersecurity controls, and clinical validation for defensible SFDA authorization.",
  pillars: [
    {
      title: "Medical Function Qualification",
      desc: "Confirm whether diagnostic, triage, or CDS features cross the medical device boundary under SFDA guidance.",
    },
    {
      title: "IEC 62304 Lifecycle Build",
      desc: "Structure architecture, external interface maps, SOUP controls, and bidirectional requirements-to-test traceability.",
    },
    {
      title: "Cybersecurity & SBOM Readiness",
      desc: "Compile threat models, vulnerability assessments, SBOM inventories, and post-market patching procedures.",
    },
    {
      title: "AI/ML Performance Evidence",
      desc: "Document dataset splits, subgroup performance, explainability notes, and clinical validation supporting stated claims.",
    },
    {
      title: "Controlled Update Governance",
      desc: "Separate routine bug/security patches from significant algorithm or intended-use changes requiring SFDA filings.",
    },
    {
      title: "Version-Locked GHAD Filing",
      desc: "Align build identifiers, cybersecurity statements, and bilingual e-IFUs seamlessly inside the MDMA package.",
    },
  ],
  triggers: [
    "Standalone software (SaMD), mobile medical app, or cloud-based clinical platform entering Saudi Arabia",
    "Incorporating Artificial Intelligence (AI) or Machine Learning (ML) algorithms for diagnostic or predictive purposes",
    "Releasing a significant software update, algorithmic revision, or cybersecurity firmware patch",
    "Compiling cybersecurity risk management documentation and Software Bill of Materials (SBOM) for SFDA review",
  ],
  challenges: [
    "Does the software provide medical decision support that qualifies it as a regulated medical device?",
    "Is the software risk class commensurate with the severity of clinical impact resulting from an erroneous output?",
    "Are all software system requirements bidirectionally traceable to verification test cases and risk controls?",
    "Is the released software build version accurately documented across application forms and technical files?",
    "Could an ongoing AI model retraining pipeline trigger a mandatory regulatory variation with SFDA?",
  ],
  supportTitle: "Our Software & AI Regulatory Scope",
  supportItems: [
    "SaMD qualification and medical device regulatory status determination under SFDA guidelines",
    "Intended clinical purpose, algorithmic outputs, and clinical marketing claims review",
    "Software risk classification strategy based on IMDRF framework and SFDA rules",
    "IEC 62304 software lifecycle documentation compilation (architecture, unit, integration, system testing)",
    "Software architecture diagrams, data-flow models, and external interface descriptions",
    "Software of Unknown Provenance (SOUP) and third-party library vulnerability management",
    "Software hazard analysis and risk management under ISO 14971",
    "Software verification and validation (V&V) test report authoring and traceability matrix",
    "Cybersecurity risk management file, threat modelling, and vulnerability penetration evidence",
    "Clinical performance validation for software-driven diagnostic or treatment recommendations",
    "AI/ML algorithmic transparency, training data provenance, and change-control protocols",
    "GHAD portal submission, bilingual Arabic/English e-IFU alignment, and software version tracking",
    "Post-market software defect tracking, patch management, and vigilance procedures",
  ],
  principleTitle: "Integrated Review Strategy:",
  principleText:
    "We do not review software documentation in isolation. We connect the medical function, classification, failure modes, cybersecurity risks, validation evidence and claims to the Saudi authorization pathway.",
  faqs: [
    {
      q: "Are all healthcare mobile apps regulated as medical devices by SFDA?",
      a: "No. Qualification depends on intended medical purpose and functionality. Software intended strictly for administrative scheduling or general wellness typically falls outside device scope, whereas diagnostic, monitoring, triage, or clinical decision tools trigger SFDA regulation.",
    },
    {
      q: "What cybersecurity records should be ready for an SFDA software review?",
      a: "Expect evaluators to review threat modelling, architecture security controls, a current Software Bill of Materials (SBOM), SOUP/third-party vulnerability handling, penetration or security testing summaries, and post-market patch procedures.",
    },
    {
      q: "Do continuously learning or retrained AI models require regulatory change control?",
      a: "Yes. Retraining an AI/ML model can change performance, sensitivity, or intended scope. Controlled change-management protocols and SFDA variation impact assessments are required before deploying modified models clinically.",
    },
    {
      q: "Why does software version consistency matter across the GHAD dossier?",
      a: "If the released build string in the application form, e-IFU, V&V summary, and cybersecurity report do not match, evaluators cannot confirm that the tested software is the version being supplied in Saudi Arabia.",
    },
  ],
  relatedLinks: [
    {
      label: "SFDA Classification & Strategy",
      to: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "Changes, Renewal & Lifecycle",
      to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    },
    {
      label: "Labeling, IFU & Saudi-DI UDI",
      to: "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
    },
  ],
  bottomCtaTitle: "Authorize Your SaMD and AI Health Software with SFDA",
  bottomCtaDesc:
    "Our digital health regulatory engineers prepare IEC 62304 lifecycles, cybersecurity risk documentation, and MDMA submissions.",
};

function SaudiSoftwarePage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
