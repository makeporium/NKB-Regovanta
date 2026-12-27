import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/australia-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia Cosmetics Regulation & AICIS | NKB Regovanta" },
      {
        name: "description",
        content:
          "Australia cosmetics compliance services: AICIS business registration & AIIC categorization, SUSMP Poisons Standard, ACCC labels & TGA sunscreen boundary.",
      },
      { property: "og:title", content: "Australia Cosmetics Regulation & AICIS | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Australia cosmetics compliance services: AICIS business registration & AIIC categorization, SUSMP Poisons Standard, ACCC labels & TGA sunscreen boundary.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/australia-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia Cosmetics Regulation & AICIS | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Australia cosmetics compliance services: AICIS business registration & AIIC categorization, SUSMP Poisons Standard, ACCC labels & TGA sunscreen boundary.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/australia-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: AustraliaCosmeticsPage,
});

const australiaData: CosmeticPageData = {
  heroVariant: "visual-left",
  flagCode: "au",
  regionLabel: "Australia",
  h1: "Australia Cosmetics Regulatory Compliance (AICIS & ACCC)",
  subtitle: "AICIS Chemical Categorization (AIIC), Poisons Standard (SUSMP), TGA Therapeutic Boundary & ACCC Cosmetic Labels",
  heroSummary:
    "Australia regulates cosmetic products across three distinct federal authorities rather than one single ministry: industrial chemicals inside cosmetics are overseen by AICIS (Australian Industrial Chemicals Introduction Scheme), labelling and ingredient formatting by ACCC (Australian Competition and Consumer Commission), and therapeutic / primary sunscreens or acne actives by TGA (Therapeutic Goods Administration). Success demands clearing chemical categorization on AIIC, verifying SUSMP Poisons Standard caps, and protecting cosmetic vs TGA boundaries.",
  heroVisual: {
    placeholderId: "cosmetics-australia-hero",
    title: "Australia AICIS Chemical Categorization & ACCC Packaging",
    suggestedVisual:
      "Placeholder for Australia cosmetics compliance visual: botanical cream jar with ACCC INCI back label next to AICIS categorization workflow",
  },
  snapshotStats: [
    { label: "Chemical Authority", value: "AICIS (AIIC Inventory)" },
    { label: "Borderline Authority", value: "TGA (Therapeutic Goods)" },
    { label: "Label & Consumer Law", value: "ACCC Mandatory Standard" },
    { label: "Safety Restriction Code", value: "Poisons Standard (SUSMP)" },
  ],
  frameworkOverview: {
    heading: "Understanding Australia's Tri-Agency Cosmetic Governance Model",
    paragraphs: [
      "Unlike the EU or India where one cosmetic statute governs finished formulas, Australia regulates what enters the country at the chemical level first. Any Australian importer placing commercially imported cosmetics (or foreign ingredients) into Australia must hold an active annual AICIS Business Registration BEFORE importation and ensure every single chemical ingredient is categorized cleanly under Listed (AIIC), Exempted, Reported, or Assessed tiers.",
      "Simultaneously, finished formulations must pass the Standard for the Uniform Scheduling of Medicines and Poisons (SUSMP / Poisons Standard) alongside Australia's ban on cosmetic animal testing data (prohibiting reliance on new animal test data to categorize cosmetic ingredients). Substances scheduled in SUSMP (for example specific concentrations of salicylic acid, hydroquinone, azelaic acid, or benzoyl peroxide) trigger poison scheduling or convert cosmetics into Therapeutic Goods.",
      "Finally, the ACCC Consumer Goods (Cosmetics) Information Standard mandates strict descending-order English ingredient disclosure (INCI or Australian acceptable terms), metric weight/volume under National Measurement Institute rules, and strict claims separation keeping standard cosmetics out of TGA Listed/Registered Medicine requirements.",
    ],
    keyHighlights: [
      {
        title: "Strict Australian Ban on Relying on Animal Test Data (AICIS Rules)",
        desc: "Since July 2020, Australia bars brands from using newly generated animal toxicity test data to justify introducing or categorizing any ingredient used solely in cosmetics.",
      },
      {
        title: "Primary Sunscreen & Secondary Moisturizing Sunscreen Boundary",
        desc: "In Australia, primary sunscreens (including SPF >= 15 depending on category and non-exempt skin lotions claiming UV defense) are strictly regulated as TGA Therapeutic Goods - distinct from exempt secondary moisturizing SPF lip/foundation categories.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Australia AICIS, SUSMP & ACCC Launch Workflow",
    subheading: "Inspect each milestone from AIIC inventory chemical checks to importer AICIS registration and ACCC labels.",
    stages: [
      {
        step: "01",
        title: "Formula vs AIIC & SUSMP Screening",
        shortDesc: "Check every CAS/chemical against AIIC inventory & SUSMP Poisons Standard",
        detail:
          "Audit exact INCI & CAS numbers against the Australian Inventory of Industrial Chemicals (AIIC) for listing status, conditions of use, and Poisons Standard (SUSMP) concentration ceilings.",
        deliverables: ["AIIC Inventory Match Matrix", "SUSMP Restriction Screening"],
        owner: "NKB Chemical Desk",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "AICIS 6-Step Chemical Categorization",
        shortDesc: "Assign Listed, Exempted, Reported, or Assessed status per chemical",
        detail:
          "For non-AIIC listed chemicals, perform hazard/volume step-by-step categorization under AICIS rules using validated non-animal toxicological data to keep introductions in Exempted or Reported lanes.",
        deliverables: ["AICIS Categorization Records", "Non-Animal Evidence Statement"],
        owner: "NKB Toxicology Team",
        typicalTiming: "Weeks 2-5",
      },
      {
        step: "03",
        title: "TGA Therapeutic vs Cosmetic Check",
        shortDesc: "Prevent accidental TGA Listed/Registered Medicine reclassification",
        detail:
          "Cross-examine claims and actives against Therapeutic Goods (Excluded Goods) Determinations - inspecting SPF sunscreens, acne treatments, barrier creams, and antibacterial washes carefully.",
        deliverables: ["TGA Exclusion Qualification Memo", "Claims Risk Matrix"],
        owner: "NKB Regulatory Team",
        typicalTiming: "Weeks 2-4",
      },
      {
        step: "04",
        title: "Australian Importer AICIS Registration",
        shortDesc: "Confirm importer holds active annual AICIS business account",
        detail:
          "Before shipping commercial parcels into Australian ports, the Australian importer must complete AICIS Business Registration for the relevant registration year (September-August cycle).",
        deliverables: ["AICIS Importer Verification", "Supply Compliance Pack"],
        owner: "Australian Importer",
        typicalTiming: "Weeks 3-5",
      },
      {
        step: "05",
        title: "Pre-Intro / Post-Intro Reporting & Annual Decl.",
        shortDesc: "Archive mandatory AICIS categorization proof & annual declarations",
        detail:
          "Provide the Australian importer with clean documentary categorization evidence (CAS numbers, tonnage/volume bands, AIIC citations) needed for AICIS annual compliance declarations.",
        deliverables: ["AICIS Introducer Audit File", "Annual Declaration Dataset"],
        owner: "Importer + NKB",
        typicalTiming: "Before Import / Nov Annual",
      },
      {
        step: "06",
        title: "ACCC Labelling & NMI Trade Measurement",
        shortDesc: "Validate full English INCI descending order, metric weights & Country of Origin",
        detail:
          "Verify packaging conforms to ACCC Mandatory Cosmetics Information Standard, Trade Measurement Act font heights (g / mL), and Commerce (Trade Descriptions) origin rules.",
        deliverables: ["ACCC Artwork Audit", "NMI Metric Size Check"],
        owner: "NKB Labeling Desk",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "07",
        title: "Post-Market Audits & AIIC Updates",
        shortDesc: "Respond to AICIS record audits & ACCC safety recalls cleanly",
        detail:
          "Keep chemical categorization records accessible for 5 years to satisfy AICIS post-market inspections while monitoring annual Poisons Standard and ACCC amendments.",
        deliverables: ["5-Year AICIS Record Archive", "SUSMP Update Monitoring"],
        owner: "Australian Importer + NKB",
        typicalTiming: "Ongoing (5 Years)",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Australia AICIS & TGA Boundary Explorer",
    description: "Click a scenario to inspect AICIS chemical categorization rules and when products trigger TGA Therapeutic Goods clearance.",
    cases: [
      {
        id: "listed",
        label: "100% Listed on AIIC",
        tag: "Fastest Chemical Track",
        headline: "All Formulation Chemicals Match Unconditional AIIC Entries",
        explanation:
          "When every ingredient CAS number sits cleanly inside the Australian Inventory of Industrial Chemicals (AIIC) without unmet conditions of use, the Australian importer only needs active AICIS business registration plus annual declaration.",
        actionItems: [
          "Verify CAS numbers match exact polymer/botanical definitions on AIIC",
          "Confirm SUSMP Poisons Standard limits are respected (especially Vitamin A / AHAs / Essential oils)",
          "Supply importer with clean AIIC listing evidence ahead of customs entry",
        ],
      },
      {
        id: "non-aiic",
        label: "Unlisted / Novel Chemical on AIIC",
        tag: "Exempted / Reported / Assessed Paths",
        headline: "Unique Peptides, Novel Polymers or Unlisted Botanical Fractions",
        explanation:
          "Even 0.01% of an unlisted chemical cannot legally enter commercially until categorized under AICIS into Exempted, Reported (pre-introduction submission), or Assessed (fee-bearing AICIS certificate) tiers without animal test reliance.",
        actionItems: [
          "Check annual import volume & hazard characteristics using non-animal toxicology data",
          "Compile Reported-category pre-introduction filing if hazard/exposure thresholds dictate",
          "Confirm zero post-July-2020 animal toxicity testing was generated for cosmetic justification",
        ],
      },
      {
        id: "tga-spf",
        label: "Sunscreen & Functional Claims (TGA)",
        tag: "TGA vs Cosmetic Split",
        headline: "SPF Products, Anti-Acne Creams & Therapeutic Claim Risks",
        explanation:
          "Primary sunscreens (>= SPF 4 in general usage) and secondary skin lotions exceeding strict excluded-SPF limits (or claiming to 'prevent sunburn / treat eczema / kill acne bacteria') fall under TGA Therapeutic Goods (AUST L / AUST R) - requiring ARTG inclusion and TGA GMP licensing.",
        actionItems: [
          "Confirm secondary sunscreen limits (e.g., lip balms, tinted makeup vs primary skin lotions)",
          "Remove therapeutic keywords such as 'eczema relief', 'anti-inflammatory', or 'kills 99.9% acne bacteria'",
          "Engage our TGA medical/therapeutic pathway if true SPF / therapeutic registration is targeted",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "au-susmp-poisons",
      eyebrow: "Chemical Safety Controls",
      title: "Poisons Standard (SUSMP) Nuances Beyond Global Ingredient Lists",
      paragraphs: [
        "Formulations accepted across Europe and North America frequently collide with Australia's Poisons Standard (SUSMP), which schedules raw ingredients by concentration, container size, and target use (for instance strict Schedules 2/3/4/5/6 rules impacting essential oils like camphor, eucalyptus, methyl salicylate, high-concentration glycolic/salicylic acids, and fluoride salts).",
        "Even compliant trace chemicals trigger mandatory warning blocks under SUSMP Appendix F/E (for example 'Keep Out of Reach of Children' or flammability statements on aerosol hairsprays).",
      ],
      bullets: [
        "Schedule 5/6 hazard signal heading & warning box verification for high-essential-oil/acid formulas",
        "Compliance check against NICNAS/AICIS specific information requirements (SIRs) on AIIC",
        "Full verification of botanical CAS vs INCI synonym mismatches prior to border entry",
      ],
    },
    {
      id: "au-accc-labels",
      eyebrow: "Consumer Packaging Rules",
      title: "ACCC Mandatory Ingredient Rules & National Trade Measurement",
      paragraphs: [
        "The ACCC Consumer Goods (Cosmetics) Information Standard requires complete descending ingredient disclosure on containers or outer cartons in English (using standard INCI or recognized chemical names, plus optional 'may contain +/-' shading rules for color makeup).",
      ],
      bullets: [
        "Metric net contents (g / mL) respecting Australian Trade Measurement minimum height & placement",
        "Country of Origin statement on primary/outer labels per Australian Border Force Commerce Act",
        "Clear distinction between voluntary 'Made in Australia' claims vs imported 'Product of ...' phrasing",
      ],
      callout: {
        title: "Zero Cosmetic Animal Test Rule Since 2020",
        text: "Under Australia's Industrial Chemicals Act reforms, new animal test data cannot be relied upon to determine hazard characteristics for chemicals used solely as cosmetics - requiring NAMs, in-vitro, or read-across toxicological justifications.",
      },
    },
  ],
  serviceCards: [
    {
      title: "AIIC Inventory & CAS Audit",
      desc: "Detailed check of every chemical and impurity against Australia's AIIC inventory and conditions of introduction.",
      deliverable: "AIIC Chemical Screening Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "AICIS Categorization Files",
      desc: "Step-by-step Exempted / Reported / Assessed AICIS categorization backed by non-animal toxicology records.",
      deliverable: "AICIS Introducer Compliance Pack",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "SUSMP Poisons Standard Check",
      desc: "Concentration and container-volume review against Australia's national Poisons Standard & warning mandates.",
      deliverable: "SUSMP Formula & Warning Report",
    },
    {
      title: "TGA vs Cosmetic Claims Review",
      desc: "Boundary audit protecting skincare, scalp, CBD hemp-seed, and secondary SPF lines from ARTG triggering.",
      deliverable: "TGA Excluded Goods Verification",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "ACCC & NMI Artwork Review",
      desc: "Packaging audit checking ACCC descending INCI format, origin wording, metric font heights, and cautions.",
      deliverable: "Australia Artwork Compliance Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Australian Importer & Safety Pack",
      desc: "Toxicological documentation empowering Australian distributors to satisfy AICIS annual & border audits.",
      deliverable: "Importer Inspection Readiness File",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Product Name & Identity",
      rule: "Must accurately describe product nature without implying TGA Therapeutic claims ('treats dermatitis', 'heals acne').",
      check: "Review all front-panel claims against TGA Therapeutic Goods Excluded Determinations.",
    },
    {
      pin: "02",
      zone: "NMI Metric Net Quantity",
      rule: "Metric weight/volume (g, kg, mL, L) satisfying Australian National Measurement Institute minimum character sizing.",
      check: "Dual imperial text is allowed only alongside clear primary metric units on the PDP.",
    },
    {
      pin: "03",
      zone: "ACCC Descending INCI List",
      rule: "All ingredients listed in descending weight order (<= 1% & colorants permitted in flexible end-order) in readable English.",
      check: "Every CAS number must hold verified AIIC or Exempted/Reported AICIS categorization.",
    },
    {
      pin: "04",
      zone: "Country of Origin",
      rule: "Mandatory Trade Descriptions Act origin declaration ('Made in France' / 'Product of India') for all imported goods.",
      check: "Printed clearly on outer retail carton and direct sales containers.",
    },
    {
      pin: "05",
      zone: "Distributor / Brand Contact",
      rule: "Brand owner or Australian importer identification supporting Australian Consumer Law transparency.",
      check: "Enables seamless customer complaint handling and ACCC traceability.",
    },
    {
      pin: "06",
      zone: "SUSMP Statutory Cautions",
      rule: "Mandatory Schedule 5/6 or cosmetic cautions (e.g., AHA sunburn alerts, essential oil or flammable propellant warnings).",
      check: "Signal headings and warning typography checked strictly against Poisons Standard SUSMP.",
    },
    {
      pin: "07",
      zone: "Lot Code & Optional PAO",
      rule: "Clear batch identification number supporting traceability; expiry recommended for < 30-month formulas.",
      check: "Matches AICIS import records and importer QC tracking logs.",
    },
  ],
  faqs: [
    {
      q: "Do cosmetics require pre-market government registration with an Australian agency before sale?",
      a: "Standard cosmetics do not need finished-product pre-approval, EXCEPT if an unregistered chemical requires an AICIS Reported/Assessed step OR if functional/SPF claims convert the SKU into a TGA Therapeutic Good (which requires ARTG pre-market listing).",
    },
    {
      q: "Who has to hold AICIS registration for imported cosmetics?",
      a: "The Australian entity legally importing the commercial cosmetics (your Australian distributor, local subsidiary, or importer of record) must hold an active AICIS Business Registration and retain categorization records.",
    },
    {
      q: "Are sunscreens cosmetics or medicines in Australia?",
      a: "Most primary sunscreens (SPF >= 4) and moisturizing facial creams above SPF 15 lacking specific secondary-cosmetic exemptions are legally classified as Therapeutic Sunscreens regulated strictly by the TGA rather than simple cosmetics.",
    },
    {
      q: "What is the AICIS registration year?",
      a: "Australia's AICIS registration year runs from September 1 to August 31 annually, with annual compliance declarations due following year-end.",
    },
  ],
  relatedMarkets: [
    { code: "asean", name: "ASEAN", tagline: "ACD Notification & BPOM/Halal", to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance" },
    { code: "gb", name: "United Kingdom", tagline: "UK OPSS SCPN & UK RP", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & MoCRA Readiness", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "in", name: "India (CDSCO)", tagline: "COS-1/COS-2 Import & Rules", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Clear Australia's AICIS, SUSMP & ACCC Cosmetic Requirements",
  ctaSubtitle:
    "Avoid border seizures and TGA therapeutic pitfalls with accurate AIIC chemical categorization, Poisons Standard checks, and ACCC label audits.",
};

function AustraliaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Australia Cosmetics Regulatory Compliance & AICIS Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/australia-cosmetics-regulatory-compliance",
              areaServed: "Australia",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Australia", item: "https://www.nkbregovanta.com/industries/cosmetics/australia-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={australiaData} />
    </>
  );
}
