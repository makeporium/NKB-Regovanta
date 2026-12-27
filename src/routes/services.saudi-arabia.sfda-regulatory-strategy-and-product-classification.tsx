import { createFileRoute } from "@tanstack/react-router";
import {
  SaudiSubpageLayout,
  type SaudiSubpageData,
} from "@/components/site/SaudiSubpageLayout";

export const Route = createFileRoute(
  "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "SFDA Device & IVD Classification | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "SFDA risk classification for Medical Devices and IVDs in Saudi Arabia. Intended purpose justification, software SaMD rules, and MDMA evidence.",
      },
      { property: "og:title", content: "SFDA Device & IVD Classification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "SFDA risk classification for Medical Devices and IVDs in Saudi Arabia. Intended purpose justification, software SaMD rules, and MDMA evidence.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SFDA Device & IVD Classification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "SFDA risk classification for Medical Devices and IVDs in Saudi Arabia. Intended purpose justification, software SaMD rules, and MDMA evidence.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "SFDA Medical Device Classification (Saudi Arabia)",
          areaServed: { "@type": "Country", name: "Saudi Arabia" },
          description:
            "Medical device classification consulting under SFDA regulations in Saudi Arabia - risk-based class determination, GMDN coding, and classification queries.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: SaudiClassificationPage,
});

const PAGE_DATA: SaudiSubpageData = {
  eyebrow: "SFDA Risk Rules (Class A, B, C, D)",
  h1: "SFDA Regulatory Strategy & Product Classification",
  heroSummary:
    "Classification Drives the Saudi Evidence and Authorization Route. Saudi Arabia uses a risk-based classification framework for medical devices. Devices other than IVDs are classified as Class A, B, C or D, with additional distinctions for certain Class A sterile, measuring and reusable surgical instruments. IVDs are also classified from Class A through Class D based on individual and public-health risk.",
  ctaLabel: "Define Your SFDA Regulatory Pathway",
  overviewHeading:
    "Aligning Product Qualification, Risk Class & MDMA Evidence Strategy",
  overviewParagraphs: [
    "Every successful Saudi Food and Drug Authority (SFDA) submission begins with an accurate, defensible product classification. Under MDS-REQ 1 and SFDA classification guidance harmonized with IMDRF/GHTF principles, medical devices and in vitro diagnostics (IVDs) are separated into four escalating risk tiers - Class A, B, C, and D - based on intended purpose, invasiveness, duration of contact, active functions, and individual or public-health impact.",
    "Manufacturers entering Saudi Arabia frequently assume an existing US FDA class or EU CE mark automatically determines their KSA risk tier. Differences in local classification rules, sterile/measuring/reusable surgical Class A subcategories, software-driven intended purposes, or regional marketing claims can shift a product into a higher tier, altering both technical file depth under Annex 3/Annex 4 and downstream QMS expectations.",
    "NKB Regovanta evaluates product qualification, accessories, combination systems, and family grouping upfront. Rather than delivering an isolated class label, we produce a written rule-by-rule rationale tied directly to your MDMA submission route, technical documentation scope, testing plan, and post-market vigilance obligations.",
  ],
  highlightTitle: "What Accurate Classification Protects",
  highlightPoints: [
    "Prevents costly MDMA rejections caused by misclassified risk tiers or unsupported claims.",
    "Distinguishes general Class A devices from sterile, measuring, and reusable surgical variants.",
    "Addresses standalone Software as a Medical Device (SaMD) and embedded digital features.",
    "Defines clean device family grouping rules before assembling GHAD portal dossiers.",
  ],
  tableHeading: "SFDA Risk Classification Framework Overview",
  tableHeaders: ["Risk Class", "General Medical Device Profile", "IVD Risk Profile & Evidence Focus"],
  tableRows: [
    {
      col1: "Class A",
      col2: "Low-risk non-invasive devices; special scrutiny applies to sterile (s), measuring (m), or reusable surgical (r) subsets.",
      col3: "Low individual and low public-health risk (e.g. general lab reagents, specimen receptacles).",
    },
    {
      col1: "Class B",
      col2: "Low-to-moderate risk invasive, active therapeutic/diagnostic, or short-term contact devices.",
      col3: "Moderate individual risk and low public-health risk; standard analytical validation required.",
    },
    {
      col1: "Class C",
      col2: "Moderate-to-high risk long-term invasive, active monitoring, or critical energy-delivering devices.",
      col3: "High individual risk and/or moderate public-health risk; robust analytical and clinical evidence.",
    },
    {
      col1: "Class D",
      col2: "Highest-risk implantable, life-sustaining, CNS/cardiovascular-contact, or animal/tissue-derived devices.",
      col3: "High individual and high public-health risk (e.g. transmissible blood-screening assays).",
    },
  ],
  pillarsHeading: "Six Pillars of SFDA Classification & Strategy",
  pillarsSubheading:
    "Turning intended medical purpose and regulatory rules into a clear, submission-ready authorization roadmap for Saudi Arabia.",
  pillars: [
    {
      title: "Product Qualification Check",
      desc: "Confirm whether borderline wellness, cosmetic, pharmaceutical, or combination products fall under SFDA medical device rules.",
    },
    {
      title: "Intended Purpose Alignment",
      desc: "Scrutinize IFU indications, promotional language, and clinical claims to keep wording consistent with the target risk class.",
    },
    {
      title: "Rule-by-Rule Justification",
      desc: "Document applicable SFDA classification rules for both non-IVD devices and IVDs, including Class A special attributes.",
    },
    {
      title: "SaMD & Digital Screening",
      desc: "Evaluate diagnostic, triage, and monitoring software algorithms separately from host hardware under applicable risk criteria.",
    },
    {
      title: "Grouping & Family Architecture",
      desc: "Structure accessories, consumables, kits, and model variants to optimize consolidated GHAD MDMA applications.",
    },
    {
      title: "Evidence Roadmap Linkage",
      desc: "Connect the final risk class directly to Annex 3 / Annex 4 technical files, testing standards, QMS, and AR scope.",
    },
  ],
  triggers: [
    "Introducing a new medical device or IVD into the Kingdom of Saudi Arabia",
    "Intended clinical purpose or indications differ from existing US FDA or CE mark claims",
    "Uncertainty regarding whether a software algorithm constitutes a regulated SaMD or accessory",
    "Structuring a device family or system grouping for MDMA submission in the GHAD portal",
    "Evaluating whether an engineering change or software update alters the established SFDA risk class",
  ],
  challenges: [
    "Does the intended medical purpose cleanly defend the assigned SFDA risk class?",
    "Are sterile, measuring, or reusable surgical attributes properly identified for Class A devices?",
    "Will an active diagnostic or therapeutic function trigger higher-risk Class C/D rules?",
    "Does the overseas technical file directly support the Saudi configuration and claims?",
    "Have all system components, accessories, and consumables been appropriately classified?",
  ],
  supportTitle: "Our Support Scope",
  supportItems: [
    "Product qualification and Saudi regulatory-status assessment",
    "Intended purpose, clinical indication, and marketing claims review",
    "Class A, B, C, and D classification assessment for non-IVD medical devices",
    "IVD Class A, B, C, and D risk-based classification assessment",
    "Accessory, system, and medical device combination considerations",
    "Software as a Medical Device (SaMD) and digital health classification strategy",
    "Classification-rule justification documentation under SFDA guidelines",
    "Regulatory evidence roadmap connecting classification to MDMA technical file depth",
    "Assessment of whether a change in intended purpose or technology affects classification",
  ],
  principleTitle: "Strategic Approach:",
  principleText:
    "We do not stop at assigning a class. We trace the classification into the technical documentation, level of evidence, QMS expectations, local regulatory structure and post-market controls that must follow.",
  faqs: [
    {
      q: "Does SFDA always mirror EU MDR or US FDA device classification?",
      a: "Not automatically. While SFDA aligns closely with IMDRF/GHTF risk-based principles, exact rule interpretations, Class A subcategories, and local intended-purpose claims must be verified specifically against SFDA classification guidance.",
    },
    {
      q: "How are sterile, measuring, or reusable surgical Class A devices handled?",
      a: "Even though they remain Class A, sterile (s), measuring (m), and reusable surgical (r) devices carry elevated conformity and documentation requirements compared to standard non-sterile, non-measuring Class A devices.",
    },
    {
      q: "Can we submit a product family under one MDMA application?",
      a: "Device grouping is permitted when models satisfy SFDA's criteria for common intended purpose, manufacturing source, risk class, and design characteristics. Proper grouping assessment avoids split submissions or mid-review rejections.",
    },
    {
      q: "When should we perform an SFDA classification assessment for a new launch?",
      a: "Before appointing distributors, commissioning new testing, or translating Arabic labeling. Early classification locks down your technical file scope, QMS documentation, and GHAD application strategy.",
    },
  ],
  relatedLinks: [
    {
      label: "MDMA Application & Dossier Strategy",
      to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    },
    {
      label: "Technical Documentation (MDS-REQ 1)",
      to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    },
    {
      label: "IVD Registration & Performance",
      to: "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
    },
  ],
  bottomCtaTitle: "Establish Your SFDA Risk Classification and Authorization Pathway",
  bottomCtaDesc:
    "Our Saudi regulatory consultants classify your medical devices, IVDs and SaMD under SFDA rules to build a compliant MDMA strategy.",
};

function SaudiClassificationPage() {
  return <SaudiSubpageLayout data={PAGE_DATA} />;
}
