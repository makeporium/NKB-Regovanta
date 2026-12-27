import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/canada-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Canada Cosmetics Regulations & CNF Filing | NKB Regovanta" },
      {
        name: "description",
        content:
          "Canada cosmetics compliance consulting: Health Canada Cosmetic Notification Form (CNF), Ingredient Hotlist audits, fragrance allergens & EN/FR labels.",
      },
      { property: "og:title", content: "Canada Cosmetics Regulations & CNF Filing | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Canada cosmetics compliance consulting: Health Canada Cosmetic Notification Form (CNF), Ingredient Hotlist audits, fragrance allergens & EN/FR labels.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/canada-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Canada Cosmetics Regulations & CNF Filing | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Canada cosmetics compliance consulting: Health Canada Cosmetic Notification Form (CNF), Ingredient Hotlist audits, fragrance allergens & EN/FR labels.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/canada-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: CanadaCosmeticsPage,
});

const canadaData: CosmeticPageData = {
  heroVariant: "statutory-grid",
  flagCode: "ca",
  regionLabel: "Canada",
  h1: "Canada Cosmetics Regulatory Services & Health Canada CNF",
  subtitle: "Cosmetic Ingredient Hotlist Screening, Cosmetic Notification Form (CNF), Allergens & EN/FR Bilingual Labels",
  heroSummary:
    "Managed by Health Canada under the Food and Drugs Act and Cosmetic Regulations, Canada enforces one of North America's strictest cosmetic regimes. Success requires clearing Health Canada's Cosmetic Ingredient Hotlist, disclosing exact fragrance allergens under updated CNF amendments, preparing English/French bilingual artwork (plus Quebec Bill 96 rules), and submitting Cosmetic Notification Forms within strict timelines.",
  heroVisual: {
    placeholderId: "cosmetics-canada-hero",
    title: "Health Canada Cosmetics & Bilingual Market Readiness",
    suggestedVisual:
      "Placeholder for Canadian beauty compliance visual: English/French bilingual skincare outer box next to CNF compliance checklist",
  },
  snapshotStats: [
    { label: "Regulatory Authority", value: "Health Canada" },
    { label: "Ingredient Standard", value: "Cosmetic Ingredient Hotlist" },
    { label: "Mandatory Filing", value: "Cosmetic Notification Form (CNF)" },
    { label: "Labelling Mandate", value: "Bilingual EN + FR & Quebec Bill 96" },
  ],
  frameworkOverview: {
    heading: "Key Pillars of Canadian Cosmetic Regulation",
    paragraphs: [
      "Under Canada's Food and Drugs Act and Cosmetic Regulations (C.R.C., c. 869), manufacturers and importers must ensure every cosmetic formulation is safe for use under recommended conditions before placing it in commerce. While Canada does not run pre-market product approval licenses for standard cosmetics, post-market enforcement and border CBSA inspections are rigorous.",
      "Central to Canadian safety governance is Health Canada's Cosmetic Ingredient Hotlist - an actively updated administrative roster listing hundreds of prohibited and restricted chemical substances (such as Talc limits, AHAs, Retinol concentrations, Thioglycolic acid, and PFAS/perfluoroalkyl disclosures). Formulas compliant in the United States frequently violate Health Canada Hotlist rules.",
      "Furthermore, recent modernized amendments to the Canadian Cosmetic Regulations (SOR/2024-63) mandate expanded disclosure of EU-aligned fragrance allergens on product labels, require a Canadian contact address on labels and inside CNFs, empower Health Canada to demand toxicological evidence, and strengthen bilingual French/English requirements across Canada and Quebec.",
    ],
    keyHighlights: [
      {
        title: "10-Day Cosmetic Notification Form (CNF) Deadline",
        desc: "Manufacturers and Canadian importers must file a CNF within 10 calendar days of first Canadian sale - providing exact concentration ranges (or exact percentages), INCI codes, and Canadian importer/RP contact info.",
      },
      {
        title: "NPN / DIN Boundary Checks (Sunscreens & Therapeutic Claims)",
        desc: "SPF products, anti-dandruff shampoos, acne treatments, and whitening toothpastes fall under Natural Health Products (NPN) or Over-the-Counter Drugs (DIN) requiring separate pre-market Health Canada licenses.",
      },
      {
        title: "Bilingual French/English & Consumer Packaging Act",
        desc: "Every mandatory display element (product identity, net weight in metric, warnings, directions) must appear in both English and French with equal prominence - and strict Quebec Charter of the French Language rules.",
      },
    ],
  },
  flowchart: {
    heading: "Health Canada CNF & Bilingual Launch Pathway",
    subheading: "How NKB Regovanta prepares international beauty lines for smooth Canadian retail and CBSA customs clearance.",
    stages: [
      {
        step: "01",
        title: "Cosmetic vs NHP/DIN Check",
        shortDesc: "Verify Non-Drug / Non-NHP Scope",
        owner: "NKB North America Team",
        typicalTiming: "2 - 3 Days",
        detail:
          "Ensure ingredients and therapeutic claims do not accidentally push the product into Health Canada Natural Health Products (NPN) or DIN drug authorization queues.",
        deliverables: [
          "Classification screening memo",
          "Claims revision recommendations",
          "Active concentration threshold check",
        ],
      },
      {
        step: "02",
        title: "Hotlist Formula Audit",
        shortDesc: "Prohibited, Restricted & Trace Caps",
        owner: "Toxicology & Chemistry",
        typicalTiming: "5 - 7 Days",
        detail:
          "Evaluate the 100% quantitative formulation against the latest Health Canada Cosmetic Ingredient Hotlist, SOR/2024 fragrance allergens, and CEPA environmental substance limits.",
        deliverables: [
          "Hotlist ingredient clearance report",
          "Fragrance allergen threshold table",
          "Heavy metal & 1,4-dioxane check",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
        learnMoreLabel: "Learn more about Formula Review",
      },
      {
        step: "03",
        title: "Safety & Microbial Verification",
        shortDesc: "Toxicology & Challenge Readiness",
        owner: "Safety Assessor",
        typicalTiming: "1 - 2 Weeks",
        detail:
          "Review stability, microbiological specifications, and toxicological Margin of Safety so Health Canada requests under Section 29 ('Evidence of Safety') are answered immediately.",
        deliverables: [
          "Evidence of Safety readiness file",
          "Hotlist cautionary criteria check",
          "Existing CPSR cross-recognition",
        ],
      },
      {
        step: "04",
        title: "Bilingual EN/FR Label Audit",
        shortDesc: "Consumer Packaging & Quebec Law",
        owner: "Canadian Labeling Team",
        typicalTiming: "4 - 6 Days",
        detail:
          "Inspect dual-language English and French mandatory disclosures, metric net quantities (CPLA), INCI rules, Canadian contact info, and Quebec Bill 96 trademark/text compliance.",
        deliverables: [
          "Annotated bilingual label markup",
          "French cautionary translations",
          "Canadian importer/address placement",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
        learnMoreLabel: "Learn more about Label & Claims Review",
      },
      {
        step: "05",
        title: "Canadian Contact Setup",
        shortDesc: "Local Importer / Representative",
        owner: "Canadian Liaison Team",
        typicalTiming: "3 - 5 Days",
        detail:
          "Ensure a verifiable Canadian physical address is established on labels and inside the CNF database alongside customs importer of record alignment.",
        deliverables: [
          "CNF Canadian contact coordination",
          "Customs/CBSA documentation review",
          "Distributor decoupling option",
        ],
        learnMoreTo: "/industries/cosmetics/canada-responsible-person",
        learnMoreLabel: "Learn more about Canada Responsible Person",
      },
      {
        step: "06",
        title: "Health Canada CNF Filing",
        shortDesc: "Within 10 Days of First Sale",
        owner: "Regulatory Operations",
        typicalTiming: "2 - 4 Days",
        detail:
          "Submit accurate online Cosmetic Notification Forms (CNF) detailing quantitative percentage bands, function codes, allergen lists, and importer details.",
        deliverables: [
          "Official Health Canada Cosmetic Number",
          "Submission summary PDF archive",
          "Multi-shade product variant grouping",
        ],
      },
      {
        step: "07",
        title: "Amendment & Hotlist Watch",
        shortDesc: "Update CNF on Any Discontinuation/Edit",
        owner: "Ongoing Lifecycle Team",
        typicalTiming: "Continuous",
        detail:
          "File mandatory 10-day CNF amendments for formula changes, brand/name edits, contact updates, or discontinued sales while tracking Health Canada Hotlist revisions.",
        deliverables: [
          "Hotlist revision alert monitoring",
          "10-day CNF variation filing",
          "Section 29 Health Canada defense",
        ],
      },
    ],
  },
  decisionWidget: {
    heading: "Key North America Comparison: US FDA vs Health Canada",
    description:
      "Many brands try to ship US-printed cartons directly into Canada. Click below to compare critical differences that catch brands at Canadian customs.",
    cases: [
      {
        id: "ca-language",
        label: "Bilingual EN/FR & Quebec Bill 96",
        tag: "Mandatory Packaging",
        headline: "English-Only US Boxes Are Non-Compliant Across Canada",
        explanation:
          "While the US permits English-only packaging (outside Puerto Rico), Canada mandates both English and French for product identity, net weight (metric), usage instructions, and Hotlist warnings. Quebec additionally enforces strict French dominance on trademarks and marketing statements under Bill 96.",
        actionItems: [
          "Place English and French product identity side by side on PDP",
          "Use metric units (mL / g) matching Consumer Packaging & Labelling Regulations",
          "Translate every generic term inside registered packaging descriptions",
          "Use universal INCI nomenclature acceptable across English & French consumers",
        ],
      },
      {
        id: "ca-hotlist",
        label: "Hotlist vs US Ingredients",
        tag: "Formulation Gap",
        headline: "Ingredients Legal in the US That Trigger Restrictions in Canada",
        explanation:
          "Because Health Canada incorporates European-style toxicological prudence into its Cosmetic Ingredient Hotlist, several substances freely sold in the US (high-strength AHAs, certain benzophenones, specific peroxides, higher essential oil tolerances) are restricted or banned in Canada.",
        actionItems: [
          "Screen formulas specifically against the Canadian Hotlist - never rely on US checks alone",
          "Verify mandatory pH & percent warnings for Alpha Hydroxy Acids (AHAs > 3% / < pH 3.5)",
          "Update fragrance allergens on labels per Health Canada's SOR/2024 deadlines",
          "Review non-animal evidence standards alongside Canadian cruelty-free rules",
        ],
      },
      {
        id: "ca-cnf",
        label: "10-Day CNF Notification & Discontinuation",
        tag: "Strict Enforcement",
        headline: "Health Canada CNF vs US MoCRA SPL Filings",
        explanation:
          "Unlike annual US SPL updates, Health Canada mandates notification within 10 days of first Canadian sale AND requires updating the CNF within 10 days whenever a brand changes formulation, label details, or ceases selling a cosmetic in Canada.",
        actionItems: [
          "Coordinate importer & manufacturer data prior to shipment arrival",
          "Verify exact concentration brackets mapped correctly to Health Canada codes",
          "Include required Canadian domestic address or local regulatory contact",
          "File Discontinuation Notice cleanly when retiring legacy SKUs",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "ca-cnf-rules",
      eyebrow: "Regulatory Amendments (SOR/2024-63)",
      title: "Strengthened Canadian Rules on Allergens, Evidence & Discontinuation",
      paragraphs: [
        "Canada's recent overhaul of its Cosmetic Regulations introduced major obligations designed to align fragrance safety and accountability closer to European rules. Expanded fragrance allergens present above 0.01% (rinse-off) or 0.001% (leave-on) must appear inside ingredient lists.",
        "Moreover, CNF forms require clear disclosure of 'rinse-off' vs 'leave-on' status, exact ingredient ranges, and an authoritative Canadian point of contact - empowering Health Canada to compel submission of safety evidence under Section 29 when safety concerns arise.",
      ],
      bullets: [
        "Expanded EU-harmonized fragrance allergen disclosure thresholds",
        "Mandatory rinse-off / leave-on designation on all CNF notifications",
        "Section 29 Evidence of Safety dossier readiness for Health Canada requests",
      ],
      learnMoreTo: "/industries/cosmetics/canada-responsible-person",
      learnMoreLabel: "Learn more about Canada Responsible Person",
    },
    {
      id: "ca-nhp-border",
      eyebrow: "Product Classification",
      title: "Navigating Cosmetics vs Natural Health Products (NPN) & OTC Drugs",
      paragraphs: [
        "In Canada, health-promoting or therapeutic claims - including anti-acne (salicylic acid / benzoyl peroxide), SPF sun protection, anti-dandruff actives, and fluoride - move a formulation out of simple CNF filing and into Natural Health Products (requiring an NPN license) or OTC Drugs (requiring a DIN).",
        "Carefully calibrating formulation actives and bilingual marketing claims early keeps standard skincare, haircare, and body-care portfolios smoothly within the faster Cosmetic regulatory lane.",
      ],
      bullets: [
        "Dual-pathway verification for tinted SPF, whitening toothpastes & scalp serums",
        "Warning & claim adjustments to stay safely within Cosmetic definitions",
        "Smooth alignment alongside simultaneous US & EU product launches",
      ],
    },
  ],
  serviceCards: [
    {
      title: "Health Canada Hotlist Screening",
      desc: "Complete quantitative INCI audit against current prohibited/restricted Hotlist conditions, allergen lists, and CEPA rules.",
      deliverable: "Signed Canada Formula Compliance Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Canada Responsible Person & CNF",
      desc: "Authorized Canadian representation under SOR/2024-63 plus timely Health Canada CNF submissions, amendments, and discontinuation notices.",
      deliverable: "Official Health Canada Cosmetic Number",
      learnMoreTo: "/industries/cosmetics/canada-responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Bilingual EN/FR Label & Bill 96 Audit",
      desc: "Packaging artwork verification covering CPLA metric units, equal EN/FR prominence, French warnings, and Quebec compliance.",
      deliverable: "Annotated Bilingual Artwork Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Evidence of Safety (Sec. 29) Readiness",
      desc: "Compilation of toxicological Margin of Safety data and stability proofs ready for any Health Canada authority request.",
      deliverable: "Canadian Cosmetic Safety Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Allergen Threshold Calculation",
      desc: "Fragrance allergen concentration mapping across IFRA/SDS sheets to meet updated Canadian SOR/2024 label deadlines.",
      deliverable: "Declarable Allergen Verification Table",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Cosmetic vs NHP/DIN Boundary Review",
      desc: "Strategic claims and active-ingredient check protecting your SKU from unexpected NPN/DIN pre-market licensing delays.",
      deliverable: "Classification & Claims Defense Memo",
    },
  ],
  faqs: [
    {
      q: "Must a Cosmetic Notification Form (CNF) be approved before importing into Canada?",
      a: "Health Canada requires the CNF to be filed within 10 calendar days after first selling the cosmetic in Canada, though filing ahead of CBSA customs clearance is strongly advised so your Cosmetic Number is ready upon border inspection.",
    },
    {
      q: "Can US-only cosmetic labels be stickered for Canada?",
      a: "Yes, compliant bilingual over-labelling (stickering) carrying English and French identity, metric net weight, Canadian contact address, and any Hotlist warnings is accepted if firmly affixed and never obscures mandatory US/INCI text.",
    },
    {
      q: "How often does Health Canada update the Cosmetic Ingredient Hotlist?",
      a: "Health Canada updates its Hotlist regularly following toxicological reviews and public consultations. Brands selling continuously in Canada should audit active formulas whenever new Hotlist notices publish.",
    },
    {
      q: "Are Canadian-made and imported cosmetics regulated differently?",
      a: "Both domestic manufacturers and Canadian importers must satisfy identical Hotlist safety, bilingual labelling, and 10-day CNF filing duties.",
    },
  ],
  relatedMarkets: [
    { code: "us", name: "United States", tagline: "FD&C Act & Federal Labelling", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "mocra", name: "MoCRA Compliance (US)", tagline: "FEI, SPL & Safety Substantiation", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
    { code: "ca-us", name: "California (US)", tagline: "Prop 65, CSCP & Toxic-Free Act", to: "/industries/cosmetics/california-cosmetics-regulatory-compliance" },
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Launch Confidently Across Canada With Health Canada CNF Readiness",
  ctaSubtitle:
    "Avoid bilingual artwork errors and Hotlist traps with expert Canadian formula checks, CNF filings, and bilingual label audits.",
};

function CanadaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Canada Cosmetics Regulatory Compliance & Health Canada CNF Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/canada-cosmetics-regulatory-compliance",
              areaServed: "Canada",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Canada", item: "https://www.nkbregovanta.com/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={canadaData} />
    </>
  );
}
