import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/japan-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Japan Cosmetics Regulation & MAH Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "Japan cosmetics & quasi-drug compliance under PMD Act: MHLW positive/negative ingredient checks, JCIA Japanese INCI mapping & MAH registration support.",
      },
      { property: "og:title", content: "Japan Cosmetics Regulation & MAH Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Japan cosmetics & quasi-drug compliance under PMD Act: MHLW positive/negative ingredient checks, JCIA Japanese INCI mapping & MAH registration support.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/japan-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Japan Cosmetics Regulation & MAH Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Japan cosmetics & quasi-drug compliance under PMD Act: MHLW positive/negative ingredient checks, JCIA Japanese INCI mapping & MAH registration support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/japan-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: JapanCosmeticsPage,
});

const japanData: CosmeticPageData = {
  heroVariant: "visual-left",
  flagCode: "jp",
  regionLabel: "Japan",
  h1: "Japan Cosmetics & Quasi-Drug Regulatory Compliance",
  subtitle: "Standards for Cosmetics Positive/Negative Lists, Quasi-Drugs vs Cosmetics, Local MAH Mandate & Japanese Labels",
  heroSummary:
    "Regulated under Japan's Pharmaceutical and Medical Device Act (PMD Act) enforced by the Ministry of Health, Labour and Welfare (MHLW) and PMDA, the Japanese beauty market draws a sharp legal line between standard Cosmetics and functional Quasi-Drugs (Medicated Cosmetics). Importing into Japan demands strict Positive/Negative ingredient audits, an accredited Japanese Marketing Authorization Holder (MAH), customs-cleared sample analysis, and exact Japanese-script INCI labels.",
  heroVisual: {
    placeholderId: "cosmetics-japan-hero",
    title: "Japan MHLW Standards & Japanese Kana/Kanji Labels",
    suggestedVisual:
      "Placeholder for Japan cosmetics compliance visual: refined skincare bottle bearing vertical Japanese statutory text next to MHLW formula review",
  },
  snapshotStats: [
    { label: "Regulatory Authorities", value: "MHLW & PMDA / Prefectures" },
    { label: "Governing Law", value: "PMD Act (Yakki-ho)" },
    { label: "Local Licence Mandate", value: "Japanese Cosmetic MAH / PSL" },
    { label: "Product Categories", value: "Cosmetics vs Quasi-Drugs (Iyaku-bugaihin)" },
  ],
  frameworkOverview: {
    heading: "Understanding Japan's Cosmetics vs Quasi-Drug Architecture",
    paragraphs: [
      "Under Article 2 of Japan's PMD Act, personal care items divide cleanly into Standard Cosmetics (Keshohin) and Quasi-Drugs (Iyaku-bugaihin / Medicated Cosmetics). Cosmetics exhibit mild localized action and must comply with the MHLW Standards for Cosmetics (2001 Notice No. 331) using negative-list exclusions and strict positive lists for preservatives, UV filters, and tar colorants.",
      "Conversely, products claiming medicinal-style benefits - including true skin whitening/melanin inhibition, anti-acne active claims, medicated anti-dandruff treatment, antiperspirants, or hair-growth stimulation - fall under Quasi-Drugs. Unlike Standard Cosmetics (which clear via notification by a licensed MAH), Quasi-Drugs undergo full pre-market PMDA technical review and ministerial approval lasting 6 to 12+ months.",
      "Regardless of track, foreign manufacturers cannot import directly: every product placed into commercial distribution in Japan requires an entity holding a Japanese Cosmetic Marketing Authorization Holder (MAH) license alongside a Cosmetic Manufacturing License for packaging, storage, and customs release.",
    ],
    keyHighlights: [
      {
        title: "Strict MHLW Positive Lists for UV Filters, Preservatives & Tar Colors",
        desc: "Japan's positive lists for preservatives (Annex 3) and UV filters (Annex 4) differ notably from EU Annex V/VI and US FDA monographs - commonly requiring reformulation or precise cap checks for phenoxyethanol, salicylates, and color lakes.",
      },
      {
        title: "56 Permitted Cosmetic Efficacy Claims (MHLW Standard Scope)",
        desc: "MHLW restricts marketing copy for Standard Cosmetics strictly to 56 defined allowable cosmetic claims; stepping outside them converts an innocent lotion into an unapproved Quasi-Drug or Drug.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Japan PMD Act Import & Market Clearance Workflow",
    subheading: "Select any step to see how formula testing, Japanese ingredient naming, MAH import notifications, and customs release interlock.",
    stages: [
      {
        step: "01",
        title: "Cosmetic vs Quasi-Drug & MHLW Formula Audit",
        shortDesc: "Check Negative list, Positive Preservative/UV/Color lists & claims",
        detail:
          "Compare full quantitative composition against MHLW Standards for Cosmetics: banned substances, restricted concentration caps, approved preservatives/UV filters, Japanese Standards of Quasi-Drug Ingredients (JSQI), and MHLW allowable claims.",
        deliverables: ["MHLW Ingredient Screening", "56-Claims Compatibility Check"],
        owner: "NKB Japan Desk",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "Japanese INCI Mapping (JCIA Standards)",
        shortDesc: "Translate international INCI names into official JCIA Japanese script",
        detail:
          "Every ingredient is mapped to official Japan Cosmetic Industry Association (JCIA) Japanese names; unmapped botanicals or novel polymers require formal JCIA Japanese nomenclature registration before labelling.",
        deliverables: ["JCIA Japanese Ingredient Schedule", "New Name Registration Guide"],
        owner: "NKB Labeling Team",
        typicalTiming: "Weeks 2-4",
      },
      {
        step: "03",
        title: "Licensed MAH & Importer Appointment",
        shortDesc: "Assign Japanese Marketing Authorization Holder & Storage Site",
        detail:
          "Designate a licensed Japanese Cosmetic MAH (with PSL / GQP / GVP quality officers) and bonded Domestic Manufacturing Site for secondary inspection and Japanese stickering.",
        deliverables: ["MAH Supply Quality Agreement", "Foreign Manufacturer Notification"],
        owner: "Brand + Japanese MAH",
        typicalTiming: "Weeks 3-5",
      },
      {
        step: "04",
        title: "Sample Verification & Customs Trial Test",
        shortDesc: "Confirm batch composition, heavy metals & preservative checks",
        detail:
          "MAH conducts documentary and sample inspection (frequently confirming prohibited preservative levels such as formaldehydes, methanol, or banned UV filters) to sign off import fitness.",
        deliverables: ["Import Fitness Lab Certificate", "Foreign Origin Manufacturer Filing"],
        owner: "MAH QC Lab + Brand",
        typicalTiming: "Weeks 4-7",
      },
      {
        step: "05",
        title: "Prefectural Cosmetic Notification",
        shortDesc: "MAH files Cosmetic Marketing Notification & Foreign Manufacturer record",
        detail:
          "For Standard Cosmetics, the Japanese MAH submits the Cosmetic Manufacturing & Marketing Notification to its local Prefectural Government along with Foreign Manufacturer information.",
        deliverables: ["Stamped Prefectural Notification", "Customs Clearance Permit Code"],
        owner: "Japanese MAH",
        typicalTiming: "Weeks 6-8",
      },
      {
        step: "06",
        title: "Japanese Artwork & Secondary Stickering",
        shortDesc: "Apply mandatory Japanese label (brand name, MAH, JCIA INCI, batch)",
        detail:
          "Authorized Japanese Manufacturing-licensed warehouses inspect cartons, attach statutory Japanese over-labels (using official JCIA ingredient listing order), and document lot release.",
        deliverables: ["Verified Japanese Over-Label", "GQP Market Release Sign-Off"],
        owner: "Licensed Pack Site",
        typicalTiming: "Weeks 8-10",
      },
      {
        step: "07",
        title: "GQP/GVP Post-Market Vigilance",
        shortDesc: "Maintain complaint logs, adverse reaction records & customs audits",
        detail:
          "Japanese MAH executes GVP safety monitoring and GQP batch records throughout commercial distribution, coordinating label updates whenever MHLW revises cosmetic notices.",
        deliverables: ["GQP/GVP Compliance Records", "Formula Change Filings"],
        owner: "Japanese MAH + Brand",
        typicalTiming: "Ongoing",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Japan Regulatory Route & Boundary Selector",
    description: "Choose a scenario to examine how MHLW distinguishes Standard Cosmetics, Quasi-Drugs, and JCIA ingredient registrations.",
    cases: [
      {
        id: "cosmetic",
        label: "Standard Cosmetic (Keshohin)",
        tag: "Notification Pathway (~2-3 Months)",
        headline: "Cleansers, Moisturizers, Makeup, Fragrances & Daily Sunscreens",
        explanation:
          "Provided every raw material obeys MHLW Positive/Negative Standards and claims stay inside the 56 permitted phrases, Standard Cosmetics avoid PMDA clinical pre-approval and launch after Prefectural MAH notification.",
        actionItems: [
          "Audit preservatives & UV filters strictly against MHLW Positive Lists",
          "Confirm non-therapeutic skincare wording (e.g., 'moisturizes' instead of 'cures acne')",
          "File Prefectural Marketing Notification + Foreign Manufacturer record via MAH",
        ],
      },
      {
        id: "quasidrug",
        label: "Quasi-Drug (Iyaku-bugaihin)",
        tag: "PMDA Pre-Market Approval (8-12+ Mo)",
        headline: "Active Skin Brightening, Acne Prevention, Deodorants & Hair Growth",
        explanation:
          "Quasi-Drugs carry active ingredients approved at specified percentages by MHLW to deliver targeted biological benefits (such as tranexamic acid whitening or salicylic acid anti-acne). Each SKU receives product-by-product PMDA dossier evaluation.",
        actionItems: [
          "Verify whether actives appear in pre-approved Quasi-Drug monographs or require full dossier",
          "Prepare Master Formula, stability data, and manufacturing specifications in Japanese",
          "Factor 8-12 months PMDA review and strictly adhere to approved Quasi-Drug label text",
        ],
      },
      {
        id: "jcia",
        label: "New JCIA Japanese INCI Name",
        tag: "Ingredient Naming Requirement",
        headline: "Launching Formulas Containing New Proprietary Complexes or Extracts",
        explanation:
          "An ingredient holding a valid US/EU PCPC INCI name cannot automatically appear on a Japanese carton unless its official Japanese translation is registered inside the Japan Cosmetic Industry Association (JCIA) directory.",
        actionItems: [
          "Cross-reference every raw material against the live JCIA Japanese Name Database",
          "File JCIA New Ingredient Name Application alongside supplier specs when gaps appear",
          "Embed official registered Japanese katakana/kanji spelling into final artwork",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "jp-positive-lists",
      eyebrow: "Formulation Rules",
      title: "MHLW Positive Lists, Tar Colors & Fragrance Allergen Nuances",
      paragraphs: [
        "Japan's Standards for Cosmetics prohibit roughly 30+ toxic substances outright and enforce narrow positive lists specifically for preservatives (such as 1.0% phenoxyethanol, paraben limits), UV filters, and approved coal-tar colorants. Substances legal in the US or EU - including certain synthetic UV absorbers, high-dose essential oil constituents, or non-listed color lakes - are regularly flagged during Japanese customs checks.",
        "Unlike EU EC 1223/2009, Japan does not mandate standalone disclosure of the 26+ individual EU fragrance allergens under Cosmetic labelling (declaring 'Perfume' / Kaori suffices for standard scents), yet individual non-fragrance solvents and functional additives >= 1% must follow descending weight rules while <= 1% may appear in any order.",
      ],
      bullets: [
        "Exact >= 1% descending vs <= 1% (plus colorants) INCI ordering validation",
        "Check of ethanol, essential oils & plant extracts against MHLW safety records",
        "Screening against JSQI / Japanese Pharmacopoeia impurity standards",
      ],
    },
    {
      id: "jp-claims-mah",
      eyebrow: "Distribution & Claims",
      title: "The 56 Approved Cosmetic Claims & Fair Competition Rules",
      paragraphs: [
        "Japan polices cosmetic advertising rigorously through the PMD Act Article 66, the Cosmetics Fair Competition Code, and prefectural surveillance. Every statement printed on cartons, shelf talkers, or e-commerce listings must stay strictly inside MHLW's 56 permissible cosmetic effects (plus 'reduces appearance of fine wrinkles caused by dryness' when backed by Japanese Guideline efficacy testing).",
      ],
      bullets: [
        "Side-by-side claim remediation converting aggressive anti-aging/acne copy safely",
        "Customs trial-import sample clearance documentation for foreign exporters",
        "GQP/GVP quality system alignment between overseas factories and the Japanese MAH",
      ],
      callout: {
        title: "Personal Import vs Commercial Import",
        text: "B2C cross-border postal orders under 24 units per item fall under Japan personal import allowances, whereas any inventory warehoused in Japan or distributed to Japanese retailers requires a licensed MAH holding Cosmetics Marketing & Manufacturing licenses.",
      },
    },
  ],
  serviceCards: [
    {
      title: "MHLW Formula & Positive List Audit",
      desc: "Detailed evaluation against Japan Standards for Cosmetics, UV filter/preservative caps, and banned materials.",
      deliverable: "Japan Formula Compliance Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "JCIA Japanese INCI Verification",
      desc: "Translation mapping against official JCIA nomenclature plus filing support for missing Japanese ingredient names.",
      deliverable: "Verified Japanese Ingredient Deck",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Cosmetic vs Quasi-Drug Triage",
      desc: "Strategic assessment of active ingredients and whitening/acne/SPF claims against MHLW boundaries.",
      deliverable: "PMD Act Classification Advice",
    },
    {
      title: "56-Claims & Copy Remediation",
      desc: "Comprehensive edit of packaging claims, e-commerce text, and visuals against PMD Act & Fair Competition Code.",
      deliverable: "Annotated Japanese Claims Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "MAH & Dossier Coordination",
      desc: "Structured technical documentation, COA/SDS packs, and manufacturing flow charts ready for your Japanese MAH.",
      deliverable: "MAH Ready Technical Pack",
      learnMoreTo: "/industries/cosmetics/responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Japanese Statutory Artwork Audit",
      desc: "Label verification covering Japanese INCI >=1%/<=1% order, MAH address, batch code, and mandatory warnings.",
      deliverable: "Japan Label Compliance Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Japanese Product Name",
      rule: "Official Japanese sales name exactly matching the Prefectural Cosmetic Marketing Notification filed by the MAH.",
      check: "Any promotional title variation risks mismatching GQP customs release certificates.",
    },
    {
      pin: "02",
      zone: "Statutory Category Word",
      rule: "Must declare standard category ('Keshohin' for Cosmetics or 'Iyaku-bugaihin' for Quasi-Drugs) clearly.",
      check: "Quasi-Drugs also display mandatory approval/designated terminology cleanly.",
    },
    {
      pin: "03",
      zone: "JCIA Japanese INCI List",
      rule: "Official JCIA Japanese spellings in >=1% descending weight order; <=1% ingredients and colorants follow at the end.",
      check: "Verify every extract or polymer already holds an official registered JCIA Japanese name.",
    },
    {
      pin: "04",
      zone: "Japanese MAH Name & Address",
      rule: "Must name the licensed Japanese Marketing Authorization Holder responsible for domestic quality & GVP safety.",
      check: "P.O. Box-only MAH addresses fail Japanese Prefectural pharmaceutical rules.",
    },
    {
      pin: "05",
      zone: "Batch / Manufacturing Code",
      rule: "Mandatory batch traceability identifier enabling rapid MAH recall or GQP tracking.",
      check: "Synced directly with Japanese Manufacturing-licensed secondary packing records.",
    },
    {
      pin: "06",
      zone: "Country of Origin",
      rule: "Required under Fair Competition Rules for imported cosmetics (e.g., Country of manufacture declared in Japanese).",
      check: "Double-check origin matches bulk manufacturing location for multi-factory brands.",
    },
    {
      pin: "07",
      zone: "MHLW Usage Warnings",
      rule: "Include statutory skin-irritation discontinue warnings, eye/wound cautions, and specific aerosol/hair-dye warnings.",
      check: "Avoid exceeding Japan's 56 allowed Cosmetic Claims anywhere in usage copy.",
    },
  ],
  faqs: [
    {
      q: "Can an overseas brand act as its own Marketing Authorization Holder (MAH) in Japan?",
      a: "No. Under the PMD Act, the MAH (Marketing Authorization Holder) must be a legally incorporated Japanese entity employing qualified Pharmaceutical/Technical Supervisors (GQP & GVP) inspected by Prefectural authorities.",
    },
    {
      q: "Are US/EU sunscreens considered Standard Cosmetics or Quasi-Drugs in Japan?",
      a: "Most daily facial sunscreens claiming only UV protection (SPF/PA) are regulated as Standard Cosmetics in Japan - provided every UV filter appears on Japan's strict MHLW Positive UV Filter List at permitted levels. Adding whitening actives shifts the product into Quasi-Drugs.",
    },
    {
      q: "How does Japan handle expiry dates on cosmetics?",
      a: "Under Japanese law, cosmetics remaining stable for more than 3 years under standard storage do not strictly require an expiry date if batch-coded (though many brands still include manufacturing codes); unstable formulas or specific actives (< 3 years) must declare a Japanese expiry date.",
    },
    {
      q: "Do I need Japanese translation for ingredient lists if sold via stickering?",
      a: "Yes. Even when original foreign packaging is retained, an over-label carrying official JCIA Japanese ingredient names, Japanese product name, MAH details, origin, and usage precautions must be applied prior to retail release.",
    },
  ],
  relatedMarkets: [
    { code: "kr", name: "South Korea", tagline: "MFDS Functional & KPTA EDI", to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance" },
    { code: "cn", name: "China", tagline: "CSAR, NMPA & IECIC Screening", to: "/industries/cosmetics/china-cosmetics-regulatory-compliance" },
    { code: "tw", name: "Taiwan", tagline: "TFDA Portal & Phased PIF", to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance" },
    { code: "au", name: "Australia", tagline: "AICIS Categorization & TGA", to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Accelerate Safe Entry Into Japan's High-Trust Beauty Market",
  ctaSubtitle:
    "Clear MHLW positive-list checks, JCIA ingredient naming, and Japanese MAH packaging reviews without customs rework.",
};

function JapanCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Japan Cosmetics Regulatory Compliance & MHLW PMD Act Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/japan-cosmetics-regulatory-compliance",
              areaServed: "Japan",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Japan", item: "https://www.nkbregovanta.com/industries/cosmetics/japan-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={japanData} />
    </>
  );
}
