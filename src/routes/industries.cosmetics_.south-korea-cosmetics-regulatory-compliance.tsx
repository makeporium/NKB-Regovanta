import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/south-korea-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "South Korea Cosmetics Regulation (MFDS) | NKB Regovanta" },
      {
        name: "description",
        content:
          "South Korea MFDS cosmetic compliance consulting: General vs Functional Cosmetics approvals, Responsible Cosmetic Seller, KPTA EDI & Hangul label checks.",
      },
      { property: "og:title", content: "South Korea Cosmetics Regulation (MFDS) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "South Korea MFDS cosmetic compliance consulting: General vs Functional Cosmetics approvals, Responsible Cosmetic Seller, KPTA EDI & Hangul label checks.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/south-korea-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "South Korea Cosmetics Regulation (MFDS) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "South Korea MFDS cosmetic compliance consulting: General vs Functional Cosmetics approvals, Responsible Cosmetic Seller, KPTA EDI & Hangul label checks.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/south-korea-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: SouthKoreaCosmeticsPage,
});

const koreaData: CosmeticPageData = {
  heroVariant: "statutory-grid",
  flagCode: "kr",
  regionLabel: "South Korea",
  h1: "South Korea Cosmetics Regulatory Services (MFDS & KPTA)",
  subtitle: "Cosmetics Act, General vs Functional Cosmetics Approval, KPTA Standard Customs EDI, ICID & Hangul Labelling",
  heroSummary:
    "Administered by the Ministry of Food and Drug Safety (MFDS) under Korea's Cosmetics Act and enforced at borders through the Korea Pharmaceutical Traders Association (KPTA), South Korea operates a well-defined dual system separating General Cosmetics from Functional Cosmetics (SPF sunscreens, whitening, anti-wrinkle, acne body washes, and hair-loss products). Import clearance demands ingredient checking against Korean Safety Standards, KPTA EDI customs permits, and compliant Hangul primary/secondary artwork.",
  heroVisual: {
    placeholderId: "cosmetics-korea-hero",
    title: "South Korea MFDS Functional Cosmetics & KPTA Customs",
    suggestedVisual:
      "Placeholder for South Korea beauty compliance visual: clinical serum packaging with Hangul label alongside MFDS Functional dossier overview",
  },
  snapshotStats: [
    { label: "Regulatory Authorities", value: "MFDS & KPTA (Import Portal)" },
    { label: "Governing Legislation", value: "Korean Cosmetics Act" },
    { label: "Key Classification", value: "General vs Functional Cosmetics" },
    { label: "Local Entity Requirement", value: "Responsible Cosmetic Seller (RCS)" },
  ],
  frameworkOverview: {
    heading: "Core Framework of South Korea's Cosmetics Act & MFDS Governance",
    paragraphs: [
      "Korea regulates cosmetic formulation safety through a Negative List of prohibited substances paired with positive restriction schedules covering preservatives, UV filters, colorants, and functional actives. Under the Korean Cosmetics Act, products fall into either General Cosmetics (no pre-market registration required, entering via Responsible Seller import notification + KPTA border customs EDI) or Functional Cosmetics (requiring prior MFDS functional notification or dossier approval before sale).",
      "South Korea uniquely assigns products such as sunscreens, skin brightening/whitening serums, anti-wrinkle formulas, anti-acne cleansers, atopic moisture barrier products, and hair-loss shampoos to the dedicated Functional Cosmetics scope. Where active ingredients and specs match pre-vetted MFDS Monograph Standards, notification takes just days; non-monograph concentrations or novel functional actives require full clinical efficacy and specification review.",
      "Additionally, every overseas ingredient must carry a standardized Korean INCI translation registered with the Korea Cosmetic Association (KCA / ICID), and commercial shipments pass pre-import testing by designated Korean testing labs alongside KPTA Electronic Data Interchange (EDI) clearance.",
    ],
    keyHighlights: [
      {
        title: "Functional Cosmetics Notification vs MFDS Dossier Review",
        desc: "Niacinamide brightening, adenosine anti-wrinkle, or standard UV filters matched to MFDS published functional notices unlock fast monograph notification; custom actives undergo full MFDS technical examination.",
      },
      {
        title: "KPTA Standard Import Customs & Batch Lot Lab Checks",
        desc: "Before retail release in Korea, registered Responsible Sellers obtain KPTA customs confirmation and complete domestic laboratory checks (covering microbial count, heavy metals, methanol, and dioxane where relevant).",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage South Korea MFDS & KPTA Compliance Roadmap",
    subheading: "Select each stage to follow Korean formula vetting, KCA ingredient mapping, Functional dossier work, and KPTA customs.",
    stages: [
      {
        step: "01",
        title: "MFDS Formula & Functional Audit",
        shortDesc: "Verify negative/positive lists & isolate Functional actives",
        detail:
          "Audit exact INCI formulation percentages against MFDS Safety Standards, BSE/TSE origin declarations (especially animal-derived extracts/tallow), prohibited dyes, and Functional cosmetic triggers.",
        deliverables: ["MFDS Formula Safety Screen", "General vs Functional Verdict"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "KCA Standardized Korean INCI Check",
        shortDesc: "Confirm every ingredient exists in Korea Cosmetic Ingredient Dictionary",
        detail:
          "Verify official Korean Hangul INCI spellings via the Korea Cosmetic Association (KCA); unmapped ingredients undergo Ingredient Standardization Application prior to KPTA import filing.",
        deliverables: ["Korean INCI Mapping Table", "KCA Name Request (If Needed)"],
        owner: "NKB + Local Partner",
        typicalTiming: "Weeks 2-4",
      },
      {
        step: "03",
        title: "Functional Cosmetics Dossier / Notification",
        shortDesc: "File Monograph Notification or full MFDS Functional Review",
        detail:
          "For SPF, whitening, or anti-wrinkle products, prepare specification test methods, stability data, and clinical UV/efficacy files for MFDS Functional Cosmetics approval.",
        deliverables: ["MFDS Functional Filing / Certificate", "Test Method Specs"],
        owner: "Korean RCS + NKB",
        typicalTiming: "Weeks 3-10",
      },
      {
        step: "04",
        title: "Responsible Seller & BSE/COA Pack",
        shortDesc: "Prepare Manufacturer Certificate, ISO GMP & BSE-free statements",
        detail:
          "Assemble Manufacturing & Free Sale certificates, signed quantitative formula certificates, BSE/TSE statements, and specification sheets required by Korea's Responsible Cosmetic Seller (RCS).",
        deliverables: ["Importer Qualification Pack", "Signed BSE/Formula Declarations"],
        owner: "Brand + Manufacturer",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "05",
        title: "Hangul Artwork & Claims Scrubbing",
        shortDesc: "Remove medical words & verify Hangul primary/secondary compliance",
        detail:
          "Design compliant Hangul cartons and container labels listing Responsible Seller contact, full Korean INCI descending list, allergen tags, batch, and Functional mark where approved.",
        deliverables: ["Approved Hangul Over-Label / Art", "Cosmetic Advertising Check"],
        owner: "NKB Labeling Desk",
        typicalTiming: "Weeks 5-7",
      },
      {
        step: "06",
        title: "KPTA Standard Import EDI Filing",
        shortDesc: "Submit Electronic Import Report ahead of Korean Customs arrival",
        detail:
          "The Korean RCS submits product composition, origin certs, and prior Functional approval codes onto the KPTA EDI portal to obtain customs clearance permission.",
        deliverables: ["KPTA EDI Clearance Permit", "Customs Entry Release"],
        owner: "Korean RCS / Broker",
        typicalTiming: "Weeks 7-9",
      },
      {
        step: "07",
        title: "Batch Quality Testing & Retail Release",
        shortDesc: "Pass domestic MFDS lab testing & adhere Hangul stickers cleanly",
        detail:
          "Newly imported lots undergo prescribed quality assurance testing in Korea, receive compliant Hangul secondary labels, and enter Olive Young / retail channels cleanly.",
        deliverables: ["Batch QC Pass Report", "Market Release Verification"],
        owner: "Korean Lab + RCS",
        typicalTiming: "Each First Lot",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive South Korea Category & Functional Decision Matrix",
    description: "Check how formulation goals and claims impact MFDS Functional approval timelines and KPTA testing.",
    cases: [
      {
        id: "general",
        label: "General Cosmetic",
        tag: "No Pre-Market Approval (KPTA EDI Only)",
        headline: "Everyday Hydration, Color Makeup, Cleansers & Standard Fragrances",
        explanation:
          "General Cosmetics bypass MFDS pre-approval and clear through Korean Responsible Seller KPTA EDI import notification plus batch quality testing, provided claims avoid functional keywords like 'brightening' or 'anti-wrinkle'.",
        actionItems: [
          "Scrub subtle Korean-trigger words like 'whitening', 'wrinkle reduction', or 'acne care'",
          "Verify Korean INCI registration for every complex/extract",
          "Complete KPTA EDI customs declaration & batch QC testing on arrival",
        ],
      },
      {
        id: "monograph",
        label: "Functional Monograph Cosmetic",
        tag: "Fast MFDS Notification (~1-2 Weeks)",
        headline: "Niacinamide Whitening, Adenosine Anti-Wrinkle & Standard UV Sunscreens",
        explanation:
          "When your formula utilizes MFDS-recognized functional actives strictly inside published concentration windows (for example 2%-5% Niacinamide or 0.04% Adenosine) with matching pH/stability specs, filing follows rapid Monograph Notification.",
        actionItems: [
          "Maintain active percentage strictly within MFDS monograph tolerances",
          "Verify quantitative analytical assay method matches Korean Pharmacopoeia/MFDS guidelines",
          "Declare 'Functional Cosmetic (Whitening/Anti-Wrinkle)' verbatim in Hangul artwork",
        ],
      },
      {
        id: "custom-func",
        label: "Non-Monograph Functional / SPF",
        tag: "Full MFDS Dossier Review (60+ Business Days)",
        headline: "SPF/PA Sunscreens, Novel Brightening Actives & Hair-Loss Care",
        explanation:
          "Sunscreens requiring human in-vivo SPF/UVA-PF clinical validation (even with listed UV filters) or unique functional ingredients outside standard monographs undergo formal MFDS dossier review and human clinical proof checking.",
        actionItems: [
          "Commission ISO 24444 / 24442 clinical sunscreen efficacy documentation",
          "Submit impurity specs, analytical methods, and accelerated/real-time stability",
          "Secure formal MFDS Functional Certificate prior to printing packaging or importing",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "kr-customs-allergens",
      eyebrow: "Import & Labeling",
      title: "KPTA Requirements, Fragrance Allergens & Hangul Artwork Precision",
      paragraphs: [
        "Korean labeling regulation aligns closely with strict consumer disclosure: fragrances containing any of Korea's designated 25 declarable fragrance allergens above threshold (0.01% rinse-off / 0.001% leave-on) must list those exact Korean allergen names inside the Hangul ingredient deck rather than hiding under generic 'Fragrance'.",
        "Moreover, Korean Customs and KPTA actively audit animal-origin raw materials (such as collagen, beeswax derivatives, lanolin, or bovine peptides) requiring clear BSE/TSE non-infectivity Origin Certificates issued by raw-material vendors prior to customs clearance.",
      ],
      bullets: [
        "Mandatory Hangul disclosure of 25 Korean Fragrance Allergens above statutory thresholds",
        "Primary container vs outer box mandatory fields (small-volume exemption < 10/50 mL rules)",
        "Prohibition of medical claims on social media, Olive Young banners & QR inserts",
      ],
    },
    {
      id: "kr-safety-upcoming",
      eyebrow: "Modernization Roadmap",
      title: "Upcoming Korean Cosmetic Safety Assessment Transition",
      paragraphs: [
        "MFDS has published a phased roadmap aligning Korea toward formal Safety Assessment dossier archiving (modeled similarly to EU/Asian PIF principles across larger brands first, scaling gradually to smaller manufacturers), making toxicological Margin of Safety readiness increasingly valuable during Korean expansion.",
      ],
      bullets: [
        "Future-ready safety file preparation harmonized with EU CPSR & ASEAN PIF datasets",
        "Phased testing readiness covering preservative efficacy & microbiology",
        "Clean label accuracy for 'Dermatologically Tested', 'Hypoallergenic' & 'Vegan' claims",
      ],
      callout: {
        title: "Watch Out for 'Hidden' Functional Words in Korea",
        text: "Even a trace moisturizer marketed with phrases translating to 'skin elasticity restoration against aging lines' or 'dark spot lightening' triggers MFDS Functional Cosmetic enforcement unless backed by valid Functional registration.",
      },
    },
  ],
  serviceCards: [
    {
      title: "MFDS Formula & BSE Audit",
      desc: "Complete review of ingredient caps, banned materials, functional triggers, and animal-origin BSE declarations.",
      deliverable: "South Korea Formula Review Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "KCA Korean INCI Registration",
      desc: "Standardized Hangul INCI mapping and application guidance for unlisted botanical or polymer compounds.",
      deliverable: "KCA Standardized INCI Schedule",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Functional Cosmetics Dossier",
      desc: "Preparation support for SPF/PA sunscreens, whitening, anti-wrinkle, and anti-hair-loss MFDS filings.",
      deliverable: "MFDS Functional Dossier Pack",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Korean Fragrance Allergen Check",
      desc: "Calculation of Korea's 25 declarable fragrance allergens from IFRA/SDS disclosures across leave-on/rinse-off SKUs.",
      deliverable: "Hangul Allergen Disclosure Table",
    },
    {
      title: "KPTA EDI & Free Sales Certificate",
      desc: "Preparation of quantitative formula certificates, legalized FSCs, and COA templates for KPTA release.",
      deliverable: "KPTA Import Submission Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Hangul Label & Claims Scrub",
      desc: "Inspection of primary/outer Hangul labels, expiration formatting, and Olive Young / digital claim wording.",
      deliverable: "Annotated Hangul Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Korean Product Name",
      rule: "Clear Hangul product identity matching KPTA import declaration and Functional filing (if applicable).",
      check: "Ensure translated product titles do not imply therapeutic cure or anti-inflammation.",
    },
    {
      pin: "02",
      zone: "Functional Cosmetic Statement",
      rule: "Mandatory statement declaring certified functional category (e.g., UV Protection SPF/PA, Brightening, Anti-Wrinkle) ONLY when approved.",
      check: "General cosmetics must never imply SPF/whitening/wrinkle benefits without MFDS clearance.",
    },
    {
      pin: "03",
      zone: "Full Hangul INCI + Allergens",
      rule: "All ingredients > 1% listed in descending Hangul weight order, <= 1% flexible, plus 25 declarable allergens above cutoffs.",
      check: "Every compound requires verified KCA Standardized Korean Ingredient translation.",
    },
    {
      pin: "04",
      zone: "Responsible Seller & Origin Maker",
      rule: "Must state Korean Responsible Cosmetic Seller (RCS) company name, address, phone, plus foreign Manufacturer name/country.",
      check: "Include dedicated Korean consumer redress & contact notice under Consumer Act rules.",
    },
    {
      pin: "05",
      zone: "Volume / Weight (Metric)",
      rule: "Declared in metric grams or milliliters conforming to Korean unit notation.",
      check: "Consistent across outer secondary carton, primary label, and KPTA EDI records.",
    },
    {
      pin: "06",
      zone: "Expiration / PAO Date",
      rule: "Displays Expiry Date (or Manufacturing Date + PAO period after opening) clearly in Korean YYYY.MM.DD order.",
      check: "Must align directly with accelerated stability validation inside brand archives.",
    },
    {
      pin: "07",
      zone: "Standard Hangul Precautions",
      rule: "Mandatory Korean precautions covering dermatology redness discontinue notice, open wounds, storage, and infant safety.",
      check: "Verify aerosol, eye-area, or high-AHA category warnings match MFDS statutory wordings.",
    },
  ],
  faqs: [
    {
      q: "Can a general skincare brand claim 'Anti-Wrinkle' or 'Whitening' in Korea without MFDS approval?",
      a: "No. In South Korea, 'Whitening/Brightening' and 'Anti-Wrinkle' are legally protected Functional Cosmetics categories regulated under MFDS. Using those words without an approved Functional Cosmetic certificate violates the Cosmetics Act.",
    },
    {
      q: "Is an animal test required to sell cosmetics in South Korea?",
      a: "South Korea strictly prohibits marketing cosmetics tested on animals (subject to narrow legislative exceptions for unavailable alternative tests) - making Korea aligned with cruelty-free cosmetic manufacturing.",
    },
    {
      q: "Do small samples or mini sizes follow the same Hangul labeling requirements?",
      a: "Small containers <= 10 mL/g or <= 50 mL/g benefit from condensed container exemptions (requiring at least Product Name, Responsible Seller, Price, Batch/Expiry) provided complete Hangul INCI and warnings appear on the outer carton, QR/website, or store display.",
    },
    {
      q: "How long does first-shipment KPTA import and lab QC take?",
      a: "Once formulas pass KCA/MFDS review and Functional approval (if needed), KPTA EDI processing and initial domestic Korean batch QC testing typically add 2 to 3 weeks at customs release.",
    },
  ],
  relatedMarkets: [
    { code: "jp", name: "Japan", tagline: "PMD Act, MAH & Quasi-Drugs", to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance" },
    { code: "cn", name: "China", tagline: "CSAR, NMPA & IECIC Screening", to: "/industries/cosmetics/china-cosmetics-regulatory-compliance" },
    { code: "tw", name: "Taiwan", tagline: "TFDA Portal & Phased PIF", to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & MoCRA Readiness", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Simplify South Korea MFDS & KPTA Cosmetic Clearance",
  ctaSubtitle:
    "Avoid KPTA customs holds, functional-claim violations, and KCA naming blocks with structured Korean compliance prep.",
};

function SouthKoreaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "South Korea Cosmetics Regulatory Compliance & MFDS KPTA Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/south-korea-cosmetics-regulatory-compliance",
              areaServed: "South Korea",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "South Korea", item: "https://www.nkbregovanta.com/industries/cosmetics/south-korea-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={koreaData} />
    </>
  );
}
