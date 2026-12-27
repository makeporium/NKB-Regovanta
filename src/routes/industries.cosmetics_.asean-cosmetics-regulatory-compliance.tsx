import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/asean-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ASEAN Cosmetics Directive & PIF Filing | NKB Regovanta" },
      {
        name: "description",
        content:
          "ASEAN Cosmetic Directive compliance across Singapore HSA, Malaysia NPRA, Thailand FDA, Indonesia BPOM & Halal Law, Philippines FDA, and Vietnam DAV.",
      },
      { property: "og:title", content: "ASEAN Cosmetics Directive & PIF Filing | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ASEAN Cosmetic Directive compliance across Singapore HSA, Malaysia NPRA, Thailand FDA, Indonesia BPOM & Halal Law, Philippines FDA, and Vietnam DAV.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/asean-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ASEAN Cosmetics Directive & PIF Filing | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ASEAN Cosmetic Directive compliance across Singapore HSA, Malaysia NPRA, Thailand FDA, Indonesia BPOM & Halal Law, Philippines FDA, and Vietnam DAV.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/asean-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: AseanCosmeticsPage,
});

const aseanData: CosmeticPageData = {
  heroVariant: "navy-editorial",
  flagCode: "asean",
  regionLabel: "ASEAN (10 Member States)",
  h1: "ASEAN Cosmetics Directive & Country Registration Services",
  subtitle: "Harmonized ASEAN Cosmetic Directive Annexes, Product Information File (PIF), BPOM & Halal, HSA, NPRA & FDA Filings",
  heroSummary:
    "Modeled substantially on European technical architecture, the ASEAN Cosmetic Directive (ACD) harmonizes ingredient annexes, microbiological limits, and Product Information File (PIF) standards across ten Southeast Asian nations - including Singapore, Malaysia, Thailand, Indonesia, Philippines, and Vietnam. However, while safety standards unite, every single country maintains its own electronic portal, local Notification Holder, national language overrides, and Indonesia's mandatory Halal registration law.",
  heroVisual: {
    placeholderId: "cosmetics-asean-hero",
    title: "ASEAN Harmonized PIF & Southeast Asia Multi-Portal Approvals",
    suggestedVisual:
      "Placeholder for ASEAN beauty compliance visual: sunscreen and serum bottles with Bahasa Indonesia, Thai, and English compliance stickers next to ACD PIF summary",
  },
  snapshotStats: [
    { label: "Harmonized Standard", value: "ASEAN Cosmetic Directive (ACD)" },
    { label: "Core Markets", value: "SG, MY, TH, ID, PH, VN (+4)" },
    { label: "Key Distinction", value: "Shared Annexes / Country-by-Country Filing" },
    { label: "Special Mandate", value: "Indonesia BPOM + BPJPH Halal" },
  ],
  frameworkOverview: {
    heading: "One Harmonized ASEAN Directive - Executed Country by Country",
    paragraphs: [
      "Signed by all ten ASEAN Member States, the ASEAN Cosmetic Directive (ACD) establishes shared ingredient Annexes (Annex II prohibited, Annex III restricted, Annex IV colorants, Annex VI preservatives, Annex VII UV filters), unified Heavy Metal / Microbial limits, harmonized ISO 22716 GMP expectations, and an EU-style four-part Product Information File (PIF).",
      "A widespread operational misconception is assuming a single notification unlocks all ten Southeast Asian countries. In practice, every nation operates its own government portal (such as Singapore HSA PRISM, Malaysia NPRA Quest3+, Indonesia BPOM Notifkos, Thailand FDA e-Submission, Philippines FDA e-Portal, and Vietnam DAV), requires a separate local Corporate Notification Holder, and enforces distinct local document legalization, lab checks, and national language translations.",
      "Moreover, recent regional divergence - notably Indonesia's BPJPH Mandatory Halal Certification (and non-Halal warning disclosure timeline for cosmetics effective October 2026) alongside strict Thai FDA bilingual stickers and Vietnamese customs legalization - rewards coordinated single-PIF / multi-country planning.",
    ],
    keyHighlights: [
      {
        title: "ACD Annex Divergence vs EU EC 1223/2009",
        desc: "While ACD annexes mirror EU lists historically, individual Southeast Asian updates lag or diverge selectively (such as specific whitening agents, salicylates, or fragrance caps), making ASEAN-specific INCI verification vital.",
      },
      {
        title: "Four-Part ASEAN PIF Readiness & Reuse",
        desc: "One well-structured ASEAN PIF (Part I Administrative, Part II Quality of Raw Materials & Finished Product, Part III Safety Assessment, Part IV Human Safety & Efficacy Proofs) cleanly feeds every ASEAN Member State.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Multi-Country ASEAN Notification & PIF Workflow",
    subheading: "Click through each stage to see how ACD screening feeds Singapore, Malaysia, Thailand, Indonesia, Philippines, and Vietnam.",
    stages: [
      {
        step: "01",
        title: "ACD Annex & National Exception Audit",
        shortDesc: "Screen formulas across ACD Annexes II-VII & country add-ons",
        detail:
          "Audit exact INCI percentages against the latest ASEAN Cosmetic Committee (ACC) Annex updates plus specific Thai/Indonesian/Malaysian national chemical restrictions (e.g., Hydroquinone, Tretinoin, Heavy Metals).",
        deliverables: ["ACD Ingredient Screening", "Country Exception Summary"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "ASEAN Claims & Halal Feasibility",
        shortDesc: "Check ASEAN Cosmetic Claim Guidelines & Halal alcohol/porcine inputs",
        detail:
          "Confirm claims satisfy the ASEAN Guideline on Cosmetic Claims without crossing medicinal boundaries, while auditing raw-material Halal origin docs ahead of Indonesia/Malaysia distribution.",
        deliverables: ["ACD Claim Review Matrix", "Halal Material Readiness Audit"],
        owner: "NKB Compliance Team",
        typicalTiming: "Weeks 2-3",
      },
      {
        step: "03",
        title: "Four-Part ASEAN PIF Assembly",
        shortDesc: "Compile Parts I-IV including Safety Assessment & ISO 22716 GMP",
        detail:
          "Build the unified four-part ASEAN PIF incorporating manufacturer CFS/GMP apostilles, COA/MSDS files, stability tests, microbial checks, and signed Safety Assessment report.",
        deliverables: ["ASEAN 4-Part PIF Dossier", "Signed Safety Assessor Statement"],
        owner: "NKB Toxicology Desk",
        typicalTiming: "Weeks 3-6",
      },
      {
        step: "04",
        title: "Local Notification Holders (Per Nation)",
        shortDesc: "Appoint licensed local importers/distributors in each target market",
        detail:
          "Sign notarized/legalized Letters of Authorization (LOA) empowering each national Notification Holder (Singapore, Malaysia, Thailand, Indonesia, Philippines, Vietnam) on respective portals.",
        deliverables: ["Country LOA & Apostille Packs", "Distributor Agreements"],
        owner: "Brand + Local Importers",
        typicalTiming: "Weeks 4-7",
      },
      {
        step: "05",
        title: "National Portal Notifications",
        shortDesc: "Submit PRISM, Quest3+, Notifkos, Thai FDA, PH FDA & DAV filings",
        detail:
          "File country-specific electronic notifications (with turnaround varying from days in Singapore/Malaysia to 1-3 months in Indonesia/Vietnam including dossier reviews).",
        deliverables: ["National Notification Numbers", "Port Clearance Approvals"],
        owner: "Local Importers + NKB",
        typicalTiming: "Weeks 6-14",
      },
      {
        step: "06",
        title: "Localized Language Over-Labels",
        shortDesc: "Apply Thai, Bahasa Indonesia, Vietnamese, Malay & English artwork",
        detail:
          "Adapt master English packaging via market-compliant secondary labels satisfying Indonesia Bahasa rules, Thai FDA Thai-script labels, Vietnamese labels, and Malaysia/Singapore English rules.",
        deliverables: ["Multi-Language Artwork Audits", "Sticker Placement Guide"],
        owner: "NKB Labeling Team",
        typicalTiming: "Parallel",
      },
      {
        step: "07",
        title: "Indonesia Halal & Post-Market Audits",
        shortDesc: "Maintain country PIF archives, Indonesia BPJPH Halal & renewals",
        detail:
          "Store PIF files cleanly at local holder offices (inspectors routinely audit Parts I-IV within 24-72 hours), track 3-to-5 year renewals, and meet Indonesia BPJPH Halal certification mandates.",
        deliverables: ["PIF Inspection Playbook", "BPOM & BPJPH Compliance Tracker"],
        owner: "Local Importers + NKB",
        typicalTiming: "Ongoing",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive ASEAN Country-by-Country Authority Navigator",
    description: "Select a major ASEAN economy to check local portals, approval speeds, and mandatory country-specific hurdles.",
    cases: [
      {
        id: "sg-my",
        label: "Singapore (HSA) & Malaysia (NPRA)",
        tag: "Fast Notification Portals",
        headline: "PRISM (Singapore HSA) & Quest3+ (Malaysia NPRA)",
        explanation:
          "Singapore and Malaysia run rapid online product notification portals for local registered companies. English labels are widely accepted (with Bahasa Melayu optional/supplementary), yet post-market audits targeting heavy metals, steroids, and PIF completeness are uncompromising.",
        actionItems: [
          "Ensure a complete 4-part ASEAN PIF is held in-country BEFORE selling",
          "Screen baby/oral/lip claims strictly against HSA & NPRA Borderline Product guides",
          "Track Malaysia Quest3+ 2-year renewals and annual fee schedules",
        ],
      },
      {
        id: "indonesia",
        label: "Indonesia (BPOM & BPJPH Halal)",
        tag: "Pre-Notification Evaluation + Halal Mandate",
        headline: "BPOM Notifkos Approval + Mandatory Halal Law (Law No. 33/2014)",
        explanation:
          "Indonesia enforces pre-market BPOM safety/lab dossier verification before issuing a 3-year Notifkos (NA) notification number alongside strict Bahasa Indonesia labelling. Additionally, Indonesia's mandatory Halal framework takes full compliance effect for cosmetics in October 2026 (requiring BPJPH Halal Certification or mandatory non-Halal origin disclosure).",
        actionItems: [
          "Prepare legalized CFS, GMP, Formula Quantitative breakdown & Stability data for BPOM",
          "Audit ethanol, porcine-derived glycerin/collagen, and raw-material Halal certificates",
          "Execute full Bahasa Indonesia translation for product function, directions, and warnings",
        ],
      },
      {
        id: "thailand",
        label: "Thailand (Thai FDA)",
        tag: "Strict Script, Claims & Herbals Oversight",
        headline: "Thai FDA e-Submission & Mandatory Thai Language Stickering",
        explanation:
          "Thailand distinguishes Cosmetics tightly from Drugs and Hazardous Substances (relying on active review at Thai FDA). Every SKU sold physically in Thailand requires a readable Thai-language label detailing importer license, Thai directions, and notification number.",
        actionItems: [
          "Verify any topical CBD/herbal/bleaching extract against Thai FDA prohibited decrees",
          "Obtain approved Thai FDA Cosmetic Notification (typically valid 3 years)",
          "Ensure full Thai-language packaging text does not imply therapeutic healing",
        ],
      },
      {
        id: "ph-vn",
        label: "Philippines (FDA) & Vietnam (DAV)",
        tag: "Consularized Docs & Dossier Reviews",
        headline: "Philippines e-Portal & Vietnam Drug Administration (DAV) Filing",
        explanation:
          "Both Vietnam and the Philippines require local corporate Notification Holders, Apostilled/Legalized Certificate of Free Sale (CFS) and Letter of Authorization (LOA) packs, and strict adherence to English/Vietnamese mandatory over-labels prior to customs release.",
        actionItems: [
          "Arrange Apostilled CFS, GMP, and Brand LOA tailored to each local partner",
          "Check Vietnam DAV electronic portal turnaround (approx. 3 to 6 weeks) ahead of shipments",
          "Apply mandatory Vietnamese secondary labels including DAV Notification numbers before sale",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "asean-pif-structure",
      eyebrow: "Technical File Architecture",
      title: "Structuring One Unified ASEAN PIF Across 4 Harmonized Parts",
      paragraphs: [
        "Under the ASEAN Cosmetic Directive Guidelines for Product Information File (PIF), every notified brand must retain structured evidence across four distinct tiers ready for immediate authority audit at the local Notification Holder's premises.",
        "Because Part II (Quality) and Part III (Safety Assessment) align tightly with EU EC 1223/2009 Part A/B science, NKB Regovanta efficiently translates existing European CPSR/PIF portfolios into clean, ASEAN-compliant Safety Assessments without redundant animal or duplicate stability costs.",
      ],
      bullets: [
        "Part I: Administrative docs, Signed LOA, Free Sale / GMP & National Notification Receipts",
        "Part II: Raw material specs, Purity/Impurity COAs, Finished Product Method & Microbiology",
        "Part III: Qualified ASEAN Safety Assessment (NOAEL, MoS, Patch/Ocular safety summaries)",
        "Part IV: Adverse Event Logs + Human Efficacy Substantiation (e.g., SPF, Anti-Acne proofs)",
      ],
    },
    {
      id: "asean-indonesia-halal",
      eyebrow: "Regulatory Alert",
      title: "Preparing for Indonesia BPOM + Mandatory Halal Compliance",
      paragraphs: [
        "Southeast Asia's largest beauty market requires coordinated dual compliance across BPOM (product safety & Bahasa labeling) and BPJPH (Halal Product Assurance). Early raw-material audit prevents discovering porcine enzymes, doubtful animal stearates, or non-compliant denatured alcohols mid-launch.",
      ],
      bullets: [
        "Mapping synthetic vs vegetable vs animal origin across every raw material & processing aid",
        "Distinguishing Permissible Cosmetic Ethanol vs Khamr beverage-derived ethanol rules",
        "Supporting LPPOM MUI / BPJPH Halal audit documentation alongside BPOM Notifkos filings",
      ],
      callout: {
        title: "One PIF - Ten Distinct Local Notification Holders",
        text: "Under ASEAN rules, if you appoint different distributors in Singapore, Thailand, and Indonesia, each distributor receives independent country notification numbers tied to the shared core brand PIF - protecting your IP while enforcing distinct local accountability.",
      },
    },
  ],
  serviceCards: [
    {
      title: "ASEAN ACD Annex Screening",
      desc: "Formula check against current ASEAN Annexes II-VII, heavy metals, microbial specs, and country overrides.",
      deliverable: "ASEAN Formula Compliance Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Harmonized 4-Part ASEAN PIF",
      desc: "Creation of Parts I-IV ASEAN PIF dossiers including signed toxicological Safety Assessments from EU/global data.",
      deliverable: "Inspection-Ready ASEAN PIF",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Indonesia BPOM & Halal Audit",
      desc: "Formula and raw-material origin readiness tailored for BPOM Notifkos approval and BPJPH Halal compliance.",
      deliverable: "Indonesia Market Access Pack",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Distributor LOA / FSC Prep",
      desc: "Preparation of standardized Letters of Authorization, Free Sales Certificates & apostille checklists.",
      deliverable: "Multi-Country Notification Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Multi-Language Label Audits",
      desc: "Verification covering Bahasa Indonesia, Thai, Vietnamese, English, and Malay statutory over-labels.",
      deliverable: "Annotated ASEAN Label Deck",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "ACD Claims & Lab Testing Audit",
      desc: "Cross-market claim substantiation paired with ISO 11930 PET and stability verification.",
      deliverable: "Compliant Regional Claims Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Does one ASEAN registration cover all 10 Member States automatically?",
      a: "No. While safety rules and Product Information Files (PIF) follow the harmonized ASEAN Cosmetic Directive, notifications must be filed individually through each country's national portal (e.g., HSA in Singapore, NPRA in Malaysia, BPOM in Indonesia, FDA in Thailand/Philippines, DAV in Vietnam) by a local corporate entity.",
    },
    {
      q: "Can my existing EU PIF and CPSR be reused for ASEAN markets?",
      a: "Substantially yes. Because the ASEAN Cosmetic Directive shares its architecture with EU cosmetic rules, existing EU toxicological data, stability tests, and microbiological assays can be mapped quickly into ASEAN's 4-Part PIF structure after checking country-level annex variations.",
    },
    {
      q: "What makes Indonesia stricter than other ASEAN countries?",
      a: "Indonesia enforces deeper pre-notification technical document verification through BPOM Notifkos, mandatory Bahasa Indonesia instructions/warnings, and statutory Halal certification / non-Halal labeling laws administered by BPJPH.",
    },
    {
      q: "How long are ASEAN cosmetic notifications valid?",
      a: "Notification validity depends on the nation - typically 1 to 3 years in Singapore and Philippines, 2 years in Malaysia, 3 years in Indonesia and Thailand, and 5 years in Vietnam - requiring timely portal renewal before expiration.",
    },
  ],
  relatedMarkets: [
    { code: "in", name: "India (CDSCO)", tagline: "COS-1/COS-2 Import & Rules", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
    { code: "au", name: "Australia", tagline: "AICIS Categorization & TGA", to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance" },
    { code: "cn", name: "China", tagline: "CSAR, NMPA & IECIC Screening", to: "/industries/cosmetics/china-cosmetics-regulatory-compliance" },
    { code: "tw", name: "Taiwan", tagline: "TFDA Portal & Phased PIF", to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Scale Smoothly Across Singapore, Malaysia, Thailand & Indonesia",
  ctaSubtitle:
    "Build one unified ASEAN PIF while navigating multi-country portals, national language labels, and Indonesia Halal readiness.",
};

function AseanCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "ASEAN Cosmetics Regulatory Compliance & Multi-Country Notification Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/asean-cosmetics-regulatory-compliance",
              areaServed: "ASEAN",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "ASEAN", item: "https://www.nkbregovanta.com/industries/cosmetics/asean-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={aseanData} />
    </>
  );
}
