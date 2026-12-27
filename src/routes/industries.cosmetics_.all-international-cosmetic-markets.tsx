import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe2, Search } from "lucide-react";
import {
  CosmeticMarketPageLayout,
  CosmeticReveal,
  RegionFlagBadge,
  type CosmeticPageData,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/industries/cosmetics_/all-international-cosmetic-markets",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Global Cosmetics Regulations by Country | NKB Regovanta" },
      {
        name: "description",
        content:
          "Compare cosmetic regulations across 17+ markets: EU CPNP, UK SCPN, US MoCRA, Canada, India CDSCO COS-2, China NMPA, Japan, Korea, ASEAN, GCC & Brazil.",
      },
      { property: "og:title", content: "Global Cosmetics Regulations by Country | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Compare cosmetic regulations across 17+ markets: EU CPNP, UK SCPN, US MoCRA, Canada, India CDSCO COS-2, China NMPA, Japan, Korea, ASEAN, GCC & Brazil.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/cosmetics/all-international-cosmetic-markets",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Global Cosmetics Regulations by Country | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Compare cosmetic regulations across 17+ markets: EU CPNP, UK SCPN, US MoCRA, Canada, India CDSCO COS-2, China NMPA, Japan, Korea, ASEAN, GCC & Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/cosmetics/all-international-cosmetic-markets",
      },
    ],
  }),
  component: AllInternationalMarketsPage,
});

interface MarketRow {
  code: string;
  name: string;
  region: "Europe" | "North America" | "Asia-Pacific" | "Middle East & Africa" | "Latin America";
  authority: string;
  law: string;
  localEntity: string;
  safetyFile: string;
  timeline: string;
  to: string;
}

const MASTER_MARKET_ROWS: MarketRow[] = [
  {
    code: "eu",
    name: "European Union (27 + EEA)",
    region: "Europe",
    authority: "EC / Member States (CPNP)",
    law: "Regulation (EC) 1223/2009",
    localEntity: "EU Responsible Person (Mandatory)",
    safetyFile: "PIF + CPSR (Part A & Part B)",
    timeline: "2-4 Weeks (Post-Safety)",
    to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
  },
  {
    code: "gb",
    name: "United Kingdom (GB + NI)",
    region: "Europe",
    authority: "OPSS (SCPN Portal)",
    law: "UK Cosmetics Regulation (SI 2019/696)",
    localEntity: "UK Responsible Person (Mandatory)",
    safetyFile: "UK PIF + UK CPSR",
    timeline: "2-4 Weeks",
    to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance",
  },
  {
    code: "us",
    name: "United States (Federal)",
    region: "North America",
    authority: "US FDA (Cosmetics Direct)",
    law: "FD&C Act & FPLA + MoCRA",
    localEntity: "US Contact / RP on Label & SPL",
    safetyFile: "Adequate Safety Substantiation",
    timeline: "2-4 Weeks (OTC Longer)",
    to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance",
  },
  {
    code: "mocra",
    name: "US MoCRA Compliance",
    region: "North America",
    authority: "US FDA (FEI & Product Listing)",
    law: "MoCRA Modernization Act (2022)",
    localEntity: "Responsible Person + US Agent",
    safetyFile: "Safety Dossier + AE Records",
    timeline: "1-3 Weeks (Listings/FEI)",
    to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
  },
  {
    code: "ca-us",
    name: "California State Mandates",
    region: "North America",
    authority: "CDPH (CSCP) & Cal/EPA",
    law: "Prop 65, Toxic-Free Act, SB 312",
    localEntity: "Brand / Importer Reporting",
    safetyFile: "CSCP Chemical + Prop 65 Screening",
    timeline: "1-2 Weeks Audit",
    to: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
  },
  {
    code: "ca",
    name: "Canada",
    region: "North America",
    authority: "Health Canada (CNF Portal)",
    law: "Food & Drugs Act + C.R.C. c.869",
    localEntity: "Canadian Importer / Contact",
    safetyFile: "Hotlist Check + Evidence of Safety",
    timeline: "10-Day CNF Rule",
    to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance",
  },
  {
    code: "in",
    name: "India",
    region: "Asia-Pacific",
    authority: "CDSCO (SUGAM COS-1 / COS-2)",
    law: "Cosmetics Rules, 2020 + BIS",
    localEntity: "Authorized Agent / Importer",
    safetyFile: "Dossier, COA, Free Sale & BIS",
    timeline: "3-6 Months (COS-2 Grant)",
    to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
  },
  {
    code: "cn",
    name: "China (Mainland)",
    region: "Asia-Pacific",
    authority: "NMPA (General / Special)",
    law: "CSAR (Decree No. 727)",
    localEntity: "Domestic Responsible Person (DRP)",
    safetyFile: "CSAR Full Safety + Lab Tests",
    timeline: "3-5 Mo (Ord) / 8-14 Mo (Spec)",
    to: "/industries/cosmetics/china-cosmetics-regulatory-compliance",
  },
  {
    code: "jp",
    name: "Japan",
    region: "Asia-Pacific",
    authority: "MHLW / PMDA & Prefectures",
    law: "PMD Act + Cosmetic Standards",
    localEntity: "Licensed MAH (Cosmetic License)",
    safetyFile: "MHLW Standards + JCIA INCI",
    timeline: "2-3 Mo (Cosm) / 8-12 Mo (QD)",
    to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance",
  },
  {
    code: "kr",
    name: "South Korea",
    region: "Asia-Pacific",
    authority: "MFDS & KPTA Customs EDI",
    law: "Korean Cosmetics Act",
    localEntity: "Responsible Cosmetic Seller (RCS)",
    safetyFile: "KPTA QC + MFDS Functional Pack",
    timeline: "1-2 Mo (Gen) / 3-6 Mo (Func)",
    to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance",
  },
  {
    code: "tw",
    name: "Taiwan",
    region: "Asia-Pacific",
    authority: "TFDA Notification Portal",
    law: "Cosmetic Hygiene & Safety Act",
    localEntity: "Taiwan Importer / RP",
    safetyFile: "Phased 16-Item PIF + Signatory",
    timeline: "3-6 Weeks (Portal + PIF)",
    to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
  },
  {
    code: "asean",
    name: "ASEAN (SG, MY, TH, ID, PH, VN)",
    region: "Asia-Pacific",
    authority: "HSA, NPRA, BPOM, FDA, DAV",
    law: "ASEAN Cosmetic Directive (ACD)",
    localEntity: "Per-Country Notification Holder",
    safetyFile: "4-Part ASEAN PIF (+ Halal for ID)",
    timeline: "1-4 Months (By Nation)",
    to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance",
  },
  {
    code: "au",
    name: "Australia",
    region: "Asia-Pacific",
    authority: "AICIS (AIIC) + ACCC + TGA",
    law: "IC Act, SUSMP & ACCC Standard",
    localEntity: "AICIS-Registered AU Importer",
    safetyFile: "AIIC Cat. + Non-Animal Dossier",
    timeline: "2-5 Weeks (Cosmetic)",
    to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance",
  },
  {
    code: "gcc",
    name: "GCC / Middle East (SA, UAE+)",
    region: "Middle East & Africa",
    authority: "SFDA GHAD / Dubai Montaji / ECAS",
    law: "GSO 1943 & GSO 2528",
    localEntity: "Licensed Local Warehouse/Dist.",
    safetyFile: "Safety Summary + COA + Pre-CoC",
    timeline: "1-3 Months (+ CoC)",
    to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance",
  },
  {
    code: "za",
    name: "South Africa",
    region: "Middle East & Africa",
    authority: "NDoH, NRCS (SANS 289) & SAHPRA",
    law: "Act 54 + CTFA / EU Compendium",
    localEntity: "South African Physical Importer",
    safetyFile: "EU-Aligned PIF + SANS 1585 (SPF)",
    timeline: "2-4 Weeks Retail Audit",
    to: "/industries/cosmetics/south-africa-cosmetics-regulatory-compliance",
  },
  {
    code: "br",
    name: "Brazil & Mercosur",
    region: "Latin America",
    authority: "ANVISA (Solicita) / ANMAT",
    law: "RDC 907/2024 & GMC Resolutions",
    localEntity: "AFE Licensed Brazilian Holder",
    safetyFile: "Stability + Grau 1/2 Technical Pack",
    timeline: "1-2 Mo (G1) / 3-6+ Mo (G2)",
    to: "/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance",
  },
  {
    code: "can",
    name: "Andean Community (CO, PE, EC, BO)",
    region: "Latin America",
    authority: "INVIMA, DIGEMID, ARCSA, AGEMED",
    law: "CAN Decision 833 & Res. 2310",
    localEntity: "Local NSO Titular + Chemist Dir.",
    safetyFile: "NSO Dossier + Micro/Claim Proofs",
    timeline: "1-2 Mo (+ Recognition)",
    to: "/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance",
  },
];

function GlobalCosmeticsMatrix() {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const regions = ["All", "Europe", "North America", "Asia-Pacific", "Middle East & Africa", "Latin America"];

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MASTER_MARKET_ROWS.filter((row) => {
      const regionOk = regionFilter === "All" || row.region === regionFilter;
      if (!regionOk) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.authority.toLowerCase().includes(q) ||
        row.law.toLowerCase().includes(q) ||
        row.safetyFile.toLowerCase().includes(q)
      );
    });
  }, [search, regionFilter]);

  return (
    <section className="py-10 lg:py-14 bg-[#f8fafd] border-b border-[#e2e8f2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <CosmeticReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c29b57]/40 bg-[#fdf7ea] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8f6a27]">
                <Globe2 className="h-3.5 w-3.5" /> Interactive Global Regulatory Matrix
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Compare Authorities, Local Representation &amp; Dossiers Across 17+ Cosmetic Regimes
              </h2>
              <p className="mt-1 text-sm text-[#4f617a] max-w-3xl">
                Filter by geographic region or search any portal name, law, or requirement (e.g., CPNP, MoCRA, NMPA, COS-2, PIF, NSO, ANVISA) to inspect target rules and open the full guide.
              </p>
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country, law, portal, or PIF..."
                aria-label="Filter international cosmetic markets"
                className="w-full rounded-lg border border-[#cfd8e7] bg-white py-2.5 pl-9 pr-3 text-xs sm:text-sm text-[#0e2448] placeholder:text-[#7c8da6] focus:border-[#c29b57] focus:outline-none focus:ring-2 focus:ring-[#c29b57]/20"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {regions.map((r) => {
              const active = regionFilter === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegionFilter(r)}
                  className={`rounded-md border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "border-[#0e2448] bg-[#0e2448] text-white"
                      : "border-[#dce4f0] bg-white text-[#4f617a] hover:border-[#0e2448]/40 hover:text-[#0e2448]"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </CosmeticReveal>

        <div className="overflow-hidden rounded-lg border border-[#d6e0ee] bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#e2e8f2] text-left text-xs sm:text-[13px]">
              <thead className="bg-[#0e2448] text-white">
                <tr>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Market / Regime</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Authority / Portal</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Primary Statute</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Local Mandate</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Safety &amp; Dossier</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px]">Typical Timeline</th>
                  <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-[11px] text-right">Guide</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8eef7]">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-[#4f617a]">
                      No cosmetic market matched "{search}". Try clearing your search filter.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr key={row.code} className="transition-colors hover:bg-[#fdf9f0]">
                      <td className="px-4 py-3 font-extrabold text-[#0e2448] whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <RegionFlagBadge code={row.code} label={row.name} size="sm" />
                          <span>{row.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#253a56] font-semibold">{row.authority}</td>
                      <td className="px-4 py-3 text-[#4f617a]">{row.law}</td>
                      <td className="px-4 py-3 text-[#253a56]">{row.localEntity}</td>
                      <td className="px-4 py-3 text-[#253a56]">{row.safetyFile}</td>
                      <td className="px-4 py-3 font-semibold text-[#8f6a27] whitespace-nowrap">{row.timeline}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Link
                          to={row.to}
                          className="inline-flex items-center gap-1 rounded-md border border-[#0e2448]/20 bg-[#f8fafd] px-2.5 py-1 text-xs font-extrabold text-[#0e2448] transition-colors hover:border-[#c29b57] hover:bg-[#0e2448] hover:text-white"
                        >
                          <span>View Guide</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

const intlData: CosmeticPageData = {
  heroVariant: "centered-executive",
  flagCode: "intl",
  regionLabel: "All International Markets",
  h1: "Global Cosmetics Regulations by Country & Expansion Guide",
  subtitle: "Global Formulation Screening, Multi-Country Safety Dossier Reuse & Sequential Worldwide Launch Planning",
  heroSummary:
    "Scaling skincare, color cosmetics, haircare, or personal care products across Europe, North America, Asia-Pacific, Middle East, and Latin America does not require reinventing scientific evidence for every border. NKB Regovanta designs unified global technical master files - harmonizing raw material tolerances, EU/UK/ASEAN/Taiwan PIF structures, US MoCRA substantiation, and localized label artwork under one single regulatory blueprint.",
  heroVisual: {
    placeholderId: "cosmetics-all-markets-hero",
    title: "Unified Multi-Market Cosmetic Launch Architecture",
    suggestedVisual:
      "Placeholder for global beauty regulatory command center visual: harmonized global dossier folder surrounded by regional compliance badges across EU, US, APAC, MENA, and LATAM",
  },
  snapshotStats: [
    { label: "Markets Covered", value: "17+ Major Cosmetic Jurisdictions" },
    { label: "Harmonized Testing Reuse", value: "Micro, Stability, PET & COA Sharing" },
    { label: "Turnkey Safety Base", value: "EU CPSR Adapts Across UK/ASEAN/TW" },
    { label: "Packaging Strategy", value: "Global Base + Smart Multi-Market Overlays" },
  ],
  frameworkOverview: {
    heading: "How Smart Global Brands Sequence Multi-Country Cosmetic Compliance",
    paragraphs: [
      "International cosmetic regulations diverge dramatically on surface details (China's IECIC positive inventory vs India's BIS/CDSCO COS-2 vs California Prop 65 vs Brazil ANVISA Grau 2 vs Gulf Halal/Arabic labels) yet share 70% to 80% of underlying safety science: raw material impurity specs, toxicological Margin of Safety data, preservative challenge efficacy (ISO 11930), and physical stability.",
      "Brands that review each country sequentially in isolation often suffer costly reformulations or incompatible artwork months after initial production. By auditing target regions together during R&D formula lock - designing one 'cleanest-common-denominator' INCI formula alongside shared multilingual/sticker-ready cartons - you preserve capital, avoid double animal/stability pitfalls, and compress multi-continent launch dates.",
      "Whether your priority is exporting Indian Ayurveda/botanical lines into the EU, UK, US, and Gulf, or assisting North American/European beauty brands expanding across CDSCO India, ASEAN, Japan, Korea, and Latin America, our regulatory team maps sequential dossiers efficiently.",
    ],
    keyHighlights: [
      {
        title: "One 'Global Ready' Master Formula Before Scale-Up",
        desc: "Screen banned UV filters, formaldehyde donors, cyclic silicones (D4/D5/D6), Talc/PFAS, and animal-origin derivatives once before ordering bulk packaging or commercial batches.",
      },
      {
        title: "Repurposing Safety Files Without Duplicate Laboratory Burn",
        desc: "Build one thorough EU-level toxicological CPSR + ISO 17025 lab pack first - cleanly powering UK SCPN, ASEAN 4-part PIFs, Taiwan PIFs, Saudi GHAD, US MoCRA substantiation, and South African retailer audits.",
      },
    ],
  },
  flowchart: {
    heading: "7-Stage Multi-Country Global Expansion Regulatory Flowchart",
    subheading: "Select any phase to examine how unified R&D formula screening and dossier reuse speed global distribution.",
    stages: [
      {
        step: "01",
        title: "Portfolio & Country Priorities Map",
        shortDesc: "Rank Wave 1 vs Wave 2 launch regions & flag OTC/Quasi-Drug traps",
        detail:
          "Segment target SKUs by country classification - isolating regular cosmetics from US OTC drugs, Canadian NHP/DINs, Japanese Quasi-Drugs, Korean Functional cosmetics, or China Special cosmetics.",
        deliverables: ["Global Market Triage Matrix", "Wave 1 vs Wave 2 Roadmap"],
        owner: "Brand + NKB Strategy",
        typicalTiming: "Weeks 1-2",
      },
      {
        step: "02",
        title: "Consolidated Multi-Region Formula Screen",
        shortDesc: "Apply strictest concentration caps across all targeted markets",
        detail:
          "Audit exact INCI compositions concurrently against EU/UK Annexes, US/CA rules, India BIS/CDSCO, IECIC China, Japan MHLW, ASEAN ACD, GCC GSO, and Mercosur tables to catch reformulation traps early.",
        deliverables: ["Multi-Country Formula Report", "Reformulation Options Memo"],
        owner: "NKB Formula Team",
        typicalTiming: "Weeks 2-4",
      },
      {
        step: "03",
        title: "Unified Lab & Stability Testing Matrix",
        shortDesc: "Execute one master battery of Micro, PET, Heavy Metal & Stability labs",
        detail:
          "Design single comprehensive ISO 17025 testing protocols satisfying strictest regional impurity and heavy-metal limits (As, Pb, Cd, Hg, Sb, 1,4-dioxane) so reports transfer globally.",
        deliverables: ["Global Testing Specification Matrix", "Clinical Claims Roadmap"],
        owner: "NKB + Accredited Labs",
        typicalTiming: "Weeks 3-8",
      },
      {
        step: "04",
        title: "Core Master PIF & Toxicology Assembly",
        shortDesc: "Author foundational EU-depth CPSR / PIF & US MoCRA Safety Files",
        detail:
          "Build comprehensive toxicological Margin of Safety dossiers reusable cleanly across EU, UK, ASEAN, Taiwan, US MoCRA, South Africa, and Middle East compliance packs.",
        deliverables: ["Master Global Safety Dossier", "MoCRA Substantiation Archive"],
        owner: "NKB Toxicology Desk",
        typicalTiming: "Weeks 4-7",
      },
      {
        step: "05",
        title: "Master Packaging & Sticker Architecture",
        shortDesc: "Create bilingual base cartons + smart localized over-labels",
        detail:
          "Design multi-market base packaging satisfying dual US/EU/Metric rules alongside dedicated clean back-panel sticker zones for Arabic (GCC), Portuguese (BR), Spanish (CAN), Chinese, Japanese, and Korean artwork.",
        deliverables: ["Master Artwork Zone Guide", "Country Over-Label Audits"],
        owner: "NKB Labeling Team",
        typicalTiming: "Weeks 5-8",
      },
      {
        step: "06",
        title: "Parallel Portal Notifications & Agents",
        shortDesc: "Execute EU CPNP, UK SCPN, US Cosmetics Direct, CNF, CDSCO & Portals",
        detail:
          "Coordinate fast portal notifications (CPNP, SCPN, FDA Direct, Health Canada CNF, Singapore HSA) alongside multi-month approvals (India COS-2, China NMPA, Brazil ANVISA, CAN NSO).",
        deliverables: ["Global Registration Tracker", "Authorized Representative Hub"],
        owner: "Regional RPs + NKB",
        typicalTiming: "Wave 1 & 2 Phased",
      },
      {
        step: "07",
        title: "Continuous Change & Horizon Governance",
        shortDesc: "Sync formula edits, Prop 65, EU allergen deadlines & renewals",
        detail:
          "Operate centralized change control whenever raw-material suppliers update fragrances or preservatives - keeping EU CPNP, UK SCPN, India COS-2, Brazil, and ASEAN files continually synchronized.",
        deliverables: ["Annual Regulatory Watch", "Synchronized Dossier Updates"],
        owner: "NKB Lifecycle Team",
        typicalTiming: "Ongoing Multi-Year",
      },
    ],
  },
  decisionWidget: {
    heading: "Interactive Global Launch Sequencing & Strategy Playbook",
    description: "Pick an expansion scenario to see optimal registration ordering, packaging strategies, and risk mitigation.",
    cases: [
      {
        id: "export-india",
        label: "Indian Cosmetic Brand Going Global",
        tag: "Ayurvedic, D2C & Clean Beauty Exporters",
        headline: "Scaling Indian Botanical & Clinical Skincare Into US, EU, UK & GCC",
        explanation:
          "Indian brands entering global retail frequently discover US FDA color-additive rules, European CPSR heavy-metal / microbial expectations, UK/EU Responsible Person requirements, and GCC GSO Arabic mandates. Structuring ISO 22716 GMP + EU CPSR + US MoCRA files simultaneously unlocks global Amazon/Sephora/Boots readiness smoothly.",
        actionItems: [
          "Standardize botanical extract specs (INCI naming, pesticide/aflatoxin/heavy-metal COAs)",
          "Verify EU/UK RP + US FDA Cosmetics Direct SPL/FEI registrations concurrently",
          "Replace Ayurvedic medicinal descriptions with safe cosmetic skincare phrasing",
        ],
      },
      {
        id: "import-india",
        label: "Global Beauty Brand Entering India + APAC",
        tag: "EU / US Brands Moving East",
        headline: "Adapting US/EU Portfolios for India CDSCO (COS-2), ASEAN, Taiwan & Australia",
        explanation:
          "Global brands expanding east encounter India's pre-import CDSCO COS-1/COS-2 registration certificates (valid 3 years), ASEAN country-by-country portals, Indonesia Halal rules, Taiwan's mandatory phased PIF, and Australia's AICIS chemical reporting.",
        actionItems: [
          "Reuse EU PIF/CPSR evidence cleanly across ASEAN, Taiwan, and India dossier formats",
          "Appoint independent Indian Authorized Agent (avoiding lock-in with single distributors)",
          "Plan 3-6 month regulatory lead times ahead of India/Indonesia/China customs bookings",
        ],
      },
      {
        id: "clean-global",
        label: "EU + US Dual-Market Harmonized Packaging",
        tag: "Single Master Carton Design",
        headline: "Building One Compliant Bottle Serving Europe, UK, US & Canada Together",
        explanation:
          "Carefully blending US FDA Principal Display requirements (statement of identity + dual US/metric net weights), European/UK rules (EU + UK RP contacts, PAO hourglass, allergens), and Health Canada French/English bilingual lines eliminates costly multi-SKU mold tooling.",
        actionItems: [
          "Harmonize Drug Facts risks by avoiding US OTC / Canadian NHP claims on international base boxes",
          "Use EN/FR bilingual identity + dual metric/oz net weights cleanly",
          "Include both EU RP & UK RP alongside US contact information with clear address flags",
        ],
      },
    ],
  },
  deepSections: [
    {
      id: "intl-testing-reuse",
      eyebrow: "Cost & Lab Optimization",
      title: "Designing One Testing Plan That Satisfies Every Target Region",
      paragraphs: [
        "Repeating compatibility stability, antimicrobial effectiveness (PET / ISO 11930), and contaminant analytical testing across separate regional vendors burns capital needlessly. Instead, selecting globally recognized ISO 17025 standards with conservative acceptance criteria satisfies European CPSR safety assessors, US MoCRA substantiation, GCC CoC bodies, Brazilian ANVISA stability guides, and ASEAN auditors simultaneously.",
        "The principal operational exceptions requiring country-specific laboratory replication remain China (requiring testing specifically inside NMPA-designated Chinese institutions) and targeted South Korea KPTA domestic port checks.",
      ],
      bullets: [
        "Microbiological ISO 17516 criteria accepted simultaneously across EU, UK, US, ASEAN & India BIS",
        "Preservative Challenge Test ISO 11930 / USP <51> satisfying EU/UK/BR/ASEAN safety assessors",
        "Batch heavy-metal & 1,4-dioxane screening configured to strictest GCC/California/Taiwan caps",
      ],
    },
    {
      id: "intl-label-harmonization",
      eyebrow: "Packaging Efficiency",
      title: "Managing Multi-Language Over-Labels & Clean International Claims",
      paragraphs: [
        "Global cosmetic expansion runs smoothly when base artwork obeys English/INCI descending clarity and incorporates generous label clearance zones allowing neat national stickering (Arabic in GCC, Bahasa Indonesia/Thai in ASEAN, Portuguese in Brazil, Spanish in CAN, Japanese in Japan, Hangul in Korea, Traditional/Simplified Chinese).",
      ],
      bullets: [
        "Single standardized Claims Playbook highlighting risky trigger terms per territory",
        "Avoiding global recalls via proactive tracking of PFAS, CMRs, Microplastics & Allergens",
        "Independent Authorized Agent & Responsible Person coordination keeping brand ownership intact",
      ],
      callout: {
        title: "Need Custom Country Screening Beyond Our Listed 17+ Regions?",
        text: "In addition to our 17 dedicated regional practice areas, NKB Regovanta prepares regulatory gap reviews and customs documentation for New Zealand (EPA Group Standard), Switzerland, Turkey, Russia/EAEU, Israel, and Sub-Saharan export markets on request.",
      },
    },
  ],
  serviceCards: [
    {
      title: "Consolidated Formula Matrix",
      desc: "Check 1 formulation against 5, 10, or 17 target country ingredient tables inside one unified comparative scorecard.",
      deliverable: "Multi-Market Formula Matrix",
      learnMoreTo: "/industries/cosmetics/cosmetic-formula-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Global CPSR / PIF Master Base",
      desc: "Author comprehensive core safety assessments built to adapt effortlessly into EU, UK, ASEAN, Taiwan & GCC submissions.",
      deliverable: "Global Modular Safety Dossier",
      learnMoreTo: "/industries/cosmetics/cpsr-safety-assessment",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Global Responsible Person Hub",
      desc: "Compare EU RP, UK RP, Canada RP, and US MoCRA Agent structures keeping formula ownership centralized.",
      deliverable: "Global Legal Representation Plan",
      learnMoreTo: "/industries/cosmetics/responsible-person",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Unified Testing Roadmap",
      desc: "Consolidated lab matrix saving duplicate microbiological, PET, heavy-metal, and clinical efficacy spending.",
      deliverable: "Global Lab & Stability Plan",
      learnMoreTo: "/industries/cosmetics/cosmetic-laboratory-testing",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Multi-Region Artwork Strategy",
      desc: "Structuring multi-market master cartons + compliant national over-labels covering US, EU, GCC, APAC & LATAM.",
      deliverable: "Global Artwork Architecture Audit",
      learnMoreTo: "/industries/cosmetics/cosmetic-label-review",
      learnMoreLabel: "Learn more",
    },
    {
      title: "Free Sales & Port Documentation",
      desc: "Legalized Free Sales Certificates and international export dossiers unlocking global distributor clearance.",
      deliverable: "Legalized Export & FSC Pack",
      learnMoreTo: "/industries/cosmetics/free-sales-certificate",
      learnMoreLabel: "Learn more",
    },
  ],
  faqs: [
    {
      q: "Which countries have the most transferable cosmetic safety documentation?",
      a: "The EU EC 1223/2009 Product Information File (PIF) and CPSR represent the most universally transferable documentation standard globally - feeding directly into UK SCPN, ASEAN 4-Part PIFs, Taiwan PIFs, Saudi SFDA GHAD, South African retail audits, and US MoCRA safety substantiation with localized adjustments.",
    },
    {
      q: "Which cosmetic markets demand dedicated in-country product registrations before shipping?",
      a: "Mandatory pre-import government product notifications or registrations apply strictly in China (NMPA), India (CDSCO COS-2), ASEAN (country portals like BPOM/HSA/NPRA), Saudi Arabia (SFDA GHAD), UAE (Dubai Montaji/ECAS), Brazil (ANVISA), Andean Community (NSO), Taiwan (TFDA), South Korea (Functional MFDS/KPTA), Japan (MAH Prefectural notice/Quasi-Drugs), and EU/UK (pre-market CPNP/SCPN portals).",
    },
    {
      q: "How can one brand avoid losing distributor flexibility across 10+ countries?",
      a: "Always verify whether local laws allow an independent Authorized Agent or neutral Registration Holder (such as UK/EU Responsible Persons, Indian Authorized Agent, Andean Titular) rather than assigning long-term exclusive ownership of product licenses to commercial sales wholesalers.",
    },
    {
      q: "Can NKB Regovanta handle both Medical Devices / Borderline Products and Cosmetics globally?",
      a: "Yes. Where products cross into US FDA OTC Drugs, Health Canada Natural Health Products, Japanese Quasi-Drugs, Indian CDSCO Medical/Aesthetic Devices, or EU Borderline Categories, our integrated cross-sector teams support both cosmetic and medical pathways under one roof.",
    },
  ],
  relatedMarkets: [
    { code: "eu", name: "European Union", tagline: "EC 1223/2009 & CPNP", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
    { code: "us", name: "United States", tagline: "FD&C Act & MoCRA Readiness", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
    { code: "in", name: "India (CDSCO)", tagline: "COS-1/COS-2 Import & Rules", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
    { code: "cn", name: "China", tagline: "CSAR, NMPA & IECIC Screening", to: "/industries/cosmetics/china-cosmetics-regulatory-compliance" },
  ],
  ctaTitle: "Design Your Multi-Market Global Cosmetic Expansion Blueprint",
  ctaSubtitle:
    "Audit ingredients once, eliminate duplicate testing spend, and coordinate compliant launches across every major continent.",
};

function AllInternationalMarketsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "All International Cosmetic Regulatory Markets Consulting & Comparison",
              url: "https://www.nkbregovanta.com/industries/cosmetics/all-international-cosmetic-markets",
              areaServed: "Worldwide",
              provider: { "@type": "Organization", name: "NKB Regovanta Solutions Pvt. Ltd.", url: "https://www.nkbregovanta.com" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Cosmetics", item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support" },
                { "@type": "ListItem", position: 3, name: "All International Markets", item: "https://www.nkbregovanta.com/industries/cosmetics/all-international-cosmetic-markets" },
              ],
            },
          ]),
        }}
      />
      <CosmeticMarketPageLayout
        data={intlData}
        afterFrameworkSlot={<GlobalCosmeticsMatrix />}
      />
    </>
  );
}
