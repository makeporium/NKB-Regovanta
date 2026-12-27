import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/china-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "China NMPA Cosmetics Registration & CSAR | NKB Regovanta" },
      {
        name: "description",
        content:
          "China NMPA cosmetics filing & registration under CSAR: Domestic Responsible Person (DRP), IECIC 2021 screening, Full Safety Assessments & animal-test waivers.",
      },
      { property: "og:title", content: "China NMPA Cosmetics Registration & CSAR | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "China NMPA cosmetics filing & registration under CSAR: Domestic Responsible Person (DRP), IECIC 2021 screening, Full Safety Assessments & animal-test waivers.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/china-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "China NMPA Cosmetics Registration & CSAR | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "China NMPA cosmetics filing & registration under CSAR: Domestic Responsible Person (DRP), IECIC 2021 screening, Full Safety Assessments & animal-test waivers.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/china-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: ChinaCosmeticsPage,
});

const chinaData: CosmeticPageData = {
  heroVariant: "navy-editorial",
  flagCode: "cn",
  regionLabel: "China",
  h1: "China NMPA Cosmetics Registration & CSAR Compliance",
  subtitle: "NMPA Ordinary Notification vs Special Registration, IECIC Screening, DRP Mandate & Animal-Testing Exemption",
  heroSummary:
    "Governed by China's Cosmetic Supervision and Administration Regulation (CSAR) and administered by the National Medical Products Administration (NMPA), China operates one of the world's most technically demanding cosmetic approval regimes. Compliant entry spans IECIC ingredient screening, mandatory Full Cosmetic Safety Assessments (CSAR Full Version), Chinese lab testing coordination, Domestic Responsible Person (DRP) appointment, and strategic cruelty-free exemption pathways.",
  heroVisual: {
    placeholderId: "cosmetics-china-hero",
    title: "NMPA CSAR Filing & Simplified Chinese Artwork",
    suggestedVisual:
      "Placeholder for China cosmetics regulatory visual: luxury cosmetic serum packaging with Simplified Chinese label next to NMPA CSAR safety file",
  },
  snapshotStats: [
    { label: "Regulatory Authority", value: "NMPA (National Medical Products Admin.)" },
    { label: "Primary Statute", value: "CSAR (Decree No. 727)" },
    { label: "Local Legal Mandate", value: "Domestic Responsible Person (DRP)" },
    { label: "Cruelty-Free Route", value: "GMP Certificate + Full Safety Assessment" },
  ],
  frameworkOverview: {
    heading: "Core Architecture of China CSAR & NMPA Cosmetic Oversight",
    paragraphs: [
      "Implemented through the Cosmetic Supervision and Administration Regulation (CSAR), China separates finished cosmetics into two legally distinct tracks: Ordinary Cosmetics (General Cosmetics subject to pre-import electronic notification/filing) and Special Cosmetics (covering hair dyes, perms, anti-freckle/whitening products, sunscreens, anti-hair-loss products, and new-efficacy claims subject to full technical registration and prior certificate issuance).",
      "Crucially, every imported cosmetic must verify that 100% of raw materials appear on China's Inventory of Existing Cosmetic Ingredients in China (IECIC 2021) or complete dedicated New Cosmetic Ingredient (NCI) notification/registration first. Furthermore, NMPA has transitioned to enforcing the Full Version Cosmetic Safety Assessment Report alongside ingredient raw-material safety submission codes.",
      "While non-special general cosmetics manufactured under recognized Good Manufacturing Practice certification (issued by an official government health authority such as EU Member State authorities, UK, or regional agencies) can unlock the statutory Animal-Testing Exemption pathway, every dossier still demands accredited Chinese laboratory microbiological, heavy metal, stability, and efficacy substantiation tests prior to portal submission.",
    ],
    keyHighlights: [
      {
        title: "Full Safety Assessment & Ingredient Submission Codes",
        desc: "Every raw material used in an NMPA-notified or registered formula requires raw-material safety documentation (Manufacturer Quality Spec or Raw Material Code) integrated into China's Full Safety Assessment Report.",
      },
      {
        title: "Animal-Testing Exemption Eligibility Audit",
        desc: "Cruelty-free Ordinary Cosmetics qualify for exemption from Chinese toxicological animal testing when supported by government-issued GMP accreditation, full safety assessment evidence, and exclusion of infant/new-ingredient categories.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage China NMPA CSAR Registration & Market Entry Workflow",
    subheading: "Click each phase to trace pre-market testing, DRP notarization, Chinese lab testing, and NMPA filing checkpoints.",
    stages: [
      {
        step: "01",
        title: "IECIC & Classification Triage",
        shortDesc: "Verify every substance in IECIC 2021 & separate Ordinary vs Special SKUs",
        detail:
          "Quantitative formulas are audited ingredient-by-ingredient against IECIC 2021 limits, Safety and Technical Standards for Cosmetics (STSC), prohibited lists, and NMPA functional classifications.",
        deliverables: ["IECIC Ingredient Audit", "Ordinary vs Special Classification"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "DRP Authorization & Account Setup",
        shortDesc: "Notarized & apostilled authorization of Domestic Responsible Person",
        detail:
          "Overseas brand owners appoint a qualified Chinese legal entity (DRP) responsible for product safety, adverse event reporting, and portal management via notarized Power of Attorney.",
        deliverables: ["DRP POA & Apostille Pack", "NMPA User Account Activation"],
        owner: "Brand + DRP Partner",
        typicalTiming: "Weeks 2-5",
      },
      {
        step: "03",
        title: "Raw Material Codes & Full Safety Report",
        shortDesc: "Collect ingredient safety submission codes & author CSAR Safety Assessment",
        detail:
          "Supplier Annex 14 raw-material specs or NMPA platform codes are collected alongside toxicology Margin of Safety modeling to compile China's Full Version Safety Assessment.",
        deliverables: ["Raw Material Code Tracker", "CSAR Full Safety Assessment"],
        owner: "NKB Toxicology Team",
        typicalTiming: "Weeks 3-6",
      },
      {
        step: "04",
        title: "Accredited Chinese Lab Testing",
        shortDesc: "Ship physical samples for STSC physiochemical, micro & efficacy tests",
        detail:
          "Samples undergo mandatory testing at NMPA-accredited laboratories in China covering heavy metals, microbiology, stability, SPF/whitening human trials (Special), or claim substantiation.",
        deliverables: ["NMPA-Accredited Lab Reports", "Human Patch / Efficacy Proofs"],
        owner: "Accredited Lab + NKB",
        typicalTiming: "Weeks 5-12",
      },
      {
        step: "05",
        title: "Animal-Testing Exemption Check",
        shortDesc: "Attach official government GMP certificate & non-exempt filter check",
        detail:
          "For non-child Ordinary Cosmetics utilizing existing IECIC ingredients, recognized government-authority GMP documentation is authenticated to waive pre-market animal testing.",
        deliverables: ["Authenticated GMP Dossier", "Exemption Eligibility File"],
        owner: "Brand + NKB QA",
        typicalTiming: "Parallel",
      },
      {
        step: "06",
        title: "Simplified Chinese Label & NMPA Filing",
        shortDesc: "Draft mandatory Chinese GB labels & file via NMPA online portal",
        detail:
          "Simplified Chinese INCI names, DRP contact details, execution standards, net weights, and expiry formats are prepared and filed on the NMPA portal for Notification (Ordinary) or Approval (Special).",
        deliverables: ["Simplified Chinese Artwork", "NMPA Filing Receipt / Certificate"],
        owner: "NKB China Desk + DRP",
        typicalTiming: "Weeks 12-16+",
      },
      {
        step: "07",
        title: "Post-Filing Inspection & Adverse Event Vigilance",
        shortDesc: "Manage 90-day post-filing technical reviews & annual portal reports",
        detail:
          "Respond to provincial/national NMPA post-filing dossier audits, keep annual Ordinary cosmetic notifications active via January-March reporting, and support CBSA customs clearance.",
        deliverables: ["Audit Deficiency Responses", "Annual CSAR Maintenance"],
        owner: "DRP + NKB Support",
        typicalTiming: "Ongoing Annual",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive China NMPA Pathway & Strategy Selector",
    description: "Inspect how product claims, ingredients, and retail channels shift your regulatory obligations in Mainland China.",
    cases: [
      {
        id: "ordinary",
        label: "Ordinary Cosmetic (Notification)",
        tag: "Fastest Direct-to-Market Path",
        headline: "Hydrating Serums, Cleansers, Makeup, Shampoos & Fragrances",
        explanation:
          "Standard cleansing, moisturizing, and beautifying formulas follow Electronic Notification rather than multi-month pre-approval. With proper lab reports, full safety assessments, and an official GMP certificate, cruelty-free exemption often applies.",
        actionItems: [
          "Verify 100% presence in IECIC 2021 without restricted actives",
          "Compile Full Safety Assessment + raw-material codes",
          "Submit online via DRP account and support 90-day post-filing review",
        ],
      },
      {
        id: "special",
        label: "Special Cosmetic (Registration)",
        tag: "Strict Pre-Market Certificate",
        headline: "Sunscreens (SPF/PA), Whitening / Spot-Correctors, Hair Dyes & Anti-Hair-Loss",
        explanation:
          "Special Cosmetics require full NMPA expert panel review and physical Registration Certificate approval before import or sale, plus mandatory human clinical efficacy testing inside accredited Chinese institutions.",
        actionItems: [
          "Schedule human SPF/UVA or whitening/anti-hair-loss trials in China",
          "Allow 6 to 12+ months for NMPA technical evaluation rounds",
          "Account for mandatory toxicological testing requirements where exemptions do not apply",
        ],
      },
      {
        id: "cbec",
        label: "Cross-Border E-Commerce (CBEC)",
        tag: "Bonded Retail Alternative",
        headline: "Selling Online Directly Into China via Tmall Global / JD Worldwide / Douyin",
        explanation:
          "Brands testing China consumer demand via cross-border bonded warehouses may sell imported consumer goods under personal-use CBEC rules without traditional NMPA general-trade filing, provided claims, positive-list eligibility, and overseas brand quality obligations are respected.",
        actionItems: [
          "Confirm SKU eligibility on China's CBEC Retail Import Positive List",
          "Ensure global origin labels do not trigger prohibited claim/ingredient blocks",
          "Plan parallel NMPA Ordinary filing ahead of offline retail expansion",
        ],
      },
      {
        id: "exemption",
        label: "Animal Testing Exemption",
        tag: "Cruelty-Free Pathway",
        headline: "Exempting Ordinary Imported Cosmetics from Animal Toxicology",
        explanation:
          "Under CSAR provisions, Ordinary cosmetics manufactured overseas can waive routine animal toxicological testing when backed by both a government-issued GMP certificate from the country of origin and a complete Safety Assessment Report.",
        actionItems: [
          "Secure official government-issued ISO 22716 / GMP certificate (private trade-body certs are rejected)",
          "Confirm zero claims targeting infants/children and zero New Cosmetic Ingredients",
          "Ensure multi-origin contract factories each hold recognized government GMP attestation",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "cn-iecic-efficacy",
      eyebrow: "Technical Standards",
      title: "IECIC Verification, Raw Material Safety Codes & Efficacy Claims Rules",
      paragraphs: [
        "Under China's Administrative Measures on Cosmetic Labeling and Efficacy Claim Evaluation Guidelines, every marketing claim on packaging or digital channels must correspond to scientific evidence archived as a public claim-abstract summary on NMPA's platform before market launch.",
        "Equally vital is the raw-material safety submission process: raw material suppliers generate unique NMPA ingredient safety submission codes (or provide detailed Annex 14 safety information covering impurity limits and heavy metals) so formulators can finish the Full Version Cosmetic Safety Assessment cleanly.",
      ],
      bullets: [
        "Mapping claim abstracts: Moisturizing, Firming, Anti-Wrinkle, Soothing & Sensitive Skin proofs",
        "Strict prohibition against medical, anti-inflammatory, disease-treatment, or cell-regeneration claims",
        "Audit of nanomaterials, restricted UV filters, preservatives & hair colorants against STSC tables",
      ],
    },
    {
      id: "cn-label-gb",
      eyebrow: "Packaging Rules",
      title: "Simplified Chinese Labeling & GB 5296.3 Mandatory Declarations",
      paragraphs: [
        "Even when overseas retail cartons are imported into China under general trade, fully compliant Simplified Chinese stickers or directly printed cartons must display official Simplified Chinese INCI names in descending order (with >= 0.1% and <= 0.1% grouped per CSAR Article 12), net contents, DRP company name/address, Country of Origin, Special/Ordinary filing number, and usage instructions.",
      ],
      bullets: [
        "Exact match between registered Chinese product name and Simplified Chinese label artwork",
        "Mandatory Chinese ingredient translations matching standard Chinese Cosmetic Ingredient Catalogue",
        "Clear distinction between Manufacturing Date + Shelf Life vs Expiration Date + Lot format",
      ],
      callout: {
        title: "Full Safety Assessment Mandatory Rule",
        text: "All new NMPA Ordinary and Special cosmetic filings now enforce the Full Version Safety Assessment rather than the interim simplified exposure track, making supplier impurity data and Margin of Safety (MoS) modeling non-negotiable from day one.",
      },
    },
  ],
  serviceCards: [
    {
      title: "IECIC 2021 & Formula Pre-Audit",
      desc: "Line-by-line review of INCI percentages, STSC maxima, nanomaterials, and Special vs Ordinary classification.",
      deliverable: "China Quantitative Formula Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "CSAR Full Safety Assessment",
      desc: "Compilation of China Full Version Cosmetic Safety Assessment Reports with toxicology data and ingredient codes.",
      deliverable: "NMPA Full Safety Assessment Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Raw Material Code Collection",
      desc: "Structured supplier coordination securing NMPA ingredient submission codes or Annex 14 technical sheets.",
      deliverable: "Verified Ingredient Safety File",
      learnMoreTo: "/industries/cosmetics/cosmetic-ingredient-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Free Sales Certificate & GMP Pack",
      desc: "Legalized Free Sales Certificates, origin GMP attestations, and cruelty-free exemption eligibility dossiers.",
      deliverable: "Cruelty-Free GMP & FSC Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Chinese Lab & Efficacy Coordination",
      desc: "Sample logistics planning and claim abstract preparation with 33 designated NMPA-accredited laboratories.",
      deliverable: "Test Plan & Claim Summary Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Simplified Chinese Artwork Check",
      desc: "Verification of Chinese INCI order, >0.1% / <=0.1% cutoff declarations, warnings, and DRP contact rules.",
      deliverable: "GB/CSAR Label Compliance Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
  ],
  labelHotspots: [
    {
      pin: "01",
      zone: "Chinese Product Name (Front Panel)",
      rule: "Must combine Trademark + Generic Name matching registered Simplified Chinese characters without misleading medical adjectives.",
      check: "Must align identically with the NMPA portal notification or Special registration certificate.",
    },
    {
      pin: "02",
      zone: "Full Simplified Chinese INCI",
      rule: "Mandatory standardized Chinese INCI order >=0.1% descending, plus a dedicated section for <=0.1% trace ingredients.",
      check: "Cross-check spelling directly against NMPA's official Chinese Cosmetic Ingredient Catalogue.",
    },
    {
      pin: "03",
      zone: "DRP & Origin Manufacturer",
      rule: "Must display full Chinese name and address of Domestic Responsible Person alongside overseas brand/factory details.",
      check: "Chinese sticker or primary box must include verified DRP Chinese street address.",
    },
    {
      pin: "04",
      zone: "NMPA Approval / Filing Code",
      rule: "Displays Special Registration Certificate number (or Ordinary Execution Standard / Filing number) before clearance.",
      check: "Required cleanly across customs declaration documents and e-commerce product pages.",
    },
    {
      pin: "05",
      zone: "Metric Net Weight / Volume",
      rule: "Clear metric units (g, kg, mL, L) complying with Chinese minimum character height rules.",
      check: "Net quantity height scales strictly by package volume under GB/JJF metrology standards.",
    },
    {
      pin: "06",
      zone: "Shelf Life & Production Date",
      rule: "Must declare Expiration Date + Production Batch OR Production Date + Shelf Life Duration in Chinese YYYYMMDD format.",
      check: "Unsupported PAO-only markings are routinely rejected at Mainland customs.",
    },
    {
      pin: "07",
      zone: "CSAR Mandatory Warnings",
      rule: "Include statutory precautions (e.g., children's warnings, sunscreens, aerosols, eye contact) in readable Chinese text.",
      check: "Match CSAR Article 12 & STSC annex warnings exactly as declared in filing.",
    },
  ],
  faqs: [
    {
      q: "Can a foreign brand enter China without conducting animal tests?",
      a: "Yes, Ordinary (General) imported cosmetics not marketed for infants/children and free of unapproved New Cosmetic Ingredients can obtain an animal-testing exemption if the brand provides an official government-issued GMP certificate from the country of manufacture alongside a Full Version Safety Assessment.",
    },
    {
      q: "How long does NMPA cosmetic filing or registration usually take?",
      a: "Ordinary Cosmetic notifications typically take around 3 to 5 months including accredited Chinese lab testing, raw material coding, and online filing, whereas Special Cosmetics (SPF, whitening, hair dye, anti-hair-loss) often take 8 to 14+ months due to human clinical trials and NMPA panel review.",
    },
    {
      q: "Does Hong Kong or Macau registration allow sale into Mainland China?",
      a: "No. Hong Kong and Macau operate independent systems from NMPA; selling in Mainland general trade requires dedicated Mainland NMPA Ordinary or Special compliance and a Mainland Domestic Responsible Person (DRP).",
    },
    {
      q: "Who can serve as the Domestic Responsible Person (DRP) in China?",
      a: "The DRP must be a legally registered enterprise inside Mainland China authorized in writing by the overseas brand owner to manage NMPA filings, adverse reactions, recalls, and customs compliance.",
    },
  ],
  relatedMarkets: [
    { code: "tw", name: "Taiwan", tagline: "TFDA Portal & Phased PIF", to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance" },
    { code: "kr", name: "South Korea", tagline: "MFDS Functional & KPTA EDI", to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance" },
    { code: "jp", name: "Japan", tagline: "PMD Act, MAH & Quasi-Drugs", to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance" },
    { code: "asean", name: "ASEAN", tagline: "ACD Notification & BPOM/Halal", to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Build a Clean, Audit-Ready China NMPA Filing Strategy",
  ctaSubtitle:
    "Prevent customs holds and raw-material bottlenecks with complete IECIC screening, Full Safety Assessments, and Simplified Chinese label compliance.",
};

function ChinaCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "China Cosmetics Regulatory Compliance & NMPA CSAR Filing Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/china-cosmetics-regulatory-compliance",
              areaServed: "China",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "China", item: "https://www.nkbregovanta.com/industries/cosmetics/china-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={chinaData} />
    </>
  );
}
