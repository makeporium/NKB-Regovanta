import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/gcc-middle-east-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "GCC & UAE Cosmetics Registration (SFDA) | NKB Regovanta" },
      {
        name: "description",
        content:
          "GCC cosmetics registration across Saudi SFDA GHAD, UAE Dubai Montaji & ECAS: GSO 1943 safety, Halal raw-material checks & Arabic-English artwork audits.",
      },
      { property: "og:title", content: "GCC & UAE Cosmetics Registration (SFDA) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "GCC cosmetics registration across Saudi SFDA GHAD, UAE Dubai Montaji & ECAS: GSO 1943 safety, Halal raw-material checks & Arabic-English artwork audits.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GCC & UAE Cosmetics Registration (SFDA) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "GCC cosmetics registration across Saudi SFDA GHAD, UAE Dubai Montaji & ECAS: GSO 1943 safety, Halal raw-material checks & Arabic-English artwork audits.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: GccMiddleEastCosmeticsPage,
});

const gccData: CosmeticPageData = {
  heroVariant: "navy-editorial",
  flagCode: "gcc",
  regionLabel: "GCC / Middle East",
  h1: "GCC & Middle East Cosmetics Registration (SFDA & Montaji)",
  subtitle: "GSO 1943 Safety & GSO 2528 Claims, Saudi SFDA GHAD / Saber, UAE Dubai Montaji & Bilingual Arabic Artwork",
  heroSummary:
    "Spanning Saudi Arabia, the United Arab Emirates, Kuwait, Qatar, Bahrain, and Oman, Gulf Cooperation Council (GCC) cosmetic oversight unites under GSO 1943 (Safety Requirements of Cosmetics and Personal Care Products) and GSO 2528 (Technical Regulation on Cosmetic Claims) while demanding separate country-by-country portal clearances. Launching in Riyadh or Dubai calls for Halal alcohol/porcine audits, Arabic-English bilingual cartons, SFDA GHAD or Dubai Montaji registrations, and shipment Conformity Certificates.",
  heroVisual: {
    placeholderId: "cosmetics-gcc-hero",
    title: "GCC GSO 1943 Safety, SFDA GHAD & Arabic-English Packaging",
    suggestedVisual:
      "Placeholder for GCC Middle East cosmetics visual: prestige perfume & skincare bottles carrying dual Arabic/English packaging next to SFDA/Montaji compliance checklists",
  },
  snapshotStats: [
    { label: "Harmonized Standard", value: "GSO 1943 / GSO 2528" },
    { label: "Saudi Portals", value: "SFDA GHAD (eCosma) + FASAH / Saber" },
    { label: "UAE Authorities", value: "Dubai Montaji & MoIAT / ECAS" },
    { label: "Cultural & Lab Rules", value: "Porcine-Free, Heavy Metals & Arabic" },
  ],
  frameworkOverview: {
    heading: "Harmonized GSO Cosmetic Standards Meets Strict National Portals",
    paragraphs: [
      "The Gulf Standardization Organization (GSO) sets unified baseline rules across the six GCC states - primarily through Technical Regulation GSO 1943 (aligning substantially with EU Annex II-VI banned/restricted tables while explicitly barring pork-derived ingredients and intoxicant-sourced alcohols) and GSO 2528 (prohibiting medicinal, exaggerated, or culturally inappropriate promotional wording).",
      "In commercial practice, regional market access splits primarily into two flagship hubs: Saudi Arabia, governed tightly by the Saudi Food and Drug Authority (SFDA) via the GHAD system (which succeeded legacy eCosma portals alongside SASO/SFDA Saber/FASAH port inspections), and the United Arab Emirates, where Dubai Municipality enforces mandatory Montaji consumer product registration plus federal Emirates Quality / ECAS conformity assessment via MoIAT.",
      "Every shipment crossing Gulf ports faces pre-arrival or arrival inspection against Certificates of Conformity (CoC), legalized Free Sale / ISO 22716 GMP certificates, laboratory heavy-metal / microbial / dioxane screening, and crisp Arabic-English bilingual retail labelling.",
    ],
    keyHighlights: [
      {
        title: "Zero Porcine Derivatives & Strict Alcohol Transparency",
        desc: "All six GCC frameworks enforce strict exclusion of porcine/pig-derived stearic acid, collagen, glycerin, or enzymes, requiring clear non-animal or Halal raw-material provenance declarations.",
      },
      {
        title: "Pre-Shipment Certificate of Conformity (SFDA CoC / UAE ECAS)",
        desc: "Before containers clear customs in Jeddah or Jebel Ali, accredited conformity bodies verify portal notification validity, artwork Arabic translations, and accredited lab results before issuing border clearance certificates.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage GCC (Saudi SFDA & UAE Montaji) Launch Roadmap",
    subheading: "Select any step to navigate GSO 1943 formula screening, bilingual Arabic labels, SFDA GHAD / Dubai Montaji filings, and port CoCs.",
    stages: [
      {
        step: "01",
        title: "GSO 1943 & Porcine / Alcohol Audit",
        shortDesc: "Verify EU-aligned GSO Annexes plus GCC porcine, heavy-metal & alcohol limits",
        detail:
          "Audit exact INCI lists against GSO 1943 prohibited/restricted schedules, verifying animal-origin certificates, denaturants in ethanol, permitted sunscreens/colorants, and heavy metal thresholds.",
        deliverables: ["GSO 1943 Formula Review", "Non-Porcine Declaration Matrix"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "GSO 2528 Claims & Cultural Scrub",
        shortDesc: "Filter medicinal claims & culturally sensitive artwork/visuals",
        detail:
          "Inspect English and Arabic marketing claims against GSO 2528 (eliminating disease/eczema/healing promises) while verifying artwork photography respects Middle Eastern decency rules.",
        deliverables: ["GSO 2528 Claims Audit", "Cultural Compliance Check"],
        owner: "NKB Compliance Team",
        typicalTiming: "Weeks 2-3",
      },
      {
        step: "03",
        title: "Bilingual Arabic & English Artwork",
        shortDesc: "Format Arabic Product Name, Function, Origin, Net Wt & Usage Directions",
        detail:
          "Ensure both Arabic and English translations declare Function, Usage Instructions, Safety Warnings, Storage Conditions, Importer Contact, Shelf Life/Expiry, and standardized INCI (often accepted in English).",
        deliverables: ["Annotated Bilingual Artwork Audit", "Arabic Text Verification"],
        owner: "NKB Labeling Desk",
        typicalTiming: "Weeks 3-5",
      },
      {
        step: "04",
        title: "ISO 22716 GMP & Lab COA Pack",
        shortDesc: "Compile Free Sale Certificate, ISO 22716 GMP & Accredited Lab Analyses",
        detail:
          "Assemble Embassy-legalized / Apostilled CFS & GMP documents alongside accredited ISO 17025 lab test reports (Heavy metals, microbiology, ethanol/methanol/1,4-dioxane where relevant).",
        deliverables: ["Legalized GMP / CFS Pack", "GCC Analytical Lab Bundle"],
        owner: "Brand + Lab Partner",
        typicalTiming: "Weeks 3-6",
      },
      {
        step: "05",
        title: "Local GCC Warehouse & Importer Setup",
        shortDesc: "Verify Saudi / UAE licensed local distributor & warehouse account",
        detail:
          "Align with your licensed Saudi or UAE importer/distributor registered on SFDA GHAD (with Saudi warehouse approval) or Dubai Municipality Montaji & MoIAT accounts.",
        deliverables: ["Authorized Importer Mandate", "Portal Link Verification"],
        owner: "Regional Distributor",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "06",
        title: "SFDA GHAD / UAE Montaji & ECAS Filing",
        shortDesc: "Submit formulation, artwork, Safety Assessment & Certificates",
        detail:
          "Upload product formulations, high-res 360-degree label renders, manufacturer specs, and CPSR/Safety summaries into SFDA GHAD (Saudi Arabia) or Montaji/ECAS (UAE) for pre-import notification.",
        deliverables: ["SFDA GHAD Notification ID", "Dubai Montaji / ECAS Certificate"],
        owner: "Distributor + NKB",
        typicalTiming: "Weeks 6-10",
      },
      {
        step: "07",
        title: "Pre-Shipment CoC & Customs Release",
        shortDesc: "Obtain FASAH / CoC clearance ahead of each Middle East consignment",
        detail:
          "Secure Saudi FASAH / notified inspection body Certificate of Conformity and keep safety dossier evidence ready for random Saudi/UAE port laboratory sampling.",
        deliverables: ["Pre-Shipment CoC Clearance", "Post-Market Vigilance File"],
        owner: "Notified Body + Importer",
        typicalTiming: "Per Shipment",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive GCC Country Portal & Regulation Navigator",
    description: "Explore how compliance differs specifically between Saudi Arabia (SFDA), UAE (Dubai & Federal), and smaller GCC markets.",
    cases: [
      {
        id: "saudi",
        label: "Saudi Arabia (SFDA GHAD + CoC)",
        tag: "Strictest Gulf Regime",
        headline: "SFDA GHAD Cosmetic Notification, Pre-Shipment CoC & Warehouse Licensing",
        explanation:
          "Saudi Arabia maintains the GCC's tightest port and warehouse policing. Every SKU must hold active SFDA GHAD cosmetic notification linked to a licensed Saudi importer/warehouse, satisfy strict Arabic label norms, and pass pre-shipment CoC inspection via recognized Conformity Assessment Bodies ahead of customs arrival.",
        actionItems: [
          "Verify SFDA-mandated testing (Micro, Lead/Arsenic/Cadmium/Antimony/Mercury, Methanol, Hydroquinone checks for targeted types)",
          "Declare storage conditions, production & expiry dates clearly (no PAO-only exemptions for perishable categories)",
          "Prepare EU-aligned Cosmetic Safety Report / PIF ready for SFDA GHAD queries",
        ],
      },
      {
        id: "uae",
        label: "UAE (Dubai Montaji & Federal MoIAT ECAS)",
        tag: "Dual Emirate + Federal Oversight",
        headline: "Dubai Municipality Montaji Portal & Emirates Conformity Assessment (ECAS)",
        explanation:
          "To sell across Dubai and wider UAE Emirates smoothly, brands typically require both UAE Federal MoIAT Conformity Assessment (ECAS Cosmetics / Perfumes Emirates Quality Mark routes) AND Dubai Municipality Montaji consumer product registration - often paired with laboratory heavy metal / preservative testing.",
        actionItems: [
          "Confirm Dubai Trade Licensed Importer has active Montaji corporate registration",
          "Prepare high-res artwork showing all sides plus EU/accredited heavy-metal lab certificates",
          "Complete MoIAT ECAS Certificate of Conformity enabling mainland retail & Duty Free sales",
        ],
      },
      {
        id: "rest-gcc",
        label: "Kuwait, Qatar, Bahrain & Oman",
        tag: "GSO 1943 Customs Release",
        headline: "Streamlined Commercial Import Under Unified GSO 1943 Rules",
        explanation:
          "Kuwait (MOH), Qatar (MOPH / General Authority of Customs), Bahrain (NHRA / Customs), and Oman rely primarily on GSO 1943 conformity checks, distributor Free Sale / GMP legalization, bilingual Arabic-English packaging, and consignment border inspections.",
        actionItems: [
          "Verify GSO 1943 compliance + Bilingual Arabic labels matching Saudi/UAE artwork",
          "Prepare Chamber-certified / Apostilled Certificate of Free Sale & GMP certificate",
          "Ensure Bahrain/Kuwait/Qatar importers verify targeted active claims (SPF/anti-dandruff borders)",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "gcc-arabic-packaging",
      eyebrow: "Packaging & Labelling",
      title: "Mandatory Bilingual Arabic Rules Under GSO 1943",
      paragraphs: [
        "GSO 1943 explicitly dictates which retail label elements MUST appear in Arabic (with bilingual English alongside strongly recommended for GCC hospitality and multicultural pharmacies): Product Name & Function, Usage Instructions, Safety Precautions, Storage Conditions (frequently overlooked in Europe, e.g., 'Store below 30C'), Batch/Expiry formatting, and Importer/Manufacturer details.",
        "INCI ingredient declarations themselves are routinely permitted in Latin/English script across Saudi Arabia, UAE, Kuwait, and Qatar - enabling brands to apply sleek bilingual secondary stickers or unified MENA/EU outer cartons cleanly.",
      ],
      bullets: [
        "Arabic mandatory blocks: Purpose/Function, Usage Instructions, Storage Temp & Warnings",
        "Expiry Date / Production Date clarity (Saudi & UAE border inspectors scrutinize perishable claims)",
        "Prohibition of religious symbols, provocative imagery & unverified medical graphics",
      ],
    },
    {
      id: "gcc-safety-halal",
      eyebrow: "Toxicology & Raw Materials",
      title: "Halal Readiness, Fragrance Allergens & Lab Testing Expectations",
      paragraphs: [
        "Unlike US FDA historical practice, Middle Eastern customs authorities regularly test batches at borders for undeclared heavy metals (lead, arsenic, mercury, cadmium, antimony), banned corticosteroids, hydroquinone, 1,4-dioxane, nitrosamines, and microbiological contamination.",
      ],
      bullets: [
        "Porcine-free & intoxicant-free raw-material certification audits across glycerin, collagen, stearates",
        "Reusing EU CPSR / ISO 17025 lab COAs cleanly inside SFDA GHAD & Dubai Montaji submissions",
        "Clear handling of SPF sunscreens, alcohol hand-gels (often regulated under medical/biocide agencies)",
      ],
      callout: {
        title: "Storage Temperature Statement Is Required in GCC",
        text: "Unlike EU EC 1223/2009 where ambient storage temperature text is rarely mandatory, GSO 1943 routinely enforces explicit storage conditions on consumer cartons (e.g., 'Store in a cool dry place below 25C/30C') to reflect Gulf climate realities.",
      },
    },
  ],
  serviceCards: [
    {
      title: "GSO 1943:2024 & Porcine Audit",
      desc: "Detailed formula screen against GSO 1943:2024 annexes, heavy-metal caps, porcine bans, and alcohol guidelines.",
      deliverable: "GCC Quantitative Formula Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "SFDA GHAD Technical Prep",
      desc: "Safety dossier summaries, manufacturing specs, COA review, and artwork compliance formatted for Saudi GHAD filing.",
      deliverable: "Saudi SFDA GHAD Compliance Pack",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Free Sales Certificate & ECAS Pack",
      desc: "Legalized FSCs, ISO 17025 lab test coordination, and ECAS conformity guidance for Dubai Montaji & UAE.",
      deliverable: "UAE Montaji & FSC Submission Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Bilingual Arabic & English Review",
      desc: "Verification of mandatory Arabic clauses, GSO storage statements, expiry dates, and INCI compliance.",
      deliverable: "Annotated GCC Bilingual Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "GSO 2528:2024 Claims Audit",
      desc: "Editing medical, whitening, hair-regrowth, and cultural advertising statements for Gulf retail acceptance.",
      deliverable: "GCC Claims Remediation Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "EU CPSR & Halal Audit Conversion",
      desc: "Adapting European Safety Reports and vegan/halal sourcing packs for pre-shipment CoC and Gulf portal audits.",
      deliverable: "Adapted GCC Safety & Halal File",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Bilingual Product Name & Function",
      rule: "Must declare intended cosmetic function clearly in BOTH Arabic and English (e.g., Facial Cleanser / Cream).",
      check: "Function description must match SFDA GHAD and Dubai Montaji notification entries.",
    },
    {
      pin: "02",
      zone: "Full INCI Ingredients",
      rule: "Standard international INCI spelling accepted in English script, descending >=1%, including trace allergens.",
      check: "Zero porcine derivatives, banned heavy metals, or undeclared medicinal actives.",
    },
    {
      pin: "03",
      zone: "Arabic Usage & Storage Instructions",
      rule: "Mandatory Arabic usage directions AND specific Gulf storage conditions (e.g., 'Store in cool dry place below 30C').",
      check: "Storage temperature condition in Arabic is routinely flagged by GCC port inspectors.",
    },
    {
      pin: "04",
      zone: "Manufacturer & GCC Importer",
      rule: "Brand Manufacturer origin details PLUS local Saudi / UAE distributor contact name and address.",
      check: "Corresponds directly to licensed local distributor linked inside SFDA / Montaji.",
    },
    {
      pin: "05",
      zone: "Metric Volume / Weight & Origin",
      rule: "Clear metric volume/weight (mL / g) accompanied by bilingual Country of Origin declaration.",
      check: "Complies with GSO 1943 consumer pack visibility rules.",
    },
    {
      pin: "06",
      zone: "Batch + Mfg / Expiry / PAO Dates",
      rule: "Batch code mandatory; GSO generally expects Production + Expiry dates (and clear PAO where applicable under SFDA).",
      check: "Matches ISO 17025 COA & Pre-Shipment Certificate of Conformity (CoC) batch lots.",
    },
    {
      pin: "07",
      zone: "GSO 1943 Bilingual Warnings",
      rule: "Arabic and English safety warnings matching ingredient conditions (AHAs, UV, flammable perfume, children).",
      check: "Checked against both GSO 1943 annexes and GSO 2528 claims standards.",
    },
  ],
  faqs: [
    {
      q: "Is Arabic required on every part of cosmetic packaging across the GCC?",
      a: "Yes for key consumer fields: Product Function, Usage Instructions, Storage Conditions, and Warnings must appear in Arabic alongside English across Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, and Oman - though the INCI ingredient list itself is normally permitted in English.",
    },
    {
      q: "Does registering in Dubai Montaji allow sales inside Saudi Arabia?",
      a: "No. Each GCC state operates independent registration portals; Dubai Municipality Montaji / UAE ECAS covers UAE only, whereas Saudi Arabia requires separate SFDA GHAD filing plus a pre-shipment CoC.",
    },
    {
      q: "Are animal-derived ingredients completely banned in Gulf cosmetics?",
      a: "Not all animal ingredients (such as beeswax or lanolin) are banned outright, EXCEPT porcine/pork derivatives and certain non-Halal or high-risk tissues which are strictly forbidden. Plant-based or certified Halal raw materials avoid customs rejections.",
    },
    {
      q: "What heavy metal limits apply under GSO 1943?",
      a: "GCC authorities strictly enforce tight trace-metal caps (commonly Lead <= 10 ppm, Arsenic <= 3 ppm, Cadmium <= 3 ppm, Mercury <= 1 ppm, Antimony <= 5 ppm) checked via accredited ISO 17025 lab testing.",
    },
  ],
  relatedMarkets: [
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "gb", name: "United Kingdom", tagline: "UK OPSS SCPN & UK RP", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
    { code: "in", name: "India (CDSCO)", tagline: "COS-1/COS-2 Import & Rules", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
    { code: "asean", name: "ASEAN", tagline: "ACD Notification & BPOM/Halal", to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Enter Saudi Arabia, UAE & GCC Markets Without Port Delays",
  ctaSubtitle:
    "Align GSO 1943 safety, SFDA GHAD / Dubai Montaji files, Halal provenance, and Arabic bilingual artwork cleanly.",
};

function GccMiddleEastCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "GCC & Middle East Cosmetics Regulatory Compliance (SFDA, UAE & GSO 1943)",
              url: "https://www.nkbregovanta.com/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
              areaServed: "GCC / Middle East",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "GCC / Middle East", item: "https://www.nkbregovanta.com/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={gccData} />
    </>
  );
}
