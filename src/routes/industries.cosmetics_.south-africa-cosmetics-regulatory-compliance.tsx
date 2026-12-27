import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/south-africa-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "South Africa Cosmetics Regulations & CTFA | NKB Regovanta" },
      {
        name: "description",
        content:
          "South Africa cosmetic regulatory compliance: Act 54 safety, CTFA ingredient checks, SANS 289 / 1585 labelling, SAHPRA borderlines & retailer QA dossiers.",
      },
      { property: "og:title", content: "South Africa Cosmetics Regulations & CTFA | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "South Africa cosmetic regulatory compliance: Act 54 safety, CTFA ingredient checks, SANS 289 / 1585 labelling, SAHPRA borderlines & retailer QA dossiers.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "South Africa Cosmetics Regulations & CTFA | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "South Africa cosmetic regulatory compliance: Act 54 safety, CTFA ingredient checks, SANS 289 / 1585 labelling, SAHPRA borderlines & retailer QA dossiers.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: SouthAfricaCosmeticsPage,
});

const southAfricaData: CosmeticPageData = {
  heroVariant: "statutory-grid",
  flagCode: "za",
  regionLabel: "South Africa",
  h1: "South Africa Cosmetics Regulatory Services (CTFA & SANS)",
  subtitle: "Foodstuffs, Cosmetics & Disinfectants Act, Draft R.1469 Rules, SANS 1585 Sunscreen Standards & Nagoya ABS Compliance",
  heroSummary:
    "As Sub-Saharan Africa's largest retail hub for skincare, personal care, and prestige beauty, South Africa governs cosmetics under the Foodstuffs, Cosmetics and Disinfectants Act (Act 54 of 1972) enforced by the National Department of Health (NDoH), SANS national technical standards (SANS 289 Legal Metrology and SANS 1585 UV Sunscreens), self-regulatory CTFA SA Industry Compendium criteria aligned closely with EU EC 1223/2009 Annexes, and SAHPRA borderline controls.",
  heroVisual: {
    placeholderId: "cosmetics-south-africa-hero",
    title: "South Africa CTFA, SANS & SAHPRA Compliance Readiness",
    suggestedVisual:
      "Placeholder for South Africa cosmetics compliance visual: botanical facial balm and sunscreen tubes alongside SANS 289 / CTFA technical dossier review",
  },
  snapshotStats: [
    { label: "Health Authority", value: "National Dept. of Health (NDoH)" },
    { label: "Borderline Agency", value: "SAHPRA (Medicines vs Cosmetics)" },
    { label: "Industry & Ingredient Ref", value: "CTFA South Africa & EU Annexes" },
    { label: "Key National Standards", value: "SANS 289 (Net Weight) & SANS 1585" },
  ],
  frameworkOverview: {
    heading: "Core Pillars of South Africa's Cosmetic Legal & Technical System",
    paragraphs: [
      "Under South Africa's Foodstuffs, Cosmetics and Disinfectants Act (and the evolving Draft Cosmetics Regulations R.1469 aligned toward EU Annex structures), South Africa relies primarily on post-market responsibility rather than an exhaustive pre-market government notification portal. However, major South African retailers (such as Clicks, Dis-Chem, Woolworths, and Takealot) and Port Health officers enforce strict dossier, INCI, legal metrology, and claim documentation checks before admitting imported SKUs.",
      "Technically, industry practice through the Cosmetic, Toiletry and Fragrance Association (CTFA) of South Africa mirrors the European Union Regulation (EC) No 1223/2009 framework - screening prohibited/restricted substances, preservatives, UV filters, and colorants against EU Annexes II-VI while honoring local prohibitions (including strict bans on hydroquinone in cosmetic skin-lightening lines, corticosteroids, and mercury).",
      "In parallel, borderline enforcement by SAHPRA (South African Health Products Regulatory Authority), Trade Metrology enforcement under SANS 289, Advertising Regulatory Board (ARB) claim checks, CANSA / SANS 1585 sunscreen standards, and NEMBA bioprospecting / Nagoya Protocol rules for indigenous South African botanicals (such as Rooibos, Marula, Aloe Ferox, and Buchu) shape smooth South African market entry.",
    ],
    keyHighlights: [
      {
        title: "SAHPRA Medicinal Borderline & Cosmetics Compendium",
        desc: "Products claiming acne cure, eczema treatment, anti-fungal therapy, or wound regeneration cross into SAHPRA Medicine Registration - requiring careful claim validation under South Africa's Act 101 boundary.",
      },
      {
        title: "SANS 289 Trade Metrology & SANS 1585 Sunscreen Rules",
        desc: "Cartons must follow NRCS Trade Metrology (SANS 289) metric declaration placements/sizes, while sunscreens must comply with SANS 1585 (ISO 24444 / 24443 UV performance & UVA circle marking).",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage South Africa Cosmetic Retail & Port Clearance Workflow",
    subheading: "Examine each step covering formula screening, SAHPRA claims triage, SANS 289 packaging, and retailer dossier readiness.",
    stages: [
      {
        step: "01",
        title: "Formula vs EU/CTFA Annexes & Local Bans",
        shortDesc: "Verify EU Annex alignment plus SA hydroquinone/mercury/botanical rules",
        detail:
          "Audit exact INCI formulation percentages against CTFA Compendium & EU Annexes II-VI alongside South Africa prohibited substance notices (hydroquinone, ammoniated mercury, bithionol, chloroform).",
        deliverables: ["SA Ingredient Compliance Matrix", "NEMBA Indigenous Extract Check"],
        owner: "NKB Formula Desk",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "SAHPRA Medicines vs Cosmetics Triage",
        shortDesc: "Review claims & actives to stay clearly outside Act 101 Medicines",
        detail:
          "Analyze active ingredients and packaging promises against SAHPRA Complementary/Allopathic medicine boundaries so skincare, scalp, and oral SKUs remain cleanly cosmetic.",
        deliverables: ["SAHPRA Boundary Risk Memo", "Copy Edit Suggestions"],
        owner: "NKB Regulatory Team",
        typicalTiming: "Weeks 2-3",
      },
      {
        step: "03",
        title: "Safety File & Microbiological Proofs",
        shortDesc: "Prepare toxicological Safety Assessment, COA & SANS 1585 (for SPF)",
        detail:
          "Compile EU-compatible Safety Assessment / PIF evidence, preservative challenge data, heavy metal proofs, and ISO 24444 / 24443 UV certificates (for sunscreens) demanded by retail QA buyers.",
        deliverables: ["South Africa Safety Assessment Pack", "SANS 1585 UV Proof (If SPF)"],
        owner: "NKB Toxicology Desk",
        typicalTiming: "Weeks 3-5",
      },
      {
        step: "04",
        title: "NRCS / SANS 289 & English Label Audit",
        shortDesc: "Validate metric font heights, SA importer contact & full INCI listing",
        detail:
          "Audit packaging against SANS 289 Legal Metrology (metric e/g/mL letter heights and front-panel placement), INCI ingredient disclosure rules, expiry/PAO, and South African importer/RP address.",
        deliverables: ["SANS 289 Label Audit", "Retailer Compliance Sheet"],
        owner: "NKB Labeling Team",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "05",
        title: "NEMBA Bioprospecting Permit Check",
        shortDesc: "Verify indigenous South African botanical export/usage provenance",
        detail:
          "For products highlighting native South African botanicals (e.g., Marula, Buchu, Baobab, Rooibos, Hoodia, Pelargonium), confirm supplier Access & Benefit Sharing (ABS) permits under DFFE NEMBA rules.",
        deliverables: ["NEMBA ABS Supplier Declaration", "Nagoya Compliance Memo"],
        owner: "Brand + Raw Vendor",
        typicalTiming: "Parallel",
      },
      {
        step: "06",
        title: "Customs & Port Health Readiness",
        shortDesc: "Support SARS Customs clearance, HS coding & CFS / GMP verification",
        detail:
          "Prepare Commercial Invoice, Packing List, Origin Certificate, and Free Sale / ISO 22716 GMP pack for South African Revenue Service (SARS) Customs & Port Health inspections.",
        deliverables: ["Port Health Document Pack", "Importer Compliance Brief"],
        owner: "Local Importer / Broker",
        typicalTiming: "Weeks 6-7",
      },
      {
        step: "07",
        title: "ARB Advertising & Retailer Auditing",
        shortDesc: "Maintain claim-substantiation archive for ARB & chain QA monitoring",
        detail:
          "Preserve clinical hydration, anti-aging, and dermatological proof summaries ready for Advertising Regulatory Board (ARB) challenges or NDoH market surveillance.",
        deliverables: ["ARB Claim Substantiation File", "Annual Annex Sync"],
        owner: "NKB Support + Brand",
        typicalTiming: "Ongoing",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive South Africa Regulatory Nuance Checker",
    description: "Inspect key scenarios that frequently delay retail onboarding or port clearance in South Africa.",
    cases: [
      {
        id: "retailer-qa",
        label: "Major Retailers (Clicks / Dis-Chem / Woolworths)",
        tag: "Strict Private + Statutory Gatekeeping",
        headline: "Passing South African Pharmacy & Department Store QA Onboarding",
        explanation:
          "Even where statutory government pre-registration isn't issued before launch, South Africa's national retail buyers audit complete PIF summaries, ISO 22716 GMP certificates, full Safety Assessments, SANS 289 Trade Metrology net contents, and ARB clinical proof ahead of shelf listing.",
        actionItems: [
          "Package EU/UK CPSR + ISO 22716 GMP + microbiological COA cleanly for buyer portals",
          "Double-check SANS 289 Legal Metrology font size minimums vs net quantity",
          "Substantiate quantitative percentages ('72-hour hydration', '95% saw softer skin')",
        ],
      },
      {
        id: "sunscreen",
        label: "Sunscreens (SANS 1585 Standards)",
        tag: "Technical & Testing Standard",
        headline: "Compliance Under South African Sunscreen Standard SANS 1585",
        explanation:
          "South Africa enforces high UV protection precision through SANS 1585 (referencing ISO 24444 in-vivo SPF and ISO 24443 broad-spectrum UVA testing alongside water-resistance methodology and mandatory UVA-badge / application warnings).",
        actionItems: [
          "Verify UV filters obey permitted percentages in South Africa / EU Annex VI",
          "Confirm SPF/UVA test certificates satisfy SANS 1585 test protocols",
          "Print clear 'Apply generously before sun exposure / Reapply regularly' English warnings",
        ],
      },
      {
        id: "nemba",
        label: "Indigenous Botanicals (NEMBA ABS)",
        tag: "Biodiversity & Nagoya Law",
        headline: "Products Featuring Rooibos, Marula, Aloe Ferox or Kalahari Melon",
        explanation:
          "South Africa strictly enforces National Environmental Management: Biodiversity Act (NEMBA) Bioprospecting / ABS laws governing commercial utilization of indigenous biological resources, impacting both South African makers and foreign exporters.",
        actionItems: [
          "Request valid DFFE Bioprospecting / biotrade permits or supplier exemption traceability",
          "Document clean ABS material transfer agreements inside Product Dossiers",
          "Verify marketing does not assert unauthorized traditional medicinal remedies",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "za-sans289-labels",
      eyebrow: "Metrology & Packaging",
      title: "SANS 289 Trade Metrology & Draft R.1469 Labelling Details",
      paragraphs: [
        "Under the South African Legal Metrology Act and SANS 289, importers regularly face non-compliance holds simply because net weight/volume digits fail required millimeter height thresholds relative to package volume, sit on the back panel instead of the Principal Display Panel, or use non-metric US fluid ounces alone.",
        "Furthermore, South Africa's Draft Cosmetics Regulations R.1469 codify clear expectations for INCI ingredient lists, South African Manufacturer/Importer physical street address (PO Boxes are insufficient for accountability), durability/PAO symbols, and explicit allergen tagging aligned with European lists.",
      ],
      bullets: [
        "SANS 289 principal display net quantity metric sizing & unit notation ('mL', 'g', never 'gr' or 'cc')",
        "Mandatory South African physical importer street address for traceability & recalls",
        "Complete English INCI disclosure matching EU allergen disclosure standards",
      ],
    },
    {
      id: "za-sahpra-arb",
      eyebrow: "Claims & Borderline Safety",
      title: "Navigating SAHPRA Borderline Controls & ARB Claim Enforcement",
      paragraphs: [
        "The Advertising Regulatory Board (ARB) handles competitor complaints rapidly, demanding credible peer-reviewed or controlled laboratory/clinical substantiation for performance claims - while SAHPRA monitors cosmetic skin-lightening, medicated acne washes, and vaginal/intimate hygiene SKUs for undeclared scheduled drugs.",
      ],
      bullets: [
        "Zero tolerance for hydroquinone, steroids, mercury, or antibiotic agents in cosmetic SKUs",
        "Clean claim rewriting for brightening/even-tone products without 'depigmenting' medical risk",
        "Preparing clinical test dossier summaries tailored for Clicks, Dis-Chem & ARB defense",
      ],
      callout: {
        title: "EU CPSR + SANS 289 Check Unlocks South Africa Quickly",
        text: "Because South African authorities and CTFA follow EU cosmetic annexes closely, verifying SANS 289 net weight sizing, local importer address, and SAHPRA claim boundaries over an existing EU PIF lets brands onboard smoothly.",
      },
    },
  ],
  serviceCards: [
    {
      title: "CTFA / Act 54 Formula Screening",
      desc: "Audit against CTFA Compendium, EU Annexes II-VI, and South Africa's Foodstuffs, Cosmetics & Disinfectants Acts.",
      deliverable: "South Africa Formula Review",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "South Africa CPSR (Part A & Part B)",
      desc: "Toxicologist-signed Cosmetic Product Safety Reports adapted for South African Act 54 safety substantiation.",
      deliverable: "Signed South Africa CPSR Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "SANS 289 & English Label Audit",
      desc: "Detailed check covering SANS 289 Trade Metrology character heights, INCI formatting, and SA importer address.",
      deliverable: "Annotated South Africa Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "SANS 1585 & SAHPRA Claims Check",
      desc: "UV filter percentage check and claim verification protecting lines from Act 101 medicine reclassification.",
      deliverable: "Sunscreen & SAHPRA Claims Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Retailer QA & FSC Onboarding Pack",
      desc: "Compiling safety summaries, legalized Free Sales Certificates, and COA dossiers for national pharmacy buyers.",
      deliverable: "Retailer Buyer Readiness File",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "NEMBA Indigenous Botanical Check",
      desc: "ABS/Bioprospecting permit traceability review for products incorporating native South African flora.",
      deliverable: "Indigenous Botanical Checklist",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Does South Africa require pre-market registration numbers before importing standard cosmetics?",
      a: "South Africa generally does not issue mandatory pre-market government registration numbers for routine cosmetics (provided formulas are non-medicinal outside SAHPRA scope), though Port Health and major national retailers mandate strict compliance with Act 54 safety rules, SANS 289 net weights, INCI lists, and safety dossiers.",
    },
    {
      q: "Can US fluid-ounce-only labels be sold in South Africa?",
      a: "No. SANS 289 under South Africa's Legal Metrology Act requires accurate metric declarations (g, kg, mL, L) printed at specified minimum heights on the principal display panel; dual imperial/metric is fine if metric leads or follows NRCS spacing rules.",
    },
    {
      q: "Is an EU CPSR accepted as safety evidence in South Africa?",
      a: "Yes, an up-to-date EU Regulation 1223/2009 Cosmetic Product Safety Report (CPSR) alongside ISO 22716 GMP certification is widely recognized as best-in-class toxicological substantiation by CTFA members and South African retail QA teams.",
    },
    {
      q: "Are sunscreen products regulated by SAHPRA or as Cosmetics in South Africa?",
      a: "Most standard cosmetic sunscreens (SPF up to approved SANS 1585 limits without therapeutic claims) are governed as Cosmetics conforming to SANS 1585 technical testing and UV labeling standards, whereas therapeutic barrier/burn medicines sit under SAHPRA.",
    },
  ],
  relatedMarkets: [
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "gb", name: "United Kingdom", tagline: "UK OPSS SCPN & UK RP", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
    { code: "gcc", name: "GCC / Middle East", tagline: "GSO 1943, SFDA & Montaji", to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance" },
    { code: "in", name: "India (CDSCO)", tagline: "COS-1/COS-2 Import & Rules", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Onboard Into South Africa's Leading Pharmacy & Beauty Retailers",
  ctaSubtitle:
    "Pass Port Health checks, SANS 289 metrology rules, SAHPRA borderline boundaries, and retail QA reviews with zero rework.",
};

function SouthAfricaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "South Africa Cosmetics Regulatory Compliance & SANS Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
              areaServed: "South Africa",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "South Africa", item: "https://www.nkbregovanta.com/industries/cosmetics/south-africa-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={southAfricaData} />
    </>
  );
}
