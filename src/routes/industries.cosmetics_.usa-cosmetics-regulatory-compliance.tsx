import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/usa-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "USA FDA & MoCRA Cosmetics Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "US FDA cosmetics compliance under FD&C Act, FPLA & MoCRA: FEI facility registration, product listings (SPL), OTC drug checks, and US labelling audits.",
      },
      { property: "og:title", content: "USA FDA & MoCRA Cosmetics Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "US FDA cosmetics compliance under FD&C Act, FPLA & MoCRA: FEI facility registration, product listings (SPL), OTC drug checks, and US labelling audits.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/usa-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "USA FDA & MoCRA Cosmetics Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "US FDA cosmetics compliance under FD&C Act, FPLA & MoCRA: FEI facility registration, product listings (SPL), OTC drug checks, and US labelling audits.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/usa-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: USACosmeticsPage,
});

const usaData: CosmeticPageData = {
  heroVariant: "visual-left",
  flagCode: "us",
  regionLabel: "United States",
  h1: "Cosmetics Regulatory Services in the USA",
  subtitle: "Federal Registration, Cosmetic vs OTC Drug Classification, US Labels & Color Additive Verification",
  heroSummary:
    "Selling beauty and personal care products in the world's largest consumer market means navigating overlapping US federal laws - the FD&C Act, Fair Packaging and Labeling Act (FPLA), 21 CFR color-additive mandates, and the Modernization of Cosmetics Regulation Act (MoCRA) - alongside state bans in California and beyond.",
  heroVisual: {
    placeholderId: "cosmetics-usa-hero",
    title: "US Federal Cosmetics & FDA Market Compliance",
    suggestedVisual:
      "Placeholder for US beauty regulatory photo: Skincare/sunscreen carton with US dual-unit net weight (fl oz / ml), FDA FEI checklist",
  },
  snapshotStats: [
    { label: "Federal Regulator", value: "US Food & Drug Administration (FDA)" },
    { label: "Core Statutes", value: "FD&C Act, FPLA, 21 CFR & MoCRA" },
    { label: "Mandatory Filings", value: "Facility Registration (FEI) & SPL Listing" },
    { label: "Critical Check", value: "US Batch-Certified Colorants & OTC Rules" },
  ],
  frameworkOverview: {
    heading: "The Modernized US Cosmetic Regulatory Landscape",
    paragraphs: [
      "Under Section 201(i) of the Federal Food, Drug, and Cosmetic (FD&C) Act, cosmetics are defined by intended use as articles intended to be rubbed, poured, sprinkled, or sprayed on, introduced into, or otherwise applied to the human body for cleansing, beautifying, promoting attractiveness, or altering the appearance.",
      "With the enactment of MoCRA (Modernization of Cosmetics Regulation Act of 2022), FDA transitioned US cosmetics from a largely voluntary framework (formerly VCRP) into an enforceable federal regime mandating manufacturing facility registration, annual cosmetic product listings, adequate toxicological safety substantiation, Good Manufacturing Practices (cGMP), and 15-day serious adverse event reporting.",
      "Crucially, US compliance is never just federal: foreign and domestic brands must simultaneously satisfy US FDA's strict positive list for batch-certified color additives (avoiding import alerts), adhere to US-only dual weight/volume typography rules under 21 CFR 701, keep claims strictly non-therapeutic (preventing unapproved OTC Drug detentions), and comply with state mandates led by California.",
    ],
    keyHighlights: [
      {
        title: "Zero Unapproved Drug Claims (21 CFR Borderline)",
        desc: "Products promising SPF sun protection, anti-acne healing, dandruff treatment, antiperspirant action, or tissue regeneration are legally regulated as OTC Drugs in the US - not simple cosmetics.",
      },
      {
        title: "FD&C / D&C Batch-Certified Color Additives",
        desc: "Unlike most non-color ingredients, color additives used in cosmetics require explicit FDA 21 CFR Part 73/74 approval, and synthetic pigments must be batch-certified by the FDA prior to import.",
      },
      {
        title: "State-Level Layering (California, Washington, NY)",
        desc: "Federal FDA approval alone does not clear state prohibitions - PFAS bans, Prop 65 warnings, VOC limits, and 1,4-dioxane ceilings require concurrent state screening.",
      },
    ],
  },
  flowchart: {
    heading: "US Cosmetics Import & Commercialization Compliance Pathway",
    subheading: "Avoid FDA border Import Alerts and marketplace suspensions with this 7-step workflow.",
    stages: [
      {
        step: "01",
        title: "Cosmetic vs OTC Audit",
        shortDesc: "Intended use & drug boundaries",
        owner: "US Regulatory Team",
        typicalTiming: "2 - 4 Days",
        detail:
          "Audit every SKU format, active ingredient (salicylic acid, zinc oxide, fluoride), and marketing claim against FDA Drug Monograph boundaries to avoid unapproved new-drug seizures.",
        deliverables: [
          "Cosmetic vs OTC Drug determination",
          "Claims risk word scrubbing",
          "Amazon / retail compliance prep",
        ],
      },
      {
        step: "02",
        title: "US Formula & Color Check",
        shortDesc: "21 CFR, MoCRA & State Lists",
        owner: "Chemistry & Toxicology",
        typicalTiming: "5 - 7 Days",
        detail:
          "Verify banned/restricted US ingredients (21 CFR 700), FDA batch-certified dye numbers vs EU CI numbers, PFAS bans, CARB VOC caps, and State prohibitions.",
        deliverables: [
          "21 CFR color additive verification",
          "Federal + State chemical ban screen",
          "Fragrance allergen & COA check",
        ],
      },
      {
        step: "03",
        title: "Safety Substantiation",
        shortDesc: "MoCRA Sec. 608 toxicology file",
        owner: "Safety Assessor",
        typicalTiming: "1 - 2 Weeks",
        detail:
          "Assemble documented toxicological proof and testing records proving 'adequate safety substantiation' for every marketed SKU under MoCRA statutory rules.",
        deliverables: [
          "Signed US Safety Substantiation Report",
          "Margin of Safety (MoS) assessment",
          "Cross-leveraged EU CPSR adaptation",
        ],
      },
      {
        step: "04",
        title: "21 CFR 701 Label & FPLA Audit",
        shortDesc: "PDP, INCI & dual units",
        owner: "US Labeling Specialists",
        typicalTiming: "4 - 6 Days",
        detail:
          "Verify Principal Display Panel (PDP) layout, dual US customary + metric weight (e.g., 1.7 FL. OZ. / 50 mL), US INCI naming ('Water (Aqua)' conventions), and MoCRA SAE contact details.",
        deliverables: [
          "Annotated PDP & Information Panel review",
          "US INCI ingredient order formatting",
          "Mandatory 21 CFR 740 warnings",
        ],
      },
      {
        step: "05",
        title: "US Agent & FEI Registration",
        shortDesc: "Facility DUNS + Cosmetics Direct",
        owner: "US Regulatory Agent",
        typicalTiming: "3 - 7 Days",
        detail:
          "Obtain DUNS & FDA Establishment Identifier (FEI) numbers for manufacturing/processing sites and designate an eligible US Agent for foreign establishments.",
        deliverables: [
          "Active FEI Facility Registration",
          "Designated US Agent representation",
          "2-year renewal tracking setup",
        ],
      },
      {
        step: "06",
        title: "SPL Cosmetic Product Listing",
        shortDesc: "FDA Electronic Submission",
        owner: "Regulatory Operations",
        typicalTiming: "3 - 5 Days",
        detail:
          "Submit accurate Structured Product Labeling (SPL) cosmetic listings naming the Responsible Person, FEI numbers, cosmetic category codes, and full ingredient roster.",
        deliverables: [
          "FDA Cosmetics Direct Listing Confirmation",
          "Annual update governance calendar",
          "Importer customs entry reference",
        ],
      },
      {
        step: "07",
        title: "SAE Vigilance & State Filings",
        shortDesc: "15-day SAE SOP & CSCP",
        owner: "Post-Market Compliance",
        typicalTiming: "Continuous",
        detail:
          "Maintain 3-year/6-year Adverse Event records, execute 15-business-day Serious Adverse Event submissions, and file California CSCP disclosures where triggered.",
        deliverables: [
          "MoCRA Adverse Event intake SOP",
          "California CSCP state filing check",
          "Mandatory recall readiness kit",
        ],
      },
    ],
  },
  decisionWidget: {
    heading: "US FDA Borderline Classifier: Cosmetic vs OTC Drug vs California Rules",
    description:
      "Select a US scenario to see why products smoothly accepted as cosmetics in Europe often require reformulation or OTC Drug registration in the US.",
    cases: [
      {
        id: "us-otc",
        label: "SPF, Anti-Acne & Anti-Dandruff",
        tag: "FDA Drug Pathway",
        headline: "When a Cosmetic Triggers Full US FDA Over-The-Counter (OTC) Drug Rules",
        explanation:
          "Even if a tinted moisturizer's main goal is makeup, claiming 'SPF 30' classifies it in the United States as BOTH a Cosmetic and an OTC Drug. That requires FDA Drug Establishment Registration, NDC number assignment, active-ingredient testing, and Drug Facts boxes on the label.",
        actionItems: [
          "Check active monograph compliance (Zinc Oxide, Titanium Dioxide, Salicylic Acid)",
          "Use FDA Drug Facts Box typography instead of standard Cosmetic PDP alone",
          "Complete FDA eDRLS Drug Registration & NDC listing prior to customs entry",
          "Keep SPF claims off cosmetics if you prefer pure cosmetic classification",
        ],
      },
      {
        id: "us-colors",
        label: "Color Additives & CI vs FD&C",
        tag: "21 CFR Part 73/74/82",
        headline: "Avoid Border Detentions Over Uncertified European Pigments",
        explanation:
          "EU labels use 'CI' color numbers, whereas US labels must declare exact FDA Color Index / FD&C / D&C names (e.g., Red 40, Blue 1 Lake). Furthermore, synthetic organic color additives manufactured outside certified batches trigger immediate FDA Detention Without Physical Examination (DWPE).",
        actionItems: [
          "Confirm every synthetic dye originates from an FDA Batch-Certified lot",
          "Verify eye-area vs lip-only permissibility (several dyes permitted for lips are banned around eyes)",
          "Translate CI numbers properly to approved US 21 CFR nomenclature",
          "Check exempt mineral colors (Iron Oxides, Mica) for heavy metal purity",
        ],
      },
      {
        id: "us-label-inci",
        label: "US Label vs EU Label Traps",
        tag: "FPLA & 21 CFR 701",
        headline: "Why EU Cartons Cannot Ship Unmodified Into the US Market",
        explanation:
          "EU packaging omits imperial net weights (fl oz / net wt oz), lists 'Aqua' before 'Water', puts 'Parfum' rather than 'Fragrance', and lacks US telephone/electronic contact details mandated by MoCRA for consumer adverse event reporting.",
        actionItems: [
          "Display dual Net Quantity at the bottom 30% of the Principal Display Panel",
          "List US INCI priorities (e.g. Water (Aqua), Fragrance (Parfum)) cleanly",
          "Print Responsible Person domestic address, US phone, or web contact for AEs",
          "Include required 21 CFR 740 warning boxes (pressurized spray, coal tar, safety non-substantiated)",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "usa-mocra-link",
      eyebrow: "Dedicated MoCRA Pillar",
      title: "MoCRA Facility Registration, Product Listings & Small Business Rules",
      paragraphs: [
        "Signed into law as part of the Consolidated Appropriations Act, 2023, MoCRA fundamentally reshaped US FDA enforcement. Facility owners and operators manufacturing or processing cosmetic products for US distribution must register via Cosmetics Direct and renew biennially, while Responsible Persons submit annual cosmetic product listings.",
        "Specific small businesses (average gross annual US cosmetic sales under $1,000,000 adjusted for inflation over the prior 3 years) may qualify for registration/listing exemptions ONLY if they do not manufacture eye-contact, injectable, internal-use, or >=24-hour altering products. See our dedicated MoCRA & California guides for granular thresholds.",
      ],
      bullets: [
        "Mandatory FEI facility registration & 60-day new-facility filing clock",
        "SPL Product Listing linking every SKU to its manufacturing facility FEI",
        "Mandatory 15-business-day Serious Adverse Event reporting & 6-year record custody",
      ],
      learnMoreTo: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
      learnMoreLabel: "Learn more about MoCRA Compliance",
    },
    {
      id: "usa-consumer-litigation",
      eyebrow: "Consumer Information vs. Protection",
      title: "Federal Litigation Risk & Multi-State Laws (California, NY & Washington)",
      paragraphs: [
        "While MoCRA expands FDA consumer-protection powers, the United States remains an exceptionally litigious market where misleading claims or unverified clean labels frequently trigger costly private consumer lawsuits. Labels must allow consumers to make well-informed purchasing decisions under the FD&C Act (21 USC 321-392) and Fair Packaging and Labeling Act (15 USC 1451-1460).",
        "Beyond Federal statutes, states actively restrict ingredients: California enforces Proposition 65 warnings, California Safe Cosmetics Program disclosures, AB 2762/2771 chemical bans, and CARB Volatile Organic Compound limits, alongside state rules such as New York's 1,4-dioxane concentration ceilings.",
      ],
      bullets: [
        "Prop 65 contaminant risk checks (Diethanolamine, Benzene, Lead, TiO2 breathable powders)",
        "PFAS-Free & New York 1,4-Dioxane compliance limits (< 1 ppm - 10 ppm)",
        "CARB Aerosol & Fragrance Volatile Organic Compound (VOC) limits",
      ],
      learnMoreTo: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
      learnMoreLabel: "Learn more about California Compliance",
    },
  ],
  serviceCards: [
    {
      title: "US Formula, Colorant & State Check",
      desc: "Detailed formula review covering FDA 21 CFR restrictions, batch-certified dye approvals, state PFAS/1,4-dioxane bans, and OTC boundaries.",
      deliverable: "US Federal & State Formula Clearance",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "MoCRA Facility Registration & SPL",
      desc: "Complete FDA Cosmetics Direct FEI registration, biennial renewals, Structured Product Listing submissions, and US Agent designation.",
      deliverable: "FDA FEI + Active SPL Listing Numbers",
      learnMoreTo: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Section 608 Safety Substantiation",
      desc: "Documented toxicological risk assessment and safety substantiation dossiers satisfying MoCRA statutory proof obligations.",
      deliverable: "Signed US Safety Substantiation File",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "US Packaging & 21 CFR 701 Audit",
      desc: "PDP net weight placement, dual US/metric formatting, US INCI order, Drug vs Cosmetic claim scrubbing, and MoCRA AE contact verification.",
      deliverable: "Annotated US Packaging Compliance Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "California CSCP, Prop 65 & CARB VOC",
      desc: "Specialized state screening covering California Safe Cosmetics Program filings, AB 2762/2771 bans, Prop 65 exposure, and CARB VOC caps.",
      deliverable: "California State Readiness Summary",
      learnMoreTo: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
      learnMoreLabel: "Learn more",
    },
    {
      title: "MoCRA US Agent & Adverse Event Contact",
      desc: "Official US FDA liaison for non-US facilities alongside 15-business-day Serious Adverse Event reporting and 6-year archival systems.",
      deliverable: "US Agent & Vigilance SOP Pack",
      learnMoreTo: "/industries/cosmetics/mocra-us-agent",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Do foreign cosmetic brands exporting to the US need a US Agent?",
      a: "Yes. Any foreign manufacturing or processing facility registering under MoCRA must identify a US Agent who acts as the FDA's domestic communication contact for inspections and regulatory inquiries.",
    },
    {
      q: "Can a European cosmetic brand use its existing EU safety report for US MoCRA?",
      a: "Yes - an EU Cosmetic Product Safety Report (CPSR) provides an ideal scientific foundation for MoCRA Section 608 safety substantiation, once reconciled with US-specific colorant, OTC, and state rules.",
    },
    {
      q: "What makes a cream an OTC Drug instead of a Cosmetic in the United States?",
      a: "In the US, intended use determines classification: claiming to treat/prevent acne, eczema, rosacea, dandruff, sweat, cavities, or sunburn (SPF protection) makes the item an OTC Drug requiring strict FDA Drug Registration and NDC numbers.",
    },
    {
      q: "Are fragrance allergens also mandatory on US cosmetic labels under MoCRA?",
      a: "Yes. MoCRA authorized the FDA to establish mandatory label disclosure of fragrance allergens across all US cosmetic products, aligning US consumer transparency much closer to international standards.",
    },
  ],
  relatedMarkets: [
    { code: "mocra", name: "MoCRA Compliance (US)", tagline: "Deep Dive: FEI, SPL, SAE & Exemptions", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
    { code: "ca-us", name: "California (US)", tagline: "Prop 65, CSCP & Toxic-Free Act", to: "/industries/cosmetics/california-cosmetics-regulatory-compliance" },
    { code: "ca", name: "Canada", tagline: "Health Canada CNF & Hotlist", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Enter the United States Market With Full FDA & MoCRA Confidence",
  ctaSubtitle:
    "Avoid border detentions, OTC Drug traps, and state violations with turnkey US formula checks, FEI/SPL filings, and label audits.",
};

function USACosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "US FDA Cosmetics Regulatory Compliance & MoCRA Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/usa-cosmetics-regulatory-compliance",
              areaServed: "United States",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "United States", item: "https://www.nkbregovanta.com/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={usaData} />
    </>
  );
}
