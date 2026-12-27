import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ SaMD, AI & Cybersecurity Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "SaMD and AI/ML regulation in New Zealand - IEC 62304 lifecycles, cybersecurity risk, SBOM, algorithmic validation, and WAND notification support.",
      },
      { property: "og:title", content: "NZ SaMD, AI & Cybersecurity Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SaMD and AI/ML regulation in New Zealand - IEC 62304 lifecycles, cybersecurity risk, SBOM, algorithmic validation, and WAND notification support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ SaMD, AI & Cybersecurity Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SaMD and AI/ML regulation in New Zealand - IEC 62304 lifecycles, cybersecurity risk, SBOM, algorithmic validation, and WAND notification support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand SaMD, Software, AI & Cybersecurity Regulatory Consulting",
          description:
            "SaMD classification, IEC 62304 lifecycle support, AI/ML validation, and cybersecurity risk management for software medical devices entering the New Zealand market.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "New Zealand" },
        }),
      },
    ],
  }),
  component: NZSoftwarePage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "harbour-pine",
  eyebrow: "IEC 62304 & Digital Health",
  h1: "SaMD, Software, AI & Cybersecurity (New Zealand)",
  heroSummary:
    "Software Strategy Begins With the Medical Purpose. Software may itself be a medical device or may form part of a hardware medical device. The New Zealand pathway should begin with intended medical purpose and function, followed by classification, sponsor/WAND implications, technical evidence, cybersecurity and lifecycle change control.",
  ctaLabel: "Review Your NZ Software Strategy",
  overviewHeading:
    "Digital Health, AI/ML & Connected Device Compliance Under Medsafe",
  overviewParagraphs: [
    "Standalone medical apps, cloud diagnostic platforms, clinical decision support (CDS) tools, and AI/ML algorithms fall under New Zealand's Medicines Act 1981 whenever their intended purpose meets the statutory definition of a medical device. Following repeal of the TPA 2023 in December 2024, regulated SaMD remains subject to Schedule 2 classification, sponsor accountability, and WAND notification.",
    "Because software evolves continuously through agile releases, patches, and model retraining, New Zealand Sponsors must maintain documented IEC 62304 lifecycle records, Software Bill of Materials (SBOM) vulnerability tracking, threat modelling, ISO 14971 hazard analyses, clinical performance validation, and clear build-version tracking across WAND records.",
    "NKB Regovanta bridges engineering workflows and Medsafe expectations - confirming SaMD qualification, mapping Schedule 2 risk tiers, structuring IEC 62304 and cybersecurity dossiers, and guiding AI/ML change control so updates remain defensible.",
  ],
  highlightTitle: "Key NZ Digital Health Controls",
  highlightPoints: [
    "Intended medical purpose separates regulated SaMD from general wellness apps.",
    "Schedule 2 risk class aligns with clinical harm severity of software outputs.",
    "IEC 62304 architecture, SOUP tracking, SBOM & pen-test evidence kept sponsor-ready.",
    "Version-locked release tracking ties agile updates back to WAND accuracy.",
  ],
  tableHeading: "New Zealand SaMD, AI & Cybersecurity Compliance Matrix",
  tableHeaders: ["Software Domain", "Standard / Basis", "Sponsor Evidence Output"],
  tableRows: [
    {
      col1: "SaMD Qualification",
      col2: "Medicines Act 1981 / IMDRF",
      col3: "Intended-purpose memo confirming regulated vs wellness/admin scope.",
    },
    {
      col1: "Schedule 2 & WAND",
      col2: "2003 Regulations / GMDN",
      col3: "Risk class, GMDN term, and 30-day WAND notification entry.",
    },
    {
      col1: "Software Lifecycle",
      col2: "IEC 62304",
      col3: "Architecture diagrams, SOUP list, safety class & V&V traceability.",
    },
    {
      col1: "Risk & Human Factors",
      col2: "ISO 14971 & IEC 62366-1",
      col3: "Erroneous-output hazard mitigations and UI/usability validation.",
    },
    {
      col1: "Cybersecurity & SBOM",
      col2: "Threat Model & Patch SOPs",
      col3: "SBOM inventory, encryption/auth controls & penetration test closure.",
    },
    {
      col1: "AI / ML Lifecycle",
      col2: "Data Provenance & Change Rules",
      col3: "Training/validation splits, bias checks & controlled retraining SOPs.",
    },
  ],
  pillarsHeading: "Six Pillars of Our NZ SaMD & AI Approach",
  pillarsSubheading:
    "Keeping agile software releases, AI models, and cybersecurity controls aligned with sponsor and WAND obligations.",
  pillars: [
    {
      title: "Medical Purpose Triage",
      desc: "Separate clinical decision support, diagnostic AI, and monitoring software from non-medical tools.",
    },
    {
      title: "WAND & GMDN Alignment",
      desc: "Assign Schedule 2 risk tiers, GMDN descriptors, and build identifiers accurately in WAND entries.",
    },
    {
      title: "IEC 62304 Traceability",
      desc: "Build clean architecture views, SOUP vulnerability logs, and bidirectional requirements-to-test matrices.",
    },
    {
      title: "Cybersecurity & SBOM",
      desc: "Document threat models, cloud controls, SBOM updates, and vulnerability patching responsiveness.",
    },
    {
      title: "AI/ML Performance Proof",
      desc: "Verify dataset provenance, subgroup accuracy, drift checks, and clinical claim substantiation.",
    },
    {
      title: "Agile Change Control",
      desc: "Triage routine security patches versus major algorithm releases that update WAND or technical records.",
    },
  ],
  triggers: [
    "Standalone software (SaMD), mobile medical apps, or cloud-based clinical platforms entering New Zealand",
    "Incorporating Artificial Intelligence (AI) or Machine Learning (ML) algorithms for diagnostic or predictive purposes",
    "Releasing a significant software update, algorithmic revision, or cybersecurity firmware patch",
    "Compiling cybersecurity risk management documentation and Software Bill of Materials (SBOM) for sponsor records",
  ],
  challenges: [
    "Does the software provide medical decision support that qualifies it as a regulated medical device in NZ?",
    "Is the software risk class commensurate with the severity of clinical impact resulting from an erroneous output?",
    "Are all software system requirements bidirectionally traceable to verification test cases and risk controls?",
    "Is the released software build version accurately documented across sponsor records and WAND entries?",
    "Could an ongoing AI model retraining pipeline trigger a mandatory notification update in WAND?",
  ],
  supportTitle: "Our Software & AI Support Scope",
  supportItems: [
    "Software medical-device qualification and intended-medical-purpose assessment under the Medicines Act",
    "SaMD / software risk classification strategy based on Schedule 2 rules and IMDRF framework",
    "WAND notification strategy and GMDN coding for standalone software",
    "IEC 62304 software lifecycle documentation compilation (architecture, unit, integration, system testing)",
    "Software architecture diagrams, data-flow models, and external interface descriptions",
    "Software of Unknown Provenance (SOUP) and third-party library vulnerability management",
    "Software hazard analysis and risk management under ISO 14971",
    "Software verification and validation (V&V) test report authoring and traceability matrix",
    "Cybersecurity risk management file, threat modelling, and vulnerability penetration evidence",
    "Clinical performance validation for software-driven diagnostic or treatment recommendations",
    "AI/ML algorithmic transparency, training data provenance, and model-change control protocols",
    "Bilingual e-IFU alignment, release notes, and software version tracking",
    "Post-market software defect tracking, patch management, and vigilance procedures",
  ],
  principleTitle: "Medical Function Focus:",
  principleText:
    "We connect the software medical function, classification, failure modes, cybersecurity controls, validation evidence and clinical/performance claims. This avoids treating software documentation as a standalone technical exercise disconnected from the device supplied in New Zealand.",
  faqs: [
    {
      q: "Must standalone medical software (SaMD) be notified to WAND?",
      a: "Yes, if the software meets the Section 3A definition of a medical device and is not covered by a statutory exemption such as IVDs.",
    },
    {
      q: "How should continuous AI/ML retraining be governed?",
      a: "Maintain locked change-control protocols documenting dataset provenance, validation acceptance criteria, and whether model performance or intended scope shifts trigger updated technical records or WAND amendments.",
    },
    {
      q: "What cybersecurity files should remain sponsor-accessible?",
      a: "Keep a current Software Bill of Materials (SBOM), threat model, SOUP vulnerability log, security testing summary, and post-market patch management procedure ready for Medsafe inquiries.",
    },
    {
      q: "Does cloud-hosted software still have a New Zealand Sponsor?",
      a: "Yes. Software supplied for clinical use in New Zealand triggers sponsor identification, WAND notification, safety evidence, and complaint/incident management obligations.",
    },
  ],
  relatedLinks: [
    {
      label: "Classification & Schedule 2",
      to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    },
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "Change & Lifecycle Support",
      to: "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
    },
    {
      label: "Technical Documentation",
      to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    },
  ],
  bottomCtaTitle: "Notify and Substantiate SaMD & AI Health Software in New Zealand",
  bottomCtaDesc:
    "Our digital health regulatory engineers prepare IEC 62304 lifecycles, cybersecurity risk files, and WAND notifications.",
};

function NZSoftwarePage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
