import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileCheck2,
  Globe2,
  Layers,
  MapPin,
  Network,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import { CTABand } from "@/components/site/Bits";
import globalMapHeroImg from "@/assets/Global Network Map with Golden Connections.optimized.webp";
import globalExpertiseImg from "@/assets/Global Healthcare Expertise in Action.optimized.webp";
import etherealGlobeImg from "@/assets/Ethereal Global Network Globe.optimized.webp";

export const Route = createFileRoute(
  "/services/global-market-access-consulting-medical-devices",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "Global Medical Device Market Access Consulting | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Strategic global market access consulting for medical devices and IVDs across US FDA, EU MDR/IVDR, UK MHRA, Health Canada, TGA, CDSCO India, SFDA, UAE, and LATAM.",
      },
      {
        property: "og:title",
        content: "Global Medical Device Market Access Consulting | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Build coordinated multi-market regulatory strategies, leverage reference-country approvals, protect registration ownership, and manage post-market compliance worldwide.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/global-market-access-consulting-medical-devices",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Global Medical Device Market Access Consulting | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Multi-country regulatory strategy, QMS alignment, independent in-country representation, and lifecycle compliance for medical devices and IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/global-market-access-consulting-medical-devices",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Global Medical Device Market Access Consulting",
          description:
            "End-to-end global market access consulting for medical devices and IVDs: multi-country regulatory strategy, reference-market reliance, QMS alignment, independent local representation, and lifecycle vigilance.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: GlobalMarketAccessPage,
});

const capabilityBadges = [
  {
    icon: Globe2,
    title: "Multi-Market Sequencing",
    desc: "Coordinate parallel or phased launches across established and emerging healthcare economies.",
  },
  {
    icon: Layers,
    title: "Reference-Market Reliance",
    desc: "Structure core evidence to leverage US FDA, CE, MDSAP, or TGA clearances across secondary regions.",
  },
  {
    icon: UserCheck,
    title: "Registration Control",
    desc: "Independent in-country representation models designed to keep licence ownership under your control.",
  },
  {
    icon: ShieldCheck,
    title: "QMS Harmonization",
    desc: "Align ISO 13485, US FDA QMSR, MDSAP, and regional quality expectations inside one system.",
  },
  {
    icon: Cpu,
    title: "Emerging Tech Readiness",
    desc: "Specialized pathways for SaMD, AI-enabled devices, connected hardware, and combination products.",
  },
  {
    icon: TrendingUp,
    title: "Lifecycle Governance",
    desc: "Sustained vigilance, adverse-event reporting, renewals, and change control after launch.",
  },
];

const whyPartnerPoints = [
  "Senior regulatory strategists bringing over 20 years of cumulative global device and IVD experience, including former CDSCO familiarity.",
  "Commercial-first sequencing that ranks target markets by evidence readiness, reimbursement context, and reliance leverage.",
  "Unified technical documentation architecture that reduces redundant testing, translation, and dossier rework across borders.",
  "Vendor-neutral, independent local representation guidance so your commercial distribution never locks up your market authorizations.",
  "Integrated engineering, clinical evaluation, toxicological, biocompatibility, and software/cybersecurity advisory under one roof.",
  "Clear escalation governance and transparent project ownership from early feasibility through post-market vigilance.",
];

const corePillars = [
  {
    icon: Target,
    title: "Global Regulatory Strategy & Roadmapping",
    desc: "Map device classification, intended purpose, predicate availability, evidence gaps, testing requirements, and local representation obligations across every target market before committing R&D or commercial budgets.",
    points: [
      "Side-by-side multi-country pathway matrices",
      "Intended-use and claim boundary alignment",
      "Gap assessments against regional regulations",
      "Priority launch sequencing for revenue impact",
    ],
  },
  {
    icon: FileCheck2,
    title: "Multi-Country Device Registration & Submissions",
    desc: "Compile, harmonize, and execute market-specific dossiers using a structured master technical file. Manage authority submissions, formal deficiency responses, and registration certificates end to end.",
    points: [
      "Master dossier architecture (IMDRF ToC / STED / eSTAR)",
      "Country-specific formatting and local language adaptation",
      "Regulatory query and deficiency remediation",
      "Submission tracking and authority correspondence",
    ],
  },
  {
    icon: Network,
    title: "Reference-Market Reliance & Prioritization",
    desc: "Maximize the commercial return on your foundational approvals. We assess how existing US FDA 510(k)/De Novo, EU MDR/IVDR CE, Health Canada, or TGA clearances open reliance pathways across APAC, Middle East, and LATAM.",
    points: [
      "Reliance eligibility screening by device class",
      "Evidence bridging and delta documentation",
      "Duplicate testing reduction planning",
      "Local clinical or labeling gap identification",
    ],
  },
  {
    icon: Building2,
    title: "Quality Management System (QMS) Alignment",
    desc: "Build or remediate one cohesive quality system capable of supporting simultaneous audits and inspections across global healthcare regulators without maintaining fragmented country-by-country procedures.",
    points: [
      "ISO 13485 and US FDA QMSR integration",
      "MDSAP multi-jurisdiction audit readiness",
      "Supplier control, CAPA, and design controls",
      "Mock audits and inspection preparation",
    ],
  },
  {
    icon: UserCheck,
    title: "In-Country Representation & Licence Ownership",
    desc: "Protect your market access independence. Relying solely on a commercial distributor to hold registrations can restrict your pricing, expansion, or exit flexibility. We help establish independent local representation structures.",
    points: [
      "EU Authorized Representative (EAR) & UKRP coordination",
      "US Agent and Indian Authorised Agent planning",
      "Australian Sponsor, BRH, and GCC local rep alignment",
      "Distributor-independent registration governance",
    ],
  },
  {
    icon: Cpu,
    title: "Specialized Technology Market Access",
    desc: "Innovative products rarely fit neatly into legacy registration templates. Our team develops defensible regulatory strategies for software, AI/ML algorithms, connected devices, aesthetic systems, and drug-device combinations.",
    points: [
      "SaMD qualification, IEC 62304 & cybersecurity",
      "AI/ML lifecycle and predetermined change plans",
      "Combination product primary mode of action (PMOA)",
      "Human factors and usability engineering alignment",
    ],
  },
  {
    icon: Scale,
    title: "Labeling, UDI & Regional Localization",
    desc: "Prevent border holds and customs rejections with structured artwork and IFU verification across local languages, mandatory regulatory symbols, authorized representative markings, and UDI databases.",
    points: [
      "GUDID, EUDAMED, AusUDID & regional UDI prep",
      "Multilingual IFU and eIFU compliance reviews",
      "Promotional claim vs. cleared indication checks",
      "Importer and local distributor label controls",
    ],
  },
  {
    icon: Sparkles,
    title: "Post-Market Surveillance & Global Vigilance",
    desc: "Approval is the starting line, not the finish line. We structure continuous post-market monitoring, complaint handling, vigilance reporting, field safety corrective actions, and registration change controls worldwide.",
    points: [
      "Global adverse event and incident reporting SOPs",
      "PMS, PMCF, PMPF, and PSUR lifecycle planning",
      "Design and manufacturing change impact reviews",
      "Renewal and license retention tracking",
    ],
  },
];

interface RegionTab {
  id: string;
  label: string;
  tagline: string;
  summary: string;
  markets: {
    name: string;
    authority: string;
    framework: string;
    link?: string;
    ctaLabel: string;
  }[];
}

const regionTabs: RegionTab[] = [
  {
    id: "north-america",
    label: "North America",
    tagline: "High-value foundational markets with rigorous technical and QMS expectations.",
    summary:
      "Clearance in the United States and Canada frequently anchors global commercialization and serves as key reference evidence for international reliance pathways.",
    markets: [
      {
        name: "United States",
        authority: "US FDA (CDRH)",
        framework: "21 CFR Parts 800-1299 | 510(k), De Novo, PMA, QMSR & US Agent",
        link: "/services/us-fda-medical-device-regulatory-consulting",
        ctaLabel: "Explore US FDA Services",
      },
      {
        name: "Canada",
        authority: "Health Canada",
        framework: "SOR/98-282 | MDL, MDEL, MDSAP & Bilingual Labelling",
        link: "/services/health-canada-medical-device-licensing-consulting",
        ctaLabel: "Explore Health Canada Services",
      },
    ],
  },
  {
    id: "europe-uk",
    label: "Europe & UK",
    tagline: "Evolving clinical, technical documentation, and local representation frameworks.",
    summary:
      "Europe and Great Britain demand tight alignment between clinical evaluation, risk management, post-market surveillance, and independent Authorized Representative / UKRP oversight.",
    markets: [
      {
        name: "European Union",
        authority: "EU Notified Bodies & Competent Authorities",
        framework: "EU MDR 2017/745 & IVDR 2017/746 | CE Marking, CER/PER & EAR",
        link: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        ctaLabel: "Explore EU MDR & IVDR Services",
      },
      {
        name: "United Kingdom",
        authority: "MHRA",
        framework: "UK MDR 2002 | UKCA, Transitional CE Recognition & UKRP",
        link: "/services/uk-mhra-medical-device-registration-ukca",
        ctaLabel: "Explore UK MHRA Services",
      },
    ],
  },
  {
    id: "apac",
    label: "Asia-Pacific",
    tagline: "Rapidly growing healthcare economies with structured reliance opportunities.",
    summary:
      "From India's CDSCO framework to Australia's TGA COR routes and New Zealand's Medsafe notifications, APAC rewards well-sequenced dossiers and local regulatory stewardship.",
    markets: [
      {
        name: "India",
        authority: "CDSCO",
        framework: "Medical Devices Rules, 2017 | MD-14/15, MD-3/5/7/9 & Authorised Agent",
        link: "/services/cdsco-medical-device-registration-india",
        ctaLabel: "Explore India CDSCO Services",
      },
      {
        name: "Australia",
        authority: "TGA",
        framework: "TG (MD) Regulations 2002 | ARTG Inclusion, COR & Australian Sponsor",
        link: "/services/australia-tga-medical-device-registration-consulting",
        ctaLabel: "Explore Australia TGA Services",
      },
      {
        name: "New Zealand",
        authority: "Medsafe",
        framework: "Medicines Act & Regulations | WAND Notification & Local Sponsor",
        link: "/services/new-zealand-medsafe-medical-device-registration-consulting",
        ctaLabel: "Explore New Zealand Services",
      },
    ],
  },
  {
    id: "mena-latam",
    label: "Middle East & LATAM",
    tagline: "Strategic expansion hubs leveraging reference approvals and local holders.",
    summary:
      "Entering the GCC and Latin America requires careful verification of reference country eligibility, local authorized representative mandates, QMS certifications, and language localization.",
    markets: [
      {
        name: "Saudi Arabia",
        authority: "SFDA",
        framework: "MDMA Pathway | Technical File, Local AR & Arabic Labeling",
        link: "/services/saudi-arabia-sfda-medical-device-registration-consulting",
        ctaLabel: "Explore Saudi SFDA Services",
      },
      {
        name: "United Arab Emirates",
        authority: "EDE / MOHAP",
        framework: "National Registration | Local Applicant & Import Readiness",
        link: "/services/uae-mohap-medical-device-registration-consulting",
        ctaLabel: "Explore UAE Services",
      },
      {
        name: "Brazil",
        authority: "ANVISA",
        framework: "Notificacao & Registro | BGMP, INMETRO & BRH Coordination",
        link: "/services/brazil-anvisa-medical-device-registration-consulting",
        ctaLabel: "Explore Brazil ANVISA Services",
      },
    ],
  },
];

const workflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Portfolio & Market Intake",
    shortDesc: "Align business goals with target regions",
    detail:
      "We catalog your device family, intended purpose, clinical claims, existing approvals, manufacturing sites, and commercial priority markets to establish a clear starting baseline.",
    deliverables: [
      "Device portfolio and intended-use baseline",
      "Target market prioritization shortlist",
      "Existing certificate and test report inventory",
    ],
    owner: "Global Strategy Lead",
    typicalTiming: "Stage 01",
  },
  {
    step: "02",
    title: "Regulatory & Reliance Mapping",
    shortDesc: "Classify devices & map approval leverage",
    detail:
      "Each target country is evaluated for device classification, local predicate or novelty rules, eligible reference approvals, QMS certification needs, and mandatory local representation.",
    deliverables: [
      "Multi-country classification and pathway matrix",
      "Reliance and evidence-bridging strategy",
      "In-country representation model options",
    ],
    owner: "Regional Regulatory Specialists",
    typicalTiming: "Stage 02",
  },
  {
    step: "03",
    title: "Evidence & QMS Gap Closure",
    shortDesc: "Address testing, clinical & ISO 13485 gaps",
    detail:
      "Before compiling submissions, we identify missing pre-clinical testing, biocompatibility, electrical safety, software/cybersecurity, clinical evaluation, or QMS controls so filings do not stall.",
    deliverables: [
      "Consolidated evidence gap register",
      "Testing and clinical study roadmap",
      "QMS alignment checklist (ISO 13485 / QMSR / MDSAP)",
    ],
    owner: "Quality & Engineering Advisors",
    typicalTiming: "Stage 03",
  },
  {
    step: "04",
    title: "Master Dossier Compilation",
    shortDesc: "Build reusable technical documentation",
    detail:
      "We structure a master technical file aligned with international harmonization principles (IMDRF ToC / STED), then tailor modular country packages covering local forms, declarations, and labeling.",
    deliverables: [
      "Harmonized master technical documentation",
      "Market-specific submission packages",
      "Localized IFU, labeling, and UDI records",
    ],
    owner: "Technical Documentation Team",
    typicalTiming: "Stage 04",
  },
  {
    step: "05",
    title: "Filing & Authority Liaison",
    shortDesc: "Submit, track & resolve deficiencies",
    detail:
      "Working alongside your independent local representatives, we coordinate portal filings, track formal authority reviews, and draft scientifically backed responses to queries or deficiencies.",
    deliverables: [
      "Official submission receipts and tracking logs",
      "Structured query and deficiency responses",
      "Market authorization and registration records",
    ],
    owner: "Country Submission Leads",
    typicalTiming: "Stage 05",
  },
  {
    step: "06",
    title: "Post-Market Governance",
    shortDesc: "Vigilance, changes & renewals",
    detail:
      "Once products are placed on the market, we maintain compliance through vigilance reporting workflows, design/site change impact assessments, periodic safety reports, and license retention controls.",
    deliverables: [
      "Global vigilance and incident reporting SOPs",
      "Multi-country change control tracker",
      "Ongoing regulatory intelligence alerts",
    ],
    owner: "Lifecycle Compliance Team",
    typicalTiming: "Stage 06",
  },
];

const stats = [
  { value: "20+", label: "Years of Senior Regulatory Experience" },
  { value: "30+", label: "International Markets Supported" },
  { value: "10+", label: "Dedicated Country Regulatory Hubs" },
  { value: "100%", label: "End-to-End Lifecycle Coverage" },
];

const faqs = [
  {
    q: "What is the difference between regulatory approval and global market access?",
    a: "Regulatory approval focuses on clearing a specific dossier with one authority. Global market access takes a broader strategic view - coordinating market prioritization, reliance sequencing, QMS harmonization, independent local representation, labeling localization, supply chain readiness, and long-term post-market obligations across all target countries.",
  },
  {
    q: "Why should a manufacturer avoid letting a distributor hold product registrations?",
    a: "When a commercial distributor holds the local registration or acts as the sole license holder, switching distributors or expanding to multiple channels often requires cancelling and refiling the product authorization. Independent in-country representation keeps regulatory ownership and commercial flexibility with the manufacturer.",
  },
  {
    q: "Can existing US FDA or EU CE approvals accelerate entry into other countries?",
    a: "Yes. Many authorities in APAC, the Middle East, and Latin America recognize prior clearances from reference markets to streamline technical reviews or simplify conformity assessment. However, reliance rules vary strictly by device class, legal manufacturer consistency, and local labeling or clinical requirements.",
  },
  {
    q: "How do we avoid rewriting our entire technical file for every country?",
    a: "We structure a modular master technical file aligned with IMDRF Table of Contents (ToC) principles. Core sections - device description, risk management, biocompatibility, verification/validation, software, and clinical evidence - are authored once and adapted only where individual markets require unique declarations, local language text, or specific forms.",
  },
  {
    q: "Does NKB Regovanta support IVDs, SaMD, and combination products?",
    a: "Yes. Our market access programs cover general medical devices, active implantables, In Vitro Diagnostics (IVDs), Software as a Medical Device (SaMD), AI-enabled diagnostics, aesthetic medical devices, and drug-device combination products across their respective classification frameworks.",
  },
  {
    q: "How do you manage post-market compliance across multiple jurisdictions?",
    a: "We help consolidate complaint intake, vigilance assessment, adverse-event reporting triggers, PMS/PMCF/PMPF updates, and change-control impact assessments inside your QMS so that a single design change or safety signal is systematically evaluated against every active country registration.",
  },
  {
    q: "Can you help us choose which international market to enter first?",
    a: "Yes. During our Market & Regulatory Intake phase, we compare candidate markets across classification complexity, evidence requirements, existing predicate availability, QMS prerequisites, and local representation needs so your leadership team can sequence launches with clarity.",
  },
];

function GlobalMarketAccessPage() {
  const [activeRegionId, setActiveRegionId] = useState<string>(regionTabs[0]!.id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeRegion =
    regionTabs.find((tab) => tab.id === activeRegionId) ?? regionTabs[0]!;

  return (
    <div className="bg-white text-[#16263d]">
      {/* 1. Executive Midnight Navy Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07152e] via-[#0d2449] to-[#133262] text-white pt-8 pb-12 lg:pt-10 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #93b4e8 1px, transparent 1px), linear-gradient(to bottom, #93b4e8 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#ebd29a]">
                Global Medical Device &amp; IVD Strategy
              </div>
              <h1
                data-lock-h1
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[46px]"
              >
                Global Market Access Consulting for Medical Devices
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#d7e4f8] sm:text-[17px]">
                Expanding a medical device or IVD across borders takes more than isolated country filings. NKB Regovanta builds integrated multi-market strategies connecting regulatory pathways, reference-market reliance, ISO 13485 / QMSR alignment, independent in-country representation, and post-market vigilance so you enter new markets with clarity and lasting control.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0b1f40] shadow-md transition-all hover:bg-[#e1c17e]"
                >
                  Discuss Your Market Entry <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#regional-hubs"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20"
                >
                  Explore Target Markets
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-[#0a1c3b]/80 p-2 shadow-2xl">
                <img
                  src={globalMapHeroImg}
                  alt="Global Medical Device Market Access Network Connections"
                  className="h-64 w-full rounded-xl object-cover sm:h-72 lg:h-80"
                />
                <div className="mt-2 flex items-center justify-between rounded-lg bg-[#0d2449]/90 px-4 py-2.5 text-xs font-semibold text-[#e6eefb]">
                  <span className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-[#d4b06a]" />
                    International &amp; Domestic Reach
                  </span>
                  <span className="text-[#ebd29a]">Devices · IVDs · SaMD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. High-Impact Capability Band (No Timelines) */}
      <section className="border-b border-[#cbd6e6] bg-gradient-to-b from-[#eef4fc] to-[#e6eef9] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilityBadges.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#c29b57]/70 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0e2448] text-[#d4b06a]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0e2448]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#2d415c]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Explanation-First Scope & Applicability (2x2) */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Scope &amp; Applicability
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0e2448] sm:text-3xl">
              What Global Market Access Consulting Covers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2c405b] sm:text-[15px]">
              Rather than treating each country as an isolated regulatory silo, our market access framework integrates regulatory intelligence, QMS conformity, local representation, and commercial rollout priorities from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-7">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Core Foundation
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#0e2448]">
                  About Global Market Access
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1e324d]">
                  Medical device and IVD manufacturers competing internationally face diverging rules on classification, clinical evidence, biocompatibility, electrical safety, QMS audits, UDI databases, and authorized representation. A structured market access program harmonizes these obligations into one executable global roadmap.
                </p>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-7">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Trigger Scenarios
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#0e2448]">
                  Who Needs This Strategy?
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#1e324d]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e2448]" />
                    <span>Manufacturers launching a new product across multiple countries simultaneously</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e2448]" />
                    <span>Companies leveraging existing US FDA or CE marks to expand into APAC, GCC, or LATAM</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e2448]" />
                    <span>Firms replacing distributor-held registrations with independent local representation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e2448]" />
                    <span>MedTech teams integrating QMS, software/AI, and post-market vigilance globally</span>
                  </li>
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="left" delay={60}>
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-7">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Client Profiles
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#0e2448]">
                  Who We Work With
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm font-bold text-[#0e2448]">
                  <div className="rounded-xl border border-[#cbd6e6] bg-white/80 p-3.5">
                    Medical Device Manufacturers
                  </div>
                  <div className="rounded-xl border border-[#cbd6e6] bg-white/80 p-3.5">
                    In Vitro Diagnostic (IVD) Companies
                  </div>
                  <div className="rounded-xl border border-[#cbd6e6] bg-white/80 p-3.5">
                    SaMD &amp; Digital Health Innovators
                  </div>
                  <div className="rounded-xl border border-[#cbd6e6] bg-white/80 p-3.5">
                    Importers &amp; Healthcare Investors
                  </div>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={60}>
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-7">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Product Coverage
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#0e2448]">
                  Device Classes &amp; Technologies Supported
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Class I / A Low-Risk",
                    "Class IIa / IIb / B & C",
                    "Class III / IV / D High-Risk",
                    "Active Implantables",
                    "IVDs & Companion Diagnostics",
                    "SaMD & AI/ML Tools",
                    "Aesthetic Medical Devices",
                    "Drug-Device Combinations",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-[#b9cbe4] bg-[#0e2448] px-3 py-1.5 text-xs font-bold text-[#f3f7fd]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 4. Why Choose NKB Regovanta (Near Top) */}
      <section className="bg-gradient-to-br from-[#091c3a] via-[#0e2448] to-[#15366a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#ebd29a]">
                Senior Global Advisory
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Why Partner With NKB Regovanta for Global Market Access?
              </h2>
              <p className="text-sm leading-relaxed text-[#d7e4f8] sm:text-[15px]">
                Practical, commercially grounded strategy built to reduce avoidable regulatory duplication and protect long-term ownership of your international registrations.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#d4b06a] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0b1f40] transition-colors hover:bg-[#e1c17e]"
                >
                  Request Multi-Market Assessment <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyPartnerPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/8 p-4 backdrop-blur-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d4b06a]" />
                  <p className="text-xs leading-relaxed text-[#edf3fc] sm:text-[13px]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Market Access Pillars Grid */}
      <section className="bg-gradient-to-b from-[#eef4fc] to-[#e6eef9] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              End-to-End Capabilities
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0e2448] sm:text-3xl">
              Comprehensive Global Market Access Services
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#2c405b] sm:text-[15px]">
              Eight integrated workstreams designed to take your medical device or IVD from initial market prioritization through compliant commercial launch and ongoing post-market governance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <CosmeticReveal key={pillar.title} delay={idx * 40}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#ffffff] to-[#eef4fc] p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-md">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold leading-snug text-[#0e2448]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#2c405b] sm:text-[13px]">
                      {pillar.desc}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#d8e3f2] pt-4 text-xs text-[#1a2e49]">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a67c2e]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CosmeticReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Interactive Regional Hubs Explorer */}
      <section id="regional-hubs" className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                Global Regulatory Footprint
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0e2448] sm:text-3xl">
                Explore Target Healthcare Markets
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2c405b]">
                Select a region below to inspect primary regulatory authorities, applicable frameworks, and direct links to our country-specific service hubs.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {regionTabs.map((tab) => {
                const isActive = tab.id === activeRegion.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveRegionId(tab.id)}
                    className={`rounded-lg px-4 py-2.5 text-xs font-extrabold transition-all ${
                      isActive
                        ? "bg-[#0e2448] text-[#ebd29a] shadow-sm"
                        : "border border-[#cbd6e6] bg-[#f3f7fd] text-[#0e2448] hover:border-[#c29b57]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#cbd6e6] bg-gradient-to-br from-[#f3f7fd] to-[#e5eefb] p-6 sm:p-8">
            <div className="mb-6 border-b border-[#cfdcee] pb-5">
              <h3 className="text-xl font-extrabold text-[#0e2448]">
                {activeRegion.label}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#a67c2e]">
                {activeRegion.tagline}
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#1e324d]">
                {activeRegion.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {activeRegion.markets.map((mkt) => (
                <div
                  key={mkt.name}
                  className="flex h-full flex-col justify-between rounded-xl border border-[#cbd6e6] bg-white p-6 shadow-2xs transition-all hover:border-[#c29b57] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                        <MapPin className="h-3.5 w-3.5" />
                        {mkt.authority}
                      </span>
                    </div>
                    <h4 className="mt-2 text-lg font-extrabold text-[#0e2448]">
                      {mkt.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#2c405b] sm:text-[13px]">
                      {mkt.framework}
                    </p>
                  </div>
                  {mkt.link && (
                    <Link
                      to={mkt.link}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0e2448] transition-colors hover:text-[#a67c2e]"
                    >
                      {mkt.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive 6-Stage Global Market Access Flowchart */}
      <section className="bg-gradient-to-b from-[#eef4fc] to-[#e6eef9] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Structured Execution Blueprint"
            heading="Six-Stage Global Market Access Methodology"
            subheading="Select any stage to inspect deliverables, ownership, and regulatory checkpoints across multi-country launches."
            stages={workflowStages}
          />
        </div>
      </section>

      {/* 8. Visual Spotlight Band with Directional Reveals */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <CosmeticReveal direction="left" className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#cbd6e6] bg-[#0e2448] p-2 shadow-lg">
                <img
                  src={globalExpertiseImg}
                  alt="Senior regulatory team coordinating global medical device market access"
                  className="h-64 w-full rounded-xl object-cover sm:h-80"
                />
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-6 space-y-4">
              <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                Connected Services Ecosystem
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448] sm:text-3xl">
                One Harmonized Dossier, Multiple Regulated Markets
              </h2>
              <p className="text-sm leading-relaxed text-[#1e324d] sm:text-[15px]">
                Building separate documentation for every regulator drains engineering capacity and creates conflicting device claims. Our technical documentation, QMS, and global regulatory affairs teams collaborate directly to keep your intended use, risk management, clinical evidence, and labeling aligned across every submission.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/services/global-medical-device-ivd-regulatory-affairs-consulting"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0e2448] px-5 py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#173566]"
                >
                  Global Regulatory Affairs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/services/iso-13485-implementation-certification-consulting"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#cbd6e6] bg-[#f3f7fd] px-5 py-3 text-xs font-extrabold text-[#0e2448] transition-colors hover:border-[#c29b57]"
                >
                  ISO 13485 &amp; QMS
                </Link>
                <Link
                  to="/services/mdsap-audit-readiness-consulting"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#cbd6e6] bg-[#f3f7fd] px-5 py-3 text-xs font-extrabold text-[#0e2448] transition-colors hover:border-[#c29b57]"
                >
                  MDSAP Readiness
                </Link>
                <Link
                  to="/services/medical-device-technical-documentation-consulting"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#cbd6e6] bg-[#f3f7fd] px-5 py-3 text-xs font-extrabold text-[#0e2448] transition-colors hover:border-[#c29b57]"
                >
                  Technical Documentation
                </Link>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 9. Highlighted Stats Bar (Zero Timelines) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#07152e] via-[#0e2448] to-[#0a1d3d] py-14 text-white">
        <img
          src={etherealGlobeImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 hidden h-72 w-72 -translate-y-1/2 opacity-20 object-contain lg:block"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#d4b06a]/30 bg-white/8 p-6 text-center backdrop-blur-xs"
              >
                <div className="font-display text-4xl font-extrabold tracking-tight text-[#ebd29a] sm:text-5xl">
                  {stat.value}
                </div>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#e2ecfa] sm:text-[13px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Interactive FAQ Accordion */}
      <section className="bg-gradient-to-b from-[#eef4fc] to-[#e6eef9] py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0e2448] sm:text-3xl">
              Global Market Access FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-[#cbd6e6] bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-extrabold text-[#0e2448] transition-colors hover:bg-[#f3f7fd] sm:text-[15px]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#a67c2e] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e2eaf5] bg-[#f8fbff] px-6 py-4 text-sm leading-relaxed text-[#223652]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Final CTA Band */}
      <CTABand
        title="Planning Your Next International Medical Device Launch?"
        description="Speak with our global regulatory team to map target market pathways, leverage existing approvals, and protect registration ownership worldwide."
        action="DISCUSS YOUR MARKET ENTRY →"
      />
    </div>
  );
}
