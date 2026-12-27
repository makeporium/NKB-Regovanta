import { createFileRoute } from "@tanstack/react-router";
import {
  CosmeticMarketPageLayout,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/brazil-mercosur-cosmetics-regulatory-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Brazil ANVISA Cosmetics Registration (RDC) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Brazil ANVISA & Mercosur cosmetics registration under RDC 907/2024: Grau 1 Notification vs Grau 2 Dossier, Solicita filing, AFE Holder & Portuguese labels.",
      },
      { property: "og:title", content: "Brazil ANVISA Cosmetics Registration (RDC) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Brazil ANVISA & Mercosur cosmetics registration under RDC 907/2024: Grau 1 Notification vs Grau 2 Dossier, Solicita filing, AFE Holder & Portuguese labels.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Brazil ANVISA Cosmetics Registration (RDC) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Brazil ANVISA & Mercosur cosmetics registration under RDC 907/2024: Grau 1 Notification vs Grau 2 Dossier, Solicita filing, AFE Holder & Portuguese labels.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
      },
    ],
  }),
  component: BrazilMercosurCosmeticsPage,
});

const brazilData: CosmeticPageData = {
  heroVariant: "visual-left",
  flagCode: "br",
  regionLabel: "Brazil & Mercosur",
  h1: "Brazil ANVISA & Mercosur Cosmetics Registration Services",
  subtitle: "RDC 907/2024 Consolidation, Grau 1 Prior Notification vs Grau 2 Pre-Market Registration, Solicita Portal & Portuguese Labels",
  heroSummary:
    "Representing Latin America's largest beauty market alongside Argentina, Uruguay, and Paraguay under Mercosur GMC Resolutions, Brazil imposes rigorous pre-market oversight through ANVISA (Agencia Nacional de Vigilancia Sanitaria). Entering Brazil requires holding an AFE-licensed Brazilian Importer / Registration Holder (BRH), screening formulas against Mercosur positive/negative lists under consolidated RDC 907/2024, filing Grau 1 notifications or Grau 2 dossiers on ANVISA's Solicita portal, and meeting Portuguese-INCI artwork rules.",
  heroVisual: {
    placeholderId: "cosmetics-brazil-hero",
    title: "Brazil ANVISA Solicita Filing & Mercosur Portuguese Packaging",
    suggestedVisual:
      "Placeholder for Brazil & Mercosur cosmetics visual: haircare and sun-care bottles with Portuguese compliance sticker beside Grau 1 / Grau 2 ANVISA workflow",
  },
  snapshotStats: [
    { label: "Brazilian Authority", value: "ANVISA (Solicita System)" },
    { label: "Mercosur Framework", value: "Brazil, Argentina, Uruguay, Paraguay" },
    { label: "Primary Risk Split", value: "Grau 1 (Exempt) vs Grau 2 (Registered)" },
    { label: "Importer Licence", value: "Local AFE / LF Licensed Holder" },
  ],
  frameworkOverview: {
    heading: "Architecture of Brazil ANVISA RDC 907/2024 & Mercosur Harmonization",
    paragraphs: [
      "Under Brazil's modernized RDC 907/2024 (which updated and consolidated historic cosmetic definition, risk categorization, and labelling standards under Mercosur GMC Resolutions), personal care products, perfumes, and cosmetics are tightly regulated across four countries sharing harmonized ingredient lists (Prohibited, Restricted, Colorants, Preservatives, UV Filters) - yet enforced via distinct national health ministries such as Brazil ANVISA and Argentina ANMAT.",
      "ANVISA classifies every SKU into either Grau 1 (Grade 1: basic hygiene, cleansing, conditioning, and makeup products carrying simple, intrinsic cosmetic properties - entered via exempt Electronic Notification on ANVISA's Solicita portal) or Grau 2 (Grade 2: products bearing higher technical complexity or specific safety warnings such as sunscreens, children's formulations, insect repellents, antiperspirants, hair straighteners, anti-aging/firming/anti-dandruff actives, or sensitive skin claims - which require deeper technical dossier review and extended pre-market Registro/Approval for certain high-risk classes).",
      "Crucially, an overseas brand cannot self-register directly with ANVISA: import into Brazil requires appointing a Brazilian Registration Holder (BRH) licensed with Operating Authorization (AFE - Autorizacao de Funcionamento da Empresa) and local Sanitary Licence (Alvara Sanitario), supported by stability studies, Portuguese-translation rules, and ANVISA inspection readiness.",
    ],
    keyHighlights: [
      {
        title: "Grau 1 vs Grau 2 Risk Triggers (Even From Subtle Packaging Claims)",
        desc: "A basic moisturizer sits in Grau 1; simply adding 'hypoallergenic', 'dermatologically tested', 'anti-wrinkle', or 'for children' elevates the SKU into Grau 2 requiring pre-market proof summaries and specific ANVISA filing workflows.",
      },
      {
        title: "Portuguese Labelling + Required Portuguese/INCI Ingredient Names",
        desc: "Brazil enforces strict Portuguese mandatory fields (Nome Comercial, Indicacao, Modo de Usar, Precaucoes, Sac/AFE Importer, Lote, Validade) alongside either INCI names OR official Portuguese DCB translations (subject to ANVISA labelling updates under RDC 907).",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Brazil ANVISA & Mercosur Regulatory Pathway",
    subheading: "Explore each phase from Mercosur formula auditing to Grau 1/2 dossier assembly, BRH coordination, and Solicita filing.",
    stages: [
      {
        step: "01",
        title: "Mercosur List & RDC Formula Screening",
        shortDesc: "Check Mercosur Prohibited/Restricted/UV/Colorant/Preservative lists",
        detail:
          "Audit exact INCI percentages against Mercosur GMC lists enacted via ANVISA RDCs (RDC 528, 529, 530, 628, and RDC 907/2024), verifying banned Brazil compounds and dual cosmetic vs medicine triggers.",
        deliverables: ["Mercosur Ingredient Matrix", "Reformulation Flags"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "Grau 1 vs Grau 2 Risk Classification",
        shortDesc: "Classify SKU & assess claim-driven Grau 2 upgrades",
        detail:
          "Inspect product category, target user (adult vs pediatric), and marketing promises ('hypoallergenic', 'SPF', 'anti-cellulite', 'sensitive skin') to confirm whether fast Grau 1 or Grau 2 applies.",
        deliverables: ["Grau 1 / Grau 2 Verdict", "Claim Optimization Options"],
        owner: "NKB Regulatory Team",
        typicalTiming: "Weeks 2-3",
      },
      {
        step: "03",
        title: "Stability, Efficacy & Safety Testing",
        shortDesc: "Verify accelerated stability, PET, irritation & SPF efficacy studies",
        detail:
          "Compile ANVISA Guide on Cosmetic Stability compliant studies (30/60/90 day chamber compatibility), microbiological specs, and clinical patch/SPF/anti-aging trials required specifically for Grau 2 products.",
        deliverables: ["ANVISA Testing Gap Plan", "Safety Summary & Clinical Data"],
        owner: "Brand + Lab Partner",
        typicalTiming: "Weeks 3-7",
      },
      {
        step: "04",
        title: "Local AFE Brazilian Holder Appointment",
        shortDesc: "Sign POA & Legalized Certificates with licensed AFE entity",
        detail:
          "Appoint a qualified local Brazilian Importer / Registration Holder holding active ANVISA AFE authorization and Municipal Sanitary Licence, exchanging Apostilled CFS and GMP docs.",
        deliverables: ["BRH Authorization & Apostille", "Quality Responsibilities Pact"],
        owner: "Brand + Brazilian BRH",
        typicalTiming: "Weeks 4-6",
      },
      {
        step: "05",
        title: "Portuguese Artwork & RDC 907 Check",
        shortDesc: "Validate Portuguese labels, INCI/DCB text, warnings & BRH AFE lines",
        detail:
          "Audit Portuguese cartons and secondary stickers verifying mandatory RDC 907/2024 consumer statements, lot, expiration month/year, Brazilian SAC helpline, and country of origin.",
        deliverables: ["Portuguese Artwork Audit", "RDC 907 Claims Verification"],
        owner: "NKB Labeling Desk",
        typicalTiming: "Weeks 5-7",
      },
      {
        step: "06",
        title: "ANVISA Solicita Filing & GRU Fees",
        shortDesc: "Submit Grau 1 Electronic Notice or Grau 2 Registration via Solicita",
        detail:
          "Upload formula percentages, production flowchart, specifications, final artwork, and proof of efficacy into ANVISA's Solicita system (paying GRU tax fees; Registro products await ANVISA evaluation publication in DOU).",
        deliverables: ["ANVISA Solicita Protocol / DOU Approval", "MS Process Number"],
        owner: "Brazilian BRH + NKB",
        typicalTiming: "Weeks 7-16+",
      },
      {
        step: "07",
        title: "Customs LI Release & 10-Year Validity",
        shortDesc: "Clear Siscomex Import Licenses & manage post-approval renewals",
        detail:
          "Obtain Anvisa-cleared Import Licenses (LPCO/LI) via Siscomex before container shipping, preserve technical dossiers at BRH for local inspection, and renew approvals every 10 years.",
        deliverables: ["Customs Release Ready Pack", "10-Year Dossier Tracker"],
        owner: "BRH + Broker",
        typicalTiming: "Ongoing (10 Years)",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Brazil & Mercosur Classification & Market Explorer",
    description: "Select a filing route or neighbor market to see how risk tiers and Mercosur rules alter approval steps.",
    cases: [
      {
        id: "grau1",
        label: "Brazil Grau 1 (Electronic Exemption)",
        tag: "Fast Notification After Filing",
        headline: "Basic Moisturizers, Perfumes, Lipstick, Soap & Shampoos",
        explanation:
          "When formulas avoid elevated safety warnings and limit claims to basic hygiene/beautification, products file under Grau 1 Comunicado Previo (Exemption from Registro) - receiving process activation quickly once uploaded with compliant AFE holder data.",
        actionItems: [
          "Avoid Grau 2 claim triggers like 'SPF', 'anti-aging', 'dermatologically tested', or 'hypoallergenic'",
          "Maintain complete stability, microbiology, and technical specs on file at BRH",
          "Renew/confirm active registration status under ANVISA's 10-year cycle",
        ],
      },
      {
        id: "grau2",
        label: "Brazil Grau 2 (Registration / Dossier)",
        tag: "Pre-Market Technical Proofs & Longer Lead",
        headline: "Sunscreens, Pediatric Care, Hair Straighteners, Anti-Wrinkle & Sensitive Skin",
        explanation:
          "Grau 2 items fall into two bands: products subject to mandatory ANVISA pre-market approval publication in the Official Gazette (e.g., tanning/sun-protection with child use, straighteners, insect repellents, infant lines) and electronically notified Grau 2 items carrying mandatory pre-upload efficacy/safety trials.",
        actionItems: [
          "Commission clinical dermatological / safety / SPF reports matching ANVISA Guide rules",
          "Include specific mandatory Brazilian warnings (sunscreens, hair acids, pressurized cans)",
          "Factor ANVISA Official Gazette review (3 to 6+ months) into Brazilian retail launch dates",
        ],
      },
      {
        id: "mercosur-neighbors",
        label: "Argentina (ANMAT), Uruguay & Paraguay",
        tag: "Harmonized Annexes, Separate Portals",
        headline: "Expanding Beyond Brazil Across Mercosur States",
        explanation:
          "Argentina's ANMAT, Uruguay's MSP, and Paraguay's DINAVISA adopt identical Mercosur GMC ingredient lists - drastically reducing reformulation waste - while enforcing national Spanish artwork, Apostilled CFS/GMP legalizations, and local Spanish importer registrations.",
        actionItems: [
          "Repurpose single Mercosur-verified formula matrix across Brazil, Argentina, Uruguay, and Paraguay",
          "Localize Portuguese labels cleanly into compliant Spanish artwork for Argentina/Uruguay/Paraguay",
          "Appoint accredited local Technical Directors & Importers in each Mercosur country",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "br-rdc907-changes",
      eyebrow: "Regulatory Modernization",
      title: "Key Practical Impacts of ANVISA RDC 907/2024",
      paragraphs: [
        "ANVISA RDC 907/2024 unified multiple disparate Brazilian cosmetic resolutions into one modern rulebook covering product definition, Grau 1/2 categorization, mandatory Portuguese labelling rules, and streamlined regularization procedures.",
        "Notably, ANVISA clarified mandatory label legibility, standardized allergen and warning placements, refined electronic process updates when manufacturing sites or secondary packaging adapt, and maintained strict alignment between physical cartons shipped across Santos/Viracopos ports and uploaded Solicita files.",
      ],
      bullets: [
        "Mandatory Brazilian importer Corporate Name, CNPJ, SAC phone, and AFE / MS Process numbers",
        "Strict prohibition of claims implying medical therapy, scarring cure, or systemic treatment",
        "Traceability alignment for 'Made in...' Country of Origin in Portuguese",
      ],
    },
    {
      id: "br-stability-efficacy",
      eyebrow: "Technical Evidence",
      title: "ANVISA Stability Guide & Mandatory Claim Substantiation",
      paragraphs: [
        "Unlike US self-regulation, ANVISA maintains a strict Technical Guide for Cosmetic Stability Testing expecting documented physical-chemical, microbiological, and packaging compatibility evaluations ahead of registration.",
      ],
      bullets: [
        "Compliance with ANVISA Resolution on Good Manufacturing Practices & QC batch testing",
        "Supporting clinical/instrumental tests behind '24h hydration', 'SPF 50', 'Reduces fine wrinkles'",
        "Clean harmonization of EU CPSR raw-material toxicology with Brazilian Grau 2 proof standards",
      ],
      callout: {
        title: "ANVISA Process Number Must Match Final Artwork",
        text: "When printing Brazilian outer boxes or authorized Portuguese stickers, exact Brazilian AFE/MS Processo identifiers, SAC customer service contacts, and Mercosur usage warnings must correspond verbatim to the Solicita submission.",
      },
    },
  ],
  serviceCards: [
    {
      title: "Mercosur & ANVISA Formula Screen",
      desc: "Detailed check against Mercosur GMC Lists and Brazil RDC 83/16, RDC 44/12, RDC 29/12, RDC 69/16 & RDC 907.",
      deliverable: "Brazil & Mercosur Formula Report",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Grau 1 vs Grau 2 Triage",
      desc: "Strategic assessment of active ingredients and the 9 mandatory ANVISA Grade 2 registration categories.",
      deliverable: "ANVISA Classification & Roadmap",
    },
    {
      title: "RDC 288/2019 End-Product Appendices",
      desc: "Compiling all 17 ANVISA appendices including quantitative INCI, process flows, stability & test specs.",
      deliverable: "ANVISA Filing Ready Pack",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Portuguese Artwork & RDC 7/15 Audit",
      desc: "Label verification under RDC 907/2024 & RDC 7/2015 covering Portuguese headings, warnings & BRH codes.",
      deliverable: "Annotated Portuguese Label Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "AFE Importer & FSC Legalization Pack",
      desc: "Checklist for Apostilled Free Sale Certificates, ISO 22716 GMP, and Technical Agreement templates.",
      deliverable: "BRH Onboarding Document Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Argentina / Mercosur Rollout",
      desc: "Extending Brazil formula verification into harmonized Spanish Mercosur markets (ANMAT, MSP, DINAVISA).",
      deliverable: "Multi-Market Mercosur Checklist",
      learnMoreTo: "/industries/cosmetics/all-international-cosmetic-markets",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Can a foreign brand own its ANVISA cosmetic registration directly in Brazil?",
      a: "No. ANVISA regulations require every foreign brand to appoint a locally incorporated Brazilian Registration Holder (BRH) possessing a valid Operating Authorization (AFE) and Sanitary Licence to register and import cosmetics.",
    },
    {
      q: "How does Grau 1 differ from Grau 2 in Brazil?",
      a: "Grau 1 covers basic hygiene and makeup formulas without special risk claims and enters via electronic notification, whereas Grau 2 applies to sensitive-skin, pediatric, SPF sunscreen, anti-aging, anti-dandruff, or high-alert products requiring stronger efficacy/safety validation (plus full pre-market ANVISA evaluation/DOU approval for specific regulated classes).",
    },
    {
      q: "Does an ANVISA notification in Brazil automatically allow selling in Argentina or Uruguay?",
      a: "No. While all four full Mercosur nations follow harmonized GMC ingredient annexes, each country maintains independent health agencies (ANVISA Brazil, ANMAT Argentina, MSP Uruguay, DINAVISA Paraguay) requiring local registration and localized Portuguese/Spanish labelling.",
    },
    {
      q: "How long does ANVISA registration remain valid?",
      a: "Brazilian cosmetic notifications and registrations remain valid for 10 years, subject to renewal filing prior to expiration and timely amendments for any formula or site change.",
    },
  ],
  relatedMarkets: [
    { code: "can", name: "Andean Community (CAN)", tagline: "Decision 833 NSO (CO/PE/EC/BO)", to: "/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & MoCRA Readiness", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "ca", name: "Canada", tagline: "Health Canada Hotlist & CNF", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Unlock Brazil & Mercosur Through Structured ANVISA Compliance",
  ctaSubtitle:
    "Pass Mercosur ingredient screening, Grau 1/2 Solicita dossier assembly, and RDC 907 Portuguese artwork checks without port holds.",
};

function BrazilMercosurCosmeticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Brazil ANVISA & Mercosur Cosmetics Regulatory Compliance Services",
              url: "https://www.nkbregovanta.com/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
              areaServed: "Brazil and Mercosur",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "Brazil & Mercosur", item: "https://www.nkbregovanta.com/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout data={brazilData} />
    </>
  );
}
