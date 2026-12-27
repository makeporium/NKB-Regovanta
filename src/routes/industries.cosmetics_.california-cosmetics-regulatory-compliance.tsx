import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/california-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "California Cosmetics Regulations & Prop 65 | NKB Regovanta" },
      {
        name: "description",
        content:
          "California cosmetics compliance consulting: Prop 65 exposure audits, CSCP & SB 312 fragrance reporting, Toxic-Free Cosmetics Act PFAS bans & CARB VOCs.",
      },
      { property: "og:title", content: "California Cosmetics Regulations & Prop 65 | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "California cosmetics compliance consulting: Prop 65 exposure audits, CSCP & SB 312 fragrance reporting, Toxic-Free Cosmetics Act PFAS bans & CARB VOCs.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/california-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "California Cosmetics Regulations & Prop 65 | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "California cosmetics compliance consulting: Prop 65 exposure audits, CSCP & SB 312 fragrance reporting, Toxic-Free Cosmetics Act PFAS bans & CARB VOCs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/california-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: CaliforniaCosmeticsPage,
});

const californiaData: CosmeticPageData = {
  heroVariant: "navy-editorial",
  flagCode: "ca-us",
  regionLabel: "California (US)",
  h1: "California Cosmetics Compliance (Prop 65, CSCP & PFAS Laws)",
  subtitle: "Navigating State Chemical Bans, AB 2762 / AB 2771 PFAS Laws, Prop 65 Warnings & CARB VOCs",
  heroSummary:
    "California acts as a trendsetter for US beauty compliance, enforcing multiple overlapping state mandates that go far beyond federal FDA and MoCRA requirements. Selling online or in brick-and-mortar retail into California exposes brands to aggressive Proposition 65 bounty litigation, CSCP fragrance ingredient disclosure laws, PFAS prohibitions, and air-quality VOC limits.",
  heroVisual: {
    placeholderId: "cosmetics-california-hero",
    title: "California State Cosmetic Chemical & VOC Compliance",
    suggestedVisual:
      "Placeholder for California beauty compliance visual: Clean skincare dropper & aerosol hairspray beside Prop 65 & PFAS testing lab checklist",
  },
  snapshotStats: [
    { label: "Key State Acts", value: "Prop 65, CSCP, AB 2762 & AB 2771" },
    { label: "State Portal", value: "CDPH California Safe Cosmetics Program" },
    { label: "PFAS & Toxic Bans", value: "24+ Banned Chemicals + Intentionally Added PFAS" },
    { label: "Air Quality Regulator", value: "CARB Consumer Products VOC Caps" },
  ],
  frameworkOverview: {
    heading: "Why California Compliance Requires Dedicated Screening Beyond Federal FDA",
    paragraphs: [
      "A formulation completely legal under the federal US FD&C Act and listed under MoCRA can still face retail removal, state enforcement, or expensive private plaintiff notices in California. Because global clean-beauty retailers (including Sephora Clean, Credo, and Target Clean) mirror California chemical lists nationwide, state compliance has effectively become a US national benchmark.",
      "California operates four distinct regulatory engines impacting cosmetics: Proposition 65 (OEHHA Safe Harbor warnings for carcinogens & reproductive toxicants), the California Safe Cosmetics Program (CSCP + SB 312 Cosmetic Fragrance & Flavor Ingredient Right to Know Act), the Toxic-Free Cosmetics Act (AB 2762 banning 24+ toxic chemicals & AB 2771 prohibiting intentionally added PFAS), and CARB regulations capping Volatile Organic Compounds in sprays, deodorants, and nail products.",
      "NKB Regovanta conducts detailed chemical-by-chemical exposure modelling, impurity COA checks, supplier attestation reviews, and CSCP reporting submissions so your brand mitigates Prop 65 litigation and satisfies California retail compliance cleanly.",
    ],
    keyHighlights: [
      {
        title: "Proposition 65 (OEHHA Safe Harbor Exposure)",
        desc: "Prop 65 is a warning law - not an ingredient ban. Exposure assessments evaluate trace contaminants (Lead, Benzene, Titanium Dioxide airborne particles, Diethanolamine, 1,4-Dioxane) against Safe Harbor levels.",
      },
      {
        title: "AB 2762 & AB 2771 (Banned Chemicals & PFAS)",
        desc: "Prohibits intentionally added PFAS plus banned substances including parabens (isobutyl/isopropyl), phthalates (DBP/DEHP), formaldehyde donors, mercury, and long-chain perfluorinated substances.",
      },
      {
        title: "CSCP & SB 312 Fragrance Reporting",
        desc: "Brands earning >= $1M annually globally must report all cosmetic SKUs containing reportable hazardous ingredients or fragrance/flavor chemicals to the CDPH online database.",
      },
    ],
  },
  flowchart: {
    heading: "California State Cosmetics Compliance Workflow",
    subheading: "How we protect beauty brands from Prop 65 lawsuits, chemical bans, and CSCP non-reporting.",
    stages: [
      {
        step: "01",
        title: "AB 2762 & PFAS Screen",
        shortDesc: "Check Banned Chemicals",
        owner: "Toxicology Team",
        typicalTiming: "3 - 5 Days",
        detail:
          "Audit every INCI substance and supplier processing aid against California AB 2762 banned chemicals and AB 2771 intentionally added PFAS prohibitions.",
        deliverables: [
          "AB 2762 chemical clearance check",
          "PFAS attestation collection guide",
          "PFAS-free retail clean-list check",
        ],
      },
      {
        step: "02",
        title: "Prop 65 Exposure Model",
        shortDesc: "Contaminant & Trace Audit",
        owner: "Safety Assessors",
        typicalTiming: "1 Week",
        detail:
          "Screen botanicals, clays, aerosol powders, and ethoxylated surfactants for Prop 65-listed traces (DEA, Titanium Dioxide inhalable fraction, Lead, Ethylene Oxide) against NSRL/MADL safe harbors.",
        deliverables: [
          "Prop 65 risk assessment memo",
          "Trace impurity lab testing recommendation",
          "Warning exemption defense file",
        ],
      },
      {
        step: "03",
        title: "SB 312 Fragrance Audit",
        shortDesc: "CDPH Reportable Chemicals",
        owner: "Chemical Regulatory Lead",
        typicalTiming: "4 - 6 Days",
        detail:
          "Cross-reference fragrance/flavor chemical disclosures against California's 23 designated authoritative lists triggering mandatory CSCP public reporting.",
        deliverables: [
          "Fragrance house SB 312 check",
          "CDPH reportable ingredient table",
          "Confidentiality trade-secret check",
        ],
      },
      {
        step: "04",
        title: "CARB VOC Evaluation",
        shortDesc: "Aerosols, Sprays & Nail Care",
        owner: "Regulatory Chemists",
        typicalTiming: "3 - 5 Days",
        detail:
          "Verify percentage Volatile Organic Compounds (VOC) weight caps for hairsprays, dry shampoos, deodorants, body mists, and nail polish removers under CARB rules.",
        deliverables: [
          "VOC % weight calculation",
          "CARB category exemption check",
          "Date-of-manufacture code verification",
        ],
      },
      {
        step: "05",
        title: "CDPH CSCP Portal Filing",
        shortDesc: "State Ingredient Disclosure",
        owner: "US Compliance Team",
        typicalTiming: "3 - 5 Days",
        detail:
          "Register company account and submit complete California Safe Cosmetics Program reports for triggered SKUs.",
        deliverables: [
          "CSCP electronic submission receipt",
          "Annual update maintenance plan",
          "Retail onboarding compliance certificate",
        ],
      },
      {
        step: "06",
        title: "Warning & Web Compliance",
        shortDesc: "Prop 65 Clear & Reasonable Text",
        owner: "Label & E-Commerce Team",
        typicalTiming: "2 - 3 Days",
        detail:
          "Where exposure exceeds safe harbors or cannot be ruled out, prepare exact OEHHA-compliant short-form/long-form Prop 65 labels and checkout e-commerce popups.",
        deliverables: [
          "Verified OEHHA Prop 65 warning wording",
          "Shopify / Amazon checkout warning check",
          "Retailer indemnification readiness",
        ],
      },
      {
        step: "07",
        title: "Annual List Monitoring",
        shortDesc: "Track OEHHA & PFAS Additions",
        owner: "Ongoing Lifecycle Team",
        typicalTiming: "Continuous",
        detail:
          "Monitor annual OEHHA Proposition 65 additions (such as Benzene/Diethanolamine/new UV filters) and Washington/Oregon state cascade rules.",
        deliverables: [
          "New Prop 65 chemical alerts",
          "State-by-state US clean beauty matrix",
          "Annual CSCP variation filing",
        ],
      },
    ],
  },
  decisionWidget: {
    heading: "California Regulatory Deep-Dive: Avoiding Common Compliance Traps",
    description:
      "Click each California statute below to inspect how it affects formulations, supplier documents, and US e-commerce storefronts.",
    cases: [
      {
        id: "ca-prop65",
        label: "Proposition 65 (Trace Impurities)",
        tag: "Litigation Shield",
        headline: "Why Natural Clays, Surfactants & Sprays Attract 60-Day Notices",
        explanation:
          "Even without intentionally adding carcinogens, mineral colorants/clays may carry trace Lead/Arsenic, ethoxylated ingredients (SLES/PEGs) may carry trace 1,4-Dioxane/Ethylene Oxide, and dry shampoo sprays risk Benzene or airborne Titanium Dioxide particles - creating prime targets for California private enforcers.",
        actionItems: [
          "Obtain heavy-metal & 1,4-dioxane batch COAs from ingredient suppliers",
          "Evaluate dermal vs inhalation daily exposure against OEHHA MADL/NSRL caps",
          "Use lab impurity testing rather than blindly printing Prop 65 labels everywhere",
          "Display clear OEHHA online warnings prior to checkout for California ZIP codes if needed",
        ],
      },
      {
        id: "ca-pfas",
        label: "AB 2771 (PFAS Ban)",
        tag: "Zero-Tolerance Prohibition",
        headline: "Hidden Fluorinated Polymers in Waterproof Mascara & Long-Wear Lipsticks",
        explanation:
          "California strictly prohibits cosmetics containing intentionally added PFAS (e.g., PTFE, Perfluorooctyl Triethoxysilane, Perfluorodecalin, C9-15 Fluoroalcohol Phosphate) used to create waterproof, smudge-proof, or silky slip finishes.",
        actionItems: [
          "Screen long-wear foundations, mascaras, and sunscreens for fluoro-polymers",
          "Secure signed PFAS-free declarations from silicone & pigment houses",
          "Verify trace fluorine levels if clean-beauty retailers demand total organic fluorine (TOF) COAs",
          "Cross-align with Washington & Colorado state PFAS laws simultaneously",
        ],
      },
      {
        id: "ca-voc",
        label: "CARB VOC Caps & Packaging",
        tag: "Air Resources Board",
        headline: "Hair Sprays, Body Mists & Propellants Under CARB",
        explanation:
          "Unlike standard cream jars, fragrance mists, dry shampoos, antiperspirant aerosols, and nail polish removers must stay below strict CARB percentage VOC weight caps and display permanent manufacturing date codes.",
        actionItems: [
          "Calculate total LVP-VOC vs active VOC percentage cleanly per product category",
          "Confirm hydrocarbon propellant ratios comply with CARB Hair Care tables",
          "Ensure permanent date-of-manufacture / batch date coding is printed on cans",
          "Audit CARB records retention for 3 years minimum",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "ca-cscp-sb312",
      eyebrow: "CDPH Reporting",
      title: "California Safe Cosmetics Act & SB 312 Fragrance Disclosure",
      paragraphs: [
        "Administered by the California Department of Public Health (CDPH), CSCP requires cosmetic manufacturers, packers, and distributors whose name appears on the label - with annual aggregate worldwide sales >= $1 million - to report every cosmetic SKU containing listed hazardous substances or reportable fragrance/flavor ingredients.",
        "Unlike US FDA MoCRA SPL (where fragrance allergens await final rule timelines), California's SB 312 Fragrance and Flavor Ingredient Right to Know Act already makes CDPH public reporting mandatory when fragrance suppliers utilize chemicals appearing on designated European, EPA, NTP, or IARC authoritative lists.",
      ],
      bullets: [
        "Covers cosmetic brands inside AND outside California selling to CA consumers",
        "Requires non-confidential fragrance disclosure screening directly with perfume houses",
        "Protects true proprietary trade secrets when claiming eligible flavor/fragrance exemptions",
      ],
      learnMoreTo: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
      learnMoreLabel: "Explore US MoCRA Compliance",
    },
    {
      id: "ca-ab496",
      eyebrow: "AB 496 Expansion (Effective 2027)",
      title: "Expanding Beyond 24 Banned Ingredients: AB 496 Roadmap",
      paragraphs: [
        "Following AB 2762 (banning 24 chemicals including mercury, formaldehyde, isobutylparaben, m-phenylenediamine, and certain PFAS from 2025), California enacted AB 496 adding 26 additional banned chemicals effective January 1, 2027 - bringing California closely aligned with strict EU Annex II restrictions (including Lily aldehyde/BMHCA, Boron compounds, Styrene, and Triclosan).",
        "Forward-thinking brands audit upcoming 2027 California prohibitions today during R&D to avoid stranded packaging or emergency reformulations.",
      ],
      bullets: [
        "Proactive check against both active 2025 bans AND 2027 AB 496 additions",
        "Cross-harmonization with EU Annex II restrictions to reduce duplicate reformulations",
        "Clear supplier specification updates across packaging & bulk manufacturers",
      ],
      learnMoreTo: "/industries/cosmetics/mocra-us-agent",
      learnMoreLabel: "Explore US Agent Services",
    },
  ],
  serviceCards: [
    {
      title: "AB 2762, AB 2771 & AB 496 Screening",
      desc: "Line-by-line audit of cosmetic formulas against active California bans, PFAS prohibitions, and upcoming 2027 restricted substances.",
      deliverable: "California Chemical Prohibition Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Proposition 65 Exposure Assessment",
      desc: "Quantitative safety evaluation of trace contaminants (Pb, As, DEA, 1,4-Dioxane, TiO2, Benzene) against OEHHA NSRL/MADL safe harbors.",
      deliverable: "Signed Prop 65 Risk & Defense Memo",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "CDPH CSCP & SB 312 Filings",
      desc: "Screening of fragrance/flavor chemicals against 23 authoritative lists and electronic portal submission to the California Safe Cosmetics Program.",
      deliverable: "CSCP Submission & Disclosure Archive",
      learnMoreTo: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
      learnMoreLabel: "Learn more",
    },
    {
      title: "CARB VOC Compliance Check",
      desc: "Percent VOC weight verification for mists, aerosols, hairsprays, and nail removers alongside CARB batch-date label rules.",
      deliverable: "CARB VOC Compliance Calculation",
    },
    {
      title: "Prop 65 E-Commerce & Pack Warnings",
      desc: "Exact compliant warning text, symbol formatting, and California checkout disclosure implementation for D2C and marketplaces.",
      deliverable: "Approved Prop 65 Warning Markup",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "US Agent & Supplier PFAS Audits",
      desc: "Structured supplier attestation collection for PFAS-free claims paired with official US Agent coordination.",
      deliverable: "Supplier Attestation Verification Pack",
      learnMoreTo: "/industries/cosmetics/mocra-us-agent",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "If our brand operates outside California but sells online to US buyers, do California cosmetic laws apply?",
      a: "Yes. Selling any cosmetic product via your website, Amazon, or US distributors that ships to a California residential address subjects your brand to Proposition 65, AB 2762, AB 2771 PFAS bans, CARB VOC caps, and CSCP reporting thresholds.",
    },
    {
      q: "Does Proposition 65 completely ban ingredients like Titanium Dioxide or Aloe Vera?",
      a: "No. Prop 65 restricts unlisted exposure, not possession - specifically targeting airborne unbound respirable Titanium Dioxide particles (e.g., loose powders/sprays) or non-decolorized Aloe Vera whole leaf extract above safe-harbor exposure thresholds, or requiring compliant warnings.",
    },
    {
      q: "Who is exempt from California CSCP online reporting?",
      a: "Companies with annual aggregate global sales under $1,000,000 AND formulas containing zero CSCP-reportable or SB 312-listed chemicals are exempt from CSCP portal reporting, though chemical bans (AB 2762/AB 2771) still apply to every brand regardless of revenue size.",
    },
    {
      q: "Can NKB Regovanta check California compliance alongside our Federal MoCRA filing?",
      a: "Yes. Combining federal FDA/MoCRA review with California Prop 65, PFAS, CSCP, and CARB VOC screening ensures one consolidated launch check covers every US retail & regulatory requirement cleanly.",
    },
  ],
  relatedMarkets: [
    { code: "mocra", name: "MoCRA Compliance (US)", tagline: "Federal FEI, SPL & Safety Proof", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
    { code: "us", name: "United States", tagline: "FD&C Act & Label Rules", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "ca", name: "Canada", tagline: "Health Canada CNF & Hotlist", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Protect Your Brand From Prop 65 Notices & California Chemical Bans",
  ctaSubtitle:
    "Audit formulations, impurity COAs, PFAS status, CARB VOC limits, and CDPH CSCP reporting with NKB Regovanta before US launch.",
};

function CaliforniaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "California Cosmetics Regulatory Compliance (Prop 65, CSCP & AB 2762)",
              url: "https://www.nkbregovanta.com/industries/cosmetics/california-cosmetics-regulatory-compliance",
              areaServed: "California, United States",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "California (US)", item: "https://www.nkbregovanta.com/industries/cosmetics/california-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={californiaData} />
    </>
  );
}
