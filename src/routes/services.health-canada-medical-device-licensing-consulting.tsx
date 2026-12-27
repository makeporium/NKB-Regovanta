import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileCheck2,
  FileText,
  FlaskConical,
  Globe2,
  Languages,
  Layers,
  Microscope,
  Monitor,
  Network,
  RefreshCw,
  Scale,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Users,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import canadaHero3dImg from "@/assets/canada-hero-clean.optimized.webp";
import canadaMapShieldImg from "@/assets/canada-map-shield.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";
import canadaMdsapLogoImg from "@/assets/canada-mdsap-logo.optimized.webp";

export const Route = createFileRoute(
  "/services/health-canada-medical-device-licensing-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "Health Canada MDL & MDEL Medical Device Licensing | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Health Canada medical device consulting under SOR/98-282: MDL & MDEL applications, MDSAP Canada certification, IVD licensing, bilingual EN/FR labeling, and post-market compliance.",
      },
      {
        property: "og:title",
        content: "Health Canada MDL & MDEL Medical Device Licensing | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Health Canada medical device consulting under SOR/98-282: MDL & MDEL applications, MDSAP Canada certification, IVD licensing, bilingual EN/FR labeling, and post-market compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/health-canada-medical-device-licensing-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Health Canada MDL & MDEL Medical Device Licensing | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Health Canada medical device consulting under SOR/98-282: MDL & MDEL applications, MDSAP Canada certification, IVD licensing, bilingual EN/FR labeling, and post-market compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/health-canada-medical-device-licensing-consulting",
      },
    ],
  }),
  component: HealthCanadaPage,
});

const canadaServices = [
  {
    icon: Scale,
    num: "01",
    title: "Regulatory Strategy & Product Classification",
    bullets: [
      "Classify your device under MDR SOR/98-282",
      "Define licensing pathway (MDL, MDEL, IVD)",
      "Identify applicable standards & labelling requirements",
    ],
    to: "/services/canada/health-canada-medical-device-and-ivd-classification",
  },
  {
    icon: FileCheck2,
    num: "02",
    title: "MDL & MDEL Registration",
    bullets: [
      "MDL (Medical Device Licence) applications",
      "MDEL (Medical Device Establishment Licence)",
      "Evidence summary, forms & cover letters",
    ],
    to: "/services/canada/health-canada-medical-device-licence-mdl-application",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "MDSAP Canada Certification",
    bullets: [
      "Gap assessment to MDSAP (SOR/98-282 & ISO 13485)",
      "Audit readiness & CAPA support",
      "Coordination with MDSAP CABs",
    ],
    to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
  },
  {
    icon: FileText,
    num: "04",
    title: "Technical Documentation Review",
    bullets: [
      "Review of Essential Principles compliance",
      "Risk management (ISO 14971)",
      "V&V, clinical/performance evidence, labelling",
    ],
    to: "/services/canada/health-canada-technical-documentation-and-evidence-strategy",
  },
  {
    icon: FlaskConical,
    num: "05",
    title: "Testing Strategy & Lab Coordination",
    bullets: [
      "Test plan development",
      "Lab selection & coordination",
      "Protocol review & worst-case justification",
    ],
    to: "/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
  },
  {
    icon: Languages,
    num: "06",
    title: "Labelling & Bilingual Requirements",
    bullets: [
      "English & French labelling review",
      "Symbols, UDI, IFU & packaging compliance",
      "Label change filing support",
    ],
    to: "/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
  },
  {
    icon: Microscope,
    num: "07",
    title: "IVD Registration & Performance",
    bullets: [
      "Risk-based IVD classification (Class I - IV)",
      "Analytical & clinical performance evidence",
      "Assay validation & Canadian IVD labelling",
    ],
    to: "/services/canada/health-canada-ivd-registration-and-performance-strategy",
  },
  {
    icon: Monitor,
    num: "08",
    title: "SaMD & Cybersecurity Compliance",
    bullets: [
      "Software lifecycle documentation (IEC 62304)",
      "Cybersecurity & pre-market risk assessment",
      "AI/ML-enabled medical device strategy",
    ],
    to: "/services/canada/health-canada-samd-and-cybersecurity-compliance",
  },
  {
    icon: Building2,
    num: "09",
    title: "MDEL Establishment & Importer Support",
    bullets: [
      "New MDEL filings for Class I & importers",
      "Distributor & supply-chain SOP compliance",
      "Recall & complaint procedure setup",
    ],
    to: "/services/canada/health-canada-medical-device-establishment-licence-mdel",
  },
  {
    icon: RefreshCw,
    num: "10",
    title: "MDL Amendments & Significant Changes",
    bullets: [
      "Impact review of design, site & material changes",
      "Significant change vs fax-back filings",
      "Maintaining active licence accuracy",
    ],
    to: "/services/canada/health-canada-mdl-amendments-and-significant-changes",
  },
  {
    icon: ClipboardCheck,
    num: "11",
    title: "Annual Licence Renewals",
    bullets: [
      "Annual MDL renewal confirmations",
      "MDEL annual licence review (ALR)",
      "Avoiding lapses or administrative suspension",
    ],
    to: "/services/canada/health-canada-mdl-and-mdel-annual-renewals",
  },
  {
    icon: ShieldAlert,
    num: "12",
    title: "Post-Market Surveillance & Inspections",
    bullets: [
      "Mandatory problem reporting (MPR)",
      "Foreign risk notifications & recalls",
      "Health Canada inspection readiness & defense",
    ],
    to: "/services/canada/health-canada-post-market-surveillance-and-mpr",
  },
];

const canadaWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Strategy & Classification",
    shortDesc: "SOR/98-282 Class I - IV",
    owner: "NKB Canada Strategy Team",
    typicalTiming: "",
    detail:
      "Determine device or IVD risk classification under Canada's Medical Devices Regulations (SOR/98-282) and confirm whether an MDL, MDEL, or both are required before shipment.",
    deliverables: [
      "Device classification & pathway memo",
      "MDL vs MDEL applicability check",
      "Applicable standards roadmap",
    ],
    learnMoreTo: "/services/canada/health-canada-medical-device-and-ivd-classification",
    learnMoreLabel: "Learn more about Classification",
  },
  {
    step: "02",
    title: "Data & Documentation Preparation",
    shortDesc: "Evidence, ISO 14971 & labels",
    owner: "Technical Documentation Team",
    typicalTiming: "",
    detail:
      "Compile Essential Principles conformity, ISO 14971 risk management, V&V and clinical/performance summaries, MDSAP certification, and English/French bilingual labelling.",
    deliverables: [
      "Complete technical dossier / IMDRF ToC",
      "Bilingual EN/FR label & IFU review",
      "MDSAP QMS readiness confirmation",
    ],
    learnMoreTo: "/services/canada/health-canada-technical-documentation-and-evidence-strategy",
    learnMoreLabel: "Learn more about Documentation",
  },
  {
    step: "03",
    title: "MDL / MDEL Submission",
    shortDesc: "Forms, fees & cover letters",
    owner: "Health Canada Submission Lead",
    typicalTiming: "",
    detail:
      "Assemble and submit complete Medical Device Licence (MDL) or Establishment Licence (MDEL) applications with accurate forms, evidence summaries, and supporting attestations.",
    deliverables: [
      "Official application forms & cover letter",
      "Supporting MDSAP certificate package",
      "Health Canada filing acknowledgment",
    ],
    learnMoreTo: "/services/canada/health-canada-medical-device-licence-mdl-application",
    learnMoreLabel: "Learn more about MDL Applications",
  },
  {
    step: "04",
    title: "Health Canada Review",
    shortDesc: "Screening & AI clarifications",
    owner: "Regulatory Liaison Team",
    typicalTiming: "",
    detail:
      "Track administrative screening and technical review status, respond rapidly to Additional Information (AI) requests, and coordinate directly with Health Canada reviewers.",
    deliverables: [
      "Structured AI / deficiency responses",
      "Direct Health Canada liaison log",
      "Supplemental evidence coordination",
    ],
    learnMoreTo: "/services/canada/health-canada-regulatory-liaison-support",
    learnMoreLabel: "Learn more about Liaison Support",
  },
  {
    step: "05",
    title: "Licence Issuance & Maintenance",
    shortDesc: "MHPD listing & renewals",
    owner: "Lifecycle Management Team",
    typicalTiming: "",
    detail:
      "Confirm active publication in the Marketed Health Products Database (MHPD), execute annual MDL renewals and MDEL Annual Licence Reviews (ALR), and assess device changes.",
    deliverables: [
      "Active MHPD licence verification",
      "Annual renewal compliance calendar",
      "Significant change filing assessments",
    ],
    learnMoreTo: "/services/canada/health-canada-mdl-and-mdel-annual-renewals",
    learnMoreLabel: "Learn more about Renewals",
  },
  {
    step: "06",
    title: "Post-Market Compliance",
    shortDesc: "MPR, recalls & audits",
    owner: "Post-Market Compliance Team",
    typicalTiming: "",
    detail:
      "Maintain Mandatory Problem Reporting (MPR), complaint tracking, foreign risk notifications, recall readiness, and ongoing Health Canada inspection preparedness.",
    deliverables: [
      "MPR & vigilance escalation SOPs",
      "Recall & complaint handling records",
      "Mock audit & inspection defense",
    ],
    learnMoreTo: "/services/canada/health-canada-inspection-readiness-and-defense",
    learnMoreLabel: "Learn more about Inspection Readiness",
  },
];

const whyChoosePoints = [
  "Regulatory & quality experts with deep Health Canada experience",
  "Proven track record for MDL, MDEL & MDSAP Canada",
  "Strong relationships with accredited test labs & MDSAP CABs",
  "Integrated approach - regulatory, quality, testing & compliance",
  "Coordinated Canadian market support with global regulatory perspective",
  "Practical, risk-based & business-focused solutions",
];

const homeStats = [
  { icon: CalendarDays, value: "2018", label: "Experience Since", sub: "Regulatory & Quality\nExperience" },
  { icon: CheckCircle, value: "550+", label: "Completed", sub: "Regulatory & Quality\nProjects" },
  { icon: Users, value: "31+", label: "Supported", sub: "Global\nClients" },
  { icon: Globe2, value: "15+", label: "Supported", sub: "International\nCountries" },
  { icon: Layers, value: "4", label: "Focus Areas", sub: "Core\nIndustries" },
  { icon: Network, value: "Global", label: "India Based", sub: "Connected Network\nof Experts" },
];

function HealthCanadaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Health Canada Medical Device Licensing (MDL, MDEL & MDSAP)",
              url: "https://www.nkbregovanta.com/services/health-canada-medical-device-licensing-consulting",
              description:
                "Health Canada medical device consulting under SOR/98-282 covering MDL, MDEL, MDSAP Canada, IVD licensing, bilingual EN/FR labelling, and post-market compliance.",
              provider: {
                "@type": "ProfessionalService",
                name: "NKB Regovanta Solutions Pvt. Ltd.",
                url: "https://www.nkbregovanta.com",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                { "@type": "ListItem", position: 2, name: "Services", item: "https://www.nkbregovanta.com/services" },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Health Canada",
                  item: "https://www.nkbregovanta.com/services/health-canada-medical-device-licensing-consulting",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. DISTINCT CANADA LIGHT EDITORIAL FLIPPED SPLIT HERO (Image LEFT, Content RIGHT) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fafbfc] via-[#f1f4f9] to-[#e7edf6] border-b border-[#cbd6e6]">
        <div className="pointer-events-none absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#9e1b32] via-[#d4b06a] to-[#0e2448]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#9e1b32]/8 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -top-3 -left-3 h-full w-full rounded-2xl border-2 border-[#9e1b32]/25 bg-[#9e1b32]/5" />
                <div className="relative overflow-hidden rounded-2xl border border-[#cbd6e6] bg-white shadow-2xl">
                  <img
                    src={canadaHero3dImg}
                    alt="Health Canada Medical Device Licensing, MDL, MDEL and MDSAP Compliance"
                    className="w-full h-[300px] sm:h-[370px] lg:h-[420px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-6 border-l-4 border-[#9e1b32] pl-6 sm:pl-8">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9e1b32]">
                  Canada · Health Canada &amp; SOR/98-282
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.05rem] leading-[1.06] tracking-tight text-[#07162e]"
              >
                Health Canada Medical Device Licensing &amp; MDSAP Consulting
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#1e3556] max-w-2xl">
                End-to-end Canadian market access under the Medical Devices Regulations (SOR/98-282) - covering product classification, MDL &amp; MDEL licensing, MDSAP Canada certification, bilingual EN/FR labelling, testing coordination, and ongoing post-market compliance.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#9e1b32] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4 text-[#d4b06a]" /> Speak to Our Canada Experts
                </Link>
                <a
                  href="#scope"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0e2448] transition-all hover:border-[#9e1b32] hover:text-[#9e1b32] hover:-translate-y-0.5"
                >
                  Explore Pathways <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. HIGH-IMPACT CANADA CAPABILITY BAND (Zero Timelines) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#091529] via-[#13294d] to-[#091529] text-white border-y border-[#c29b57]/40 py-8 sm:py-10">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: "Class I-IV", label: "All Risk Classes", sub: "Medical Devices & IVDs" },
              { value: "MDL & MDEL", label: "Dual Licences", sub: "Device & Establishment" },
              { value: "MDSAP", label: "Single Audit", sub: "ISO 13485 Aligned QMS" },
              { value: "SOR/98-282", label: "Governing Law", sub: "Food & Drugs Act" },
            ].map((item) => (
              <div
                key={item.value}
                className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-white/[0.08] px-5 py-6 text-center backdrop-blur-xs shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e7c985] hover:bg-white/[0.14]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden">
                  <div className="cosmetic-beam-track h-full w-full bg-[#d4b06a]/65" />
                </div>
                <p className="font-display whitespace-nowrap text-2xl sm:text-3xl xl:text-[2rem] font-black tracking-tight leading-none text-[#f3dca6] group-hover:scale-105 transition-transform duration-300">
                  {item.value}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-blue-100/80">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialStatsBand
        heading="Experience Matters. Why Companies Trust NKB Regovanta."
        variant="tinted"
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "15", label: "Dedicated Health Canada & MDSAP Service Pages" },
          { valueMain: "I", valueAccent: "-IV", label: "MDL, MDEL & Bilingual EN/FR Coverage" },
        ]}
      />

      {/* 3. SCOPE & APPLICABILITY (Plain-English 2x2 Introduction) */}
      <section id="scope" className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Scope &amp; Applicability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Understanding Health Canada MDL, MDEL &amp; MDSAP
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Before preparing submissions or audits, here is how Canada&apos;s Medical Devices Regulations (SOR/98-282) work, who needs which licence, and which device classes are covered.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-8 flex flex-col justify-between shadow-md">
                <div className="space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                    Canadian Regulatory Framework
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    What Is MDEL vs MDL Licensing?
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                    Under Canada&apos;s <strong>Medical Devices Regulations (SOR/98-282)</strong>, manufacturers of <strong>Class II, III, and IV</strong> devices must hold a <strong>Medical Device Licence (MDL)</strong>. Importers, distributors, and most <strong>Class I</strong> manufacturers selling directly in Canada must hold a <strong>Medical Device Establishment Licence (MDEL)</strong>.
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    to="/services/canada/health-canada-medical-device-licence-mdl-application"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                  >
                    Learn more about MDL Licensing <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 sm:p-8 space-y-4 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
                  Mandatory Quality Requirement
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Who Needs MDSAP Certification?
                </h3>
                <p className="text-sm sm:text-base text-[#16263d]">You need an MDSAP certificate if you:</p>
                <ul className="space-y-3 pt-1">
                  {[
                    "Manufacture Class II, III, or IV medical devices or IVDs for Canada",
                    "Are applying for a new Health Canada Medical Device Licence (MDL)",
                    "Need to maintain existing MDL approvals through annual QMS audits",
                    "Want one ISO 13485 audit accepted across Canada, US, Australia, Brazil & Japan",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-[#1b3152]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-white p-7 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                    Our Clients
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                    Who We Work With
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Shield, label: "Medical Device Manufacturers" },
                    { icon: FlaskConical, label: "IVD Manufacturers" },
                    { icon: Globe2, label: "Importers & Distributors" },
                    { icon: Users, label: "Startups & Emerging Brands" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center gap-3 rounded-xl border border-[#dce4f0] bg-[#f8fafd] p-4"
                    >
                      <div className="h-10 w-10 rounded-lg bg-[#0e2448] text-[#d4b06a] flex items-center justify-center shrink-0">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-extrabold text-[#0e2448] leading-snug">
                        {c.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                      Full Risk Spectrum (SOR/98-282)
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                      Devices Classes in Canada
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { cls: "Class I", note: "Low risk" },
                      { cls: "Class II", note: "Moderate risk" },
                      { cls: "Class III", note: "High risk" },
                      { cls: "Class IV", note: "Highest risk" },
                    ].map((item) => (
                      <div
                        key={item.cls}
                        className="rounded-xl border border-[#b7cae2] bg-[#eef4fc] px-4 py-3"
                      >
                        <p className="text-base font-extrabold text-[#0e2448]">{item.cls}</p>
                        <p className="text-xs font-semibold text-[#16263d] mt-0.5">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-[#e5ebf3] text-xs sm:text-sm font-semibold text-[#16263d]">
                  Including IVDs, Bilingual (EN/FR) Labelling &amp; Software as a Medical Device (SaMD)
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE NKB REGOVANTA FOR CANADA? */}
      <section className="py-14 lg:py-16 bg-[#fffbf2] border-b border-[#ebd9b2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
              Senior Canadian Advisory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448]">
              Why Choose NKB Regovanta for Canada?
            </h2>
            <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
              Practical, integrated support connecting Health Canada licensing, MDSAP quality systems, accredited testing, and bilingual labelling.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#081a36] transition-colors"
              >
                Request Canada Assessment <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
              </Link>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyChoosePoints.map((pt) => (
              <div
                key={pt}
                className="flex items-start gap-3 rounded-xl border border-[#e5d8bc] bg-white p-4 text-sm font-medium text-[#1b3152] shadow-2xs"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </CosmeticReveal>
        </div>
      </section>

      {/* 4. OUR HEALTH CANADA REGULATORY SERVICES (12 Elevated Cards Grid) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Comprehensive Canada Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Our Health Canada Regulatory Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d]">
              Click any service below to explore full documentation requirements, regulatory pathways, and compliance support.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {canadaServices.map((svc) => (
              <Link
                key={svc.num}
                to={svc.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#b7cae2] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center transition-colors group-hover:bg-[#d4b06a] group-hover:text-[#07162e]">
                      <svc.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#a67c2e]">
                      {svc.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448] leading-snug">
                    {svc.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c29b57] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-5 pt-3 border-t border-[#d6e0ee] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96]">
                  Learn more{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 6-STAGE CANADA PROCESS */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Step-by-Step Roadmap"
            heading="Our End-to-End Canada Regulatory Process"
            subheading="Click any stage to inspect responsibilities, deliverables, and direct links to dedicated Health Canada guides."
            stages={canadaWorkflowStages}
          />
        </div>
      </section>

      {/* 6. LICENSING PATHWAYS + MDSAP SPOTLIGHT */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Licensing Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Health Canada Licensing Pathways
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 space-y-4 shadow-md flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#d4b06a] text-[#07162e] flex items-center justify-center">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold">
                    Medical Devices (MDL)
                  </h3>
                  <p className="text-sm text-blue-100/90 leading-relaxed">
                    Required for Class II, III &amp; IV devices sold, leased, advertised, or imported into Canada. Issued directly to the device (brand/model).
                  </p>
                </div>
                <Link
                  to="/services/canada/health-canada-medical-device-licence-mdl-application"
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#f3dca6] hover:underline pt-2"
                >
                  Explore MDL <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="up">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                    Establishment Licence (MDEL)
                  </h3>
                  <p className="text-sm text-[#16263d] leading-relaxed">
                    Required for Class I manufacturers, sterilizers, packagers, importers, and exporters. Demonstrates compliance with Quality Management System requirements.
                  </p>
                </div>
                <Link
                  to="/services/canada/health-canada-medical-device-establishment-licence-mdel"
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0b3a96] hover:underline pt-2"
                >
                  Explore MDEL <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border border-[#b7cae2] bg-[#f8fafd] p-7 space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                    <Microscope className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                    In Vitro Diagnostics (IVD)
                  </h3>
                  <p className="text-sm text-[#16263d] leading-relaxed">
                    IVD licensing pathway based on risk classification, covering assay validation, analytical/clinical performance evidence, and Canadian labelling.
                  </p>
                </div>
                <Link
                  to="/services/canada/health-canada-ivd-registration-and-performance-strategy"
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0b3a96] hover:underline pt-2"
                >
                  Explore IVD Strategy <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>
          </div>

          {/* MDSAP Single Audit Spotlight */}
          <CosmeticReveal direction="up">
            <div className="rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13386f] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                  Medical Device Single Audit Program
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  MDSAP - Single Audit Program
                </h3>
                <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                  Canada is a participating country in MDSAP. A single MDSAP audit can satisfy the QMS requirements for Canada alongside other MDSAP member jurisdictions (USA, Australia, Brazil, and Japan).
                </p>
                <div className="pt-2">
                  <Link
                    to="/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors"
                  >
                    Explore MDSAP Canada Readiness <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-wrap items-center justify-center gap-4">
                <div className="rounded-xl bg-white p-4 shadow-md">
                  <img
                    src={canadaMdsapLogoImg}
                    alt="MDSAP Certification - Health Canada Compliance"
                    className="h-24 w-auto object-contain"
                  />
                </div>
                <div className="rounded-xl bg-white p-3 shadow-md">
                  <img
                    src={canadaMapShieldImg}
                    alt="Canada Map with Maple Leaf Shield"
                    className="h-28 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          quote:
            "I worked with NKB Regovanta in connection with regulatory consultancy support for medical device projects. The team was approachable and willing to work through the details with the project team. Their inputs were useful in understanding the regulatory aspects and planning the next steps.",
          author: "Parag Giri",
          role: "Senior Project Manager",
          company: "Wipro",
          tag: "Medical Device Strategy",
        }}
      />

      {/* 7. REGULATIONS, STANDARDS, VIGILANCE & MHPD */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <CosmeticReveal direction="left">
            <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">Regulations</h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Medical Devices Regulations (SOR/98-282)</li>
                <li>• Food and Drugs Act</li>
                <li>• Health Canada Guidance &amp; Policies</li>
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="up">
            <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">Standards</h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• ISO 13485, ISO 14971</li>
                <li>• IEC 62304, IEC 62366-1</li>
                <li>• Risk-based recognized standards</li>
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="up">
            <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                <Tag className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Post-Market Reporting
              </h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Serious adverse reaction &amp; death alerts</li>
                <li>• Device malfunction &amp; complaint logs</li>
                <li>• Foreign risk notifications &amp; recalls</li>
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Marketed Health Products Database (MHPD)
              </h3>
              <p className="text-sm text-[#16263d] leading-relaxed">
                All active MDL, MDEL &amp; licensed medical devices are publicly searchable in Health Canada&apos;s official MHPD registry.
              </p>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 9. STATS BAR */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-b border-[#c29b57]/30">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {homeStats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-center text-center rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
              >
                <stat.icon className="h-7 w-7 stroke-[1.75] text-[#d4b06a] mb-3" />
                <p className="font-display text-3xl sm:text-[34px] font-black tracking-tight leading-none text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#e7c985] font-bold mb-1">
                  {stat.label}
                </p>
                <p className="text-[11.5px] text-blue-100/85 leading-snug whitespace-pre-line">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to License Your Medical Device in Canada?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Connect with our regulatory consultants for MDL, MDEL, MDSAP Canada, bilingual labelling, and post-market compliance support.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors shrink-0 shadow-md"
          >
            Schedule Canada Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
