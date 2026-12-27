import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/andean-community-can-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Andean Cosmetics NSO Registration (CAN) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Andean Community Decision 833 cosmetic NSO registration across Colombia INVIMA, Peru DIGEMID, Ecuador ARCSA & Bolivia: Mutual Recognition & Spanish labels.",
      },
      { property: "og:title", content: "Andean Cosmetics NSO Registration (CAN) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Andean Community Decision 833 cosmetic NSO registration across Colombia INVIMA, Peru DIGEMID, Ecuador ARCSA & Bolivia: Mutual Recognition & Spanish labels.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Andean Cosmetics NSO Registration (CAN) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Andean Community Decision 833 cosmetic NSO registration across Colombia INVIMA, Peru DIGEMID, Ecuador ARCSA & Bolivia: Mutual Recognition & Spanish labels.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: AndeanCanCosmeticsPage,
});

const andeanData: CosmeticPageData = {
  heroVariant: "split-classic",
  flagCode: "can",
  regionLabel: "Andean Community (CAN)",
  h1: "Andean Community (CAN) Cosmetics NSO Registration Services",
  subtitle: "Mandatory Notificacion Sanitaria Obligatoria (NSO), Mutual Recognition Across Colombia, Peru, Ecuador & Bolivia + Spanish Packaging",
  heroSummary:
    "Uniting Colombia (INVIMA), Peru (DIGEMID), Ecuador (ARCSA), and Bolivia (AGEMED), the Andean Community (Comunidad Andina - CAN) enforces supranational Decision 833 alongside Resolution 2310 / Technical Harmonization Rules. Unlike loose post-market systems, placing any cosmetic into Andean territory requires a mandatory Notificacion Sanitaria Obligatoria (NSO) issued prior to commercial import, printed NSO registration codes, international list compliance, and coordinated Spanish artwork.",
  heroVisual: {
    placeholderId: "cosmetics-can-hero",
    title: "Andean Decision 833 NSO Code & Spanish Multilingual Labels",
    suggestedVisual:
      "Placeholder for Andean Community CAN beauty compliance visual: facial cream box featuring Spanish artwork and NSO code beside four-country mutual recognition flow",
  },
  snapshotStats: [
    { label: "Governing Legislation", value: "CAN Decision 833 & Res. 2108/2310" },
    { label: "Member Countries", value: "Colombia, Peru, Ecuador, Bolivia" },
    { label: "Mandatory Market ID", value: "NSO (Notificacion Sanitaria Obligatoria)" },
    { label: "Cross-Border Advantage", value: "Single-Dossier Mutual Recognition" },
  ],
  frameworkOverview: {
    heading: "Single Supranational Law - Four Fast-Growing Latin American Markets",
    paragraphs: [
      "Reforming legacy Decision 516, Andean Community Decision 833 establishes unified sanitary rules directly binding across Colombia, Peru, Ecuador, and Bolivia. Under Decision 833, cosmetics must not cause health harm under foreseeable conditions and must incorporate ONLY cosmetic ingredients approved across recognized international reference lists: US CTFA/PCPC, EU EC 1223/2009 Annexes, Japan JCIA, or ASEAN reference tables (taking the strictest rule when conflicts arise or per CAN Resolutions).",
      "Crucially, zero commercial cosmetics may be sold in Colombia, Peru, Ecuador, or Bolivia without obtaining an official Notificacion Sanitaria Obligatoria (NSO) code granted by the first target nation's Competent National Authority (such as Colombia's INVIMA or Peru's DIGEMID) through an authorized local legal holder. Once granted in Country A (typically valid for 7 years), the brand unlocks accelerated NSO Mutual Recognition (Reconocimiento del Codigo de NSO) into the remaining three CAN member states!",
      "Additionally, harmonized Decision 833 Labelling Technical Regulation (Resolution 2310) unified packaging mandates across all four nations - allowing brands to print one shared Spanish carton displaying the common NSO identifier and multi-country importer blocks.",
    ],
    keyHighlights: [
      {
        title: "NSO Mutual Recognition Cuts Duplicate Multi-Country Cost",
        desc: "Secure your primary NSO inside Colombia (INVIMA) or Peru (DIGEMID) first, then leverage CAN Mutual Recognition to register across Ecuador (ARCSA) and Bolivia (AGEMED) cleanly using the identical verified formulation.",
      },
      {
        title: "Harmonized Decision 833 Packaging Rules (Resolution 2310)",
        desc: "Harmonized Spanish consumer text, INCI ingredients, lot/batch numbers, metric net quantities, and shared multi-country NSO number zones permit one master Spanish print run serving all 4 countries.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Andean Decision 833 NSO & Mutual Recognition Workflow",
    subheading: "Step through international list vetting, primary NSO submission in Colombia/Peru, and 4-country mutual expansion.",
    stages: [
      {
        step: "01",
        title: "International Reference List Audit",
        shortDesc: "Cross-check ingredients against EU, PCPC/FDA & CAN negative bans",
        detail:
          "Audit exact INCI compositions against international Decision 833 accepted lists (EU Annexes, FDA CFR, JCIA, PCPC) while checking CAN-specific microbial ceilings and safety restrictions.",
        deliverables: ["CAN Formula Compliance Matrix", "Microbial Spec Alignment"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "Select Primary Anchor Nation (CO / PE / EC)",
        shortDesc: "Choose optimal first Competent Authority (INVIMA, DIGEMID, ARCSA)",
        detail:
          "Decide anchor market based on commercial launch urgency and importer speed (Colombia INVIMA and Peru DIGEMID act as common first NSO anchors enabling later recognition elsewhere).",
        deliverables: ["Anchor Country Strategy", "Importer Role Assignment"],
        owner: "Brand + NKB Strategy",
        typicalTiming: "Weeks 2-3",
      },
      {
        step: "03",
        title: "Technical Dossier & Claim Proof Pack",
        shortDesc: "Assemble Qualitative/Quantitative %, COA Specs, Flow & Clinical Claims",
        detail:
          "Prepare signed quantitative formula sheets, finished-product physical/microbiological specs, manufacturer flow chart, GMP/CFS proofs, and scientific backing for performance/SPF claims.",
        deliverables: ["Decision 833 Technical Dossier", "Signed Formula Breakdown"],
        owner: "NKB Technical Team",
        typicalTiming: "Weeks 3-5",
      },
      {
        step: "04",
        title: "Local Legal Representation & Apostille",
        shortDesc: "Appoint local NSO Holder / Chemical Pharmacist Director",
        detail:
          "Sign Apostilled/Legalized Power of Attorney appointing your local NSO Title Holder (Titular del NSO) and qualified local Technical Chemist/Pharmacist required by INVIMA/DIGEMID.",
        deliverables: ["Apostilled Brand POA", "Importer Quality Agreement"],
        owner: "Brand + Local Titular",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "05",
        title: "Spanish Artwork & Resolution 2310 Check",
        shortDesc: "Draft shared Spanish label leaving dedicated space for NSO code",
        detail:
          "Design Spanish-compliant primary/outer artwork displaying INCI order, Spanish function/warnings, net metric content, origin, and NSO registration printing/stickering zones.",
        deliverables: ["Decision 833 Label Audit", "Multi-Importer Over-Label Option"],
        owner: "NKB Labeling Desk",
        typicalTiming: "Weeks 5-6",
      },
      {
        step: "06",
        title: "Submit Primary NSO Notification",
        shortDesc: "Upload electronic filing & receive NSO Registration Number",
        detail:
          "File full NSO application with authority tax payment onto INVIMA / DIGEMID / ARCSA portal, obtaining valid NSO identification enabling customs entry.",
        deliverables: ["Official NSO Code Certificate", "Port Import Authorization"],
        owner: "Local NSO Titular + NKB",
        typicalTiming: "Weeks 6-10",
      },
      {
        step: "07",
        title: "Reconocimiento (Mutual Recognition) & 7-Yr Renewal",
        shortDesc: "Extend active NSO quickly into remaining CAN nations",
        detail:
          "Transmit certified primary NSO documentation into sister CAN jurisdictions for accelerated Mutual Recognition, add supplementary Authorized Importers seamlessly, and renew before Year 7 expiry.",
        deliverables: ["Multi-Country NSO Portfolio", "Importer Addition Filings"],
        owner: "Regional Partners + NKB",
        typicalTiming: "Valid 7 Years",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Andean Community (CAN) Authority & NSO Scenario Switcher",
    description: "Compare approval nuances across Colombia, Peru, Ecuador, Bolivia, and adding extra distributors via Mutual Recognition.",
    cases: [
      {
        id: "colombia-peru",
        label: "Colombia (INVIMA) & Peru (DIGEMID)",
        tag: "Primary CAN Launch Hubs",
        headline: "Automatic Electronic / Fast NSO Issuance With Rigid Audits",
        explanation:
          "Colombia's INVIMA and Peru's DIGEMID command the largest Andean beauty spend. INVIMA's automatic electronic assignment grants quick NSO issuance once documents verify cleanly, followed strictly by post-filing technical inspection of claims, microbiological specs, and packaging.",
        actionItems: [
          "Ensure accredited Chemist/Pharmacist (Quimico Farmaceutico) co-signs technical dossier",
          "Upload exact quantitative % of restricted actives matching INVIMA/DIGEMID audits",
          "Keep clinical substantiation summary ready for anti-aging, SPF, and acne cosmetics",
        ],
      },
      {
        id: "ecuador-bolivia",
        label: "Ecuador (ARCSA) & Bolivia (AGEMED)",
        tag: "Mutual Recognition Expansion",
        headline: "Unlocking Ecuador & Bolivia Via Existing INVIMA / DIGEMID NSOs",
        explanation:
          "Once an NSO is active in Colombia or Peru, brands file Reconocimiento del Codigo NSO into Ecuador's ARCSA or Bolivia's AGEMED without starting from scratch - dramatically compressing setup timelines across Quito, Guayaquil, and Santa Cruz.",
        actionItems: [
          "Submit certified/legalized copy of primary NSO + identical artwork/formula file",
          "Ensure product trade name and formula match 100% verbatim across anchor and target NSOs",
          "Maintain local importer authorization for customs clearance inside each state",
        ],
      },
      {
        id: "multi-importer",
        label: "Multi-Distributor Strategy (Titular vs Importador)",
        tag: "Commercial Flexibility Under Decision 833",
        headline: "Using One Primary NSO Holder While Authorizing Multiple Distributors",
        explanation:
          "Unlike legacy bottlenecks where a distributor owned your brand license, Decision 833 cleanly supports registering an independent NSO Titular (Holder) who then files simplified Importer Additions authorizing several wholesalers safely under one single NSO.",
        actionItems: [
          "Retain master NSO ownership through a neutral Titular or wholly controlled subsidiary",
          "Add or remove sub-distributors smoothly without paying for brand-new product registrations",
          "Consolidate one unified Spanish master carton carrying the single CAN NSO Code",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "can-decision-833",
      eyebrow: "Technical Harmonization",
      title: "International Ingredient Reference Rules & GMP Proofs Under Decision 833",
      paragraphs: [
        "Rather than keeping a static standalone chemical database, CAN Decision 833 recognizes raw ingredients legally listed on the Personal Care Products Council (PCPC / CTFA), EU Regulation 1223/2009 Annexes, FDA CFR cosmetic rules, or ASEAN guidelines - strictly applying the most restrictive condition when thresholds differ across those reference standards.",
        "Moreover, Decision 833 harmonizes cosmetic Good Manufacturing Practices (accepting ISO 22716 or recognized national health GMP certificates without mandatory foreign plant audits for ordinary cosmetics) and mandates documented microbiological and physical-chemical finished batch specifications.",
      ],
      bullets: [
        "Harmonized Reference Lists audit reconciling EU vs US vs ASEAN limits cleanly",
        "ISO 22716 GMP documentation compliance without physical overseas factory inspections",
        "Unified technical dossier supporting both initial NSO issuance and 4-country recognition",
      ],
    },
    {
      id: "can-labeling-res2310",
      eyebrow: "Spanish Artwork",
      title: "Andean Cosmetic Packaging Standards (Resolution 2310)",
      paragraphs: [
        "Andean Resolution 2310 specifies harmonized labelling across Colombia, Peru, Ecuador, and Bolivia - empowering exporters to deploy one common Spanish retail label bearing the Product Name, Cosmetic Function (in Spanish if unclear), Titular/Manufacturer info, Metric Volume/Weight, Full INCI descending order, Lot Number, and NSO Registration Number.",
      ],
      bullets: [
        "Spanish mandatory precautions, directions & intended cosmetic purpose text",
        "INCI ingredient nomenclature accepted universally in Latin script (without Spanish translation of INCI)",
        "Simplified sticker compliance when importing original English/French outer boxes via approved NSO zones",
      ],
      callout: {
        title: "One Master NSO Unlocks Four Countries",
        text: "When launching across Spanish-speaking South America, securing your initial NSO in Colombia or Peru first lets you scale into Ecuador and Bolivia through Mutual Recognition while maintaining shared packaging templates.",
      },
    },
  ],
  serviceCards: [
    {
      title: "Decision 833 & Res. 1905/1953 Audit",
      desc: "Cross-check formula percentages against FDA/PCPC/EU lists, long-chain paraben bans & CAN Res. 2120 micro rules.",
      deliverable: "CAN Ingredient Compliance Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Primary NSO Dossier Compilation",
      desc: "Preparation of quantitative actives, finished specs, process flows, and clinical claim proof packs.",
      deliverable: "INVIMA / DIGEMID NSO File Pack",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Mutual Recognition Strategy",
      desc: "Coordinating fast Reconocimiento NSO extensions from Colombia/Peru into Ecuador (ARCSA) & Bolivia.",
      deliverable: "4-Country NSO Expansion Roadmap",
    },
    {
      title: "Spanish Decision 516 Artwork Audit",
      desc: "Verification of Spanish usage directions, NSO code formatting, INCI descending order, and safety alerts.",
      deliverable: "Annotated Spanish Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Apostilled FSC & Legal Pack Setup",
      desc: "Preparing Power of Attorney, Free Sale Certificates, and ISO 22716 GMP legalization packs for CAN authorities.",
      deliverable: "Consular / Apostille Checklist",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Titular & Distributor Separation",
      desc: "Structuring neutral NSO Holder filings so multiple commercial importers can be authorized safely.",
      deliverable: "Importer Authorization Blueprint",
      learnMoreTo: "/industries/cosmetics/responsible-person",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "What is an NSO code in the Andean Community (CAN)?",
      a: "The Notificacion Sanitaria Obligatoria (NSO) is the mandatory alphanumeric sanitary registration code assigned under CAN Decision 833 before any cosmetic can be commercially imported or sold in Colombia, Peru, Ecuador, or Bolivia.",
    },
    {
      q: "If I get an NSO in Colombia (INVIMA), can I sell straight away in Peru without another filing?",
      a: "No - you cannot skip local filing altogether, yet CAN Mutual Recognition lets you apply in Peru (DIGEMID), Ecuador (ARCSA), or Bolivia (AGEMED) via a simplified recognition request using your certified Colombia NSO and identical product file.",
    },
    {
      q: "Are English-only cartons accepted for retail sale in Colombia or Peru?",
      a: "Not unmodified. Original foreign packaging must display compliant Spanish stickering (covering product purpose if ambiguous, Spanish usage warnings, local NSO Titular/Importer details, and the NSO code) alongside the international INCI list before consumer retail.",
    },
    {
      q: "How long does an NSO registration remain valid?",
      a: "Under Decision 833, an NSO registration stays valid for 7 years from issuance and can be renewed electronically ahead of expiry.",
    },
  ],
  relatedMarkets: [
    { code: "br", name: "Brazil & Mercosur", tagline: "ANVISA RDC 907 & Grau 1/2", to: "/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & MoCRA Readiness", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "intl", name: "All International Markets", tagline: "Compare All 17+ Global Markets", to: "/industries/cosmetics/all-international-cosmetic-markets" },
  ],
  ctaTitle: "Simplify Entry Into Colombia, Peru, Ecuador & Bolivia With NSO",
  ctaSubtitle:
    "Structure Decision 833 dossiers, primary NSO filings, Mutual Recognition rollouts, and unified Spanish cartons seamlessly.",
};

function AndeanCanCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Andean Community (CAN) Decision 833 & NSO Cosmetics Compliance Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance",
              areaServed: "Colombia, Peru, Ecuador, Bolivia",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Andean Community (CAN)", item: "https://www.nkbregovanta.com/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={andeanData} />
    </>
  );
}
