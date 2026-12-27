import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cpu,
  FlaskConical,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import imgHero from "@/assets/industry-medical.optimized.webp";
const imgQms = "/assets/brain/qms_inspection_office.jpg";

export const Route = createFileRoute("/industries/medical-device-regulatory-quality-support")({
  head: () => ({
    meta: [
      { title: "Medical Device Regulatory Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS.",
      },
      { property: "og:title", content: "Medical Device Regulatory Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/industries/medical-device-regulatory-quality-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medical Device Regulatory Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/industries/medical-device-regulatory-quality-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Medical Device Regulatory Consulting",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          description:
            "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS.",
          serviceType: "Medical Device Regulatory Affairs",
        }),
      },
    ],
  }),
  component: MedicalDevices,
});

const services = [
  {
    title: "Regulatory Strategy & Product Classification",
    desc: "Rule-by-rule classification across Class A-D / I-III, borderline assessment, predicate review, and multi-market sequencing.",
    to: "/services/global-market-access-consulting-medical-devices",
  },
  {
    title: "US FDA 510(k), De Novo & Establishment Support",
    desc: "Substantial equivalence strategy, eSTAR dossier compilation, establishment registration, device listing, and FDA query responses.",
    to: "/services/us-fda-medical-device-regulatory-consulting",
  },
  {
    title: "EU MDR & CE Marking Compliance",
    desc: "Regulation (EU) 2017/745 conformity pathways, GSPR matrices, Notified Body readiness, EUDAMED registration, and EU AR coordination.",
    to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
  },
  {
    title: "Technical Documentation & DHF Remediation",
    desc: "Design History Files (DHF), Device & Plant Master Files (DMF/PMF), STED dossiers, and complete pre-submission gap closure.",
    to: "/services/medical-device-technical-documentation-consulting",
  },
  {
    title: "ISO 13485 & FDA QMSR Quality Systems",
    desc: "Quality manual and SOP implementation aligned with ISO 13485:2016 and US FDA QMSR (effective 2 February 2026).",
    to: "/services/iso-13485-implementation-certification-consulting",
  },
  {
    title: "ISO 14971 Risk Management Support",
    desc: "Hazard identification, risk estimation, benefit-risk analysis, post-production feedback loops, and residual-risk traceability.",
    to: "/services/medical-device-technical-documentation-consulting",
  },
  {
    title: "Clinical Evaluation & Evidence Strategy",
    desc: "CER planning and authoring, literature appraisals, clinical investigation strategy, and alignment with claimed indications.",
    to: "/services/global-medical-device-ivd-regulatory-affairs-consulting",
  },
  {
    title: "Labeling, Symbols & IFU Documentation",
    desc: "Primary/secondary artwork review, ISO 15223-1 symbols, UDI data readiness, local language requirements, and claims checks.",
    to: "/services/global-market-access-consulting-medical-devices",
  },
  {
    title: "Post-Market Surveillance & Vigilance",
    desc: "PMS/PMCF plans, PSUR reports, complaint triage, adverse-event escalation, Field Safety Corrective Actions (FSCA), and recalls.",
    to: "/services/global-medical-device-ivd-regulatory-affairs-consulting",
  },
  {
    title: "Authority Submissions & Query Liaison",
    desc: "Electronic portal submissions, deficiency letter deconstruction, root-cause rebuttals, and structured authority follow-up.",
    to: "/services/cdsco-medical-device-registration-india",
  },
  {
    title: "Audit, MDSAP & Inspection Readiness",
    desc: "Mock audits, pre-inspection gap assessments, CAPA closure, and readiness for MDSAP, ISO 13485, FDA QMSR, and Notified Body audits.",
    to: "/services/medical-device-audit-compliance-support",
  },
  {
    title: "Product Change & Lifecycle Management",
    desc: "Engineering, supplier, software, and manufacturing-site change impact evaluations, variations, renewals, and due diligence.",
    to: "/services/medical-device-ivd-regulatory-due-diligence",
  },
];

const deviceCategories = [
  {
    title: "Active & Electro-Medical Devices",
    desc: "Patient monitors, infusion pumps, imaging systems, electrosurgical units, and ventilators requiring IEC 60601 safety & EMC evidence.",
    icon: Activity,
  },
  {
    title: "Implantable & Orthopedic Devices",
    desc: "High-risk Class C/D or Class IIb/III implants, spinal/dental systems, and cardiovascular devices demanding rigorous biological & clinical data.",
    icon: ShieldCheck,
  },
  {
    title: "Single-Use & Sterile Consumables",
    desc: "Catheters, syringes, surgical drapes, wound dressings, and vascular disposables backed by sterilization and packaging validation.",
    icon: Syringe,
  },
  {
    title: "Software as a Medical Device (SaMD) & AI",
    desc: "Standalone clinical decision software, AI imaging tools, and connected wearables aligned with IEC 62304 and cybersecurity expectations.",
    icon: Cpu,
  },
  {
    title: "Drug-Device Combination Products",
    desc: "Prefilled syringes, drug-eluting stents, and inhalers navigating US FDA 21 CFR Part 4 and EU MDR Article 117 opinions.",
    icon: FlaskConical,
  },
  {
    title: "Aesthetic & General Hospital Devices",
    desc: "Dermal fillers, energy-based dermatology equipment (laser/IPL/RF/HIFU), surgical instruments, and Class I/A hospital fixtures.",
    icon: Stethoscope,
  },
];

const markets = [
  { code: "in", name: "India", auth: "CDSCO (MDR 2017)", route: "/services/cdsco-medical-device-registration-india" },
  { code: "us", name: "USA", auth: "US FDA (21 CFR)", route: "/services/us-fda-medical-device-regulatory-consulting" },
  { code: "eu", name: "European Union", auth: "EU MDR 2017/745", route: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
  { code: "gb", name: "United Kingdom", auth: "MHRA & UKCA", route: "/services/uk-mhra-medical-device-registration-ukca" },
  { code: "ca", name: "Canada", auth: "Health Canada MDL/MDEL", route: "/services/health-canada-medical-device-licensing-consulting" },
  { code: "au", name: "Australia", auth: "TGA ARTG", route: "/services/australia-tga-medical-device-registration-consulting" },
  { code: "br", name: "Brazil", auth: "ANVISA (RDC 751/2022)", route: "/services/brazil-anvisa-medical-device-registration-consulting" },
  { code: "sa", name: "Saudi Arabia", auth: "SFDA MDMA", route: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
  { code: "ae", name: "UAE", auth: "MOHAP", route: "/services/uae-mohap-medical-device-registration-consulting" },
  { code: "nz", name: "New Zealand", auth: "Medsafe WAND", route: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
];

const standardsMatrix = [
  {
    domain: "Quality Management System",
    standard: "ISO 13485:2016 / FDA QMSR / MDSAP",
    role: "Establishes design, purchasing, production, CAPA, and post-market controls; QMSR aligned FDA 21 CFR Part 820 with ISO 13485 from February 2026.",
  },
  {
    domain: "Risk Management",
    standard: "ISO 14971:2019",
    role: "Structured hazard analysis, risk evaluation, mitigation verification, and residual benefit-risk tracking across the full lifecycle.",
  },
  {
    domain: "Biocompatibility",
    standard: "ISO 10993 Series",
    role: "Biological evaluation plans/reports (BEP/BER), chemical characterization, and toxicological risk assessment matched to contact duration.",
  },
  {
    domain: "Electrical Safety & EMC",
    standard: "IEC 60601 Series",
    role: "Basic safety, essential performance, collateral/particular standards, and electromagnetic compatibility for active medical devices.",
  },
  {
    domain: "Software & Cybersecurity",
    standard: "IEC 62304 & IEC 62366-1",
    role: "Software lifecycle documentation, SOUP controls, V&V traceability, usability/human factors engineering, and threat mitigation.",
  },
  {
    domain: "Sterilization & Packaging",
    standard: "ISO 11135 / ISO 11137 / ISO 11607",
    role: "Sterilization validation, residual limits, sterile barrier system integrity, transit simulation, and shelf-life evidence.",
  },
];

const approachStages: FlowStage[] = [
  {
    step: "01",
    title: "Assess",
    shortDesc: "Device scope, intended use & target risk class",
    detail:
      "We review device specifications, mechanism of action, indications, existing approvals, and commercial target regions to confirm classification and borderline status.",
    deliverables: ["Intended-use & claims review", "Risk-class rationale memo", "Initial market-entry matrix"],
    owner: "Regulatory Strategy Lead",
    typicalTiming: "Stage 1 - Assess",
  },
  {
    step: "02",
    title: "Strategize",
    shortDesc: "Optimal submission route & evidence reuse",
    detail:
      "We define country-specific authorization routes, leverage existing global evidence to minimize duplicate testing, and map Authorized Agent / local representative requirements.",
    deliverables: ["Multi-market submission roadmap", "Testing gap & reuse plan", "QMS & certification alignment"],
    owner: "Principal Consultant",
    typicalTiming: "Stage 2 - Strategize",
  },
  {
    step: "03",
    title: "Prepare",
    shortDesc: "DHF, technical files, QMS & lab reviews",
    detail:
      "Our engineering and writing teams assemble complete dossiers, Essential Principles/GSPR checklists, risk files, CERs, SOPs, and verified laboratory reports.",
    deliverables: ["Audit-ready technical file / DHF", "ISO 14971 risk & CER package", "Labeling, IFU & UDI verification"],
    owner: "Technical & QA Team",
    typicalTiming: "Stage 3 - Prepare",
  },
  {
    step: "04",
    title: "Submit",
    shortDesc: "Portal filings & authority package checks",
    detail:
      "We execute cross-document consistency checks and coordinate submission through official portals (SUGAM, CDRH/eSTAR, EUDAMED, MHRA, GHAD, ARTG, or ANVISA).",
    deliverables: ["Validated electronic submission", "Authorized agent sign-off pack", "Portal tracking log"],
    owner: "Submissions Team",
    typicalTiming: "Stage 4 - Submit",
  },
  {
    step: "05",
    title: "Support",
    shortDesc: "Query resolution & inspection readiness",
    detail:
      "During technical review or audits, we analyze authority observations, identify underlying evidence gaps, draft structured rebuttals, and coach teams for inspections.",
    deliverables: ["Root-cause deficiency responses", "Updated dossier cross-references", "Mock audit & CAPA support"],
    owner: "Senior Regulatory Specialists",
    typicalTiming: "Stage 5 - Support",
  },
  {
    step: "06",
    title: "Maintain",
    shortDesc: "PMS, vigilance, variations & renewals",
    detail:
      "After authorization, we sustain compliance through PMS/PMCF governance, adverse-event escalation, change-impact assessments, labeling updates, and license renewals.",
    deliverables: ["PMS/PMCF & PSUR updates", "Design/supplier change reviews", "Renewal & certificate tracking"],
    owner: "Lifecycle Governance Team",
    typicalTiming: "Stage 6 - Maintain",
  },
];

const faqs = [
  {
    q: "How does NKB Regovanta support global medical device market access?",
    a: "We begin by mapping your device classification, existing test reports, and QMS certifications against each target authority - including CDSCO, US FDA, EU MDR, UK MHRA, Health Canada, TGA, ANVISA, SFDA, MOHAP, and Medsafe - so you build one coherent technical foundation rather than disconnected regional files.",
  },
  {
    q: "What changed with US FDA QMSR and EU EUDAMED?",
    a: "The US FDA Quality Management System Regulation (QMSR) took effect on 2 February 2026, aligning 21 CFR Part 820 with ISO 13485:2016. In Europe, under Regulation (EU) 2024/1860, the first four EUDAMED modules (Actor, UDI/Device, Notified Bodies & Certificates, and Market Surveillance) became mandatory from 28 May 2026.",
  },
  {
    q: "Can you help prepare our facility and QMS before regulatory audits?",
    a: "Yes. We conduct ISO 13485, FDA QMSR, and MDSAP gap assessments, establish controlled SOPs and Design History Files, perform mock inspections, and help remediate non-conformities through structured CAPA closure.",
  },
  {
    q: "Do you handle both hardware medical devices and SaMD / AI products?",
    a: "Yes. Our portfolio spans non-active consumables, sterile and implantable devices, active electro-medical equipment, drug-device combination products, aesthetic technologies, and standalone Software as a Medical Device (SaMD).",
  },
];

function MedicalDevices() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Executive Midnight Navy Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#173c73] text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-[#d4b06a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-6">
            <Link to="/industries" className="hover:text-white transition-colors">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4b06a]" />
            <span className="text-[#f3dca6]">Medical Devices</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3dca6]">
                  International &amp; Domestic Reach
                </span>
              </div>
              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-tight text-white"
              >
                Medical Device Regulatory &amp; Quality Support
              </h1>
              <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-blue-100/90 max-w-2xl">
                Navigate complex global regulations and accelerate compliant market access. Bringing a medical device to market requires a coordinated approach across regulatory strategy, ISO 13485 / QMSR quality systems, technical documentation, testing evidence, and post-market vigilance.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  Discuss Your Medical Device Project <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#support-services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
                >
                  View Capabilities <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/40 bg-white shadow-2xl">
                <img
                  width={1024}
                  height={1024}
                  src={imgHero}
                  alt="Medical Device Regulatory Affairs and Quality Consulting"
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. Strategic Overview + Why Partner */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Lifecycle Compliance
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Integrated Regulatory, Quality &amp; Engineering Advisory
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#16263d]">
              NKB Regovanta supports medical device manufacturers, importers, startups, and multinational healthcare companies from early concept classification through market authorization and ongoing lifecycle stewardship.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#16263d]">
              Whether you are entering India under CDSCO Medical Devices Rules 2017, preparing a US FDA 510(k) or De Novo eSTAR filing, remediating technical documentation under EU MDR 2017/745, or transitioning your QMS to FDA QMSR and MDSAP readiness, our consultants align every technical file, risk mitigation, and test report into one defensible evidence chain.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: "Risk Classes", value: "Class A-D & I-III" },
                { label: "QMS Alignment", value: "ISO 13485 / QMSR" },
                { label: "Global Reach", value: "10+ Core Authorities" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-4"
                >
                  <div className="font-display text-base sm:text-lg font-extrabold text-[#0e2448]">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-[#4f617a] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white overflow-hidden shadow-xl">
              <img
                src={imgQms}
                alt="Medical device QMS audit and technical documentation review"
                className="w-full h-44 object-cover object-center"
              />
              <div className="p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                  <Award className="h-4 w-4 text-[#d4b06a]" /> Why Partner With Us
                </div>
                <ul className="space-y-2.5 text-sm text-blue-100/95">
                  {[
                    "Coordinated CDSCO, US FDA, EU MDR, UKCA & global filings",
                    "Traceable DHF, DMF/PMF, GSPR, risk & CER documentation",
                    "Risk-based testing strategy with accredited lab coordination",
                    "Dedicated project ownership from gap review to post-market",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d4b06a] mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 3. How We Support You (12 Enriched Services) */}
      <section id="support-services" className="py-14 lg:py-18 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Consulting Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              How We Support You
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Twelve core medical device regulatory, quality, and documentation disciplines designed to shorten remediation cycles and protect market readiness.
            </p>
          </CosmeticReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.title}
                to={s.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#c2d2e6] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#0b7261] shrink-0 mt-0.5" />
                    <h3 className="font-display text-base font-extrabold text-[#0e2448] group-hover:text-[#0b3a96] transition-colors">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-8 text-sm leading-relaxed text-[#16263d]">{s.desc}</p>
                </div>
                <div className="mt-4 pl-8 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Device Categories Supported */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Product Scope
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Medical Device Categories We Cover
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Practical experience spanning low-risk consumables through Class III/D implants, connected software platforms, and drug-device combination systems.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {deviceCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">{cat.title}</h3>
                  <p className="text-sm leading-relaxed text-[#16263d]">{cat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Global Standards & QMS Matrix */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <CosmeticReveal direction="up">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Technical Benchmarks
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Key International Standards &amp; Quality Frameworks
            </h2>
          </CosmeticReveal>

          <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#0e2448] text-white">
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider w-1/4">
                    Compliance Domain
                  </th>
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider w-1/4">
                    Core Standard / Rule
                  </th>
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider w-1/2">
                    Regulatory Purpose &amp; Dossier Role
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6edf6]">
                {standardsMatrix.map((row, idx) => (
                  <tr key={row.domain} className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}>
                    <td className="px-6 py-4 text-sm font-extrabold text-[#0e2448] align-top">
                      {row.domain}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#0b3a96] align-top">
                      {row.standard}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#16263d] leading-relaxed align-top">
                      {row.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Balanced 10-Market Grid */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal direction="up" className="max-w-3xl mb-10">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Markets We Support
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Global Medical Device Regulatory Authorities
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Dedicated pathways and sub-service guides across ten major healthcare authorities.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {markets.map((m) => (
              <Link
                key={m.name}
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
                    className="w-8 h-5.5 object-cover rounded-[3px] shadow-2xs border border-black/10 shrink-0"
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

      {/* 7. Interactive 6-Stage Approach Flowchart */}
      <InteractiveComplianceFlowchart
        eyebrow="Our Approach"
        heading="Six-Stage Medical Device Regulatory Roadmap"
        subheading="We first understand your device, intended use, classification, and target markets - then establish a practical roadmap covering documentation, evidence, quality systems, and submissions."
        stages={approachStages}
      />

      {/* 8. FAQs */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-t border-[#d6e0ee]">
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

      {/* 9. Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white border-t border-[#d4b06a]/30 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              Ready to accelerate your medical device market access?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Let NKB Regovanta guide your regulatory strategy, technical files, QMS readiness, and global submissions.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d4b06a] text-[#07162e] font-extrabold px-8 py-4 text-sm transition-colors hover:bg-[#e7c985] shadow-lg shrink-0 whitespace-nowrap"
          >
            Discuss Your Medical Device Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
