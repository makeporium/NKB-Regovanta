import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Globe2,
  Layers,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import imgMedical from "@/assets/industry-medical.optimized.webp";
import imgIVD from "@/assets/industry-ivd.optimized.webp";
import imgCosmetics from "@/assets/industry-cosmetics.optimized.webp";
import imgPharma from "@/assets/Taking Liquid Out of Test Tubes.optimized.webp";
import imgGlobalMap from "@/assets/Global Network Map with Golden Connections.optimized.webp";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Healthcare & Life Sciences Industries | NKB Regovanta" },
      {
        name: "description",
        content:
          "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
      },
      { property: "og:title", content: "Healthcare & Life Sciences Industries | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Healthcare & Life Sciences Industries | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/industries" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Healthcare & Life Sciences Industries We Serve",
          description:
            "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics.",
          publisher: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: Industries,
});

const industries = [
  {
    tag: "Class I - III / A - D",
    title: "Medical Devices",
    description:
      "End-to-end regulatory strategy, product classification, technical documentation (DHF/STED/GSPR), ISO 13485 & QMSR quality systems, testing coordination, and global market access.",
    highlights: ["CDSCO MD-14/15 & MD-5/9", "US FDA 510(k) & De Novo", "EU MDR & UKCA"],
    img: imgMedical,
    route: "/industries/medical-device-regulatory-quality-support",
    icon: Stethoscope,
  },
  {
    tag: "Diagnostics & Assays",
    title: "In Vitro Diagnostic Devices",
    description:
      "IVD-focused regulatory pathways, risk classification, scientific validity, analytical and clinical performance evidence (PER/PMPF), and authority submissions across key regions.",
    highlights: ["EU IVDR 2017/746", "CDSCO Performance Eval", "FDA 510(k) & CLIA"],
    img: imgIVD,
    route: "/industries/ivd-regulatory-market-access-support",
    icon: Microscope,
  },
  {
    tag: "Drugs & Biologics",
    title: "Pharmaceutical & Drug Regulatory Services",
    description:
      "CDSCO drug import licensing, Form 41 Registration Certificates, Form 10/10-A import licences, foreign site registration, AIR representation, and post-approval lifecycle compliance.",
    highlights: ["Form 40 / 41 & Form 10", "PMF & DMF Compilation", "Authorized Indian Agent"],
    img: imgPharma,
    route: "/services/drug-licenses-importers-india-form-10-form-41",
    icon: FlaskConical,
  },
  {
    tag: "Beauty & Personal Care",
    title: "Cosmetics",
    description:
      "Formulation and INCI screening, toxicological safety assessments (CPSR/MoCRA), PIF documentation, Responsible Person stewardship, labeling audits, and international notifications.",
    highlights: ["India COS-1 / COS-2", "EU CPNP & UK SCPN", "US MoCRA Compliance"],
    img: imgCosmetics,
    route: "/industries/cosmetics-regulatory-compliance-support",
    icon: Sparkles,
  },
];

const capabilities = [
  {
    title: "Regulatory Strategy & Classification",
    desc: "Intended-use analysis, borderline determination, risk-based classification, and multi-market submission sequencing before committing capital to testing.",
    icon: Layers,
  },
  {
    title: "Technical & Scientific Documentation",
    desc: "Complete Design History Files (DHF), Device & Plant Master Files, GSPR checklists, CER/PER authoring, ISO 14971 risk files, and CPSR/PIF safety dossiers.",
    icon: ShieldCheck,
  },
  {
    title: "Quality Management & Audit Readiness",
    desc: "ISO 13485 implementation, US FDA QMSR (effective February 2026) transition, MDSAP readiness, ISO 22716 cosmetic GMP, mock audits, and CAPA remediation.",
    icon: Award,
  },
  {
    title: "Testing & Evidence Coordination",
    desc: "Risk-based test planning and report review across biocompatibility (ISO 10993), electrical safety/EMC (IEC 60601), IVD analytical studies, and cosmetic stability.",
    icon: FlaskConical,
  },
  {
    title: "Local Representation & Licensing",
    desc: "Authorized Agent and Responsible Person coordination supporting importer, distributor, and overseas manufacturer filings across India, EU, UK, US, and global hubs.",
    icon: Building2,
  },
  {
    title: "Post-Market & Lifecycle Governance",
    desc: "PMS/PMCF/PMPF systems, vigilance and adverse-event escalation, change-impact assessments, labeling updates, renewals, and regulatory query defense.",
    icon: Globe2,
  },
];

const lifecycleStages: FlowStage[] = [
  {
    step: "01",
    title: "Product Scoping & Market Mapping",
    shortDesc: "Intended use, borderline checks & target countries",
    detail:
      "We assess your product definition, claims, composition, target regions, and existing approvals to determine applicable medical device, IVD, pharmaceutical, or cosmetic frameworks before drafting dossiers.",
    deliverables: [
      "Regulatory pathway & classification memo",
      "Multi-market sequencing roadmap",
      "Borderline & combination-product screening",
    ],
    owner: "Senior Regulatory Strategist",
    typicalTiming: "Phase 1 - Scoping",
  },
  {
    step: "02",
    title: "Gap Analysis & Evidence Planning",
    shortDesc: "Technical, clinical, QMS & testing gaps",
    detail:
      "Our specialists benchmark your current records against CDSCO, US FDA, EU MDR/IVDR, UKCA, FSSAI, or cosmetic safety obligations, identifying exactly which studies, QMS controls, or certificates are needed.",
    deliverables: [
      "Documented technical & QMS gap register",
      "Risk-based laboratory test strategy",
      "Prioritized remediation action plan",
    ],
    owner: "Technical & Quality Lead",
    typicalTiming: "Phase 2 - Assessment",
  },
  {
    step: "03",
    title: "QMS Alignment & Testing Coordination",
    shortDesc: "ISO 13485, QMSR, ISO 22716 & lab execution",
    detail:
      "We prepare quality documentation, SOPs, and risk files while coordinating protocols and reviewing reports from accredited third-party laboratories so resulting evidence directly satisfies submission rules.",
    deliverables: [
      "SOPs, QMS manuals & inspection checklists",
      "Pre-test protocol & worst-case rationales",
      "Submission-ready lab & safety report review",
    ],
    owner: "QA & Scientific Team",
    typicalTiming: "Phase 3 - Build",
  },
  {
    step: "04",
    title: "Dossier Compilation & Labeling Audit",
    shortDesc: "DHF, STED, eSTAR, DMF/PMF, CER/PER & PIF",
    detail:
      "Every technical file is assembled with strict traceability linking intended purpose, standards, risk controls, performance data, and localized packaging artwork or Instructions for Use (IFU).",
    deliverables: [
      "Complete authority-specific submission dossier",
      "Essential Principles / GSPR / safety matrix",
      "Artwork, claims & mandatory symbol verification",
    ],
    owner: "Regulatory Writing Specialists",
    typicalTiming: "Phase 4 - Authoring",
  },
  {
    step: "05",
    title: "Submission & Authority Query Defense",
    shortDesc: "Portal filings, liaison & deficiency closure",
    detail:
      "We coordinate electronic portal filings (SUGAM, CDRH/eSTAR, EUDAMED, GHAD, MHRA, CPNP/SCPN), monitor review status, and prepare structured, evidence-backed responses to technical questions.",
    deliverables: [
      "Validated portal submission packages",
      "Official query & deficiency rebuttal dossiers",
      "Authorized agent / RP communication tracking",
    ],
    owner: "Submission & Liaison Lead",
    typicalTiming: "Phase 5 - Filing",
  },
  {
    step: "06",
    title: "Post-Market & Lifecycle Stewardship",
    shortDesc: "Vigilance, variations, renewals & audits",
    detail:
      "Compliance continues after market entry. We manage ongoing PMS/PMPF reporting, serious incident escalation, design/supplier change assessments, renewals, and inspection readiness across active regions.",
    deliverables: [
      "Change-control & variation impact reviews",
      "PMS, vigilance & FSCA escalation protocols",
      "Ongoing renewal & audit-readiness calendars",
    ],
    owner: "Lifecycle Compliance Team",
    typicalTiming: "Phase 6 - Ongoing",
  },
];

const globalMarkets = [
  { code: "in", name: "India", auth: "CDSCO (MDR 2017 & Drugs)", route: "/services/cdsco-medical-device-registration-india" },
  { code: "us", name: "United States", auth: "US FDA & MoCRA", route: "/services/us-fda-medical-device-regulatory-consulting" },
  { code: "eu", name: "European Union", auth: "EU MDR / IVDR / EC 1223", route: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
  { code: "gb", name: "United Kingdom", auth: "MHRA UKCA & SCPN", route: "/services/uk-mhra-medical-device-registration-ukca" },
  { code: "ca", name: "Canada", auth: "Health Canada MDL/MDEL", route: "/services/health-canada-medical-device-licensing-consulting" },
  { code: "au", name: "Australia", auth: "TGA ARTG & AICIS", route: "/services/australia-tga-medical-device-registration-consulting" },
  { code: "br", name: "Brazil", auth: "ANVISA & RDC 751/830", route: "/services/brazil-anvisa-medical-device-registration-consulting" },
  { code: "sa", name: "Saudi Arabia", auth: "SFDA MDMA & GHAD", route: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
  { code: "ae", name: "UAE", auth: "MOHAP Registration", route: "/services/uae-mohap-medical-device-registration-consulting" },
  { code: "nz", name: "New Zealand", auth: "Medsafe WAND", route: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
];

const faqs = [
  {
    q: "Which healthcare and life sciences sectors does NKB Regovanta support?",
    a: "We deliver integrated regulatory, quality, and technical consulting across Medical Devices, In Vitro Diagnostics (IVDs), Pharmaceuticals & Drug Import Licensing (Form 41/10), Cosmetics & Personal Care, and related combination or emerging technologies such as SaMD and AI-enabled tools.",
  },
  {
    q: "Can you support a product portfolio spanning multiple countries simultaneously?",
    a: "Yes. We build harmonized core technical and scientific documentation so manufacturers can reuse underlying verification, biocompatibility, clinical, and risk evidence across India, the US, EU, UK, Canada, Australia, Brazil, Saudi Arabia, UAE, and New Zealand while addressing each market's local rules.",
  },
  {
    q: "How do you handle borderline products such as drug-device combinations or aesthetic devices?",
    a: "Every engagement starts with product qualification based on intended purpose, primary mode of action, claims, and target jurisdiction. That establishes whether the product falls under medical device, IVD, pharmaceutical, or cosmetic rules before testing or filing begins.",
  },
  {
    q: "Do you assist with both pre-market approvals and post-market compliance?",
    a: "Yes. Beyond initial registrations and QMS certifications, we provide ongoing Authorized Agent / Responsible Person coordination, PMS/PMCF/PMPF planning, vigilance escalation, change-impact assessments, renewals, and regulatory query defense.",
  },
];

function Industries() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Executive Midnight Navy Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#173c73] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14] bg-cover bg-center"
          style={{ backgroundImage: `url(${imgGlobalMap})` }}
        />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#d4b06a]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-8 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3dca6]">
                  Industries We Serve
                </span>
              </div>
              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] tracking-tight text-white"
              >
                Healthcare &amp; Life Sciences Regulatory Consulting
              </h1>
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-blue-100/90 max-w-3xl">
                Specialized regulatory strategy, technical documentation, quality management systems, and international market-access support across medical devices, in vitro diagnostics, pharmaceuticals, and cosmetics.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  Discuss Your Product <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#sectors"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
                >
                  Explore Sectors <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-4">
              <div className="rounded-2xl border border-[#d4b06a]/45 bg-[#0b1f3f]/90 p-6 sm:p-7 shadow-2xl space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                  Integrated Lifecycle Coverage
                </p>
                <ul className="space-y-3">
                  {[
                    "International & Domestic Reach across regulated markets",
                    "Classification, technical files & scientific safety reviews",
                    "ISO 13485, FDA QMSR, MDSAP & ISO 22716 readiness",
                    "Single-point coordination from concept to post-market",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-blue-100/95 leading-relaxed">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. Verified Stats Band */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#091b38] via-[#0f2954] to-[#091b38] text-white border-b border-[#d4b06a]/30 py-10 sm:py-12">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5 items-stretch text-center">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d4b06a]/35 bg-[#123063]/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]">
              <div className="font-display text-4xl sm:text-[2.75rem] font-black text-white leading-none">
                550+
              </div>
              <div className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                Regulatory &amp; Quality Projects
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d4b06a]/35 bg-[#123063]/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]">
              <div className="font-display text-4xl sm:text-[2.75rem] font-black text-white leading-none">
                31+
              </div>
              <div className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                Global Clients Served
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d4b06a]/35 bg-[#123063]/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]">
              <div className="font-display text-4xl sm:text-[2.75rem] font-black text-white leading-none">
                15+
              </div>
              <div className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                International Countries
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d4b06a]/35 bg-[#123063]/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]">
              <div className="font-display text-4xl sm:text-[2.75rem] font-black text-white leading-none">
                2018
              </div>
              <div className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                Experience Since
              </div>
            </div>
            <div className="col-span-2 md:col-span-4 lg:col-span-1 flex items-center justify-center">
              <Link
                to="/services"
                className="inline-flex h-full min-h-[72px] w-full items-center justify-center rounded-2xl bg-[#d4b06a] px-6 py-4 text-sm font-extrabold text-[#07162e] transition-all hover:bg-[#e7c985] shadow-lg"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Regulated Sectors */}
      <section id="sectors" className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-12">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Core Sectors
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Regulated Healthcare &amp; Consumer Sectors We Support
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Each healthcare category carries distinct statutory rules, evidence standards, and authority portals. Explore dedicated consulting pathways tailored to your product classification and target market.
            </p>
          </CosmeticReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <CosmeticReveal key={ind.title} direction="up">
                  <div className="group h-full overflow-hidden rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f5f8fd] to-[#e8eff9] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-xl flex flex-col">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={ind.img}
                        alt={ind.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07162e]/80 via-[#07162e]/20 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-md bg-[#07162e]/90 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f3dca6] border border-[#d4b06a]/50">
                          <Icon className="h-3.5 w-3.5 text-[#d4b06a]" />
                          {ind.tag}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] group-hover:text-[#0b3a96] transition-colors">
                        {ind.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#16263d] flex-1">
                        {ind.description}
                      </p>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {ind.highlights.map((h) => (
                          <div
                            key={h}
                            className="rounded-lg border border-[#cbd6e6] bg-white px-3 py-2 text-xs font-bold text-[#0e2448]"
                          >
                            {h}
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#cbd6e6]">
                        <Link
                          to={ind.route}
                          className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0e2448] hover:text-[#a67c2e] transition-colors"
                        >
                          Explore {ind.title}
                          <ArrowRight className="h-4 w-4 text-[#b48c46] transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </CosmeticReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Cross-Sector Regulatory Capabilities */}
      <section className="py-16 lg:py-20 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-12">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Unified Expertise
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Cross-Sector Capabilities Supporting Every Stage
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Instead of splitting strategy, technical writing, quality systems, and testing across disconnected vendors, NKB Regovanta integrates every discipline under one accountable regulatory team.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#c2d2e6] bg-white p-6 sm:p-7 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-extrabold text-[#a67c2e]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#16263d]">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Lifecycle Blueprint */}
      <InteractiveComplianceFlowchart
        eyebrow="End-to-End Methodology"
        heading="From Product Concept to Compliant Global Market Entry"
        subheading="Select any stage below to review deliverables, accountability, and workflow focus across our healthcare and life sciences engagements."
        stages={lifecycleStages}
      />

      {/* 6. International & Domestic Reach */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              International &amp; Domestic Reach
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Key Regulatory Markets Covered
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Navigate domestic CDSCO pathways alongside major international health authorities using harmonized technical and quality documentation.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {globalMarkets.map((m) => (
              <Link
                key={m.code}
                to={m.route}
                className="group flex flex-col justify-between rounded-xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`/flags/w40/${m.code}.png`}
                    srcSet={`/flags/w80/${m.code}.png 2x`}
                    width="32"
                    alt={`${m.name} flag`}
                    className="w-8 h-5.5 object-cover rounded-[3px] border border-black/10 shadow-2xs shrink-0"
                  />
                  <span className="font-display text-sm font-extrabold text-[#0e2448] group-hover:text-[#0b3a96] transition-colors">
                    {m.name}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-[#c2d2e6]">
                  <span className="text-xs font-semibold text-[#16263d]">{m.auth}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#b48c46] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="py-16 bg-[#f4f7fc] border-t border-[#d6e0ee]">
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
                  className="rounded-xl border border-[#c2d2e6] bg-white overflow-hidden shadow-xs"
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
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#16263d] border-t border-[#e6edf6] bg-[#f8fafd]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand title="Tell us about your product." description="Start a Conversation" />
    </>
  );
}
