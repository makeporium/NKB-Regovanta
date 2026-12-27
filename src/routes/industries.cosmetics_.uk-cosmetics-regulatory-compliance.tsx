import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/uk-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK Cosmetics Regulatory & SCPN Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "UK Cosmetics Regulation SI 2019/696 services: UK Responsible Person (RP), OPSS SCPN notifications, GB CPSR Part A/B, PIF, and Northern Ireland EU rules.",
      },
      { property: "og:title", content: "UK Cosmetics Regulatory & SCPN Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "UK Cosmetics Regulation SI 2019/696 services: UK Responsible Person (RP), OPSS SCPN notifications, GB CPSR Part A/B, PIF, and Northern Ireland EU rules.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/uk-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK Cosmetics Regulatory & SCPN Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "UK Cosmetics Regulation SI 2019/696 services: UK Responsible Person (RP), OPSS SCPN notifications, GB CPSR Part A/B, PIF, and Northern Ireland EU rules.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/uk-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: UKCosmeticsPage,
});

const ukData: CosmeticPageData = {
  heroVariant: "navy-editorial",
  flagCode: "gb",
  regionLabel: "United Kingdom",
  h1: "Cosmetics Regulatory Services in the UK",
  subtitle: "UK Responsible Person (RP), OPSS SCPN Notifications, GB CPSR & Northern Ireland Protocol",
  heroSummary:
    "Following Brexit, Great Britain (England, Scotland, and Wales) operates an independent cosmetics regulatory regime enforced by the Office for Product Safety and Standards (OPSS), while Northern Ireland continues applying EU rules under the Windsor Framework. NKB Regovanta ensures dual-readiness across UK RP appointments, SCPN submissions, diverging GB Annexes, and English-language packaging compliance.",
  heroVisual: {
    placeholderId: "cosmetics-uk-hero",
    title: "Great Britain & Northern Ireland Cosmetics Access",
    suggestedVisual:
      "Placeholder for UK editorial visual: British retail beauty packaging inspection alongside OPSS/SCPN dossier checklist",
  },
  snapshotStats: [
    { label: "Competent Authority", value: "OPSS (UK Gov) & Trading Standards" },
    { label: "Great Britain Mandate", value: "UK-Based Responsible Person (UK RP)" },
    { label: "UK Portal", value: "SCPN (Submit Cosmetic Product Notifications)" },
    { label: "Northern Ireland", value: "Follows EU (EC) 1223/2009 + CPNP" },
  ],
  frameworkOverview: {
    heading: "Great Britain vs Northern Ireland: Understanding Post-Brexit Cosmetic Law",
    paragraphs: [
      "Under Schedule 34 of the Product Safety and Metrology etc. (Amendment etc.) (EU Exit) Regulations 2019, Great Britain retained and adapted Regulation (EC) No 1223/2009 into domestic UK Cosmetics Law. Although foundational safety principles mirror Europe's structure, ongoing regulatory divergence creates real operational differences that brands cannot overlook.",
      "Every cosmetic sold in England, Scotland, or Wales must name an established UK Responsible Person on its packaging, maintain a Great Britain Product Information File (PIF) in English including a signed CPSR, and lodge a separate pre-market notification in the UK Submit Cosmetic Product Notifications (SCPN) database.",
      "Meanwhile, Northern Ireland aligns with EU Regulation 1223/2009 under the Windsor Framework - meaning SKUs placed directly in Northern Ireland require EU RP / CPNP compliance, whereas qualifying Northern Ireland goods enjoy unfettered GB access. NKB Regovanta helps brands streamline both channels cleanly.",
    ],
    keyHighlights: [
      {
        title: "Diverging GB Ingredient Annexes (BHT, Koyic Acid, H4CBD, CMRs)",
        desc: "Since leaving the EU single market, Great Britain's SAG-CS scientific advisory group issues independent amendment Statutory Instruments covering preservatives, UV filters, and CMR timetables.",
      },
      {
        title: "Mandatory UK Street Address (Dec 31, 2027 Rule)",
        desc: "Under UK transition rules, EU RP addresses may appear only until December 31, 2027; after this deadline, a physical UK Responsible Person name and street address must appear on Great Britain packs.",
      },
      {
        title: "OPSS Serious Undesirable Effects (SUE) Oversight",
        desc: "Your UK Responsible Person is legally accountable for promptly notifying OPSS and local Trading Standards authorities of any serious undesirable effects or corrective recalls.",
      },
    ],
  },
  flowchart: {
    heading: "Great Britain Cosmetics Market Entry & SCPN Notification Flow",
    subheading: "How we take EU-ready or new formulations smoothly through UK SCPN clearance.",
    stages: [
      {
        step: "01",
        title: "UK vs NI Scope Audit",
        shortDesc: "Map GB & NI channels",
        owner: "NKB UK Regulatory Team",
        typicalTiming: "2 - 3 Days",
        detail:
          "Determine whether goods ship strictly to Great Britain, Northern Ireland, or both simultaneously so dual packaging and dual portal filings are sequenced without border friction.",
        deliverables: [
          "GB vs NI jurisdiction roadmap",
          "Borderline claims check",
          "Dual EU+UK SKU grouping strategy",
        ],
      },
      {
        step: "02",
        title: "GB Annex Ingredient Check",
        shortDesc: "SAG-CS & Statutory Instruments",
        owner: "Toxicology Team",
        typicalTiming: "5 - 7 Days",
        detail:
          "Audit your quantitative formula against current UK Cosmetics Regulation Annexes II-VI, ensuring alignment with Great Britain-specific amendment deadlines (often diverging from EU dates).",
        deliverables: [
          "UK-specific INCI restriction table",
          "Fragrance allergen & IFRA review",
          "Active concentration validation",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
        learnMoreLabel: "Learn more about Formula Review",
      },
      {
        step: "03",
        title: "Testing & GMP Evidence",
        shortDesc: "ISO 11930 PET & Stability",
        owner: "Testing Coordinator",
        typicalTiming: "Existing or 4 - 10 Wks",
        detail:
          "Leverage existing EU microbiological, ISO 11930 challenge, and stability reports for Great Britain PIF compilation without duplicating tests already recognized internationally.",
        deliverables: [
          "Cross-market lab data validation",
          "Gap testing if any required",
          "ISO 22716 GMP alignment check",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
        learnMoreLabel: "Learn more about Laboratory Testing",
      },
      {
        step: "04",
        title: "UK CPSR Verification",
        shortDesc: "Assessor credentials & Part B",
        owner: "UK/Recognized Safety Assessor",
        typicalTiming: "5 - 7 Days",
        detail:
          "Issue a fresh Great Britain CPSR (or formally adapt/re-sign an existing EU CPSR referencing GB statutory rules and assessor qualifications recognized under UK law).",
        deliverables: [
          "GB-compliant CPSR Part A & Part B",
          "Margin of Safety confirmation",
          "Qualified assessor qualification file",
        ],
        learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
        learnMoreLabel: "Learn more about CPSR & Safety Assessment",
      },
      {
        step: "05",
        title: "GB PIF Assembly",
        shortDesc: "English-language statutory file",
        owner: "Regulatory Affairs Lead",
        typicalTiming: "3 - 4 Days",
        detail:
          "Establish the Great Britain Product Information File in English, stored accessibly at the UK Responsible Person address for Trading Standards inspection.",
        deliverables: [
          "Indexed English GB PIF archive",
          "Animal-testing non-use declarations",
          "Claims substantiation evidence folder",
        ],
        learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
        learnMoreLabel: "Learn more about PIF & Notifications",
      },
      {
        step: "06",
        title: "UK Label & Dual-Pack Audit",
        shortDesc: "UK RP address & Trading Standards",
        owner: "UK Packaging Specialists",
        typicalTiming: "3 - 5 Days",
        detail:
          "Verify UK RP physical street address placement, English mandatory precautions, net content (UK/metric rules), and claim compliance with CAP / ASA UK advertising codes.",
        deliverables: [
          "Primary & outer box artwork markups",
          "Dual EU + UK RP label layout option",
          "ASA/CAP advertising claim alignment",
        ],
        learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
        learnMoreLabel: "Learn more about Label & Claims Review",
      },
      {
        step: "07",
        title: "SCPN Portal Filing",
        shortDesc: "UK Gov portal & SUE watch",
        owner: "UK Responsible Person",
        typicalTiming: "2 - 3 Days",
        detail:
          "Lodge complete product notifications into the UK Government Submit Cosmetic Product Notifications (SCPN) portal (including 6-month advance nano alerts where applicable).",
        deliverables: [
          "Official UK SCPN Reference Number",
          "Nanomaterial notification check",
          "Post-market OPSS vigilance coverage",
        ],
        learnMoreTo: "/industries/cosmetics/uk-responsible-person",
        learnMoreLabel: "Learn more about UK Responsible Person",
      },
    ],
  },
  decisionWidget: {
    heading: "Brexit Divergence & Dual EU/UK Packaging Strategies",
    description:
      "Inspect key differences between UK Cosmetics Regulation and EU 1223/2009 so your artwork and formulas stay compliant in both markets simultaneously.",
    cases: [
      {
        id: "dual-label",
        label: "One Packaging for EU + UK",
        tag: "Cost-Saving Setup",
        headline: "Designing One Shared Carton for Great Britain and Europe",
        explanation:
          "Most beauty brands sell into both London and Paris using one harmonized carton instead of two print runs. Under Article 19 of both laws, you can display both an EU RP address and a UK RP address on the same artwork - clearly labelling or underlining which entity handles each jurisdiction.",
        actionItems: [
          "List both 'EU RP: [Address]' and 'UK RP: [UK Address]' on the back panel",
          "Use universally recognized icons (PAO jar, Hourglass, e-mark where eligible)",
          "Satisfy strictest common concentration limit across EU & GB Annexes",
          "Ensure British English spelling consistency alongside multilingual EU panels",
        ],
      },
      {
        id: "gb-nanomaterials",
        label: "UK Nanomaterial Rules",
        tag: "SCPN Specific",
        headline: "Separate OPSS Nanomaterial Notification Timelines",
        explanation:
          "Just like EU CPNP, the UK SCPN requires explicit declaration of nanomaterials not exempted under Annexes IV-VI, with a 6-month pre-market notice period directly to OPSS before placing nano-containing formulas in Great Britain.",
        actionItems: [
          "Audit particle size distribution data from raw material manufacturers",
          "Flag coated titanium dioxide, zinc oxide, or silica nanomaterials early",
          "Lodge OPSS nano dossiers 6 months ahead of planned UK launch dates",
          "Document physicochemical characterization strictly inside CPSR Part A",
        ],
      },
      {
        id: "gb-divergence",
        label: "EU vs UK Deadline Divergence",
        tag: "SAG-CS Updates",
        headline: "When UK Bans Differ in Timing or Scope from EU Omnibus Acts",
        explanation:
          "Because the UK SAG-CS independently evaluates substances like Kojic Acid, Triclocarban, Benzophenone-3, and BHT, effective compliance dates and maximum percentages occasionally diverge from Brussels timelines.",
        actionItems: [
          "Track separate UK OPSS Statutory Instrument amendment dates",
          "Prevent border rejections caused by assuming EU transition windows apply in GB",
          "Update SCPN formulation entries immediately after reformulations",
          "Align UK-specific allergen and warning text before reprinting",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "uk-scpn",
      eyebrow: "OPSS Portal",
      title: "Submitting via the UK SCPN Portal Correctly",
      paragraphs: [
        "No cosmetic product may be placed on the Great Britain market until the designated UK Responsible Person completes its submission on the UK Submit Cosmetic Product Notifications (SCPN) online portal operated by OPSS.",
        "Required SCPN fields mirror core consumer and poison-centre toxicology details: product category, exact or frame formulation percentages, shade variants, UK RP contact coordinates, and scanned label artwork.",
      ],
      bullets: [
        "Zero reuse of old EU CPNP portal numbers allowed for Great Britain post-Brexit",
        "All non-standard CMR substances and nanomaterials must be flagged explicitly",
        "Immediate SCPN amendment required before altering active ingredients or warnings",
      ],
      learnMoreTo: "/industries/cosmetics/uk-responsible-person",
      learnMoreLabel: "Learn more about UK Responsible Person",
    },
    {
      id: "uk-advertising",
      eyebrow: "ASA & CAP Code",
      title: "UK Cosmetic Claims & Advertising Enforcement",
      paragraphs: [
        "Alongside Trading Standards border/store inspections, the UK Advertising Standards Authority (ASA) actively enforces strict rules across e-commerce listings, social media influencers, and packaging copy.",
        "Every comparative efficacy, anti-aging, dermatologist-tested, or sustainability claim must hold robust empirical substantiation inside the PIF prior to publication.",
      ],
      bullets: [
        "Clear visual distinction between cosmetic aesthetics and MHRA medicinal claims",
        "Strict proof standards for 'hypoallergenic', 'clinically proven', and 'eco-friendly'",
        "Disclosure alignment for UK consumer protection and e-commerce distance selling",
      ],
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more about Label & Claims Review",
    },
  ],
  serviceCards: [
    {
      title: "UK Responsible Person (RP)",
      desc: "Established UK RP accountability managing OPSS/Trading Standards liaison, PIF custody, and adverse event monitoring across Great Britain.",
      deliverable: "UK RP Mandate & Physical Street Address",
      learnMoreTo: "/industries/cosmetics/uk-responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "SCPN Portal Notification",
      desc: "End-to-end compilation and submission of cosmetic product details, frame formulas, and pack artwork onto the UK SCPN service.",
      deliverable: "Official UK SCPN Reference Number",
      learnMoreTo: "/industries/cosmetics/pif-and-product-notifications",
      learnMoreLabel: "Learn more",
    },
    {
      title: "UK CPSR & PIF Adaptation",
      desc: "Dedicated UK CPSR preparation or streamlined adaptation of existing EU safety assessments alongside English-language PIF files.",
      deliverable: "Signed GB CPSR & Indexed UK PIF",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Dual EU + UK Artwork Audit",
      desc: "Smart packaging review checking INCI compliance, UK RP/EU RP dual-address formatting, net weights, and ASA/CAP marketing claims.",
      deliverable: "Annotated Print-Ready Pack Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Switch Your UK Responsible Person",
      desc: "Streamlined transition of existing UK SCPN notifications and GB PIF files via a cost-conscious sample audit.",
      deliverable: "Seamless UK RP Handover",
      learnMoreTo: "/industries/cosmetics/change-of-responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Micro & Stability Data Review",
      desc: "Audit and gap-bridging of existing ISO 11930 preservative efficacy, microbiology, and stability reports for OPSS acceptability.",
      deliverable: "UK Lab Evidence Readiness Memo",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "If our brand already has an EU CPNP notification, can we sell in London?",
      a: "No. Since Brexit transition periods ended, Great Britain (England, Scotland, Wales) legally requires a separate UK Responsible Person established in the UK and a separate UK SCPN notification.",
    },
    {
      q: "Can we list both EU and UK Responsible Person addresses on one bottle?",
      a: "Yes. Dual-RP packaging showing both the EU address and the UK address is completely legal and widely used by brands selling across Europe and the UK from a single inventory pool.",
    },
    {
      q: "What happens if we sell into Northern Ireland?",
      a: "Northern Ireland remains aligned with EU Regulation (EC) No 1223/2009 under the Windsor Framework, meaning CPNP and EU rules govern direct Northern Ireland placements.",
    },
    {
      q: "Who signs off the UK Cosmetic Product Safety Report (CPSR)?",
      a: "A qualified toxicologist holding an accredited pharmacy, toxicology, medicine, or similar degree recognized under UK cosmetics regulation - NKB Regovanta provides full qualified assessor coverage.",
    },
  ],
  relatedMarkets: [
    { code: "eu", name: "European Union", tagline: "EC 1223/2009, CPNP & EU RP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & Federal Labelling", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "ca", name: "Canada", tagline: "Health Canada CNF & Hotlist", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
    { code: "au", name: "Australia", tagline: "AICIS Inventory & ACCC Labels", to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Simplify Post-Brexit UK Cosmetics Compliance & SCPN Filings",
  ctaSubtitle:
    "Secure a UK Responsible Person, dual-ready artwork audits, and rapid SCPN submissions for confident Great Britain expansion.",
};

function UKCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "UK Cosmetics Regulation & SCPN Notification Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/uk-cosmetics-regulatory-compliance",
              areaServed: "United Kingdom",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "United Kingdom", item: "https://www.nkbregovanta.com/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={ukData} />
    </>
  );
}
