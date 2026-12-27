import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/eu-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Cosmetics Regulation & CPNP Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU Cosmetics Regulation (EC) 1223/2009 consulting: CPSR Part A/B safety reports, Product Information File (PIF), EU Responsible Person, and CPNP filings.",
      },
      {
        property: "og:title",
        content: "EU Cosmetics Regulation & CPNP Compliance | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "EU Cosmetics Regulation (EC) 1223/2009 consulting: CPSR Part A/B safety reports, Product Information File (PIF), EU Responsible Person, and CPNP filings.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/eu-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EU Cosmetics Regulation & CPNP Compliance | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "EU Cosmetics Regulation (EC) 1223/2009 consulting: CPSR Part A/B safety reports, Product Information File (PIF), EU Responsible Person, and CPNP filings.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/eu-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: EUCosmeticsPage,
});

const euData: CosmeticPageData = {
  heroVariant: "centered-executive",
  flagCode: "eu",
  regionLabel: "European Union",
  h1: "EU Cosmetic Regulation & Registration Services",
  subtitle: "EU Responsible Person, CPSR Part A & B, PIF Dossiers, CPNP Filing & Claims Validation",
  heroSummary:
    "Entering the European Union opens immediate access to 27 EU member states plus Norway, Iceland, and Liechtenstein under one harmonized legal framework - Regulation (EC) No 1223/2009. NKB Regovanta delivers the toxicological science, signed Cosmetic Product Safety Reports (CPSR), Product Information Files (PIF), EU Responsible Person governance, and CPNP notifications needed for uninterrupted European market access.",
  heroVisual: {
    placeholderId: "cosmetics-eu-hero",
    title: "European Union Cosmetic Regulatory Architecture",
    suggestedVisual:
      "Placeholder for lifestyle/studio photo: European skincare serum bottle, EU laboratory safety dossier & minimalist glass packaging",
  },
  snapshotStats: [
    { label: "Governing Law", value: "Regulation (EC) No 1223/2009" },
    { label: "Mandatory Representative", value: "EU Responsible Person (EU RP)" },
    { label: "Safety Assessment", value: "Signed CPSR (Part A & Part B)" },
    { label: "Notification Portal", value: "Centralized EU CPNP Portal" },
  ],
  frameworkOverview: {
    heading: "Understanding the EU Cosmetics Regulatory Framework",
    paragraphs: [
      "Since replacing the former Cosmetics Directive in July 2013, Regulation (EC) No 1223/2009 has stood as the global benchmark for cosmetic consumer safety. The regulation establishes identical statutory obligations across every EU member country as well as the EEA states, eliminating fragmented national product registrations in favor of one rigorous central framework.",
      "Under Article 2, a cosmetic product is legally defined as any substance or mixture intended to be placed in contact with external parts of the human body - epidermis, hair system, nails, lips, and external genital organs - or with teeth and the mucous membranes of the oral cavity, with a view exclusively or mainly to cleaning, perfuming, changing appearance, protecting, keeping in good condition, or correcting body odors.",
      "Critically, placement on the European market is not an authority pre-approval scheme; rather, the designated EU Responsible Person assumes direct legal liability ensuring every SKU possesses an up-to-date Product Information File (PIF), verified ISO 22716 Good Manufacturing Practices, a signed CPSR, compliant multilingual labels, and a pre-market CPNP submission before customs release.",
    ],
    keyHighlights: [
      {
        title: "EU Annex II to Annex VI Substance Screening",
        desc: "Every raw ingredient is screened against Annex II (Prohibited Substances), Annex III (Restricted Limits & Mandatory Warnings), Annex IV (Colorants), Annex V (Preservatives), and Annex VI (UV Filters).",
      },
      {
        title: "Article 4 Responsible Person Accountability",
        desc: "A legal or natural entity physically established within the EU must be named on every pack to guarantee compliance, store the PIF for 10 years after the last batch, and handle competent authority audits.",
      },
      {
        title: "Commission Regulation (EU) No 655/2013 Claims",
        desc: "Every marketing claim across packaging, websites, and influencer copy must comply with six strict common criteria: Legal Compliance, Truthfulness, Evidential Support, Honesty, Fairness, and Informed Decision-Making.",
      },
    ],
  },
  flowchart: {
    heading: "EU (EC) 1223/2009 Compliance Workflow from Formula to CPNP",
    subheading:
      "Inspect each milestone required before placing a cosmetic product onto EU retail shelves or e-commerce marketplaces.",
    stages: [
      {
        step: "01",
        title: "Borderline & Scope Check",
        shortDesc: "Verify Cosmetic vs Drug / Biocide",
        owner: "NKB EU Strategy Team",
        typicalTiming: "Days 1 - 3",
        detail:
          "Confirm your SKU remains within Article 2 cosmetic boundaries and does not cross into EU MDR medical devices, biocidal disinfectants, or national medicinal definitions.",
        deliverables: [
          "Borderline claims assessment",
          "Cosmetic function verification",
          "SKU grouping review",
        ],
      },
      {
        step: "02",
        title: "Quantitative Formula Audit",
        shortDesc: "Annex II-VI, IFRA & Allergens",
        owner: "Regulatory Chemists",
        typicalTiming: "1 Week",
        detail:
          "Screen the 100% quantitative formulation, fragrance IFRA 51st Amendment certificates, nanomaterial declarations, CMR bans, and expanded EU fragrance allergens.",
        deliverables: [
          "INCI & Annex restriction matrix",
          "Raw material SDS/TDS gap request",
          "Purity & trace limit review",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
        learnMoreLabel: "Learn more about Formula Review",
      },
      {
        step: "03",
        title: "Testing & GMP Verification",
        shortDesc: "PET, Stability & ISO 22716",
        owner: "Lab Coordination Team",
        typicalTiming: "4 - 12 Weeks",
        detail:
          "Verify mandatory ISO 11930 Preservative Efficacy (Challenge) tests, microbiological counts, stability/compatibility curves matching PAO, and ISO 22716 GMP documentation.",
        deliverables: [
          "Tailored test protocol scope",
          "Challenge & Stability validation",
          "Packaging migration & safety review",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
        learnMoreLabel: "Learn more about Laboratory Testing",
      },
      {
        step: "04",
        title: "CPSR Part A & Part B Sign-Off",
        shortDesc: "Toxicologist MoS & Exposure",
        owner: "Qualified EU Safety Assessor",
        typicalTiming: "1 - 2 Weeks",
        detail:
          "Our qualified toxicologist holding EU-recognized credentials calculates SED, NOAEL, and Margin of Safety (MoS >= 100) for every substance and signs CPSR Part B.",
        deliverables: [
          "Compiled CPSR Part A data dossier",
          "Signed CPSR Part B safety verdict",
          "Assessor CV & credentials archive",
        ],
        learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
        learnMoreLabel: "Learn more about CPSR & Safety Assessment",
      },
      {
        step: "05",
        title: "PIF Compilation",
        shortDesc: "Article 11 Dossier Assembly",
        owner: "Dossier Compliance Lead",
        typicalTiming: "3 - 5 Days",
        detail:
          "Assemble the legally auditable Product Information File containing product description, CPSR, manufacturing method + GMP statement, proof of claimed effects, and animal-testing declaration.",
        deliverables: [
          "Indexed electronic PIF structure",
          "Article 18 animal-testing non-use proof",
          "10-year retention governance setup",
        ],
        learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
        learnMoreLabel: "Learn more about Product Information File (PIF)",
      },
      {
        step: "06",
        title: "Article 19 Label & Claims Audit",
        shortDesc: "Artwork & National Languages",
        owner: "EU Labeling Specialists",
        typicalTiming: "4 - 7 Days",
        detail:
          "Audit primary and secondary artwork across destination member state languages, EU RP underlined address, PAO/hourglass icon, INCI sorting, and Reg 655/2013 claims.",
        deliverables: [
          "Line-by-line packaging markup",
          "EU 6-criteria claims sign-off",
          "Mandatory Annex III warning wording",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
        learnMoreLabel: "Learn more about Label & Claims Review",
      },
      {
        step: "07",
        title: "CPNP Notification & Vigilance",
        shortDesc: "Pre-market launch & SUE watch",
        owner: "EU Responsible Person",
        typicalTiming: "2 - 3 Days",
        detail:
          "Submit CPNP registration including frame formulation, nanomaterials (with 6-month advance notice where triggered), and label artwork, followed by ongoing SUE monitoring.",
        deliverables: [
          "Official EU CPNP Reference Number",
          "Nanomaterial CPNP module check",
          "Serious Undesirable Effect (SUE) SOP",
        ],
        learnMoreTo: "/industries/cosmetics/eu-responsible-person",
        learnMoreLabel: "Learn more about EU Responsible Person",
      },
    ],
  },
  decisionWidget: {
    heading: "EU Regulatory Complexity & Amendment Radar",
    description:
      "Select an EU compliance rule below to see how NKB Regovanta handles emerging restrictions and ongoing European Omnibus amendments.",
    cases: [
      {
        id: "eu-cpsr-split",
        label: "CPSR Part A vs Part B",
        tag: "Annex I Core Dossier",
        headline: "How Part A Safety Data Drives the Part B Assessor Verdict",
        explanation:
          "Annex I mandates a structured two-part Cosmetic Product Safety Report. Part A compiles raw objective evidence across 10 sections; Part B delivers an EU-qualified Safety Assessor's expert toxicological reasoning, Margin of Safety calculation, and mandatory label warnings.",
        actionItems: [
          "Part A Sec 1-4: Composition, physical/chemical stability, microbiology & impurities",
          "Part A Sec 5-10: Exposure calculations, substance toxicological profiles & SUE history",
          "Part B: Formal safety conclusion, scientific reasoning, warnings & assessor signature",
          "Mandatory update whenever formula, raw material supplier, or Annexes change",
        ],
      },
      {
        id: "eu-allergens",
        label: "Expanded Fragrance Allergens",
        tag: "Reg (EU) 2023/1545",
        headline: "Transition from 24 to Over 80 Declarable Allergens",
        explanation:
          "Regulation (EU) 2023/1545 dramatically expanded Annex III fragrance allergens requiring individual on-pack INCI disclosure whenever concentrations exceed 0.001% in leave-on products or 0.01% in rinse-off products (with phased deadlines through July 2026 for new products and July 2028 for existing products).",
        actionItems: [
          "Collect updated IFRA & allergen breakdowns covering all new essential oils & isolates",
          "Recalculate exact leave-on (0.001%) vs rinse-off (0.01%) thresholds across blends",
          "Update outer carton INCI blocks ahead of 2026/2028 enforcement milestones",
          "Revise CPNP notification metadata and PIF allergen appendices cleanly",
        ],
      },
      {
        id: "eu-cmr-omnibus",
        label: "CMR Omnibus & Retinol Caps",
        tag: "Active Monitoring",
        headline: "Staying Ahead of Annual EU Omnibus Ingredient Bans & Vitamin A Limits",
        explanation:
          "Under Article 15, substances newly classified as Carcinogenic, Mutagenic, or Reprotoxic (CMR) are routinely prohibited via annual Omnibus Regulations, alongside stricter caps on Vitamin A (Retinol/Retinyl Acetate/Retinyl Palmitate), Alpha-Arbutin, Kojic Acid, and D4/D5 silicones.",
        actionItems: [
          "Screen formulas against Omnibus VII / active CMR classification updates",
          "Verify Retinol equivalents <= 0.05% (body lotion) / <= 0.3% (other leave/rinse-off)",
          "Update mandatory 'Contains Vitamin A. Consider your daily intake before use.' warning",
          "Audit Cyclopentasiloxane (D5) & Cyclotetrasiloxane (D4) silicone restrictions",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "eu-rp",
      eyebrow: "Article 4 & Article 5",
      title: "Why Appointing an Independent EU Responsible Person Protects Your Brand",
      paragraphs: [
        "Every cosmetic placed on the EU single market must designate a legal or natural Responsible Person physically established within an EU member state. This entity's name and EU address must appear prominently on every unit of packaging and is directly accountable to national market surveillance authorities (such as DGCCRF in France, BVL in Germany, or NVWA in the Netherlands).",
        "Brands often hand RP status to a commercial importer or distributor out of convenience. Doing so forces your supplier or factory to disclose sensitive proprietary formula percentages to a trading partner, locks your CPNP notifications under their account, and risks losing EU market continuity if you switch or add distributors.",
      ],
      bullets: [
        "Maintain complete confidentiality of supplier formulas and raw material pricing",
        "Appoint multiple regional EU distributors freely under one neutral EU RP anchor",
        "Receive expert authority query defense and rapid inspection readiness support",
      ],
      callout: {
        title: "P.O. Box Rule",
        text: "Under EU guidelines, the Responsible Person address on labels cannot be a virtual P.O. Box alone; it must represent a real, reachable establishment where the PIF can be audited within 72 hours.",
      },
      learnMoreTo: "/industries/cosmetics/eu-responsible-person",
      learnMoreLabel: "Learn more about EU Responsible Person",
    },
    {
      id: "eu-pif-cpsr",
      eyebrow: "Article 10 & Article 11",
      title: "Inside the EU Product Information File (PIF) & Animal Testing Ban",
      paragraphs: [
        "The PIF is the living regulatory dossier maintained by your EU Responsible Person for 10 years following the last batch placed on the market. It must remain written in a language easily understood by the competent authorities of the member state where the PIF is held.",
        "Equally critical is Article 18: the EU enforces strict marketing and testing bans prohibiting finished cosmetics and cosmetic ingredients tested on animals to meet EU Regulation requirements. Full documentary declarations across the ingredient supply chain are audited inside every PIF.",
      ],
      bullets: [
        "Detailed product description matching CPNP reference code clearly",
        "Complete Cosmetic Product Safety Report (Part A + signed Part B)",
        "Manufacturing method outline + formal ISO 22716 GMP compliance statement",
        "Scientific proof of claimed cosmetic effects & non-animal testing documentation",
      ],
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more about PIF & CPNP",
    },
    {
      id: "eu-cpnp",
      eyebrow: "Article 13, Article 16 & REACH",
      title: "Pre-Market CPNP Notification, Nanomaterials & Transversal EU Acts",
      paragraphs: [
        "Before a single unit enters commerce in the European Union, the Responsible Person submits an electronic notification to the European Commission's Cosmetic Products Notification Portal (CPNP). Notice that CPNP filing is mandatory notification - not government pre-approval.",
        "Beyond Articles 14-18 (prohibited/restricted lists, CMR substances, Article 16 six-month nanomaterial notifications, and trace impurities), cosmetics sold in Europe must also satisfy transversal EU legislation including REACH (EC No 1907/2006), Fluorinated Greenhouse Gases (EU No 517/2014), and Ozone Layer (EC No 1005/2009) rules.",
      ],
      bullets: [
        "Exact category, physical presentation, and EU RP contact details",
        "Frame formulation or exact concentration declaration for Poison Control Centres",
        "Original label text and high-resolution container/outer-box artwork photographs",
        "Six-month advance Article 16 nanomaterial filing & REACH check",
      ],
      learnMoreTo: "/industries/cosmetics/reach-for-cosmetics",
      learnMoreLabel: "Learn more about REACH for Cosmetics",
    },
    {
      id: "eu-packaging-languages",
      eyebrow: "Article 19 & Green Claims",
      title: "National Language Requirements & Environmental Packaging Rules",
      paragraphs: [
        "While EC 1223/2009 harmonizes formula safety across all 27 countries, Article 19(5) leaves mandatory label language rules to each destination member state. Product function, nominal weight/volume, warnings, and instructions for use must be printed in the official language(s) of every country where the SKU is sold.",
        "In addition, European destinations enforce national environmental sorting and packaging compliance - such as France's Triman sorting logo & Info-Tri rules, Italy's CONAI environmental material coding (D.Lgs. 116/2020), and German VerpackG packaging laws.",
      ],
      bullets: [
        "Multilingual label verification for France, Germany, Italy, Spain, Benelux & Nordics",
        "Standardized EU PAO open-jar, hourglass, and refer-to-leaflet symbols",
        "France Triman / Italy environmental disposal coding alignment alongside INCI blocks",
      ],
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more about Label & Claims Review",
    },
  ],
  serviceCards: [
    {
      title: "EU Formula Review & Annex Check",
      desc: "Line-by-line toxicological and regulatory screening of your 100% quantitative formulation against Annexes II-VI, IFRA 51st Amendment, CMR bans, and nanomaterials.",
      deliverable: "Signed EU Formula Compliance Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "CPSR Part A & Part B Sign-Off",
      desc: "Complete toxicological profiles, SED & Margin of Safety calculations, and legally signed Cosmetic Product Safety Reports prepared by qualified assessors.",
      deliverable: "Audit-Ready CPSR Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Product Information File (PIF)",
      desc: "End-to-end compilation, indexing, and lifecycle maintenance of Article 11 PIF dossiers incorporating GMP statements, claims proofs, and testing reports.",
      deliverable: "10-Year Governed Electronic PIF",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "EU Responsible Person (RP)",
      desc: "Independent EU legal accountability handling authority inspections, PIF custody, distributor coordination, and Article 23 Serious Undesirable Effect reporting.",
      deliverable: "Official EU RP Mandate & Address",
      learnMoreTo: "/industries/cosmetics/eu-responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "CPNP Portal Notifications",
      desc: "Pre-market notification filings across the EU Commission CPNP system including frame formulations, artwork uploads, and Article 16 nanomaterial checks.",
      deliverable: "CPNP Confirmation & Notification ID",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Multilingual Artwork & 655/2013 Claims",
      desc: "Thorough packaging and web copy reviews verifying INCI order, allergen thresholds, Article 19 symbols, and EU 6-criteria marketing claims substantiation.",
      deliverable: "Annotated Print-Ready Artwork Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Is CPNP notification a product approval or a registration license?",
      a: "Neither - CPNP is a mandatory centralized pre-market notification database used by Poison Control Centres and national market surveillance authorities. Legal compliance depends entirely on holding a valid PIF, signed CPSR, compliant labelling, and an active EU Responsible Person before shipping.",
    },
    {
      q: "Can one EU CPNP notification cover all 27 EU member states?",
      a: "Yes. A single CPNP notification covers all 27 EU nations plus Norway, Iceland, and Liechtenstein. However, your product packaging must carry mandatory consumer text (function, precautions, nominal content) in the official language(s) of each specific country where you sell.",
    },
    {
      q: "Does an EU CPSR work for Great Britain (UK) post-Brexit?",
      a: "While the scientific toxicology overlaps closely, Great Britain requires a UK-established Responsible Person, an SCPN notification (separate from CPNP), and compliance with UK Cosmetics Regulation amendments. Northern Ireland still follows EU Regulation 1223/2009.",
    },
    {
      q: "How long does EU cosmetic compliance take from formula review to CPNP filing?",
      a: "If stability and ISO 11930 preservative challenge testing are already available, full formula review, CPSR sign-off, label audit, and CPNP submission typically complete within 2 to 4 weeks. If laboratory challenge and stability studies are required first, allow 6 to 14 weeks.",
    },
  ],
  relatedMarkets: [
    { code: "gb", name: "United Kingdom", tagline: "UK RP, SCPN & Post-Brexit Compliance", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act, FDA Listing & Labels", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "mocra", name: "MoCRA Compliance (US)", tagline: "FEI, SPL & Safety Substantiation", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
    { code: "in", name: "India", tagline: "CDSCO COS-1/2 Import Registration", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Launch Safely Across All 27 EU Markets Under EC 1223/2009",
  ctaSubtitle:
    "Partner with NKB Regovanta for independent EU Responsible Person coverage, signed CPSRs, PIF governance, and seamless CPNP notifications.",
};

function EUCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "EU Cosmetics Regulation (EC) 1223/2009 Compliance Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/eu-cosmetics-regulatory-compliance",
              areaServed: "European Union",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "European Union", item: "https://www.nkbregovanta.com/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={euData} />
    </>
  );
}
