import { createFileRoute } from "@tanstack/react-router";
import { NzSubpageLayout, type NzSubpageData } from "@/components/site/NZSubpageLayout";

export const Route = createFileRoute(
  "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "NZ Medical Device Classification | NKB Regovanta" },
      {
        name: "description",
        content:
          "Medical device classification under Schedule 2 in New Zealand - Class I to III, AIMD, IVD determination, and GMDN coding strategy for Medsafe WAND.",
      },
      { property: "og:title", content: "NZ Medical Device Classification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Medical device classification under Schedule 2 in New Zealand - Class I to III, AIMD, IVD determination, and GMDN coding strategy for Medsafe WAND.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NZ Medical Device Classification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Medical device classification under Schedule 2 in New Zealand - Class I to III, AIMD, IVD determination, and GMDN coding strategy for Medsafe WAND.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Medical Device Classification & Schedule 2 Strategy",
          description:
            "Risk classification under Schedule 2 of the Medicines Regulations 2003, GMDN coding, and WAND exemption assessment for medical device market entry in New Zealand.",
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
  component: NZClassificationPage,
});

const PAGE_DATA: NzSubpageData = {
  heroVariant: "harbour-pine",
  eyebrow: "Schedule 2 Risk Framework",
  h1: "Regulatory Strategy & Product Classification (New Zealand)",
  heroSummary:
    "Classification Drives the New Zealand Sponsor and WAND Strategy. New Zealand uses a GHTF-based medical-device classification framework with Class I, Class I sterile/measuring, Class IIa, Class IIb, Class III and AIMD categories. Classification is determined using the rules in Schedule 2 and must be assigned by the New Zealand Sponsor when notifying a device to WAND.",
  ctaLabel: "Define Your New Zealand Regulatory Pathway",
  overviewHeading:
    "Schedule 2 Risk Classification & GMDN Strategy Under the Medicines Act 1981",
  overviewParagraphs: [
    "Following the Therapeutic Products Act Repeal Act 2024 (in force December 18, 2024), New Zealand continues regulating medical devices under the Medicines Act 1981 and the Medicines (Database of Medical Devices) Regulations 2003. Every product supplied locally must first be qualified against Section 3A medical device definitions and assessed under Schedule 2 risk classification rules.",
    "Because New Zealand does not automatically mirror EU MDR, Australian TGA, or US FDA risk classes, relying uncritically on an overseas certificate risks declaring an inaccurate risk tier or wrong GMDN code inside WAND. Higher-risk categories (Class IIb, Class III, AIMD) also trigger product identifier obligations and stricter sponsor safety scrutiny.",
    "NKB Regovanta produces a written, rule-by-rule Schedule 2 classification rationale linking intended medical purpose, GMDN preferred terms, device grouping, statutory WAND exemptions (including IVDs), and downstream technical evidence expectations.",
  ],
  highlightTitle: "Why Independent NZ Classification Matters",
  highlightPoints: [
    "Confirms Section 3A medical device status before relying on consumer-product rules.",
    "Distinguishes Class I general from Class I sterile/measuring, IIa, IIb, III, and AIMD.",
    "Selects accurate GMDN preferred terms aligned with WAND database grouping rules.",
    "Screens statutory WAND exemptions (such as IVDs) while mapping residual Medicines Act duties.",
  ],
  tableHeading: "New Zealand Schedule 2 Risk Classification Overview",
  tableHeaders: ["NZ Risk Class", "Representative Device Profile", "WAND & Evidence Impact"],
  tableRows: [
    {
      col1: "Class I",
      col2: "Low-risk non-invasive, non-sterile, non-measuring devices",
      col3: "Mandatory WAND notification (unless exempt) with GMDN and sponsor details.",
    },
    {
      col1: "Class I (s / m)",
      col2: "Sterile Class I or devices with a measuring function",
      col3: "Higher sterility/metrology evidence expectations and dedicated WAND class entry.",
    },
    {
      col1: "Class IIa",
      col2: "Low-to-moderate risk invasive or active devices",
      col3: "Mandatory WAND notification backed by ISO 14971 and safety/performance files.",
    },
    {
      col1: "Class IIb",
      col2: "Moderate-to-high risk long-term invasive or active devices",
      col3: "Mandatory WAND notification plus required product identifiers and robust evidence.",
    },
    {
      col1: "Class III / AIMD",
      col2: "Highest-risk implantable or active implantable medical devices",
      col3: "Full product identifier declarations in WAND and highest clinical safety scrutiny.",
    },
    {
      col1: "IVD (Exempt)",
      col2: "In vitro diagnostic reagents, assays, and analyzers",
      col3: "Currently exempt from mandatory WAND; voluntary option available, Act still applies.",
    },
  ],
  pillarsHeading: "Six Pillars of Our NZ Classification Approach",
  pillarsSubheading:
    "Building a defensible Schedule 2 and GMDN classification foundation the New Zealand Sponsor can stand behind.",
  pillars: [
    {
      title: "Medicines Act Qualification",
      desc: "Confirm whether therapeutic, diagnostic, or monitoring claims qualify the product under Section 3A.",
    },
    {
      title: "Schedule 2 Rule Mapping",
      desc: "Apply New Zealand-specific rules directly rather than copying overseas CE, TGA, or FDA classes.",
    },
    {
      title: "GMDN Code Selection",
      desc: "Identify the exact GMDN preferred term matching technology, anatomy, and intended clinical use.",
    },
    {
      title: "SaMD & Digital Review",
      desc: "Evaluate diagnostic, triage, and monitoring software separately under Schedule 2 risk tiers.",
    },
    {
      title: "Exemption Verification",
      desc: "Document statutory exemptions (e.g. IVDs, custom devices) alongside remaining safety obligations.",
    },
    {
      title: "Cross-Market Benchmarking",
      desc: "Compare NZ status cleanly against EU MDR, TGA Australia, and US FDA dossiers for alignment.",
    },
  ],
  triggers: [
    "Introducing a new medical device, IVD, SaMD, or accessory into the New Zealand market",
    "Determining the applicable risk class under Schedule 2 of the Medicines Regulations 2003",
    "Selecting the correct GMDN code and collective term for WAND database notification",
    "Evaluating whether a device qualifies for statutory WAND exemption (e.g. In Vitro Diagnostics)",
    "An engineering modification or clinical claim expansion may alter the established risk class",
  ],
  challenges: [
    "Does the product qualify as a medical device under Section 3A of the Medicines Act 1981?",
    "Will a clinical marketing claim shift the device into a higher risk class under Schedule 2?",
    "Does the GMDN code accurately reflect the intended medical purpose and technology?",
    "Are all system accessories and consumables correctly grouped or classified separately?",
    "Can the New Zealand Sponsor defend the declared classification if Medsafe initiates a safety audit?",
  ],
  supportTitle: "Our Classification & Strategy Scope",
  supportItems: [
    "Product qualification and regulatory-status assessment under the Medicines Act 1981",
    "Intended clinical purpose, indications, claims, and target user-population review",
    "Schedule 2 risk-class determination (Class I, Class I sterile/measuring, Class IIa, Class IIb, Class III, AIMD)",
    "Accessory, procedure pack, and medical device system classification considerations",
    "Software as a Medical Device (SaMD) and digital health regulatory status assessment",
    "GMDN code selection, preferred term verification, and descriptor mapping",
    "Assessment of mandatory WAND notification vs statutory exemption",
    "Cross-market equivalence review (comparing EU MDR, Australian TGA, and US FDA classifications with NZ rules)",
    "Comprehensive regulatory roadmap from sponsor appointment through post-market compliance",
  ],
  principleTitle: "Classification Strategy Standard:",
  principleText:
    "We do not simply map a foreign-market class into New Zealand. We apply the New Zealand rules and then trace that classification into the WAND data set, grouping strategy, sponsor declaration, technical-evidence expectations and post-market controls that follow.",
  faqs: [
    {
      q: "Can we copy our Australian TGA or EU MDR class directly into WAND?",
      a: "Not automatically. Although New Zealand follows GHTF-based principles, Schedule 2 rules and local intended-purpose interpretations must be independently confirmed for each device.",
    },
    {
      q: "Is the Therapeutic Products Act 2023 in force?",
      a: "No. The Therapeutic Products Act Repeal Act 2024 repealed the TPA 2023 in December 2024. The Medicines Act 1981, 2003 Regulations, Schedule 2 rules, and WAND remain active.",
    },
    {
      q: "Why do GMDN codes matter inside WAND?",
      a: "GMDN preferred terms define the device kind inside Medsafe's database and drive grouping, product identifier requirements, and regulatory traceability during safety alerts or recalls.",
    },
    {
      q: "Do procedure packs or accessories require separate classification?",
      a: "Accessories and procedure packs must be assessed to verify whether they fall under their own intended purpose or combine with a host device under the applicable Schedule 2 rules.",
    },
  ],
  relatedLinks: [
    { label: "WAND Notification", to: "/services/new-zealand/wand-notification" },
    {
      label: "NZ Sponsor Services",
      to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    },
    {
      label: "IVD Regulatory Support",
      to: "/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
    },
  ],
  bottomCtaTitle: "Classify Your Medical Device Under New Zealand Schedule 2 Rules",
  bottomCtaDesc:
    "Our New Zealand regulatory strategists evaluate intended purpose, determine risk classes, and assign optimal GMDN codes.",
};

function NZClassificationPage() {
  return <NzSubpageLayout data={PAGE_DATA} />;
}
