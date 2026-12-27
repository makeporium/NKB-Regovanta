import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/mocra-compliance-usa-cosmetics",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "US MoCRA Cosmetics Compliance & FDA Listing | NKB Regovanta" },
      {
        name: "description",
        content:
          "US MoCRA compliance services: FDA Cosmetics Direct FEI registration, annual SPL product listings, Section 608 safety substantiation, US Agent & SAE SOPs.",
      },
      { property: "og:title", content: "US MoCRA Cosmetics Compliance & FDA Listing | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "US MoCRA compliance services: FDA Cosmetics Direct FEI registration, annual SPL product listings, Section 608 safety substantiation, US Agent & SAE SOPs.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/mocra-compliance-usa-cosmetics",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "US MoCRA Cosmetics Compliance & FDA Listing | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "US MoCRA compliance services: FDA Cosmetics Direct FEI registration, annual SPL product listings, Section 608 safety substantiation, US Agent & SAE SOPs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/mocra-compliance-usa-cosmetics",
      },
    ],
  }),
  component: MoCRACompliancePage,
});

const mocraData: CosmeticPageData = {
  heroVariant: "centered-executive",
  flagCode: "mocra",
  regionLabel: "MoCRA Compliance (US)",
  h1: "US MoCRA Cosmetics Compliance & FDA Registration",
  subtitle: "FDA Cosmetics Direct FEI Registration, SPL Product Listing, Section 608 Safety Proof & US Agent",
  heroSummary:
    "Enacted as the largest expansion of US FDA cosmetic oversight since 1938, the Modernization of Cosmetics Regulation Act of 2022 (MoCRA) creates enforceable federal obligations across every brand owner and manufacturing plant selling into the United States - from mandatory electronic FEI/SPL filings to documented toxicological safety substantiation and mandatory recall powers.",
  heroVisual: {
    placeholderId: "cosmetics-mocra-hero",
    title: "FDA Cosmetics Direct & MoCRA Section 608 Safety Architecture",
    suggestedVisual:
      "Placeholder for MoCRA regulatory visual: Digital Cosmetics Direct SPL submission UI motif alongside US safety substantiation binder",
  },
  snapshotStats: [
    { label: "Enacted Statute", value: "MoCRA (Consolidated Appropriations Act 2023)" },
    { label: "Filing Portal", value: "US FDA Cosmetics Direct (SPL Format)" },
    { label: "Key Statutory Pillars", value: "FEI, SPL Listing, Safety Proof & SAE" },
    { label: "Safety Mandate", value: "FD&C Act Section 608 Substantiation" },
  ],
  frameworkOverview: {
    heading: "Core Statutory Obligations Under US MoCRA",
    paragraphs: [
      "Prior to MoCRA, US cosmetic registration operated largely through the legacy Voluntary Cosmetic Registration Program (VCRP). Today, MoCRA grants the FDA explicit statutory authority to suspend facility registrations, compel mandatory safety recalls when products pose serious adverse health risks, access manufacturing safety records, and issue cGMP inspection citations.",
      "Responsibility under MoCRA rests across two core parties: Manufacturing/Processing Facilities (both domestic US plants and foreign factories exporting finished or primary-packaged cosmetics to the US) must register their site and renew every two years; meanwhile, the Responsible Person - defined as the manufacturer, packer, or distributor whose name appears on the label under FD&C Sec. 609(a) - must submit Product Listings, keep Section 608 safety substantiation on file, and report Serious Adverse Events within 15 business days.",
      "NKB Regovanta builds cohesive MoCRA compliance systems for both international exporters and US-based brands, aligning DUNS/FEI identifiers, Cosmetics Direct SPL submissions, toxicologist-signed safety dossiers, and label AE contact blocks.",
    ],
    keyHighlights: [
      {
        title: "Facility Registration & FEI Renewal Cycle",
        desc: "New facilities manufacturing cosmetics for the US must register within 60 days of starting operations and maintain biennial (2-year) FDA renewals alongside verifiable US Agent contacts.",
      },
      {
        title: "Cosmetic Product Listing (120-Day Window)",
        desc: "New cosmetic SKUs must be listed within 120 days of commercial US marketing and updated annually (with flexible formulation grouping for shades/fragrances).",
      },
      {
        title: "FD&C Section 608 Adequate Safety Substantiation",
        desc: "The Responsible Person must preserve rigorous toxicological analyses, studies, and tests sufficient to support reasonable certainty of product safety - easily leveraged from an EU-style CPSR.",
      },
    ],
  },
  flowchart: {
    heading: "Turnkey 7-Stage US MoCRA Implementation Roadmap",
    subheading: "Execute every statutory MoCRA deliverable systematically before FDA inspection windows.",
    stages: [
      {
        step: "01",
        title: "Exemption & Scope Audit",
        shortDesc: "Check Small Business Status",
        owner: "NKB MoCRA Strategy",
        typicalTiming: "2 Days",
        detail:
          "Evaluate 3-year rolling average US sales (< $1M exemption eligibility) AND product risk exceptions (eye-area, internal, injectable, or >=24h stay-on items are NEVER exempt!).",
        deliverables: [
          "Small Business Exemption determination",
          "Eye/mucous-membrane risk exception audit",
          "Contract manufacturer vs brand role map",
        ],
      },
      {
        step: "02",
        title: "DUNS & FEI Acquisition",
        shortDesc: "Facility Registration Ready",
        owner: "Facility Liaison Team",
        typicalTiming: "5 - 10 Days",
        detail:
          "Secure Dun & Bradstreet DUNS identifiers and request FDA Establishment Identifier (FEI) numbers for every domestic or overseas contract manufacturing/packing plant.",
        deliverables: [
          "Verified DUNS & FDA FEI numbers",
          "Foreign facility US Agent appointment",
          "Site activity scope mapping",
        ],
      },
      {
        step: "03",
        title: "Section 608 Safety Dossier",
        shortDesc: "Toxicological Safety Proof",
        owner: "Qualified Safety Assessor",
        typicalTiming: "1 - 2 Weeks",
        detail:
          "Compile quantitative toxicological risk evaluations, Margin of Safety (MoS) proof, microbiological purity, stability curves, and supplier impurity data fulfilling Section 608.",
        deliverables: [
          "MoCRA Sec. 608 Safety Substantiation File",
          "Adaptation from existing EU/UK CPSR",
          "Record retention readiness audit",
        ],
      },
      {
        step: "04",
        title: "Label Contact & Allergen Audit",
        shortDesc: "AE Contact, Salon Use & Fragrance",
        owner: "US Labeling Team",
        typicalTiming: "4 - 6 Days",
        detail:
          "Add mandatory US domestic address, telephone number, or electronic AE reporting contact onto packaging, verify Professional Use declarations, and check expanded fragrance allergen prep.",
        deliverables: [
          "MoCRA label compliance checklist",
          "Salon / Professional-Only box audit",
          "Fragrance allergen disclosure roadmap",
        ],
      },
      {
        step: "05",
        title: "Facility Portal Registration",
        shortDesc: "FDA Cosmetics Direct Filing",
        owner: "Regulatory Operations",
        typicalTiming: "2 - 3 Days",
        detail:
          "Submit electronic Facility Registration via FDA Cosmetics Direct (or SPL submission) covering brand names manufactured and authorized US Agent details.",
        deliverables: [
          "Submitted FEI Facility Receipt",
          "2-year biennial renewal calendar",
          "CMO confirmation for brand owners",
        ],
      },
      {
        step: "06",
        title: "Product Listing (SPL)",
        shortDesc: "Category Codes & Full INCI",
        owner: "Regulatory Operations",
        typicalTiming: "3 - 5 Days",
        detail:
          "File Cosmetic Product Listings inside Cosmetics Direct linking each SKU to active manufacturing FEI numbers, cosmetic category codes, and complete ingredient lists.",
        deliverables: [
          "Active FDA SPL Listing Receipt",
          "Annual update / reformulation calendar",
          "Multi-shade SKU grouping optimization",
        ],
      },
      {
        step: "07",
        title: "15-Day SAE & cGMP System",
        shortDesc: "Adverse Event & Record Inspection",
        owner: "Vigilance & Quality Team",
        typicalTiming: "Continuous",
        detail:
          "Establish compliant 15-business-day Serious Adverse Event reporting SOPs (death, hospitalization, disfigurement, severe rash/infection), 6-year log storage, and upcoming FDA cGMP alignment.",
        deliverables: [
          "15-day MedWatch SAE triage SOP",
          "3-year / 6-year AE record binder",
          "FDA cGMP readiness gap assessment",
        ],
      },
    ],
  },
  decisionWidget: {
    heading: "MoCRA Practical Decision Matrix: Exemptions, Deadlines & Responsibilities",
    description:
      "Select a MoCRA rule below to clarify common misunderstandings between Responsible Persons and Contract Manufacturers.",
    cases: [
      {
        id: "mocra-exemptions",
        label: "Small Business Exemption Rules",
        tag: "< $1M Threshold + Trap",
        headline: "Why Many Indie Brands Under $1M Still Cannot Claim Exemption",
        explanation:
          "MoCRA exempts certain small businesses averaging under $1,000,000/year in gross US cosmetic sales over the past 3 years from FEI Registration, SPL Listing, and upcoming cGMP rules. HOWEVER, ANY SKU intended for use around eyes, injected, internal use, or altering appearance >24 hours (long-wear lash serum, eyeliner, eyebrow tint, gel polish) forfeits the exemption!",
        actionItems: [
          "Separate eye-area SKUs (mascara, eyeshadow, eye cream, lash serum) immediately",
          "Remember: Even FULLY exempt small businesses STILL MUST keep Section 608 Safety Proof and report 15-day SAEs!",
          "Verify 3-year rolling USD sales with retail wholesale projections",
          "Confirm retail buyers (Amazon, Sephora, Ulta) do not mandate FEI/SPL contractually anyway",
        ],
      },
      {
        id: "mocra-cmo",
        label: "Brand Owner vs Contract Manufacturer",
        tag: "Dual Roles",
        headline: "Who Files FEI Registration vs Who Files SPL Product Listing?",
        explanation:
          "MoCRA divides registration duties cleanly: the Contract Manufacturer (CMO) manufacturing or filling bulk packaging must register its factory (FEI), while the Brand / Responsible Person named on the consumer label submits Product Listings (referencing the CMO's FEI number).",
        actionItems: [
          "Request active FDA FEI number directly from every contract filler/manufacturer",
          "Ensure foreign CMOs designate an active US Agent before shipping to the US",
          "Contract packers solely performing final outer labelling/re-shipping may trigger fewer facility steps - confirm scope carefully",
          "Keep signed quality technical agreements defining SAE sharing between CMO & Brand",
        ],
      },
      {
        id: "mocra-sae",
        label: "15-Day Serious Adverse Event Reporting",
        tag: "Mandatory for All Brands",
        headline: "Strict 15-Business-Day FDA Reporting Clock & Updated Label Contacts",
        explanation:
          "Under MoCRA Section 605, ANY health event involving inpatient hospitalization, significant disfigurement (such as severe persistent rashes, third-degree burns, significant hair loss, or persistent infections), birth defects, or medical intervention must be reported to the FDA via MedWatch 3500A within 15 business days - WITH copy of the product label.",
        actionItems: [
          "Add US phone, postal address, or dedicated electronic web/email AE intake onto labels",
          "Train customer support & social teams to spot & escalate medical complaints in 24h",
          "Track follow-up medical information for 1 full year after initial SAE submission",
          "Retain adverse event logs for 6 years (3 years if qualifying small business)",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "mocra-sec608",
      eyebrow: "Section 608 Safety",
      title: "Building Defensible FDA MoCRA Safety Substantiation Without Unnecessary Animal Tests",
      paragraphs: [
        "MoCRA legally forbids marketing any cosmetic without adequate safety substantiation maintained by the Responsible Person. While FDA has not mandated one single rigid format like the EU CPSR, the law defines 'adequate substantiation' as tests, studies, research, or toxicological analyses considered qualified by scientific experts to support reasonable certainty of safety.",
        "MoCRA also explicitly affirms Congress's sense supporting non-animal alternative toxicological methods. If your brand already holds a qualified toxicologist-signed CPSR, NKB Regovanta swiftly adapts it into a clean US MoCRA Section 608 Safety Substantiation Binder incorporating US exposure assumptions.",
      ],
      bullets: [
        "Toxicological profiles, MoS safety buffers & Margin of Exposure calculations",
        "Preservative efficacy (ISO 11930 / USP <51>), stability & heavy-metal batch proof",
        "Immediate digital availability if FDA exercises Section 606/610 record inspection authority",
      ],
      learnMoreTo: "/industries/cosmetics/mocra-us-agent",
      learnMoreLabel: "Learn more about MoCRA US Agent",
    },
    {
      id: "mocra-cgmp",
      eyebrow: "Sec. 606, Sec. 3504 Talc & Sec. 3506 PFAS",
      title: "FDA Cosmetic cGMP Readiness, Talc Testing, PFAS & State Rules",
      paragraphs: [
        "MoCRA authorizes mandatory federal Cosmetic Good Manufacturing Practice (cGMP) regulations aligned closely with ISO 22716 international standards, standardized asbestos testing protocols for talc-containing cosmetics (Sec. 3504), federal PFAS safety evaluation (Sec. 3506), and mandatory on-pack disclosure of designated fragrance allergens.",
        "Crucially, Section 614(b) preserves individual states' authority to ban or restrict specific ingredients - meaning California Prop 65, AB 2762/2771 PFAS bans, and CSCP reporting continue applying alongside federal MoCRA compliance.",
      ],
      bullets: [
        "ISO 22716 gap audit bridging existing factory QA toward US FDA cGMP compliance",
        "Sec. 3504 Talc asbestos testing & Sec. 3506 PFAS exposure screening",
        "Preserved state rules under Sec. 614(b) across California & Washington",
      ],
      learnMoreTo: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
      learnMoreLabel: "Explore California State Rules",
    },
  ],
  serviceCards: [
    {
      title: "US Agent & FDA FEI Registration",
      desc: "Complete DUNS verification, FDA Establishment Identifier filing, Cosmetics Direct registration, biennial renewals, and US Agent representation.",
      deliverable: "FDA FEI Registration Confirmation",
      learnMoreTo: "/industries/cosmetics/mocra-us-agent",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Cosmetic Product Listing (SPL)",
      desc: "Submission of initial SKU listings, shade/fragrance variants, and annual renewals linking your Responsible Person entity to manufacturing FEIs.",
      deliverable: "Official FDA Product Listing Receipts",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Section 608 Safety Substantiation",
      desc: "Toxicologist-signed MoCRA safety substantiation reports built cleanly from toxicological databases and lab data - or converted from EU CPSRs.",
      deliverable: "Signed US Section 608 Safety File",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "MoCRA Packaging & Label Audit",
      desc: "Label verification incorporating AE electronic/phone contact details, salon professional notices, FPLA net weights, and US INCI conventions.",
      deliverable: "Annotated MoCRA Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "15-Day SAE & California Compliance",
      desc: "Written Standard Operating Procedures for Serious Adverse Event reporting alongside California Prop 65/CSCP screening.",
      deliverable: "MoCRA Vigilance & California Pack",
      learnMoreTo: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
      learnMoreLabel: "Learn more",
    },
    {
      title: "ISO 22716 / FDA cGMP & Formula Review",
      desc: "Pre-inspection quality gap audit paired with 21 CFR color additive and allergen ingredient verification.",
      deliverable: "Cosmetic cGMP & Formula Readiness Plan",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Was the FDA's legacy VCRP portal replaced by MoCRA?",
      a: "Yes. The legacy Voluntary Cosmetic Registration Program (VCRP) was permanently discontinued in 2023 and replaced by the mandatory FDA Cosmetics Direct portal using Structured Product Labeling (SPL) architecture.",
    },
    {
      q: "Can a foreign brand register its own facility without a US office?",
      a: "A foreign facility can own its registration, PROVIDED it officially designates a US Agent located within the United States inside the Cosmetics Direct filing.",
    },
    {
      q: "Does registering a product on Cosmetics Direct mean the FDA has approved my product?",
      a: "No. MoCRA explicitly prohibits implying FDA approval from facility registration or product listing numbers. Registration fulfills mandatory statutory disclosure; safety substantiation and lawful claims remain the Responsible Person's duty.",
    },
    {
      q: "What happens if an online marketplace like Amazon asks for our MoCRA proof?",
      a: "Retailers increasingly demand your active FDA Facility Registration Number (FEI), Product Listing receipt, US Agent proof, and Section 608 safety confirmation before activating or retaining ASINs.",
    },
  ],
  relatedMarkets: [
    { code: "us", name: "United States", tagline: "FD&C Act, Colorants & OTC Check", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "ca-us", name: "California (US)", tagline: "Prop 65, CSCP & PFAS Bans", to: "/industries/cosmetics/california-cosmetics-regulatory-compliance" },
    { code: "ca", name: "Canada", tagline: "Health Canada CNF & Hotlist", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
    { code: "gb", name: "United Kingdom", tagline: "UK RP, SCPN & GB CPSR", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Achieve Full US FDA MoCRA Compliance Without Delays",
  ctaSubtitle:
    "Let NKB Regovanta handle your US Agent designation, Cosmetics Direct FEI/SPL filings, Section 608 safety substantiation, and SAE vigilance SOPs.",
};

function MoCRACompliancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "US FDA MoCRA Cosmetics Compliance Consulting Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/mocra-compliance-usa-cosmetics",
              areaServed: "United States",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "MoCRA Compliance (US)", item: "https://www.nkbregovanta.com/industries/cosmetics/mocra-compliance-usa-cosmetics" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={mocraData} />
    </>
  );
}
