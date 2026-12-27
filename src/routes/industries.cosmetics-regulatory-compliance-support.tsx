import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronDown,
  FileCheck2,
  FlaskConical,
  Globe2,
  Loader2,
  Lock,
  Microscope,
  ShieldCheck,
  Tag,
  Upload,
} from "lucide-react";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { FormConsent } from "@/components/site/FormConsent";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  InteractiveDecisionSwitch,
  InteractiveLabelAnatomyDiagram,
  InteractiveReadinessCheck,
  RegionFlagBadge,
  VisualPlaceholderCard,
  type DecisionCase,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import { trackEvent } from "@/lib/analytics";
import { syncWhatsAppLeadFromFormData } from "@/lib/whatsappLeadSync";

import imgCosmeticsLab from "@/assets/industry-cosmetics.optimized.webp";
import imgSkincareStill from "@/assets/Elegant Neutral Skincare Still Life.optimized.webp";
import imgCosmeticsBottles from "@/assets/services/cosmetics.optimized.webp";
import imgScience from "@/assets/services/scientific-toxicology.optimized.webp";
import imgTesting from "@/assets/services/testing-lab.optimized.webp";
import imgQms from "@/assets/services/qms-iso.optimized.webp";
import imgTechDocs from "@/assets/services/technical-docs.optimized.webp";
import imgSydney from "@/assets/australia-hero-sydney.optimized.webp";
import imgGlobalMapLight from "@/assets/Global Network Map with Golden Connections.optimized.webp";
import imgGlobalMapDark from "@/assets/services/international-global.optimized.webp";
import imgDawnGlobe from "@/assets/Futuristic Globe Cityscape at Dawn.optimized.webp";
import imgCitySkyline from "@/assets/about-city.jpg";

const REGION_CARD_IMAGES: Record<string, string> = {
  eu: imgSkincareStill,
  gb: imgCosmeticsLab,
  us: imgCitySkyline,
  ca: imgScience,
  "ca-us": imgCosmeticsBottles,
  mocra: imgTechDocs,
  in: imgQms,
  cn: imgDawnGlobe,
  jp: imgSkincareStill,
  kr: imgTesting,
  tw: imgQms,
  asean: imgGlobalMapDark,
  au: imgSydney,
  gcc: imgDawnGlobe,
  za: imgScience,
  br: imgCosmeticsBottles,
  can: imgTechDocs,
  intl: imgGlobalMapLight,
};

export const Route = createFileRoute("/industries/cosmetics-regulatory-compliance-support")({
  head: () => ({
    meta: [
      {
        title: "Cosmetics Regulatory Consulting & Compliance | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Global cosmetics regulatory consulting for EU EC 1223/2009, UK SCPN, US FDA MoCRA, India CDSCO COS-1/2, CPSR reports, PIF, INCI audits, and RP support.",
      },
      {
        property: "og:title",
        content: "Cosmetics Regulatory Consulting & Compliance | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Global cosmetics regulatory consulting for EU EC 1223/2009, UK SCPN, US FDA MoCRA, India CDSCO COS-1/2, CPSR reports, PIF, INCI audits, and RP support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Cosmetics Regulatory Consulting & Compliance | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Global cosmetics regulatory consulting for EU EC 1223/2009, UK SCPN, US FDA MoCRA, India CDSCO COS-1/2, CPSR reports, PIF, INCI audits, and RP support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support",
      },
    ],
  }),
  component: CosmeticsHubPage,
});

const WEB3FORMS_ACCESS_KEY = "52b40877-c175-4aca-852e-bb2a7e62a86a";

type RegionKey = "All" | "Europe" | "North America" | "Asia-Pacific" | "Other Regions";

interface MarketDirectoryItem {
  region: Exclude<RegionKey, "All">;
  code: string;
  name: string;
  authority: string;
  framework: string;
  summary: string;
  to: string;
}

const regionalDirectory: MarketDirectoryItem[] = [
  // EUROPE
  {
    region: "Europe",
    code: "eu",
    name: "European Union",
    authority: "EC 1223/2009 & CPNP",
    framework: "EU Responsible Person, PIF, CPSR Part A/B & CPNP Notification",
    summary:
      "Harmonized 27-state compliance (+ EEA): mandatory EU Responsible Person, qualified Safety Assessor CPSR, PIF compilation, and pre-market CPNP filing.",
    to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
  },
  {
    region: "Europe",
    code: "gb",
    name: "United Kingdom",
    authority: "OPSS & SCPN Portal",
    framework: "UK Cosmetics Regulation (Retained 1223/2009) & UK RP",
    summary:
      "Post-Brexit Great Britain market access requiring an established UK Responsible Person, GB PIF/CPSR, English labelling, and SCPN notification.",
    to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance",
  },
  // NORTH AMERICA
  {
    region: "North America",
    code: "us",
    name: "United States",
    authority: "US FDA (FD&C Act & MoCRA)",
    framework: "Federal Cosmetic Compliance, FDA Listings, Safety & Labeling",
    summary:
      "Federal FDA registration, cosmetic vs OTC drug boundary verification, INCI nomenclature, FPLA net-content compliance, and post-market vigilance.",
    to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance",
  },
  {
    region: "North America",
    code: "ca",
    name: "Canada",
    authority: "Health Canada (CNF & Hotlist)",
    framework: "Food and Drugs Act & Cosmetic Regulations",
    summary:
      "Cosmetic Notification Form (CNF) filings within 10 days of sale, Cosmetic Ingredient Hotlist screening, allergen disclosure, and EN/FR bilingual labelling.",
    to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance",
  },
  {
    region: "North America",
    code: "ca-us",
    name: "California (US)",
    authority: "CSCP, Prop 65, AB 2762 / AB 2771",
    framework: "State-Specific Bans, Prop 65 Safe Harbor & VOC Limits",
    summary:
      "Navigation of California's Toxic-Free Cosmetics Act (PFAS/banned chemicals), California Safe Cosmetics Program reporting, Prop 65, and CARB VOC rules.",
    to: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
  },
  {
    region: "North America",
    code: "mocra",
    name: "MoCRA Compliance (US)",
    authority: "US FDA Cosmetics Direct Portal",
    framework: "Modernization of Cosmetics Regulation Act of 2022",
    summary:
      "Turnkey US Agent coordination, FEI facility registrations, SPL cosmetic listings, Section 608 safety substantiation, and 15-day SAE reporting SOPs.",
    to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
  },
  // ASIA-PACIFIC
  {
    region: "Asia-Pacific",
    code: "in",
    name: "India",
    authority: "CDSCO (COS-1 / COS-2 & SUGAM)",
    framework: "Cosmetics Rules, 2020 & BIS Standards",
    summary:
      "Central CDSCO import registration (COS-1/COS-2), Indian Authorized Agent support, state manufacturing licences (COS-5/COS-8), and BIS IS 4707 verification.",
    to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "cn",
    name: "China",
    authority: "NMPA (CSAR & IECIC)",
    framework: "General Filing vs Special Cosmetic Registration",
    summary:
      "CSAR pathways via Domestic Responsible Person, IECIC formula audits, GMP certificate/CPSR-based animal testing exemption strategy, and NMPA submissions.",
    to: "/industries/cosmetics/china-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "jp",
    name: "Japan",
    authority: "MHLW / PMDA (PMD Act)",
    framework: "Cosmetics vs Quasi-Drugs & Local MAH",
    summary:
      "Regulatory boundary checks between standard Cosmetics and Quasi-Drugs (medicated actives), positive/negative standards, and licensed Japanese MAH coordination.",
    to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "kr",
    name: "South Korea",
    authority: "MFDS (Cosmetic Act & KPTA)",
    framework: "General vs Functional Cosmetics & Local Seller",
    summary:
      "MFDS general notification vs Functional Cosmetic evaluations (brightening, anti-wrinkle, UV/sunscreen, acne), ICID ingredient reviews, and Hangul artwork.",
    to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "tw",
    name: "Taiwan",
    authority: "TFDA (Cosmetic Hygiene & Safety Act)",
    framework: "Online Notification & Phased PIF Implementation",
    summary:
      "TFDA portal notification, qualified Safety Assessor-signed Product Information Files (PIF), GMP compliance, and Traditional Chinese labelling checks.",
    to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "asean",
    name: "ASEAN",
    authority: "ASEAN Cosmetic Directive (ACD)",
    framework: "10 Member States (SG, MY, TH, ID, PH, VN & more)",
    summary:
      "ACD Annex screening, ASEAN PIF compilation, country-by-country notifications (HSA, NPRA, Thai FDA, BPOM), and Halal supply-chain alignment.",
    to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance",
  },
  {
    region: "Asia-Pacific",
    code: "au",
    name: "Australia",
    authority: "AICIS & TGA / ACCC",
    framework: "Industrial Chemicals Inventory & Cosmetic Labelling",
    summary:
      "AICIS chemical introduction categorization (Listed/Exempted/Reported), AIIC screening, therapeutic sunscreen vs cosmetic boundary, and ACCC INCI labels.",
    to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance",
  },
  // OTHER REGIONS
  {
    region: "Other Regions",
    code: "gcc",
    name: "GCC / Middle East",
    authority: "GSO 1943, SFDA GHAD & Dubai Montaji",
    framework: "Saudi Arabia, UAE, Kuwait, Qatar, Bahrain & Oman",
    summary:
      "Gulf technical regulation GSO 1943 & claims GSO 2528 verification, SFDA eCosma/GHAD filings, UAE Montaji/ECAS conformity, and Halal integrity audits.",
    to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
  },
  {
    region: "Other Regions",
    code: "za",
    name: "South Africa",
    authority: "Foodstuffs, Cosmetics & Disinfectants Act",
    framework: "SANS Standards, CTFA Compendium & Nagoya Protocol",
    summary:
      "Ingredient alignment with SA prohibitions, SANS 289 / SANS 1585 labelling, borderline claims review, CPSR backing, and Nagoya botanical compliance.",
    to: "/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
  },
  {
    region: "Other Regions",
    code: "br",
    name: "Brazil & Mercosur",
    authority: "ANVISA & GMC Resolutions",
    framework: "Grade 1 Notification vs Grade 2 Registration (RDC 907/2024)",
    summary:
      "Mercosur positive/restricted list checks, ANVISA Grau 1 vs Grau 2 classification, technical dossier compilation, Portuguese artwork, and local holder alignment.",
    to: "/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
  },
  {
    region: "Other Regions",
    code: "can",
    name: "Andean Community (CAN)",
    authority: "Decision 833 & NSO System",
    framework: "Colombia, Peru, Ecuador & Bolivia",
    summary:
      "Harmonized Decision 833 formula review, Notificacion Sanitaria Obligatoria (NSO) preparation across INVIMA/DIGEMID/ARCSA/AGEMED, and Spanish labelling.",
    to: "/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance",
  },
  {
    region: "Other Regions",
    code: "intl",
    name: "All International Markets",
    authority: "Multi-Region Rollout & Global Hub",
    framework: "Cross-Market Regulatory Matrix & Export Roadmap",
    summary:
      "Side-by-side comparison across 16+ cosmetic frameworks worldwide - compare local RP mandates, filing portals, testing triggers, and lead times.",
    to: "/industries/cosmetics/all-international-cosmetic-markets",
  },
];

interface HubStageDeliverable {
  title: string;
  desc: string;
  to?: string;
  linkLabel?: string;
  subLinks?: { label: string; to: string }[];
}

interface HubLifecycleStage {
  icon: typeof FlaskConical;
  tag: string;
  title: string;
  summary: string;
  details: string;
  ledBy: { label: string; to: string };
  deliverables: HubStageDeliverable[];
}

const corePillars: HubLifecycleStage[] = [
  {
    icon: FlaskConical,
    tag: "01. Formulation Readiness",
    title: "Confirm the formula can be sold where you plan to sell it",
    summary:
      "Chemists and regulatory experts check every ingredient and concentration against target market rules before you invest in packaging or testing.",
    details:
      "Before committing to production runs, clinical studies, or carton prints, our regulatory chemists evaluate your full composition against country-specific bans, concentration caps, colorant rules, fragrance allergens, and EU REACH substance requirements.",
    ledBy: { label: "Explore All Cosmetic Regulations", to: "/industries/cosmetics/all-international-cosmetic-markets" },
    deliverables: [
      {
        title: "Formula Review & Global Formula Check",
        desc: "We check each ingredient and concentration against target market banned, restricted, and permitted lists, and generate your standardized INCI list.",
        to: "/industries/cosmetics/cosmetic-formula-review",
        linkLabel: "Learn more about Formula Review",
      },
      {
        title: "Ingredient & Toxicology Review",
        desc: "Deep toxicological profiling of individual raw materials, purity criteria, and SCCS/CIR data so issues are spotted before formulas lock.",
        to: "/industries/cosmetics/cosmetic-ingredient-review",
        linkLabel: "Learn more about Ingredient Review",
      },
      {
        title: "Market-by-Market Restrictions Check",
        desc: "Each jurisdiction maintains divergent Annex limits - we pinpoint exact adjustments needed for every export country.",
      },
      {
        title: "REACH for Cosmetics",
        desc: "Regulation (EC) 1907/2006 tonnage monitoring, June 2026 D4/D5/D6 siloxane limits, microplastics, and non-EU Only Representative coverage.",
        to: "/industries/cosmetics/reach-for-cosmetics",
        linkLabel: "Learn more about REACH for Cosmetics",
      },
    ],
  },
  {
    icon: ShieldCheck,
    tag: "02. Safety & Testing",
    title: "Show that the finished product is safe for consumers",
    summary:
      "Qualified toxicologists evaluate raw materials and finished formulas, compiling signed safety assessments supported by targeted laboratory studies.",
    details:
      "Consumer safety proof is the statutory anchor of global beauty compliance. Our toxicologists sign Part A and Part B Cosmetic Product Safety Reports (CPSRs) alongside US MoCRA Section 608 dossiers and coordinate accredited non-animal lab studies seamlessly.",
    ledBy: { label: "Explore CPSR & Safety Assessment", to: "/industries/cosmetics/cpsr-safety-assessment" },
    deliverables: [
      {
        title: "CPSR & Safety Assessment",
        desc: "Required for cosmetics marketed in the EU, UK, ASEAN, and Taiwan: Part A gathers technical data while Part B certifies safety and warnings.",
        to: "/industries/cosmetics/cpsr-safety-assessment",
        linkLabel: "Learn more about CPSR & Safety Assessment",
      },
      {
        title: "Supporting Safety Documentation",
        desc: "Raw-material SDS/TDS specifications, IFRA 51st Amendment certificates, exposure dosages (SED), and safety records organized cleanly for MoCRA and PIF audits.",
      },
      {
        title: "Laboratory Testing Coordination",
        desc: "Stability & container compatibility, ISO 11930 preservative challenge (PET), microbiological counts, efficacy, HRIPT patch & SPF testing.",
        to: "/industries/cosmetics/cosmetic-laboratory-testing",
        linkLabel: "Learn more about Laboratory Testing",
      },
    ],
  },
  {
    icon: FileCheck2,
    tag: "03. File, Label & Seals",
    title: "Build the file and the label that authorities expect",
    summary:
      "We compile complete Product Information Files, validate primary/secondary artwork and claims, audit voluntary certifications, and draft SDSs where required.",
    details:
      "Customs holds and retailer rejections routinely stem from incomplete labels, unsubstantiated claims, or disorganized technical files. We align packaging typography, local languages, voluntary clean-beauty seals, and hazard SDSs accurately.",
    ledBy: { label: "Explore Cosmetics Certifications", to: "/industries/cosmetics/cosmetics-certifications" },
    deliverables: [
      {
        title: "Product Information File (PIF)",
        desc: "Structured Article 11 regulatory file uniting your formula, signed CPSR, GMP declaration, effect proofs, and animal-testing evidence for 10 years.",
        to: "/industries/cosmetics/pif-and-product-notifications",
        linkLabel: "Learn more about PIF & Notifications",
      },
      {
        title: "Label & Claims Review",
        desc: "Primary bottle, outer carton, and leaflet audits verifying INCI blocks, warnings, PAO, and substantiated claims under EU Reg 655/2013 & US FPLA.",
        to: "/industries/cosmetics/cosmetic-label-review",
        linkLabel: "Learn more about Label & Claims Review",
      },
      {
        title: "Voluntary Cosmetics Certifications",
        desc: "Document-based third-party verification backing clean-beauty pack badges without animal or sample testing.",
        to: "/industries/cosmetics/cosmetics-certifications",
        linkLabel: "Explore Certifications",
        subLinks: [
          { label: "Vegan", to: "/industries/cosmetics/vegan-certification" },
          { label: "Natural & Organic", to: "/industries/cosmetics/natural-and-organic-certifications" },
          { label: "GMO-Free", to: "/industries/cosmetics/gmo-free-certification" },
          { label: "Gluten & Soy-Free", to: "/industries/cosmetics/gluten-free-and-soy-free-certifications" },
        ],
      },
      {
        title: "Safety Data Sheets (SDS)",
        desc: "16-section CLP/GHS hazard documents & UFI/PCN filings for bulk ingredients, essential oils, candles, or chemical mixtures.",
        to: "/industries/cosmetics/safety-data-sheets",
        linkLabel: "Learn more about Safety Data Sheets",
      },
    ],
  },
  {
    icon: Globe2,
    tag: "04. Notification & Representation",
    title: "Complete notification and representation before launch",
    summary:
      "We manage electronic product notifications, act or coordinate as your local Responsible Person / Agent, and secure Free Sales Certificates for export.",
    details:
      "Most markets prohibit placing cosmetics on retail shelves without pre-market notification and a locally accountable representative. Keep your proprietary formulas confidential while unlocking multi-distributor freedom.",
    ledBy: { label: "Responsible Person Services", to: "/industries/cosmetics/responsible-person" },
    deliverables: [
      {
        title: "Product Notifications (CPNP, SCPN & Regional Portals)",
        desc: "Pre-market filings across EU CPNP, UK SCPN, Health Canada CNF, US FDA Cosmetics Direct, India SUGAM, and ASEAN/Taiwan authorities.",
        to: "/industries/cosmetics/pif-and-product-notifications",
        linkLabel: "Learn more about Product Notifications",
      },
      {
        title: "Responsible Person & Local Agents",
        desc: "Dedicated local legal representation shielding confidential formulas from commercial distributors across Europe, Great Britain, Canada & USA.",
        to: "/industries/cosmetics/responsible-person",
        linkLabel: "Responsible Person Hub",
        subLinks: [
          { label: "EU RP", to: "/industries/cosmetics/eu-responsible-person" },
          { label: "UK RP", to: "/industries/cosmetics/uk-responsible-person" },
          { label: "Canada RP", to: "/industries/cosmetics/canada-responsible-person" },
          { label: "MoCRA US Agent", to: "/industries/cosmetics/mocra-us-agent" },
        ],
      },
      {
        title: "Free Sales Certificate (FSC)",
        desc: "Official legalized export attestation required by Asia, Middle East, Africa, and Latin America customs authorities.",
        to: "/industries/cosmetics/free-sales-certificate",
        linkLabel: "Learn more about Free Sales Certificate",
      },
      {
        title: "Local Registration in Asia & LATAM",
        desc: "Coordinated Domestic Responsible Person (China NMPA), MAH (Japan MHLW), Responsible Seller (Korea MFDS) & Brazil/Andean filings.",
      },
    ],
  },
  {
    icon: Award,
    tag: "05. Ongoing Lifecycle & M&A",
    title: "Stay compliant as regulations, formulas, and portfolios evolve",
    summary:
      "We track emerging Annex bans and standards continuously, assess existing SKUs, transition legacy Responsible Persons, and conduct M&A due diligence.",
    details:
      "Cosmetic law shifts yearly across CMR Omnibus regulations, allergen expansions, PFAS rules, and state statutes. Stay ahead with structured lifecycle monitoring, smooth RP transfers, and buy/sell-side portfolio audits.",
    ledBy: { label: "Change of Responsible Person", to: "/industries/cosmetics/change-of-responsible-person" },
    deliverables: [
      {
        title: "Continuous Regulatory Monitoring & Impact Reviews",
        desc: "Automated ingredient restriction tracking (EU Omnibus, UK SAG-CS, Health Canada Hotlist, California Prop 65) flagging impacted SKUs early.",
      },
      {
        title: "PIF & Packaging Update Governance",
        desc: "Updating CPSRs, portal records, and artwork ahead of statutory transition deadlines without stranding active inventory.",
      },
      {
        title: "Change of Responsible Person",
        desc: "Pragmatic sample-based audit transferring active EU & UK notifications cleanly from distributors or legacy providers.",
        to: "/industries/cosmetics/change-of-responsible-person",
        linkLabel: "Learn more about Change of Responsible Person",
      },
      {
        title: "Regulatory Due Diligence",
        desc: "Decision-grade compliance and recall-risk audits supporting cosmetics brand acquisitions, mergers, or fundraising.",
        to: "/industries/cosmetics/regulatory-due-diligence",
        linkLabel: "Learn more about Regulatory Due Diligence",
      },
    ],
  },
];

const complianceWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Market Scope & Category Audit",
    shortDesc: "Map regions & borderline status",
    owner: "NKB Strategy & Client Team",
    typicalTiming: "Week 1",
    detail:
      "We assess your product format, intended site of application, proposed marketing claims, and priority target countries to confirm every SKU clearly qualifies as a Cosmetic rather than an OTC drug, biocide, or medical device.",
    deliverables: [
      "Multi-market regulatory classification memo",
      "Cosmetic vs Drug / Biocide boundary clearance",
      "Priority sequencing & budget roadmap",
    ],
  },
  {
    step: "02",
    title: "Formula & INCI Screening",
    shortDesc: "Flag bans, caps & allergens",
    owner: "Toxicology & Chemistry Team",
    typicalTiming: "1 - 2 Weeks",
    detail:
      "Our chemists check the 100% quantitative formulation against global Annexes, IECIC (China), Health Canada Hotlist, California bans, GCC GSO 1943, and IFRA standards to detect restricted substances or missing raw-material data early.",
    deliverables: [
      "Full INCI & CAS nomenclature normalization",
      "Colorant CI, preservative & UV filter cap verification",
      "Raw material TDS/SDS/IFRA gap checklist",
    ],
  },
  {
    step: "03",
    title: "Testing Coordination",
    shortDesc: "Stability, PET, micro & patch",
    owner: "Testing Coordinator & Partner Labs",
    typicalTiming: "4 - 12 Weeks",
    detail:
      "Where empirical reports are missing or non-compliant, we design a lean test battery covering microbiological quality, ISO 11930 preservative efficacy challenge, accelerated stability, container compatibility, and dermatological patch testing.",
    deliverables: [
      "Customized testing scope per formula risk profile",
      "ISO 17025 lab placement & protocol check",
      "Study report audit for safety assessor acceptance",
    ],
  },
  {
    step: "04",
    title: "Safety Assessment & PIF",
    shortDesc: "Signed CPSR / MoCRA substantiation",
    owner: "Qualified Safety Assessor",
    typicalTiming: "1 - 2 Weeks",
    detail:
      "Our qualified toxicologists calculate systemic exposure dosages (SED), NOAEL thresholds, and Margins of Safety (MoS) across all ingredients, issuing signed EU/UK CPSR Part A/B reports or US MoCRA safety substantiation files integrated into your PIF.",
    deliverables: [
      "Signed Cosmetic Product Safety Report (CPSR)",
      "MoCRA Section 608 safety substantiation binder",
      "Indexed electronic Product Information File (PIF)",
    ],
  },
  {
    step: "05",
    title: "Label & Claims Audit",
    shortDesc: "Artwork, symbols & local text",
    owner: "Labeling & Regulatory Team",
    typicalTiming: "1 Week",
    detail:
      "We verify print-ready primary containers, outer cartons, and e-commerce product claims across mandatory languages, net-content formatting, batch coding, Responsible Person contact blocks, and consumer warning statements.",
    deliverables: [
      "Markup comments on print-ready mechanical artwork",
      "Verified INCI ingredient block & fragrance allergens",
      "Substantiated compliant marketing claim wording",
    ],
  },
  {
    step: "06",
    title: "RP Appointment & Portal Filing",
    shortDesc: "CPNP, SCPN, SUGAM, CNF, FDA",
    owner: "Local Legal Representative",
    typicalTiming: "3 - 10 Days",
    detail:
      "Prior to shipment or commercial launch, we finalize local Responsible Person / Agent appointments and lodge complete electronic notifications across EU CPNP, UK SCPN, US FDA Cosmetics Direct, Health Canada CNF, India SUGAM, or regional portals.",
    deliverables: [
      "Official Portal Notification Receipt & Number",
      "Active Responsible Person / Local Agent Mandate",
      "Customs clearance regulatory summary",
    ],
  },
  {
    step: "07",
    title: "Post-Market & Annex Watch",
    shortDesc: "SUE / SAE reporting & updates",
    owner: "Ongoing Lifecycle Team",
    typicalTiming: "Continuous",
    detail:
      "Compliance continues post-launch through adverse event monitoring (SUE/SAE 15-day reporting), regulatory Annex amendment tracking (allergens, CMRs, PFAS), supplier change controls, and rapid authority inspection responses.",
    deliverables: [
      "Annual Annex & ingredient restriction alerts",
      "Adverse event (SUE/SAE) triage & reporting SOPs",
      "Formula & artwork variation re-assessments",
    ],
  },
];

const classificationCases: DecisionCase[] = [
  {
    id: "antiaging-skincare",
    label: "Anti-Aging & Retinol Creams",
    tag: "High Scrutiny Ingredient",
    headline: "Vitamin A Caps & Wrinkle Claim Boundaries",
    explanation:
      "Serums and creams containing retinol, retinyl palmitate, or AHAs face tight EU/UK maximum concentration limits (including EU Retinol Regulation amendments) and strict claim boundaries between 'reduces the appearance of fine lines' (Cosmetic) and 'repairs dermal cellular structure' (Medicinal / Drug).",
    actionItems: [
      "Verify retinol equivalent limits & mandatory 'Contains Vitamin A' warnings",
      "Calculate dermal absorption & Margin of Safety in CPSR Part B",
      "Keep advertising focused on cosmetic appearance rather than biological regeneration",
      "Align PAO symbol with oxidative retinol stability testing",
    ],
  },
  {
    id: "sunscreens-spf",
    label: "Sunscreens & SPF Moisturizers",
    tag: "Jurisdiction Split!",
    headline: "Cosmetic in EU/UK/ASEAN vs OTC Drug in US & Therapeutic in Australia",
    explanation:
      "Sunscreens illustrate why one global formula rarely clears automatically everywhere: primary SPF sunscreens are regulated as Cosmetics in the EU, UK, and ASEAN, Special Cosmetics in China, Functional Cosmetics in South Korea, Quasi-Drugs/Cosmetics in Japan, OTC Monographs Drugs in the US FDA, and Therapeutic Goods (TGA) in Australia.",
    actionItems: [
      "Screen UV filters against conflicting positive lists (EU Annex VI vs US FDA OTC)",
      "Validate broad-spectrum SPF/UVA/PA test protocols (ISO 24444 / ISO 24443)",
      "Plan separate OTC Drug Registration & NDC listing if selling SPF into the USA",
      "Verify photostability & waterproof substantiation before carton printing",
    ],
  },
  {
    id: "fragrances-clean",
    label: "Perfumes & Botanical Essential Oils",
    tag: "Allergen & IFRA Heavy",
    headline: "Expanded Allergen Declarations & Natural Variation Control",
    explanation:
      "Fine fragrances, body mists, and botanical skincare oils require full IFRA 51st Amendment conformity certificates alongside tracking of expanded EU allergens (expanding from 24 to over 80 reportable fragrance substances under transitional EU rules) and strict phototoxicity (furocoumarin) limits.",
    actionItems: [
      "Collect non-confidential IFRA 51st Amendment certificates & allergen sheets",
      "Cross-check phototoxic bergapten/furocoumarin caps in leave-on products",
      "Assess California Prop 65, Clean Air VOC caps, and halal alcohol rules for GCC",
      "Update label allergen lists across transition deadlines without stranding inventory",
    ],
  },
  {
    id: "eye-lip-color",
    label: "Color Cosmetics & Pigments",
    tag: "Heavy Metals & Colorants",
    headline: "Strict Positive Colorant Lists & Ophthalmological Safety",
    explanation:
      "Lipsticks, eyeliners, eyeshadows, and mascaras undergo intense customs scrutiny over permitted synthetic/mineral dyes (EU Annex IV CI numbers vs US FDA Batch-Certified FD&C/D&C dyes vs Japan coal-tar rules), eye-area vs lip-mucous restrictions, and heavy-metal trace limits.",
    actionItems: [
      "Check eye/lip mucous-membrane colorant approvals in EU vs US vs APAC",
      "Include heavy-metal COA limits (Lead, Arsenic, Cadmium, Mercury, Nickel)",
      "Audit nanomaterial pigments (Titanium Dioxide / Zinc Oxide [nano])",
      "Match batch-level color shades efficiently inside multi-shade PIF & CPNP groups",
    ],
  },
];

const productCategories = [
  "Facial Skincare & Serums",
  "Sun Care & SPF / UV Formulations",
  "Colour Cosmetics (Eyes, Lips & Face)",
  "Hair Care, Dyes, Keratin & Scalp Treatments",
  "Perfumes, Fine Fragrances & Home Body Mists",
  "Soaps, Cleansers, Shampoos & Bath Care",
  "Men's Grooming, Shave & Beard Care",
  "Baby, Paediatric & Sensitive-Skin Cosmetics",
  "Oral Hygiene Cosmetics (Toothpaste & Mouthwash)",
  "Cosmeceuticals & Borderline Active Products",
];

const faqs = [
  {
    q: "How does NKB Regovanta manage cosmetic launches across multiple regions simultaneously?",
    a: "We begin with a single centralized INCI formula check and raw-material dossier review against all target markets (e.g., EU, UK, US MoCRA, Canada, India CDSCO, and GCC) at once. Instead of redoing safety data from scratch per country, we structure core toxicological, stability, and microbiological evidence so one unified foundation feeds each jurisdiction's notification, local labelling, and Responsible Person requirements.",
  },
  {
    q: "What is the difference between a Preliminary Formula Check and a Full Formula Review?",
    a: "A Preliminary Formula Check quickly screens your proposed INCI list against key country restrictions, banned chemicals, and rough max concentration flags early during R&D. A Full Formula Review examines the exact 100% quantitative percentage breakdown, purity specifications, IFRA certificates, colorant approvals, nanomaterials, and allergen calculations to formally clear the formula for safety assessment and commercial production.",
  },
  {
    q: "Do all global cosmetic markets accept an EU Cosmetic Product Safety Report (CPSR)?",
    a: "An EU-format CPSR (Part A & Part B under EC 1223/2009) provides an excellent toxicological backbone for the UK (adapted to UK rules), ASEAN, Taiwan PIF timelines, GCC, and South Africa, and strongly supports US MoCRA safety substantiation. However, each destination adds unique local requirements - such as Health Canada Hotlist screening, California Prop 65/AB 2762 bans, US FDA batch-certified dyes, India BIS IS 4707 alignment, or China CSAR safety dossier formatting - which our team reconciles before launch.",
  },
  {
    q: "Why do I need an independent Responsible Person (RP) instead of appointing my distributor?",
    a: "In the EU, UK, and similar jurisdictions, your Responsible Person holds your full quantitative Product Information File (PIF), confidential supplier formulas, and authority notifications. If your RP is a commercial distributor, you risk exposing proprietary formulations and losing market access if commercial terms change. Appointing an independent specialist regulatory partner keeps your intellectual property confidential and allows you to add or switch distributors seamlessly.",
  },
  {
    q: "Which laboratory tests are typically required before placing a cosmetic on the market?",
    a: "Most regions require evidence of microbiological safety (ISO 21149 / total aerobic count and absence of specified pathogens), Preservative Efficacy Challenge Testing (ISO 11930) for water-containing formulations, accelerated stability and packaging compatibility data supporting the Period-After-Opening (PAO) or expiry date, and heavy-metal trace checks. Specific categories such as eye products, baby products, sensitive-skin claims, or SPF sunscreens also require targeted dermatological or clinical substantiation.",
  },
  {
    q: "How did US MoCRA change cosmetic compliance for international and domestic brands?",
    a: "Under the Modernization of Cosmetics Regulation Act (MoCRA), brands selling in the US face mandatory FDA facility registration (FEI) and Cosmetic Product Listing (SPL) via Cosmetics Direct, documented scientific safety substantiation under Section 608, mandatory Responsible Person U.S. contact info on labels for adverse events, 15-business-day Serious Adverse Event reporting, expanded fragrance allergen disclosure rules, and FDA recall/records inspection powers.",
  },
  {
    q: "Can imported cosmetics enter China without animal testing?",
    a: "Yes, under China's CSAR framework, imported General ('ordinary') cosmetics may qualify for exemption from mandatory animal testing if the manufacturer holds a government-issued GMP certificate from the country of origin and submits a compliant Safety Assessment (CPSR) - provided the product does not claim special efficacy (like sunscreen, whitening, anti-hair loss), does not target infants/children, and uses no unmonitored new ingredients. Special Cosmetics still carry stricter registration rules.",
  },
  {
    q: "How can we verify Vegan, Natural, and ISO 16128 organic claims cleanly?",
    a: "We audit raw-material manufacturer declarations, processing aids, extraction solvents, and cross-contamination safeguards across your supply chain to compute precise ISO 16128 Natural Origin percentages and issue defensible documentary dossiers verifying Vegan, GMO-Free, Gluten-Free, or Clean-Beauty claims without relying on vague supplier statements.",
  },
];

const FORM_MARKET_OPTIONS = [
  "European Union (EU)",
  "United Kingdom (UK)",
  "United States (FDA / MoCRA)",
  "California (US)",
  "Canada",
  "India (CDSCO)",
  "China (NMPA)",
  "Japan / South Korea / Taiwan",
  "ASEAN / Australia",
  "GCC / Middle East",
  "Brazil & Mercosur / Andean (CAN)",
  "South Africa / Other International",
] as const;

const FORM_SERVICE_OPTIONS = [
  "Formula Review & INCI Compliance Check",
  "Cosmetic Product Safety Report (CPSR) & PIF",
  "US MoCRA Compliance, FEI, Listing & Safety Substantiation",
  "EU / UK Responsible Person & CPNP / SCPN Notification",
  "Label, Artwork & Marketing Claims Review",
  "Testing Coordination (Stability, ISO 11930 Challenge, Patch)",
  "Clean / Vegan / ISO 16128 Natural Certification Audit",
  "Full Multi-Country Turnkey Launch Package",
] as const;

const SPOTLIGHT_REGIONS = [
  {
    id: "eu",
    label: "European Union",
    code: "eu",
    pinX: 52,
    pinY: 28,
    summary:
      "Regulation (EC) No 1223/2009 harmonizes cosmetic market access across 27 EU Member States plus EEA countries, requiring a signed CPSR, Product Information File, EU Responsible Person, and pre-market CPNP filing.",
    pathway: [
      "Formula screening & INCI compliance audit",
      "Signed Cosmetic Product Safety Report (CPSR Part A & B)",
      "Claims substantiation & multi-language artwork review",
      "PIF compilation & pre-market CPNP portal notification",
      "EU Responsible Person regulatory vigilance mandate",
    ],
    to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
    cta: "Explore EU Cosmetics Services",
  },
  {
    id: "uk",
    label: "United Kingdom",
    code: "gb",
    pinX: 47,
    pinY: 25,
    summary:
      "Great Britain operates an independent post-Brexit cosmetics framework enforced by the OPSS, requiring a UK-established Responsible Person, UK-ready PIF/CPSR, English labelling, and SCPN notification before sale.",
    pathway: [
      "UK Annex II-VI ingredient & transitional check",
      "UK-signed CPSR Part A & Part B dossier preparation",
      "Great Britain English pack & address compliance",
      "SCPN notification on the UK OPSS portal",
      "Established UK Responsible Person governance",
    ],
    to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance",
    cta: "Explore UK Cosmetics Services",
  },
  {
    id: "us",
    label: "North America",
    code: "us",
    pinX: 22,
    pinY: 36,
    summary:
      "Market access across the United States (FD&C Act & MoCRA), California state chemical laws (Prop 65 & CSCP), and Canada (Health Canada Cosmetic Notification & Hotlist screening) requires integrated scientific and labelling coordination.",
    pathway: [
      "US FDA MoCRA facility FEI & Cosmetics Direct product listing",
      "Safety substantiation dossiers & California Prop 65 screening",
      "OTC Drug vs Cosmetic claims verification (SPF, anti-acne)",
      "Health Canada Hotlist check & CNF filing within 10 days",
      "US FPLA & Canadian bilingual EN/FR artwork validation",
    ],
    to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
    cta: "Explore North America Services",
  },
  {
    id: "apac",
    label: "Asia-Pacific",
    code: "in",
    pinX: 74,
    pinY: 46,
    summary:
      "High-growth APAC cosmetics frameworks - spanning India CDSCO COS-1/2, China CSAR/NMPA, Japan PMD Act, South Korea MFDS, Taiwan TFDA PIF, ASEAN ACD, and Australia AICIS - combine registration gateways with country-specific ingredient lists.",
    pathway: [
      "Formula screening vs IECIC, Indian BIS, Korea & AICIS lists",
      "India CDSCO SUGAM COS-1/COS-2 or domestic COS-8 licensing",
      "China CSAR GMP/safety dossier or animal-testing exemption path",
      "ASEAN country-level notifications (BPOM, HSA, NPRA, FDA)",
      "Local importer, MAH, or Authorized Agent coordination",
    ],
    to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
    cta: "Explore APAC & India Services",
  },
  {
    id: "gcc",
    label: "Middle East (GCC)",
    code: "gcc",
    pinX: 59,
    pinY: 44,
    summary:
      "GCC member states rely on GSO 1943 technical regulations alongside country-specific pre-market registration portals including Saudi Arabia SFDA GHAD, Dubai Municipality Montaji, and UAE ECAS conformity checks.",
    pathway: [
      "GSO 1943 ingredient, heavy-metal & microbial compliance check",
      "Bilingual Arabic/English artwork & halal alcohol screening",
      "SFDA GHAD and Dubai Montaji dossier & CoA submissions",
      "Conformity assessment & Certificate of Free Sale verification",
      "Port clearance & regional distributor alignment",
    ],
    to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
    cta: "Explore GCC Cosmetics Services",
  },
  {
    id: "latam",
    label: "Latin America",
    code: "br",
    pinX: 33,
    pinY: 66,
    summary:
      "Brazil (ANVISA RDC 907/2024 & Mercosur) and the Andean Community (Decision 833 NSO across Colombia, Peru, Ecuador, and Bolivia) distinguish Grade 1/notification cosmetics from regulated high-scrutiny Grade 2 categories.",
    pathway: [
      "ANVISA Grau 1 notification vs Grau 2 registration classification",
      "Portuguese/Spanish label & mandatory risk-phrase localization",
      "Clinical safety/efficacy substantiation for SPF & children lines",
      "Brazil Registration Holder (BRH) & Andean NSO filings",
      "Post-market cosmetovigilance & variation governance",
    ],
    to: "/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
    cta: "Explore LATAM Cosmetics Services",
  },
  {
    id: "za",
    label: "South Africa",
    code: "za",
    pinX: 54,
    pinY: 73,
    summary:
      "South Africa regulates cosmetics under the Foodstuffs, Cosmetics and Disinfectants Act alongside SANS 289 and SANS 1585 labelling and composition standards, enforcing strict therapeutic-claim boundaries with SAHPRA.",
    pathway: [
      "SANS 1585 formulation & Annex restriction verification",
      "SANS 289 consumer labelling & local contact disclosures",
      "Cosmetic vs SAHPRA scheduled medicine boundary defense",
      "Microbiological stability & safety substantiation file review",
      "Importer compliance alignment for South African customs",
    ],
    to: "/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
    cta: "Explore South Africa Services",
  },
] as const;

function CosmeticsHubPage() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>("All");
  const [spotlightId, setSpotlightId] = useState<string>("eu");
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [pillarsPaused, setPillarsPaused] = useState(false);

  useEffect(() => {
    if (pillarsPaused) return;
    const id = window.setInterval(() => {
      setActivePillarIdx((prev) => (prev + 1) % corePillars.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [pillarsPaused]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([
    "European Union (EU)",
    "United States (FDA / MoCRA)",
  ]);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const regions: RegionKey[] = ["All", "Europe", "North America", "Asia-Pacific", "Other Regions"];

  function toggleMarket(opt: string) {
    setSelectedMarkets((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt],
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const formData = new FormData(e.currentTarget);
      formData.append("target_market", selectedMarkets.join(", "));
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success !== false) {
        trackEvent("form_submit", {
          form_name: "cosmetics_hub_assessment",
          service: String(formData.get("service") || ""),
          target_market: selectedMarkets.join(", "),
        });
        syncWhatsAppLeadFromFormData(formData, { source: "cosmetics_hub" });
        navigate({ to: "/thank-you" });
      } else {
        setErrorMessage(
          data?.message ||
            "We could not submit your cosmetics assessment right now. Please try again or email contact@nkbregovanta.com.",
        );
      }
    } catch {
      setErrorMessage(
        "Connection issue while sending your request. Please try again or email contact@nkbregovanta.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white text-[#10203a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Global Cosmetics Regulatory Compliance & Safety Assessment Consulting",
              url: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support",
              description:
                "End-to-end global cosmetics regulatory compliance: INCI formula reviews, CPSR Part A/B safety assessments, PIF, EU/UK Responsible Person, US MoCRA, APAC, LATAM, and GCC approvals.",
              provider: {
                "@type": "Organization",
                name: "NKB Regovanta Solutions Pvt. Ltd.",
                url: "https://www.nkbregovanta.com",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.nkbregovanta.com/industries" },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Cosmetics Regulatory Compliance",
                  item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. Architectural White Split-Bleed Cosmetics Hero + Interactive Region Jump Bar */}
      <section className="relative overflow-hidden bg-white border-b border-[#071222]">
        <div className="relative">
          {/* Desktop full-height seamless right photography panel */}
          <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%]">
            <img
              src={imgCosmeticsLab}
              alt="Cosmetics regulatory chemist evaluating formulations and safety dossiers"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-white via-white/75 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <CosmeticReveal direction="left" className="lg:w-[56%] space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b48c46]">
                Global Cosmetics Regulatory &amp; Compliance
              </p>
              <div className="h-0.5 w-12 bg-[#c29b57]" />
              <h1
                data-lock-h1="true"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[42px]"
              >
                Global Cosmetics Regulatory &amp; Compliance Consulting
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b] max-w-2xl">
                Bringing skincare, makeup, haircare, fragrances, and personal care lines into global markets requires rigorous toxicology alongside hands-on mastery of divergent local laws across the EU, UK, US (FDA &amp; MoCRA), Canada, India (CDSCO), China, Japan, South Korea, Taiwan, ASEAN, Australia, GCC, South Africa, and Latin America.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#4f617a] max-w-2xl">
                Our regulatory specialists, safety assessors, pharmacists, and compliance strategists handle INCI formula audits, CPSR/PIF safety files, multi-language label checks, Responsible Person mandates, and portal notifications.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#enquire"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#0a192f]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#lifecycle-services"
                  className="group inline-flex items-center gap-2 rounded-md border border-[#0e2448]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#0e2448] transition-colors duration-300 hover:border-[#0e2448]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 text-[#b48c46] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </CosmeticReveal>

            {/* Mobile photography strip */}
            <div className="mt-6 overflow-hidden rounded-lg border border-[#dce4f0] lg:hidden">
              <img
                src={imgCosmeticsLab}
                alt="Cosmetics regulatory chemist evaluating formulations and safety dossiers"
                className="h-52 w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Interactive Region Quick-Navigator Strip Anchored to Hero Footer */}
        <div className="bg-[#0a192f] text-white border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {(
                [
                  { region: "Europe" as const, sub: "EC 1223/2009 · CPNP · UK SCPN" },
                  { region: "North America" as const, sub: "US MoCRA · FDA · California · Canada" },
                  { region: "Asia-Pacific" as const, sub: "India · China · Japan · Korea · ASEAN · AU" },
                  { region: "Other Regions" as const, sub: "GCC · Brazil · CAN · South Africa" },
                ] as const
              ).map((item) => (
                <a
                  key={item.region}
                  href="#global-cosmetic-markets"
                  onClick={() => setSelectedRegion(item.region)}
                  className="group flex items-center justify-between gap-2 px-4 py-3.5 transition-colors hover:bg-white/5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#d4b06a]">
                      {item.region}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-300">{item.sub}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#d4b06a]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Highlighted Credibility & Governance Benchmarks */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#f3f7fd] via-white to-[#fdf8ee] border-b border-[#dce4f0] py-7 sm:py-9">
        <div className="pointer-events-none absolute -left-24 top-0 h-48 w-48 rounded-full bg-[#0b3a96]/6 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-48 w-48 rounded-full bg-[#c29b57]/12 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {[
              { value: "Since 2018", label: "Regulatory & Toxicological Expertise" },
              { value: "ISO 9001", label: "Quality-Controlled Assessment Workflows" },
              { value: "16+ Regions", label: "EU, UK, US, APAC, GCC & LATAM Frameworks" },
              { value: "Toxicologists", label: "Signed CPSR & MoCRA Safety Assessors" },
              { value: "Turnkey RP", label: "End-to-End Notifications & Lifecycle Care" },
            ].map((stat, idx) => (
              <CosmeticReveal
                key={stat.value}
                delay={idx * 50}
                className="rounded-2xl border border-[#dce4f0] bg-white/95 px-4 py-5 text-center shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c29b57]/60 hover:shadow-md"
              >
                <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-gradient-to-r from-[#0b3a96] to-[#c29b57]" />
                <div className="font-display text-2xl sm:text-[28px] lg:text-[30px] font-black tracking-tight text-[#0e2448] leading-none">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs font-semibold leading-snug text-[#475b75]">{stat.label}</div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Global Cosmetics Regions Directory (Europe, North America, Asia-Pacific, Other Regions) */}
      <section id="global-cosmetic-markets" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Regional Regulatory Hub
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Cosmetic Regulations Across Key Global Markets
              </h2>
              <p className="text-sm text-[#4f617a] leading-relaxed">
                Every territory regulates INCI restrictions, safety reports, labelling languages, and local accountability differently. Filter by region or select any destination below to review its dedicated regulatory roadmap and filing process.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {regions.map((r) => {
                const active = selectedRegion === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRegion(r)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                      active
                        ? "border-[#0e2448] bg-[#0e2448] text-white shadow-sm"
                        : "border-[#dce4f0] bg-white text-[#0e2448] hover:border-[#c29b57]"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </CosmeticReveal>

          {/* Interactive Global Cosmetics Region Switcher + Map (inspired by global compliance directory) */}
          {(() => {
            const activeSpot =
              SPOTLIGHT_REGIONS.find((r) => r.id === spotlightId) ?? SPOTLIGHT_REGIONS[0];
            return (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {SPOTLIGHT_REGIONS.map((reg) => {
                    const isSelected = reg.id === activeSpot.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => setSpotlightId(reg.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? "border-[#0e2448] bg-[#0e2448] text-white shadow-sm"
                            : "border-[#dce4f0] bg-white text-[#0e2448] hover:border-[#c29b57] hover:bg-[#fdf9f0]"
                        }`}
                      >
                        <span>{reg.label}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 ${
                            isSelected ? "text-[#d4b06a] rotate-90" : "text-[#94a3b8]"
                          } transition-transform duration-200`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
                  {/* Left: Interactive World Footprint Map */}
                  <CosmeticReveal direction="left" className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#dce4f0] bg-white p-5 sm:p-7 flex flex-col justify-between shadow-xs">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#f0f4fa]">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e2448]">
                        Global Cosmetics Regulatory Footprint
                      </span>
                      <span className="inline-flex items-center gap-3 text-[11px] font-semibold text-[#4f617a]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#c29b57]" /> Selected
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#cbd5e1]" /> Covered
                        </span>
                      </span>
                    </div>

                    <div className="relative my-4 h-[230px] sm:h-[290px] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#f8fafd] via-white to-[#f3f6fb]">
                      <img
                        src={imgGlobalMapLight}
                        alt="Interactive map of global cosmetics regulatory jurisdictions"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover opacity-55"
                      />
                      {SPOTLIGHT_REGIONS.map((pin) => {
                        const isPinActive = pin.id === activeSpot.id;
                        return (
                          <button
                            key={pin.id}
                            type="button"
                            onClick={() => setSpotlightId(pin.id)}
                            aria-label={`Select ${pin.label}`}
                            style={{ left: `${pin.pinX}%`, top: `${pin.pinY}%` }}
                            className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                          >
                            {isPinActive && (
                              <>
                                <span className="absolute inset-0 -m-2.5 animate-ping rounded-full bg-[#c29b57]/45" />
                                <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0e2448] px-3 py-1 text-[11px] font-bold text-[#e7c985] shadow-md border border-[#c29b57]/50">
                                  {pin.label}
                                </span>
                              </>
                            )}
                            <span
                              className={`relative block rounded-full border-2 transition-all duration-300 ${
                                isPinActive
                                  ? "h-4 w-4 border-white bg-[#c29b57] shadow-md scale-110"
                                  : "h-3 w-3 border-white bg-[#64748b]/75 hover:bg-[#0e2448] hover:scale-125"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-xs text-[#4f617a]">
                      Select any region tab or map pin to inspect statutory market-entry steps before exploring individual country guides below.
                    </p>
                  </CosmeticReveal>

                  {/* Right: Contrasting Deep Navy Regional Pathway Card */}
                  <CosmeticReveal direction="right" delay={70} className="lg:col-span-5">
                    <div
                      key={activeSpot.id}
                      className="cosmetic-panel-enter h-full rounded-2xl border border-[#c29b57]/35 bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-6 sm:p-7 text-white shadow-xl flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-white leading-tight">
                            {activeSpot.label}
                          </h3>
                          <RegionFlagBadge code={activeSpot.code} label={activeSpot.label} size="md" />
                        </div>
                        <p className="text-xs sm:text-[13.5px] leading-relaxed text-blue-100/90">
                          {activeSpot.summary}
                        </p>

                        <div className="pt-2 space-y-2.5">
                          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#e7c985]">
                            Typical Market Entry Pathway
                          </p>
                          <ol className="divide-y divide-white/12">
                            {activeSpot.pathway.map((step, sIdx) => (
                              <li key={step} className="flex items-center gap-3 py-2 text-xs sm:text-[13px] font-medium text-white/95">
                                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-extrabold text-[#e7c985]">
                                  {sIdx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <Link
                          to={activeSpot.to}
                          className="group inline-flex items-center gap-2 rounded-lg bg-[#c29b57] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#07162e] transition-colors hover:bg-[#d4b06a]"
                        >
                          <span>{activeSpot.cta}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a
                          href="#enquire"
                          className="text-xs font-bold text-white/85 underline underline-offset-4 hover:text-[#e7c985]"
                        >
                          Discuss project
                        </a>
                      </div>
                    </div>
                  </CosmeticReveal>
                </div>
              </div>
            );
          })()}

          {/* All regional groups remain rendered cleanly in SSR DOM; active filter controls visibility */}
          <div className="space-y-8">
            {(["Europe", "North America", "Asia-Pacific", "Other Regions"] as const).map((group) => {
              const items = regionalDirectory.filter((m) => m.region === group);
              const visible = selectedRegion === "All" || selectedRegion === group;
              return (
                <div key={group} className={visible ? "block space-y-4" : "hidden"}>
                  <div className="flex items-center gap-3 border-b border-[#dce4f0] pb-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c29b57]" />
                    <h3 className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#0e2448]">
                      {group}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((item) => {
                      const cardImg = REGION_CARD_IMAGES[item.code] || imgSkincareStill;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flip-card group block h-[310px]"
                        >
                          <div className="flip-card-inner">
                            {/* Front Face: Regional Photo + Key Authority */}
                            <div className="flip-card-face flex flex-col justify-between overflow-hidden rounded-lg border border-[#d6e0ee] bg-white">
                              <div>
                                <div className="h-28 w-full overflow-hidden border-b border-[#e5ecf5] bg-[#f4f7fc]">
                                  <img
                                    src={cardImg}
                                    alt={`${item.name} cosmetics compliance`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>
                                <div className="p-4">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <RegionFlagBadge code={item.code} label={item.name} size="md" />
                                    <h4 className="font-display text-sm sm:text-[15px] font-extrabold text-[#0e2448] truncate">
                                      {item.name}
                                    </h4>
                                  </div>
                                  <p className="mt-2 text-[11px] font-bold text-[#b48c46]">{item.authority}</p>
                                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#4f617a]">
                                    {item.summary}
                                  </p>
                                </div>
                              </div>

                              <div className="border-t border-[#ebf0f7] px-4 py-2.5 flex items-center justify-between bg-[#fafbfd]">
                                <span className="text-[11px] font-bold text-[#0e2448]">
                                  Hover to Inspect &middot; View Guide
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-[#c29b57]" />
                              </div>
                            </div>

                            {/* Back Face on Hover: Deep Navy Full Statutory Details */}
                            <div className="flip-card-face flip-card-back flex flex-col justify-between overflow-hidden rounded-lg border border-[#0e2448] bg-[#08162c] p-5 text-white shadow-lg">
                              <div>
                                <div className="flex items-center gap-2.5 border-b border-white/15 pb-3">
                                  <RegionFlagBadge code={item.code} label={item.name} size="sm" />
                                  <div className="min-w-0">
                                    <h4 className="font-display text-sm font-extrabold text-white truncate">
                                      {item.name}
                                    </h4>
                                    <p className="text-[10.5px] font-bold text-[#d4b06a] truncate">
                                      {item.authority}
                                    </p>
                                  </div>
                                </div>

                                <div className="mt-3 space-y-2">
                                  <div>
                                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#d4b06a]">
                                      Key Regulatory Scope
                                    </span>
                                    <p className="mt-0.5 text-xs font-semibold leading-snug text-white">
                                      {item.framework}
                                    </p>
                                  </div>
                                  <p className="text-[11.5px] leading-relaxed text-slate-300">
                                    {item.summary}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 flex items-center justify-between rounded-md bg-[#c29b57] px-3.5 py-2 text-xs font-extrabold text-[#0a192f]">
                                <span>Open {item.name} Guide</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive 5-Stage Lifecycle Showcase with Dedicated "Learn more" Links */}
      <section id="lifecycle-services" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                End-to-End Cosmetics Compliance Journey
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Before Reaching the Shelf, Every Cosmetic Satisfies Science &amp; Regulation
              </h2>
              <p className="text-sm leading-relaxed text-[#4f617a]">
                NKB Regovanta connects the entire cosmetic compliance path from initial formula screening and toxicology through PIFs, notifications, representation, and lifecycle updates. Select any stage below and click Learn more to explore dedicated service details.
              </p>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
              <span className="text-xs font-extrabold text-[#0e2448] tabular-nums">
                0{activePillarIdx + 1} / 0{corePillars.length}
              </span>
              <button
                type="button"
                onClick={() => setPillarsPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#dce4f0] bg-[#fafbfd] px-3 py-1 text-[11px] font-bold text-[#0e2448] hover:border-[#c29b57]"
              >
                <span className={`h-2 w-2 rounded-full ${pillarsPaused ? "bg-[#94a3b8]" : "bg-[#c29b57] animate-pulse"}`} />
                <span>{pillarsPaused ? "Manual" : "Auto-Showcase"}</span>
              </button>
            </div>
          </CosmeticReveal>

          <div className="h-1 w-full overflow-hidden rounded-full bg-[#ebf0f7]">
            <div
              className="cosmetic-beam-track h-full rounded-full bg-gradient-to-r from-[#0b3a96] via-[#0e2448] to-[#c29b57] transition-all duration-500 ease-out"
              style={{ width: `${Math.round(((activePillarIdx + 1) / corePillars.length) * 100)}%` }}
            />
          </div>

          <div
            onMouseEnter={() => setPillarsPaused(true)}
            onMouseLeave={() => setPillarsPaused(false)}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
          >
            <CosmeticReveal direction="left" className="lg:col-span-5 divide-y divide-[#dce4f0] overflow-hidden rounded-lg border border-[#dce4f0] bg-white">
              {corePillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const active = activePillarIdx === idx;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => {
                      setPillarsPaused(true);
                      setActivePillarIdx(idx);
                    }}
                    className={`group flex w-full items-start gap-3.5 border-l-[3px] p-4 text-left transition-colors duration-200 ${
                      active
                        ? "border-l-[#0e2448] bg-[#f4f7fc] text-[#0e2448]"
                        : "border-l-transparent bg-white text-[#253a56] hover:bg-[#fafbfd]"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded ${
                        active
                          ? "bg-[#0e2448] text-[#d4b06a]"
                          : "bg-[#f4f7fc] text-[#4f617a]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                        {pillar.tag}
                      </span>
                      <span className="mt-0.5 block text-sm font-extrabold leading-snug text-[#0e2448]">
                        {pillar.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="lg:col-span-7">
              {corePillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={`${pillar.title}-${activePillarIdx === idx ? "active" : "idle"}`}
                    className={
                      activePillarIdx === idx
                        ? "cosmetic-panel-enter block rounded-lg border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-[#fafbfd] p-6 sm:p-8 shadow-sm space-y-5"
                        : "hidden"
                    }
                  >
                    <div className="flex items-start gap-4 border-b border-[#dce4f0] pb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0e2448] text-[#d4b06a]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                          {pillar.tag}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-[#0e2448] leading-relaxed">
                      {pillar.summary}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">
                      {pillar.details}
                    </p>

                    <div className="space-y-3 pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e2448]">
                        What NKB Regovanta Delivers (Click Learn More for Dedicated Service Pages)
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {pillar.deliverables.map((d) => (
                          <div
                            key={d.title}
                            className="flex flex-col justify-between rounded-lg border border-[#dce4f0] bg-white p-3.5 transition-all hover:border-[#c29b57]/60 hover:shadow-2xs"
                          >
                            <div>
                              <div className="flex items-start gap-2 text-xs font-extrabold text-[#0e2448]">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                                <span>{d.title}</span>
                              </div>
                              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#4f617a]">
                                {d.desc}
                              </p>
                              {d.subLinks && d.subLinks.length > 0 && (
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {d.subLinks.map((sub) => (
                                    <Link
                                      key={sub.to}
                                      to={sub.to}
                                      className="rounded border border-[#dce4f0] bg-[#f4f7fc] px-2 py-0.5 text-[10.5px] font-bold text-[#0e2448] hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white transition-colors"
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                            {d.to && (
                              <div className="mt-3 pt-2 border-t border-[#f0f4fa]">
                                <Link
                                  to={d.to}
                                  className="inline-flex items-center gap-1 text-[11.5px] font-extrabold text-[#b48c46] hover:text-[#0e2448]"
                                >
                                  <span>{d.linkLabel || "Learn more"}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={pillar.ledBy.to}
                        className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:border-[#0e2448] hover:bg-[#f4f7fc]"
                      >
                        <span>{pillar.ledBy.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#b48c46]" />
                      </Link>
                      <a
                        href="#enquire"
                        className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0a192f]"
                      >
                        <span>Discuss This Stage</span>
                        <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 4B. Voluntary Cosmetics Certifications & RP Transition Band */}
      <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <CosmeticReveal direction="left" className="max-w-2xl space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Clean Beauty &amp; Ethical Seals
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                NKB Regovanta Cosmetics Certifications
              </h2>
              <p className="text-sm text-[#4f617a]">
                Document-based third-party certifications backing clean-beauty claims with scientific criteria rather than unverified self-badges.
              </p>
            </CosmeticReveal>
            <CosmeticReveal direction="right">
              <Link
                to="/industries/cosmetics/cosmetics-certifications"
                className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0a192f]"
              >
                <span>Explore All Certifications</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#d4b06a]" />
              </Link>
            </CosmeticReveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Vegan Certification",
                desc: "Confirms zero animal-derived ingredients (carmine, beeswax, lanolin), zero animal testing & clean GMP controls.",
                to: "/industries/cosmetics/vegan-certification",
              },
              {
                title: "Natural & Organic",
                desc: "ISO 16128 calculations verifying >=90% natural origin (Natural) and >=95% certified organic natural share (Organic).",
                to: "/industries/cosmetics/natural-and-organic-certifications",
              },
              {
                title: "GMO-Free Certification",
                desc: "Supplier traceability verification aligned with EC Reg 1829/2003 and Directive 2001/18.",
                to: "/industries/cosmetics/gmo-free-certification",
              },
              {
                title: "Gluten & Soy-Free",
                desc: "Quantifies <20 ppm gluten and 100% absence of soy derivatives for lip, oral, and sensitive skin lines.",
                to: "/industries/cosmetics/gluten-free-and-soy-free-certifications",
              },
            ].map((cert, idx) => (
              <CosmeticReveal
                key={cert.title}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 45}
                className="h-full"
              >
                <Link
                  to={cert.to}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-t-[#0e2448] hover:shadow-md"
                >
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0e2448] group-hover:text-[#0b3a96]">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4f617a]">{cert.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#b48c46]">
                    <span>Learn more</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </CosmeticReveal>
            ))}
          </div>

          {/* Looking for a New Responsible Person Banner */}
          <CosmeticReveal className="rounded-2xl border border-[#0e2448]/20 bg-gradient-to-r from-[#07162e] via-[#0e264d] to-[#13366b] p-6 sm:p-8 text-white shadow-lg">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">
                  Responsible Person Transfer
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Looking for a New Responsible Person? A Change Is Simpler Than You Think.
                </h3>
                <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                  Moving active cosmetic portfolios from a former distributor or legacy provider includes continuous regulatory watch on your active formulations without interrupting retail sales.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 sm:items-end">
                <ul className="space-y-1.5 text-xs text-blue-100">
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#e7c985]" /> Sample-based audit of PIFs &amp; safety reports</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#e7c985]" /> Smooth CPNP &amp; SCPN portal transfer takeover</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#e7c985]" /> Practical timeline for packaging address updates</li>
                </ul>
                <Link
                  to="/industries/cosmetics/change-of-responsible-person"
                  className="inline-flex items-center gap-2 rounded-md bg-[#c29b57] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#07162e] hover:bg-[#d4b06a]"
                >
                  <span>How to Change Your RP</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 5. Curated Visual Placeholders & Studio Capability Gallery */}
      <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Scientific, Laboratory &amp; Audit Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Science-First Regulatory Execution
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <VisualPlaceholderCard
              placeholderId="cosmetics-toxicology-eval"
              title="Toxicological Safety Evaluation & MoS Modelling"
              suggestedVisual="Cosmetic chemists and toxicologists evaluating dermal safety, MoS and INCI dossier thresholds."
              imageSrc={imgScience}
              imageAlt="Toxicological risk assessment and ingredient safety modelling"
              badgeText="CPSR & MoCRA Sec. 608"
              heightClass="h-52"
            />
            <VisualPlaceholderCard
              placeholderId="cosmetics-lab-testing"
              title="Challenge, Stability & Compatibility Testing"
              suggestedVisual="Laboratory coordination for ISO 11930 preservative efficacy challenge, stability and microbiology."
              imageSrc={imgTesting}
              imageAlt="Laboratory preservative challenge and stability testing coordination"
              badgeText="ISO 17025 Partner Labs"
              heightClass="h-52"
            />
            <VisualPlaceholderCard
              placeholderId="cosmetics-gmp-packaging"
              title="ISO 22716 GMP & Artwork Control Audits"
              suggestedVisual="Packaging artwork reviews, batch coding verification and INCI ingredient listing alignment."
              imageSrc={imgSkincareStill}
              imageAlt="Luxury skincare jars and bottles evaluated for ISO 22716 GMP and label compliance"
              badgeText="ISO 22716 & Artwork"
              heightClass="h-52"
            />
          </div>
        </div>
      </section>

      {/* 6. Turnkey Interactive 7-Stage Compliance Flowchart */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal>
            <InteractiveComplianceFlowchart
              eyebrow="Step-by-Step Global Launch Methodology"
              heading="From Formulation Concept to Compliant Market Entry in 7 Stages"
              subheading="Click any stage in our interactive workflow diagram to inspect responsibilities, authority filings, and indicative turnaround windows."
              stages={complianceWorkflowStages}
            />
          </CosmeticReveal>

          <CosmeticReveal delay={80}>
            <InteractiveDecisionSwitch
              eyebrow="High-Risk Category & Claim Radar"
              heading="Explore Real-World Cosmetic Compliance Edge Cases"
              description="Subtle formulation or marketing differences can unexpectedly trigger drug, sunscreen, or nanomaterial filings. Select a product scenario to inspect key regulatory traps."
              cases={classificationCases}
            />
          </CosmeticReveal>
        </div>
      </section>

      {/* 7. Centralised Regulatory Dossier & Change-Control Governance (Digital Workspace Value Prop) */}
      <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-6 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Continuous Dossier &amp; Annex Governance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Unified Portfolio Governance &amp; Change-Control Stewardship
              </h2>
              <p className="text-sm leading-relaxed text-[#3e516b]">
                Global cosmetic regulations never stand still. Every year introduces fresh Annex bans, updated fragrance allergen disclosures, California chemical additions, and Taiwan PIF phase deadlines. Relying on scattered email attachments across dozens of SKUs creates avoidable recall risk when an authority inspector requests an up-to-date Product Information File (PIF).
              </p>
              <p className="text-sm leading-relaxed text-[#4f617a]">
                NKB Regovanta structures your cosmetic regulatory portfolio into a single, audit-ready governance architecture - tracking version-locked INCI recipes, supplier SDS/IFRA validity dates, signed safety reports, portal receipts across all active markets, and adverse-event logs so your SKUs stay compliant long after launch day.
              </p>

              <div className="divide-y divide-[#dce4f0] overflow-hidden rounded-lg border border-[#dce4f0] bg-white">
                {[
                  "Single source of truth for PIF & MoCRA dossiers",
                  "Automated Annex & Health Canada Hotlist alerts",
                  "Rapid multi-country impact checks on reformulations",
                  "SUE & SAE adverse-event 15-day escalation readiness",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2.5 px-4 py-3 text-xs font-semibold text-[#0e2448]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={80} className="lg:col-span-6">
              <VisualPlaceholderCard
                placeholderId="cosmetics-dossier-governance"
                title="Centralised Multi-Market Dossier & Change Governance"
                suggestedVisual="Cleanroom QA documentation review of version-controlled PIF & Annex tracking records."
                imageSrc={imgQms}
                imageAlt="Regulatory dossier quality management and compliance inspection readiness"
                badgeText="Audit-Ready Governance"
                heightClass="h-64 sm:h-72"
              />
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 8. Interactive Packaging Label Anatomy & Readiness Check */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal>
            <InteractiveLabelAnatomyDiagram marketName="Multi-Market Cosmetic Packaging" />
          </CosmeticReveal>

          <CosmeticReveal delay={80}>
            <InteractiveReadinessCheck heading="Pre-Launch Cosmetic Compliance Self-Check" />
          </CosmeticReveal>
        </div>
      </section>

      {/* 9. Product Categories & Industry Clients Supported */}
      <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <CosmeticReveal className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Categories &amp; Formulations Covered
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Every Beauty &amp; Personal Care Segment Supported
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0e2448]">
              <Building2 className="h-4 w-4 text-[#b48c46]" />
              <span>Supporting Indie Brands, D2C Houses, Contract Labs &amp; Multinationals</span>
            </div>
          </CosmeticReveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#d6e0ee] bg-[#d6e0ee] sm:grid-cols-2 lg:grid-cols-5">
            {productCategories.map((cat, idx) => (
              <div
                key={cat}
                className="flex flex-col justify-between bg-white px-4 py-4"
              >
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#b48c46]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 text-xs font-bold text-[#0e2448] leading-snug">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Comprehensive FAQs */}
      <section className="py-10 lg:py-12 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Frequently Asked Questions - Global Cosmetics Compliance
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#dce4f0] bg-[#f8fafd] overflow-hidden transition-shadow duration-200 hover:shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs sm:text-sm font-bold text-[#0e2448] hover:bg-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#b48c46] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={
                      isOpen
                        ? "border-t border-[#ebf0f7] bg-white px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-[#4f617a]"
                        : "hidden"
                    }
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Preliminary Cosmetics Regulatory Assessment Form (#enquire) */}
      <section
        id="enquire"
        className="bg-gradient-to-br from-[#081427] via-[#0e2448] to-[#0a192f] py-12 lg:py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <CosmeticReveal direction="left" className="lg:col-span-5 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d4b06a]">
                Direct Cosmetics Regulatory Consultation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                Ready to Launch Your Cosmetics Globally?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-white/85">
                Share your SKU count, product category, and target launch regions. Our cosmetics regulatory and toxicology team will map your formula screening, safety report (CPSR / MoCRA), testing, and notification pathway.
              </p>

              <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-5 text-xs sm:text-sm text-white/90">
                {[
                  "Strict confidentiality & NDA readiness from day one",
                  "Independent Responsible Person & local representation",
                  "Multi-country reuse of toxicological & lab data",
                  "Direct access to senior toxicologists & assessors",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5">
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b06a]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={80} className="lg:col-span-7">
              <div className="rounded-lg border border-[#dce4f0] bg-white p-6 sm:p-8 text-[#0e2448] shadow-xl">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-5">
                  Request a Cosmetics Regulatory &amp; Safety Proposal
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                  <input type="hidden" name="from_name" value="NKB Regovanta Cosmetics Compliance" />
                  <input
                    type="hidden"
                    name="subject"
                    value="New Global Cosmetics Regulatory Proposal Request"
                  />
                  <input type="hidden" name="product_type" value="Cosmetics & Personal Care" />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cos-name" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cos-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cos-company" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Brand / Company Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cos-company"
                        name="company"
                        type="text"
                        required
                        placeholder="Brand or Manufacturer"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cos-email" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Business Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cos-email"
                        name="email"
                        type="email"
                        required
                        placeholder="name@brand.com"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cos-phone" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Phone / WhatsApp (Optional)
                      </label>
                      <div className="flex gap-2">
                        <CountryCodeSelect name="countryCode" />
                        <input
                          id="cos-phone"
                          name="phone"
                          type="tel"
                          placeholder="Phone or WhatsApp number"
                          className="w-full min-w-0 rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cos-service" className="block text-xs font-bold text-[#1e3557] mb-1">
                      Primary Service Needed <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cos-service"
                      name="service"
                      required
                      defaultValue={FORM_SERVICE_OPTIONS[0]}
                      className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                    >
                      {FORM_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#1e3557] mb-1.5">
                      Target Cosmetic Markets (Select all that apply)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {FORM_MARKET_OPTIONS.map((mkt) => {
                        const active = selectedMarkets.includes(mkt);
                        return (
                          <button
                            key={mkt}
                            type="button"
                            onClick={() => toggleMarket(mkt)}
                            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                              active
                                ? "border-[#0e2448] bg-[#0e2448] text-white"
                                : "border-[#cfd8e6] bg-[#f8fafd] text-[#2f435d] hover:border-[#c29b57]"
                            }`}
                          >
                            {mkt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cos-message" className="block text-xs font-bold text-[#1e3557] mb-1">
                      Project Details &amp; Number of SKUs <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="cos-message"
                      name="message"
                      required
                      rows={3}
                      placeholder="Describe your product lines (e.g., 6 skincare serums, SPF lotion), current stage, and target launch dates..."
                      className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cos-file"
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#b6c3d8] bg-[#f8fafd] px-4 py-2.5 text-xs font-semibold text-[#3e516b] hover:bg-white transition-colors"
                    >
                      <Upload className="h-4 w-4 text-[#b48c46]" />
                      <span>
                        {selectedFileName
                          ? `Selected: ${selectedFileName}`
                          : "Optional Formulation List / Artwork Summary (PDF, XLSX, DOC)"}
                      </span>
                      <input
                        id="cos-file"
                        name="brochure_file_name"
                        type="file"
                        accept=".pdf,.xlsx,.xls,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || "")}
                      />
                    </label>
                  </div>

                  <FormConsent id="cos-consent" />

                  {errorMessage && (
                    <div className="flex items-start gap-2 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 border border-red-200">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#0a192f] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Cosmetics Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request My Cosmetics Compliance Roadmap</span>
                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#5c6f88] pt-1">
                    <Lock className="h-3.5 w-3.5 text-[#b48c46]" />
                    <span>Your formulations and INCI records are kept strictly confidential.</span>
                  </p>
                </form>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
