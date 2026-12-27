import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  FlaskConical,
  Globe2,
  Microscope,
  ShieldCheck,
  TestTube2,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import imgHero from "@/assets/industry-ivd.optimized.webp";
import imgWorld from "@/assets/world-map.optimized.webp";
import imgIvd2 from "@/assets/ivd2.optimized.webp";

export const Route = createFileRoute("/industries/ivd-regulatory-market-access-support")({
  head: () => ({
    meta: [
      { title: "Global IVD Regulatory Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "Global IVD regulatory consulting for EU IVDR, CDSCO test licences, FDA 510(k), and Performance Evaluation Reports (PER) for diagnostic kit manufacturers.",
      },
      { property: "og:title", content: "Global IVD Regulatory Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Global IVD regulatory consulting for EU IVDR, CDSCO test licences, FDA 510(k), and Performance Evaluation Reports (PER) for diagnostic kit manufacturers.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/industries/ivd-regulatory-market-access-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Global IVD Regulatory Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Global IVD regulatory consulting for EU IVDR, CDSCO test licences, FDA 510(k), and Performance Evaluation Reports (PER) for diagnostic kit manufacturers.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/ivd-regulatory-market-access-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Global IVD Regulatory Consulting",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          description:
            "Global IVD regulatory consulting for EU IVDR, CDSCO test licences, FDA 510(k), and Performance Evaluation Reports (PER) for diagnostic kit manufacturers.",
          serviceType: "In Vitro Diagnostics Regulatory Affairs",
        }),
      },
    ],
  }),
  component: IVD,
});

const expertisePillars = [
  {
    title: "Regulatory Strategy",
    icon: FileText,
    items: [
      "Regulatory pathway strategy",
      "Product classification (Class A-D / I-III)",
      "EU IVDR 2017/746 & Reg. 2024/1860 transition",
      "US FDA 510(k), De Novo & CLIA pathway assessment",
    ],
  },
  {
    title: "Performance & Evidence",
    icon: BarChart3,
    items: [
      "Performance evaluation strategy (PEP/PER)",
      "Scientific validity documentation",
      "Analytical performance (LoD, LoQ, precision, interference)",
      "Clinical performance & concordance studies",
    ],
  },
  {
    title: "Quality & Technical",
    icon: ShieldCheck,
    items: [
      "Technical documentation (Annex II/III, DMF/PMF)",
      "ISO 13485 & US FDA QMSR QMS support",
      "ISO 14971 risk management files",
      "Labeling, symbols & intended-purpose alignment",
    ],
  },
  {
    title: "Market & Lifecycle",
    icon: Globe2,
    items: [
      "Notified Body readiness & query defense",
      "EUDAMED & UDI database registration",
      "Post-Market Performance Follow-up (PMPF)",
      "Vigilance, FSCA & lifecycle compliance",
    ],
  },
];

const ivdCategories = [
  {
    title: "Molecular Diagnostics (PCR & NGS)",
    desc: "Nucleic acid amplification assays, multiplex respiratory/infectious panels, and next-generation sequencing assays with bioinformatics validation.",
    icon: Microscope,
  },
  {
    title: "Rapid Tests & Point-of-Care (POC)",
    desc: "Lateral flow assays, immunoassays, home/self-test diagnostic kits, and portable analyzers requiring lay-user usability evidence.",
    icon: TestTube2,
  },
  {
    title: "Clinical Chemistry & Hematology",
    desc: "Reagents, calibrators, controls, and automated analyzer platforms aligned with reference-method traceability and linearity studies.",
    icon: FlaskConical,
  },
  {
    title: "Companion Diagnostics (CDx) & Oncology",
    desc: "High-scrutiny Class C IVDR or PMA/510(k) assays supporting therapeutic selection, biomarker stratification, and targeted treatment monitoring.",
    icon: BarChart3,
  },
];

const ivdMarkets = [
  { code: "in", name: "India", auth: "CDSCO (MDR 2017)", route: "/industries/ivd/india-ivd-regulatory-compliance" },
  { code: "eu", name: "European Union", auth: "IVDR 2017/746", route: "/industries/ivd/eu-ivd-regulatory-compliance" },
  { code: "us", name: "United States", auth: "US FDA 510(k) & De Novo", route: "/industries/ivd/usa-ivd-regulatory-compliance" },
  { code: "gb", name: "United Kingdom", auth: "MHRA & UKCA IVD", route: "/services/uk-mhra-medical-device-registration-ukca" },
  { code: "ca", name: "Canada", auth: "Health Canada Class II-IV", route: "/services/canada/health-canada-ivd-registration-and-performance-strategy" },
  { code: "au", name: "Australia", auth: "TGA IVD Inclusions", route: "/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion" },
  { code: "br", name: "Brazil", auth: "ANVISA (RDC 830/2023)", route: "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023" },
  { code: "sa", name: "Saudi Arabia", auth: "SFDA MDMA IVD", route: "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda" },
  { code: "ae", name: "UAE", auth: "MOHAP IVD Registration", route: "/services/uae/ivd-registration-and-performance-evidence-uae" },
  { code: "nz", name: "New Zealand", auth: "Medsafe WAND", route: "/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand" },
];

const comparisonRows = [
  {
    dimension: "Governing regulation",
    india: "Medical Devices Rules (MDR) 2017",
    eu: "IVDR (EU) 2017/746 (amended by 2024/1860)",
    usa: "FD&C Act / 21 CFR Part 809 & Part 820 (QMSR)",
  },
  {
    dimension: "Classification basis",
    india: "Risk-based Classes A-D (Part II, First Schedule)",
    eu: "Risk + public health impact (IVDR Annex VIII)",
    usa: "Risk-based Classes I, II, and III",
  },
  {
    dimension: "Pre-market review",
    india: "CDSCO dossier review + performance evaluation",
    eu: "Notified Body conformity assessment (Class B/C/D & As)",
    usa: "510(k) / De Novo / PMA review by FDA",
  },
  {
    dimension: "In-country performance data",
    india: "Mandatory for Class B-D - India-specific data required",
    eu: "Performance evaluation mandatory - existing data usable if robust",
    usa: "Analytical + clinical performance - predicate-based for 510(k)",
  },
  {
    dimension: "Third party review",
    india: "CDSCO directly (no Notified Body equivalent)",
    eu: "Notified Body (NB) - mandatory for Class B/C/D & As",
    usa: "FDA directly (no Notified Body equivalent)",
  },
  {
    dimension: "Mutual recognition",
    india: "No - India-specific performance evaluation mandatory",
    eu: "No - IVDR compliance required regardless of FDA/other approvals",
    usa: "No - FDA clearance required regardless of CE/other approvals",
  },
  {
    dimension: "Database registration",
    india: "SUGAM online portal",
    eu: "EUDAMED - first 4 modules mandatory from 28 May 2026",
    usa: "FDA GUDID (Global UDI Database)",
  },
  {
    dimension: "UDI requirement",
    india: "Rule 46 MDR 2017 - pending implementation date",
    eu: "Mandatory under IVDR - EUDAMED UDI module live May 2026",
    usa: "Mandatory - phased across classes since 2013",
  },
  {
    dimension: "Post-market surveillance",
    india: "MDR 2017 PMS & materiovigilance requirements",
    eu: "Mandatory PMPF + vigilance & PSUR (Class C/D)",
    usa: "MDR reporting, PMS studies & MedWatch",
  },
];

const ivdStages: FlowStage[] = [
  {
    step: "01",
    title: "Assess",
    shortDesc: "Classification, intended purpose & pathway",
    detail:
      "We verify analyte/biomarker claims, specimen types, user environment (self-test, POC, or central lab), and risk rules across CDSCO, EU IVDR, US FDA, and target international markets.",
    deliverables: [
      "Intended-purpose & assay scope review",
      "Multi-market IVD risk classification memo",
      "Regulatory pathway & predicate assessment",
    ],
    owner: "IVD Regulatory Lead",
    typicalTiming: "Stage 1 - Assess",
  },
  {
    step: "02",
    title: "Build",
    shortDesc: "Performance evidence, QMS & technical files",
    detail:
      "Our scientific specialists compile Performance Evaluation Plans/Reports (PEP/PER), coordinate analytical and clinical validation reviews, and align ISO 13485 / QMSR and ISO 14971 documentation.",
    deliverables: [
      "Scientific validity, analytical & clinical evidence",
      "Technical documentation (Annex II/III, DMF/PMF)",
      "ISO 13485 / QMSR & risk management alignment",
    ],
    owner: "Scientific & Quality Team",
    typicalTiming: "Stage 2 - Build",
  },
  {
    step: "03",
    title: "Submit",
    shortDesc: "Portal filing, NB/FDA readiness & queries",
    detail:
      "We manage submission packages across SUGAM, Notified Body portals, EUDAMED, CDRH/eSTAR, and international authorities, supporting technical evaluator reviews through structured responses.",
    deliverables: [
      "Submission-ready dossier & artwork package",
      "Notified Body / CDSCO / FDA readiness review",
      "Technical query & deficiency response dossiers",
    ],
    owner: "Submissions & Liaison Team",
    typicalTiming: "Stage 3 - Submit",
  },
  {
    step: "04",
    title: "Maintain",
    shortDesc: "PMS, PMPF, vigilance & lifecycle updates",
    detail:
      "Post-approval compliance connects complaint trending, vigilance notifications, PMPF studies, reagent stability updates, and software/assay change-impact assessments across active markets.",
    deliverables: [
      "PMS / PMPF plans & periodic safety reports",
      "Vigilance & field safety action governance",
      "Assay variation & renewal tracking",
    ],
    owner: "Lifecycle Compliance Team",
    typicalTiming: "Stage 4 - Maintain",
  },
];

const ivdrDeadlines = [
  {
    cls: "Class D",
    note: "Highest individual & public-health risk (e.g. blood screening, HIV)",
    deadline: "31 Dec 2027",
  },
  {
    cls: "Class C",
    note: "High individual / moderate public-health risk (e.g. CDx, oncology)",
    deadline: "31 Dec 2028",
  },
  {
    cls: "Class B & Class A Sterile",
    note: "Moderate-risk assays and sterile Class A accessories",
    deadline: "31 Dec 2029",
  },
  {
    cls: "Class A Non-Sterile",
    note: "Self-declared; full IVDR compliance required since May 2022",
    deadline: "Active Now",
  },
];

const faqs = [
  {
    q: "What are the key differences between EU IVDR 2017/746 and India CDSCO MDR 2017 for IVDs?",
    a: "Under EU IVDR, Class B, C, D, and sterile Class A IVDs require Notified Body conformity assessment plus structured PEP/PER documentation and EUDAMED registration. Under India's MDR 2017, CDSCO reviews dossiers directly without Notified Bodies, and Class B-D assays generally require India-specific performance evaluation data.",
  },
  {
    q: "How did Regulation (EU) 2024/1860 affect EUDAMED and legacy IVD transition deadlines?",
    a: "Regulation (EU) 2024/1860 enabled a gradual EUDAMED roll-out - making the first four modules (Actor, UDI/Device, Notified Bodies & Certificates, and Market Surveillance) mandatory from 28 May 2026 - and extended conditional legacy transition periods to December 2027 (Class D), December 2028 (Class C), and December 2029 (Class B and Class A sterile).",
  },
  {
    q: "What evidence belongs in an IVD Performance Evaluation Report (PER)?",
    a: "A compliant PER synthesizes three pillars: scientific validity (association between analyte and clinical condition), analytical performance (LoD, LoQ, linearity, precision, cross-reactivity, interference, stability), and clinical performance (diagnostic sensitivity, specificity, and concordance against a validated comparator).",
  },
  {
    q: "Can existing EU or US diagnostic studies be reused for Indian CDSCO registration?",
    a: "International analytical and stability studies provide valuable supporting evidence, though CDSCO typically mandates local performance evaluation through approved/notified laboratories or reference institutions in India for Class B, C, and D IVDs.",
  },
];

function IVD() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#f4f7fc]">
      {/* 1. Executive Midnight Navy Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#173c73] text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-[#d4b06a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-6">
            <Link to="/industries" className="hover:text-white transition-colors">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4b06a]" />
            <span className="text-[#f3dca6]">In Vitro Diagnostics (IVD)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3dca6]">
                  In Vitro Diagnostics
                </span>
              </div>
              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-tight text-white"
              >
                IVD Regulatory &amp; Market Access Support
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[#f3dca6]">
                Build the Right Evidence. Navigate the Right Pathway.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                IVD market access requires alignment across regulatory strategy, product classification, performance evidence, quality systems, and post-market requirements. NKB Regovanta supports diagnostic manufacturers across the full lifecycle - from pathway assessment and performance evaluation to submission readiness and ongoing compliance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Regulatory Strategy",
                    desc: "Clear pathways for global market access.",
                  },
                  {
                    icon: FlaskConical,
                    title: "Scientific Rigor",
                    desc: "Evidence proving safety & performance.",
                  },
                  {
                    icon: Globe2,
                    title: "Lifecycle Compliance",
                    desc: "Readiness extending beyond approval.",
                  },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.title}
                      className="rounded-xl border border-white/15 bg-white/[0.06] p-4"
                    >
                      <Icon className="h-5 w-5 text-[#d4b06a] mb-2" />
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                        {f.title}
                      </h3>
                      <p className="mt-1 text-xs text-blue-100/85 leading-relaxed">{f.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  Talk to Our IVD Experts <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/40 bg-white shadow-2xl">
                <img
                  width={1024}
                  height={1024}
                  src={imgHero}
                  alt="In Vitro Diagnostic IVD Regulatory Affairs and Performance Evaluation - NKB Regovanta"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-[300px] sm:h-[360px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. Our IVD Expertise (4 Rich Pillars) */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Core Capabilities
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Our IVD Expertise
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Dedicated diagnostic regulatory, analytical, quality, and post-market support structured around risk-based classification and defensible performance evidence.
            </p>
          </CosmeticReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {expertisePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-extrabold text-[#0e2448] leading-tight">
                      {pillar.title}
                    </h3>
                  </div>
                  <ul className="space-y-3 flex-1">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#0b7261] shrink-0 mt-0.5" />
                        <span className="text-sm text-[#16263d] leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. IVD Assay & Technology Categories */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Diagnostic Platforms
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              IVD Technologies &amp; Assay Categories Supported
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ivdCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-[#0e2448]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#16263d] leading-relaxed">{cat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Global Target Markets & Comparison Table */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              International &amp; Domestic Reach
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Global Target Markets for IVD Registration
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
            {ivdMarkets.map((m) => (
              <Link
                key={m.code}
                to={m.route}
                className="group flex flex-col justify-between rounded-xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={`/flags/w40/${m.code}.png`}
                    srcSet={`/flags/w80/${m.code}.png 2x`}
                    alt={`${m.name} flag - IVD regulatory market access`}
                    className="w-8 h-5.5 object-cover rounded-[3px] shadow-2xs border border-black/10 shrink-0"
                    loading="lazy"
                    decoding="async"
                  />
                  <h3 className="font-display text-sm font-extrabold text-[#0e2448] group-hover:text-[#0b3a96] transition-colors leading-tight">
                    {m.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-[#c2d2e6] mt-auto">
                  <span className="text-xs font-semibold text-[#16263d] line-clamp-1">
                    {m.auth}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#b48c46] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </div>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl border border-[#cbd6e6] bg-white shadow-sm overflow-x-auto">
            <div className="px-6 py-5 bg-[#f4f7fc] border-b border-[#cbd6e6]">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0e2448]">
                Three-Market Comparison: India vs EU vs USA
              </h3>
            </div>
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#0e2448] text-white">
                  <th className="py-4 px-5 font-extrabold text-xs uppercase tracking-wider w-1/4">
                    Dimension
                  </th>
                  <th className="py-4 px-5 font-extrabold text-xs uppercase tracking-wider w-1/4">
                    India (CDSCO)
                  </th>
                  <th className="py-4 px-5 font-extrabold text-xs uppercase tracking-wider w-1/4">
                    EU (IVDR)
                  </th>
                  <th className="py-4 px-5 font-extrabold text-xs uppercase tracking-wider w-1/4">
                    USA (FDA)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6edf6]">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.dimension}
                    className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}
                  >
                    <td className="py-4 px-5 text-sm font-extrabold text-[#0e2448] align-top">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#16263d] leading-relaxed align-top">
                      {row.india}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#16263d] leading-relaxed align-top">
                      {row.eu}
                    </td>
                    <td className="py-4 px-5 text-sm text-[#16263d] leading-relaxed align-top">
                      {row.usa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. EU IVDR Transitional Deadlines Strip (Reg. 2024/1860) */}
      <section className="py-14 bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#d4b06a]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-8">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
              Regulation (EU) 2024/1860 Reference
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-3">
              Extended EU IVDR Transitional Deadlines (Legacy Devices)
            </h2>
            <p className="mt-2 text-sm text-blue-100/90 leading-relaxed">
              Subject to meeting statutory QMS and Notified Body agreement conditions under Regulation (EU) 2024/1860.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ivdrDeadlines.map((d) => (
              <div
                key={d.cls}
                className="rounded-2xl border border-[#d4b06a]/35 bg-[#123063]/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                    {d.cls}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-black text-white mt-2">
                    {d.deadline}
                  </div>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-blue-100/85 leading-relaxed">{d.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive 4-Stage Workflow */}
      <InteractiveComplianceFlowchart
        eyebrow="From Product Concept to Market Access"
        heading="One Regulatory Strategy. One Connected IVD Pathway."
        subheading="Inspect each phase to review performance evidence, quality-system gates, submissions, and post-market obligations."
        stages={ivdStages}
      />

      {/* 7. Dark Feature Banner: Why Leading IVD Companies Partner With Us */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl">
          <div
            className="rounded-2xl overflow-hidden relative shadow-xl bg-[#07162e] bg-center bg-cover bg-no-repeat min-h-[380px] flex items-center border border-[#d4b06a]/35"
            style={{ backgroundImage: `url(${imgIvd2})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#07162e]/95 via-[#07162e]/85 to-[#07162e]/40 pointer-events-none" />
            <div className="lg:w-3/5 p-8 sm:p-10 lg:p-12 relative z-10">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6] mb-3">
                Partner Advantage
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-6">
                Why Leading IVD Companies Partner With NKB Regovanta
              </h2>

              <ul className="space-y-3.5">
                {[
                  "Deep expertise in EU IVDR, US FDA, CDSCO and global diagnostic pathways",
                  "Strong scientific validity, analytical and clinical evaluation capabilities",
                  "Integrated approach across quality, regulatory and market access",
                  "Commitment to compliance, diagnostic accuracy and patient safety",
                  "Agile, responsive and globally aligned project ownership",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#d4b06a]/20 flex items-center justify-center shrink-0 border border-[#d4b06a]/50 mt-0.5">
                      <ShieldCheck className="h-4 w-4 text-[#f3dca6]" />
                    </div>
                    <span className="text-sm sm:text-[15px] text-white/95 font-medium leading-relaxed">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-14 lg:py-16 bg-white border-t border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Common Questions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Frequently Asked Questions
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#c2d2e6] bg-[#f8fafd] overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm sm:text-base font-extrabold text-[#0e2448]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#b48c46] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#16263d] border-t border-[#e6edf6] bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#173c73] py-16 lg:py-20 text-white">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen bg-cover bg-center"
          style={{ backgroundImage: `url(${imgWorld})` }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-3">
              Ready to Accelerate Your IVD Journey?
            </h2>
            <p className="text-base sm:text-lg text-blue-100/90 font-medium">
              Regulatory clarity. Scientific confidence. Global access.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] text-[#07162e] text-sm font-extrabold px-8 py-4 hover:bg-[#e7c985] transition-colors shadow-lg"
            >
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
