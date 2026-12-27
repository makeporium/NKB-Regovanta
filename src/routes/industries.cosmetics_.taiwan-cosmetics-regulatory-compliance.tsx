import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/taiwan-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Taiwan Cosmetics Notification & PIF Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "Taiwan FDA cosmetic regulatory services: TFDA portal electronic notification, mandatory phased PIF dossiers, Safety Signatory & Traditional Chinese labels.",
      },
      { property: "og:title", content: "Taiwan Cosmetics Notification & PIF Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Taiwan FDA cosmetic regulatory services: TFDA portal electronic notification, mandatory phased PIF dossiers, Safety Signatory & Traditional Chinese labels.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Taiwan Cosmetics Notification & PIF Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Taiwan FDA cosmetic regulatory services: TFDA portal electronic notification, mandatory phased PIF dossiers, Safety Signatory & Traditional Chinese labels.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: TaiwanCosmeticsPage,
});

const taiwanData: CosmeticPageData = {
  heroVariant: "centered-executive",
  flagCode: "tw",
  regionLabel: "Taiwan",
  h1: "Taiwan TFDA Cosmetics Notification & PIF Compliance",
  subtitle: "Cosmetic Hygiene & Safety Act, Phased Mandatory PIF, TFDA Registration Portal & Traditional Chinese Labels",
  heroSummary:
    "Overhauled under Taiwan's Cosmetic Hygiene and Safety Act and overseen by the Taiwan Food and Drug Administration (TFDA), Taiwan transitioned from its legacy Specific-Purpose registration model into an EU-harmonized Product Information File (PIF) and electronic Notification system. Brands must hold TFDA Portal Registration, validated Safety Signatory PIF files across scheduled phase-in dates, ISO 22716 GMP alignment, and Traditional Chinese outer labels.",
  heroVisual: {
    placeholderId: "cosmetics-taiwan-hero",
    title: "Taiwan TFDA Notification & Traditional Chinese Packaging",
    suggestedVisual:
      "Placeholder for Taiwan cosmetics compliance visual: serum bottle bearing Traditional Chinese label beside PIF safety dossier binder",
  },
  snapshotStats: [
    { label: "Regulatory Authority", value: "TFDA (Taiwan Food & Drug Admin.)" },
    { label: "Governing Law", value: "Cosmetic Hygiene & Safety Act" },
    { label: "Mandatory Documentation", value: "Phased PIF + TFDA Portal Notification" },
    { label: "Safety Signatory", value: "Qualified Taiwanese/Trained Assessor" },
  ],
  frameworkOverview: {
    heading: "Taiwan's Phased Transition Toward Full PIF & Unified Cosmetic Notification",
    paragraphs: [
      "Under Taiwan's modernized Cosmetic Hygiene and Safety Act, historic licensing permits for 'Specific-Purpose Cosmetics' (formerly medicated cosmetics like sunscreens, hair dyes, perms, and antiperspirants) have sunset in favor of a unified pre-market Electronic Product Notification + Product Information File (PIF) regime enforced across three phased risk tiers.",
      "Phase 1 (effective July 1, 2024) covers former Specific-Purpose categories (sunscreens, hair dyes, bleaching/acne functional agents); Phase 2 (effective July 1, 2025) brings infant, eye-area, lip, and non-medicated oral cosmetics into mandatory PIF compliance; and Phase 3 (effective July 1, 2026) extends mandatory PIFs to all remaining general cosmetics (excluding solid handmade soap exceptions).",
      "Crucially, Taiwan's PIF closely resembles EU Regulation 1223/2009 Part A/B structure - yet insists on specific Taiwanese toxicologist / Safety Signatory qualification credentials (including mandatory TFDA cosmetic safety coursework or mutual-recognition degree criteria) alongside Traditional Chinese or English dossiers ready inside Taiwan for municipal health inspection.",
    ],
    keyHighlights: [
      {
        title: "Phased Mandatory PIF Rollout (2024 - 2026)",
        desc: "Whether launching sunscreens (Phase 1 active now), lip/eye/baby care (Phase 2 active), or general facial creams (Phase 3), every applicable SKU must maintain a signed, inspection-ready PIF inside Taiwan.",
      },
      {
        title: "Electronic TFDA Portal Notification Prior to Import",
        desc: "Unlike Hong Kong, Taiwan enforces pre-market electronic product notification on the TFDA Cosmetic Product Notification Platform before customs clearance or domestic retail supply.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Taiwan TFDA Registration & PIF Implementation Workflow",
    subheading: "Explore how Taiwan ingredient vetting, Signatory PIF compilation, TFDA notification, and artwork align.",
    stages: [
      {
        step: "01",
        title: "TFDA Ingredient & Phase Check",
        shortDesc: "Verify negative/positive lists & determine Phase 1, 2, or 3 status",
        detail:
          "Compare formula percentages against Taiwan's List of Prohibited Ingredients, Restricted Ingredients, Approved UV Filters, Preservatives, and Colorants, while pinning which PIF deadline applies.",
        deliverables: ["TFDA Formula Compliance Screen", "PIF Phase Classification"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "Testing & Efficacy Gap Assessment",
        shortDesc: "Confirm microbiology, stability, preservative & heavy-metal data",
        detail:
          "Verify existing EU/US COA, ISO 11930 PET, microbiological specs, and stability protocols meet TFDA heavy metal limits (As, Pb, Cd, Hg) and PIF data standards.",
        deliverables: ["Analytical Testing Gap Matrix", "Lab Sample Plan"],
        owner: "NKB + Brand QC",
        typicalTiming: "Weeks 2-4",
      },
      {
        step: "03",
        title: "PIF Safety Dossier & Signatory Review",
        shortDesc: "Compile Taiwan-format PIF (16 items) & secure qualified Signatory sign-off",
        detail:
          "Assemble full PIF documentation (raw material specs, GMP ISO 22716 proof, exposure calculations, toxicological profiles) signed by a Taiwan-qualified Cosmetic Safety Signatory.",
        deliverables: ["16-Part Taiwan PIF Dossier", "Signed Safety Assessor Certificate"],
        owner: "Qualified Safety Assessor",
        typicalTiming: "Weeks 4-7",
      },
      {
        step: "04",
        title: "GMP Verification (ISO 22716 Readiness)",
        shortDesc: "Attach valid ISO 22716 certificate or Taiwan domestic GMP proof",
        detail:
          "Confirm manufacturing sites meet Taiwan Cosmetic Good Manufacturing Practice regulations (ISO 22716 certified factories smoothly align with documentary GMP sections inside PIF).",
        deliverables: ["GMP Compliance Verification", "Batch Coding File"],
        owner: "Manufacturer + NKB QA",
        typicalTiming: "Parallel",
      },
      {
        step: "05",
        title: "TFDA Electronic Notification",
        shortDesc: "Register product details onto TFDA Portal via local Taiwanese importer",
        detail:
          "Your designated Taiwanese Importer / Responsible Business logs into TFDA's Product Notification Platform, entering ingredient percentages, function, origin, and safety file reference.",
        deliverables: ["TFDA Portal Notification ID", "Payment & Submission Receipt"],
        owner: "Taiwan Importer / RP",
        typicalTiming: "Weeks 6-8",
      },
      {
        step: "06",
        title: "Traditional Chinese Label & Claims Review",
        shortDesc: "Draft Traditional Chinese INCI, warnings & claim-compliant cartons",
        detail:
          "Translate mandatory declarations into Traditional Chinese characters (plus optional INCI alongside Chinese text), double-checking against Taiwan's prohibited medical-claim decree.",
        deliverables: ["Traditional Chinese Label Audit", "E-Commerce Claims Guide"],
        owner: "NKB Labeling Team",
        typicalTiming: "Weeks 6-8",
      },
      {
        step: "07",
        title: "PIF Hosting & Local Inspection Readiness",
        shortDesc: "Keep live PIF accessible in Taiwan for municipal health audits",
        detail:
          "Maintain signed PIF records at the Taiwanese responsible business address for at least 5 years after last batch sale, updating notifications promptly upon any formula modification.",
        deliverables: ["Inspection Readiness Manual", "Annual Change Tracking"],
        owner: "Taiwan RP + NKB",
        typicalTiming: "Ongoing (5 Years)",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Taiwan PIF Phase & Signatory Rules Explorer",
    description: "Select a product segment to verify PIF applicability, safety testing needs, and Taiwanese GMP timelines.",
    cases: [
      {
        id: "phase1",
        label: "Phase 1: Specific-Purpose (Active)",
        tag: "Mandatory PIF Since July 2024",
        headline: "Sunscreens (UV Filters), Whitening Serums, Hair Dyes & Perm Lotions",
        explanation:
          "Formerly regulated via Specific-Purpose permits, these categories now require an active TFDA Electronic Notification backed by a completely signed Product Information File (PIF) and GMP compliance proof.",
        actionItems: [
          "Ensure PIF Part A/B and Safety Signatory attestation are archived in Taiwan immediately",
          "Attach valid SPF/PA clinical data or whitening active assay documentation inside PIF",
          "Verify active ingredient caps strictly conform to TFDA Restricted Substance Annexes",
        ],
      },
      {
        id: "phase2",
        label: "Phase 2: Baby, Lip, Eye & Oral",
        tag: "Mandatory PIF Since July 2025",
        headline: "Infant Shampoos, Mascara, Eye Creams, Lipsticks & Non-Medicated Toothpaste",
        explanation:
          "Products used around sensitive mucous membranes or infant skin sit under Phase 2 mandatory PIF enforcement - requiring tighter microbiological purity (< 100 CFU/g for infants/eyes) and documented gentle safety margins.",
        actionItems: [
          "Confirm lower microbiological acceptance criteria (< 100 CFU/g for eye & infant SKUs)",
          "Update PIF with target-population dermal/mucosal toxicological evaluation",
          "Ensure zero restricted allergens or eye-irritating preservatives above safe thresholds",
        ],
      },
      {
        id: "phase3",
        label: "Phase 3: All General Cosmetics",
        tag: "Mandatory PIF July 2026",
        headline: "Daily Serums, Moisturizers, Body Washes, Nail Lacquers & Perfumes",
        explanation:
          "Phase 3 brings all remaining everyday skincare, haircare, fragrance, and color cosmetics into full Taiwan PIF and GMP scope - meaning multi-SKU international brands should harmonize EU/ASEAN PIFs directly into Taiwan formats.",
        actionItems: [
          "Repurpose existing EU CPSR Part A/B safety studies to accelerate Taiwan PIF creation",
          "Audit older SKUs on TFDA Notification Portal before PIF enforcement checks",
          "Confirm ISO 22716 certificates are renewed across contract manufacturers",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "tw-signatory-language",
      eyebrow: "PIF Signatory & Language",
      title: "Taiwan Safety Signatory Qualifications & EU CPSR Reuse",
      paragraphs: [
        "Taiwan permits PIF technical sections to remain in either Traditional Chinese or English (except mandatory consumer artwork), enabling global brands to leverage existing European Cosmetic Product Safety Reports (CPSRs) substantially without re-testing.",
        "However, the Taiwanese Cosmetic Product Information File Management Regulations enforce dedicated Safety Signatory qualification credentials: the signatory must hold relevant pharmacy/toxicology/medicine/cosmetic science credentials AND complete approved Taiwan regulatory training hours (or meet foreign signatory equivalence criteria recognized by TFDA).",
      ],
      bullets: [
        "Conversion of EU CPSR Part A/B into Taiwan's 16-item PIF table structure",
        "Safety Signatory credential verification & annual retraining tracking",
        "Archiving raw material SDS, allergen matrices, and batch release tests inside Taiwan",
      ],
    },
    {
      id: "tw-label-tchinese",
      eyebrow: "Labelling Mandates",
      title: "Traditional Chinese Artwork & Taiwan Heavy Metal Caps",
      paragraphs: [
        "Taiwan mandates Traditional Chinese primary/secondary labelling displaying Product Name, Use, Directions, Manufacturing Date + Shelf Life (or Expiry), Full Ingredients (INCI or Chinese), Origin, Net Weight, Precautions, and Taiwanese Manufacturer/Importer name, address, and telephone.",
      ],
      bullets: [
        "Prohibition against Simplified Chinese scripts on Taiwan domestic retail shelves",
        "Mandatory English INCI OR Traditional Chinese full-ingredient declaration per TFDA rules",
        "Strict heavy-metal ceilings (Lead <= 10 ppm, Arsenic <= 3 ppm, Mercury <= 1 ppm, Cadmium <= 5 ppm)",
      ],
      callout: {
        title: "Strict Claims & Influencer Enforcement",
        text: "Municipal health bureaus across Taipei, Taichung, and Kaohsiung issue immediate administrative fines when cosmetic labels or e-commerce listings promise physiological changes, anti-inflammation, or hair follicle growth.",
      },
    },
  ],
  serviceCards: [
    {
      title: "TFDA Formula & Positive List Screen",
      desc: "Audit against Taiwan's banned/restricted lists, UV filter maxima, preservatives, and heavy-metal specifications.",
      deliverable: "Taiwan Formula Compliance Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Taiwan 16-Item PIF Assembly",
      desc: "Adapt existing EU/ASEAN CPSRs into TFDA-compliant PIF structures covering Phase 1, 2, and 3 portfolios.",
      deliverable: "Inspection-Ready Taiwan PIF File",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Qualified Signatory Assessment",
      desc: "Coordinating toxicological safety sign-offs aligned with TFDA Cosmetic Safety Signatory requirements.",
      deliverable: "Signed Safety Assessor Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "TFDA Electronic Notification Prep",
      desc: "Data formatting and ingredient schedule preparation supporting clean TFDA portal registration by your importer.",
      deliverable: "TFDA Notification Input Sheet",
    },
    {
      title: "Traditional Chinese Label Audit",
      desc: "Artwork verification covering Traditional Chinese mandatory clauses, shelf-life formatting, and INCI listings.",
      deliverable: "Annotated Taiwan Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Taiwan Claims & Ads Scrub",
      desc: "Eliminating medical or high-fine prohibited keywords from cartons, pamphlets, and Shopee/Momo listings.",
      deliverable: "Compliant Claims Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Traditional Chinese Name",
      rule: "Declared in Traditional Chinese exactly matching TFDA electronic notification without misleading therapeutic titles.",
      check: "Simplified Chinese scripts are barred for Taiwan consumer retail labels.",
    },
    {
      pin: "02",
      zone: "Purpose & Directions",
      rule: "Clear Traditional Chinese description of intended cosmetic use and directions compliant with TFDA advertising decrees.",
      check: "Exclude prohibited phrases implying physiological cell change or medical healing.",
    },
    {
      pin: "03",
      zone: "Full Ingredient List",
      rule: "Standard international INCI names (or official Traditional Chinese equivalents) listed in descending concentration order.",
      check: "Active Specific-Purpose ingredients (e.g., UV filters) must match declared percentages.",
    },
    {
      pin: "04",
      zone: "Taiwan Importer Name & Phone",
      rule: "Mandatory Taiwanese importer / brand owner corporate name, domestic physical address, and customer service phone.",
      check: "Must align identically with the Importer entity named inside your Taiwan PIF & TFDA portal.",
    },
    {
      pin: "05",
      zone: "Net Weight / Volume & Origin",
      rule: "Metric weight/volume alongside Country of Origin declared cleanly in Traditional Chinese.",
      check: "Confirm origin phrasing obeys Taiwan customs marking precision.",
    },
    {
      pin: "06",
      zone: "Mfg Date & Shelf Life / Expiry",
      rule: "Mandatory declaration of Manufacture Date & Shelf Life duration, OR clear YYYY/MM Expiration Date + Batch Code.",
      check: "Matches batch release testing and real-time stability timelines inside your Taiwan PIF.",
    },
    {
      pin: "07",
      zone: "Preservation & Safety Cautions",
      rule: "Traditional Chinese storage directions and statutory warnings (including specific cautions for acids, aerosols, or UV products).",
      check: "Verify specific TFDA allergen/warning wordings for hair dyes and AHA exfoliants.",
    },
  ],
  faqs: [
    {
      q: "Can EU Cosmetic Product Safety Reports (CPSRs) be reused for a Taiwan PIF?",
      a: "Yes. Much of the toxicological profile, ingredient data, stability, and microbiological content from an EU CPSR can be reused inside a Taiwan PIF, provided the full 16-item Taiwan dossier checklist is assembled and signed off by an appropriately qualified Safety Signatory.",
    },
    {
      q: "Does Taiwan still require Specific-Purpose Cosmetic licenses?",
      a: "No - legacy Specific-Purpose registration permits have formally ended under Taiwan's updated Cosmetic Hygiene and Safety Act, replaced across all categories by Electronic TFDA Notification plus mandatory Product Information Files (PIF).",
    },
    {
      q: "Must the entire PIF be translated into Traditional Chinese?",
      a: "No. TFDA permits scientific and technical PIF sections to be held in English or Traditional Chinese, though inspectors can ask for Chinese translations of targeted summaries during an audit; only consumer labels require Traditional Chinese.",
    },
    {
      q: "Are animal tests permitted for cosmetic compliance in Taiwan?",
      a: "No. Taiwan strictly banned routine animal testing for finished cosmetics and cosmetic ingredients under its amended Act (subject only to narrow public-health exceptions approved by authorities).",
    },
  ],
  relatedMarkets: [
    { code: "cn", name: "China", tagline: "CSAR, NMPA & IECIC Screening", to: "/industries/cosmetics/china-cosmetics-regulatory-compliance" },
    { code: "jp", name: "Japan", tagline: "PMD Act, MAH & Quasi-Drugs", to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance" },
    { code: "kr", name: "South Korea", tagline: "MFDS Functional & KPTA EDI", to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance" },
    { code: "asean", name: "ASEAN", tagline: "ACD Notification & BPOM/Halal", to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Transition Seamlessly Under Taiwan's Mandatory PIF Regime",
  ctaSubtitle:
    "Convert EU or global dossiers into inspection-ready TFDA Notifications, signed PIFs, and Traditional Chinese cartons.",
};

function TaiwanCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Taiwan Cosmetics Regulatory Compliance & TFDA PIF Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
              areaServed: "Taiwan",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Taiwan", item: "https://www.nkbregovanta.com/industries/cosmetics/taiwan-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={taiwanData} />
    </>
  );
}
