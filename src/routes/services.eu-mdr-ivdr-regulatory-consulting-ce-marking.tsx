import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Database,
  FileCheck2,
  FileText,
  FlaskConical,
  Globe2,
  Languages,
  Layers,
  MessageSquare,
  Network,
  Scale,
  Send,
  Shield,
  ShieldCheck,
  Tag,
  UserCheck,
  Users,
} from "lucide-react";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";
import euMdrDeviceImg from "@/assets/eu-mdr-device.optimized.webp";
import euIvdrDeviceImg from "@/assets/eu-ivdr-device.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "EU MDR & IVDR Regulatory Consulting & CE Marking | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "End-to-end EU MDR (2017/745) and IVDR (2017/746) consulting: CE marking, Notified Body conformity assessment, Technical Files, EUDAMED, UDI, and EU Authorized Representative support.",
      },
      {
        property: "og:title",
        content: "EU MDR & IVDR Regulatory Consulting & CE Marking | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "End-to-end EU MDR (2017/745) and IVDR (2017/746) consulting: CE marking, Notified Body conformity assessment, Technical Files, EUDAMED, UDI, and EU Authorized Representative support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EU MDR & IVDR Regulatory Consulting & CE Marking | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "End-to-end EU MDR (2017/745) and IVDR (2017/746) consulting: CE marking, Notified Body conformity assessment, Technical Files, EUDAMED, UDI, and EU Authorized Representative support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
      },
    ],
  }),
  component: EUMdrIvdrHubPage,
});

const euQuickParams = [
  {
    icon: Scale,
    label: "Governing Regulations",
    value: "EU MDR (2017/745) & EU IVDR (2017/746)",
  },
  {
    icon: Globe2,
    label: "Market Coverage",
    value: "27 EU Member States + 3 EEA Countries & Turkey",
  },
  {
    icon: BadgeCheck,
    label: "Market Access Mark",
    value: "Mandatory CE Marking before commercialisation",
  },
  {
    icon: UserCheck,
    label: "Local Representative",
    value: "EU Authorized Representative (EAR / EC REP) for non-EU firms",
  },
  {
    icon: Database,
    label: "Registration Database",
    value: "EUDAMED (phased mandatory module rollout)",
  },
  {
    icon: ShieldCheck,
    label: "QMS Standard",
    value: "ISO 13485 aligned with MDR/IVDR & Notified Body expectations",
  },
  {
    icon: Tag,
    label: "Identification & Traceability",
    value: "EU UDI system (Basic UDI-DI & UDI-PI) + Labeling compliance",
  },
  {
    icon: Languages,
    label: "Language Requirements",
    value: "Multilingual national IFU & labeling across member states",
  },
  {
    icon: FileCheck2,
    label: "Conformity Route",
    value: "Notified Body assessment or Self-Declaration (Class I / A)",
  },
];

const euLandscapePoints = [
  "CE marking is mandatory for all medical devices and IVDs prior to placing them on the EU Union market.",
  "EUDAMED device and economic operator registration is rolling out in phases, with several modules already active for use.",
  "Appointment of a European Authorized Representative (EAR) is obligatory for any manufacturer located outside the EU, EEA, or Turkey.",
  "Stricter MDR and IVDR classification rules require robust technical documentation, clinical or performance evidence, and continuous lifecycle monitoring.",
];

const euWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Classification & Route",
    shortDesc: "MDR Class I-III / IVDR A-D",
    owner: "NKB EU Strategy Team",
    typicalTiming: "Week 1 - 2",
    detail:
      "Confirm product qualification, Annex VIII MDR or IVDR risk classification, legacy MDD/IVDD transition eligibility, and the optimal conformity assessment route.",
    deliverables: [
      "Device qualification & risk-class memo",
      "MDR / IVDR transition gap analysis",
      "Conformity assessment roadmap",
    ],
    learnMoreTo: "/services/eu/eu-mdr-and-ivdr-qualification-and-classification",
    learnMoreLabel: "Learn more about EU Classification",
  },
  {
    step: "02",
    title: "Technical File & GSPR",
    shortDesc: "Annex II & III dossier build",
    owner: "Technical Documentation Team",
    typicalTiming: "4 - 8 Weeks",
    detail:
      "Compile audit-ready Technical Files or Design Dossiers addressing Annex I GSPR, ISO 14971 risk management, device description, verification, and manufacturing controls.",
    deliverables: [
      "GSPR compliance checklist",
      "Annex II/III Technical Documentation",
      "Risk management & usability files",
    ],
    learnMoreTo: "/services/eu/technical-documentation",
    learnMoreLabel: "Learn more about Technical Files",
  },
  {
    step: "03",
    title: "CER / PER & Evidence",
    shortDesc: "Clinical & performance data",
    owner: "Clinical & Scientific Team",
    typicalTiming: "4 - 10 Weeks",
    detail:
      "Draft Clinical Evaluation Reports (CER) for MDR or Performance Evaluation Reports (PER), scientific validity, analytical, and clinical performance reports for IVDR.",
    deliverables: [
      "CEP / CER or PEP / PER dossiers",
      "PMCF / PMPF evaluation plans",
      "Biological evaluation & testing alignment",
    ],
    learnMoreTo: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
    learnMoreLabel: "Learn more about CER Strategy",
  },
  {
    step: "04",
    title: "QMS, PRRC & EAR",
    shortDesc: "ISO 13485 & EC REP setup",
    owner: "QMS & Representation Lead",
    typicalTiming: "2 - 6 Weeks",
    detail:
      "Integrate ISO 13485 quality procedures with MDR/IVDR mandates, establish PRRC responsibilities, and coordinate EU Authorized Representative (EAR) onboarding.",
    deliverables: [
      "MDR/IVDR-aligned QMS gap closure",
      "PRRC mandate & SOP framework",
      "EU Authorized Representative agreement",
    ],
    learnMoreTo: "/services/eu/european-authorized-representative-ec-rep-ear-services",
    learnMoreLabel: "Learn more about EAR Services",
  },
  {
    step: "05",
    title: "Notified Body Review",
    shortDesc: "Submissions & query replies",
    owner: "Regulatory Liaison Team",
    typicalTiming: "3 - 9 Months",
    detail:
      "Coordinate Notified Body selection, dossier submission, structured deficiency responses, and interactive review follow-ups to reach timely CE certification.",
    deliverables: [
      "Notified Body application package",
      "Round-by-round query response matrix",
      "CE certificate & DoC readiness check",
    ],
    learnMoreTo: "/services/eu/eu-notified-body-technical-review-and-deficiency-response",
    learnMoreLabel: "Learn more about Notified Body Review",
  },
  {
    step: "06",
    title: "Labeling & EUDAMED",
    shortDesc: "Multilingual IFU & UDI",
    owner: "Labeling & UDI Team",
    typicalTiming: "2 - 4 Weeks",
    detail:
      "Verify packaging artwork, ISO 15223-1 symbols, multilingual EU translations, Basic UDI-DI assignments, and actor/device registrations inside EUDAMED.",
    deliverables: [
      "Multilingual label & IFU verification",
      "EUDAMED Actor & Device registration",
      "UDI hierarchy & traceability records",
    ],
    learnMoreTo: "/services/eu/eudamed-udi-and-economic-operator-compliance",
    learnMoreLabel: "Learn more about EUDAMED & UDI",
  },
  {
    step: "07",
    title: "PMS, PSUR & Vigilance",
    shortDesc: "Continuous CE retention",
    owner: "Post-Market Compliance Team",
    typicalTiming: "Continuous",
    detail:
      "Operate Post-Market Surveillance plans (PMSP), PMSR/PSUR periodic updates, PMCF/PMPF follow-ups, vigilance reporting, FSCA/FSN coordination, and CAPA tracking.",
    deliverables: [
      "PMSP, PMSR & PSUR periodic reports",
      "Vigilance, FSCA & FSN workflows",
      "Lifecycle change-impact assessments",
    ],
    learnMoreTo: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support",
    learnMoreLabel: "Learn more about EU PMS",
  },
];

const keyOfferings = [
  {
    icon: Layers,
    title: "Regulatory Strategy & MDR/IVDR Transition",
    desc: "End-to-end regulatory roadmaps tailored for EU MDR and EU IVDR, enabling smooth migration from legacy MDD/IVDD directives to current European rules.",
    to: "/services/eu/mdr-ivdr-transition",
  },
  {
    icon: FileText,
    title: "Technical Documentation & Conformity Assessment",
    desc: "Development, review, and submission of Technical Files / Design Dossiers, Notified Body engagement, safety/performance testing coordination, and CE pathways.",
    to: "/services/eu/technical-documentation",
  },
  {
    icon: FlaskConical,
    title: "Clinical & Performance Evaluation",
    desc: "Expert preparation of CERs, PERs, PMCF/PMPF plans, PSURs, scientific validity (SVR), clinical performance (CPR), risk files, and biological evaluation.",
    to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
  },
  {
    icon: Database,
    title: "UDI & EUDAMED Registration Support",
    desc: "Compliant Unique Device Identification (UDI) structure, actor registration, and ongoing device registration lifecycle management in EUDAMED.",
    to: "/services/eu/eudamed-udi-and-economic-operator-compliance",
  },
  {
    icon: UserCheck,
    title: "European Authorized Representative (EAR)",
    desc: "Mandatory EU Authorized Representative (EC REP) coordination and local compliance support across EU member states for non-EU manufacturers.",
    to: "/services/eu/european-authorized-representative-ec-rep-ear-services",
  },
  {
    icon: Shield,
    title: "Post-Market Surveillance (PMS)",
    desc: "Establish and maintain PMSP, PMSR, PSUR, PMCF/PMPF, vigilance reporting, FSCAs, FSNs, and CAPAs for continuous CE-mark retention.",
    to: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support",
  },
  {
    icon: BadgeCheck,
    title: "CE Device Registration",
    desc: "Complete EU CE-marking registration pathway covering conformity assessment, compliant submissions, Notified Body liaison, and approvals across all classes.",
    to: "/services/eu/ce-marking",
  },
  {
    icon: ShieldCheck,
    title: "QMS Support (ISO 13485 & PRRC)",
    desc: "Implementation and maintenance of ISO 13485-compliant Quality Management Systems aligned with EU MDR/IVDR requirements and Notified Body expectations.",
    to: "/services/eu/eu-mdr-and-ivdr-qms-integration-and-prrc",
  },
  {
    icon: Tag,
    title: "Labeling & Multilingual Compliance",
    desc: "Ensure labeling, IFUs, packaging, and symbols satisfy MDR/IVDR rules and multilingual language requirements across all 27 EU member states.",
    to: "/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance",
  },
];

const earServices = [
  {
    num: "01",
    title: "Device Registration with EU Authorities",
    desc: "Coordinated EU Authorized Representative onboarding, competent authority registrations, and mandatory regulatory record maintenance for non-EU manufacturers.",
  },
  {
    num: "02",
    title: "Documentation & Conformity Assurance",
    desc: "Independent verification that your EU Declaration of Conformity (DoC), CE Certificates, and Technical Files stay complete, current, and MDR/IVDR-compliant.",
  },
  {
    num: "03",
    title: "Responding to Competent Authority Queries",
    desc: "Timely, structured handling of clarification requests and technical queries from EU Competent Authorities or Notified Bodies to prevent market delays.",
  },
  {
    num: "04",
    title: "Vigilance & Incident Communication",
    desc: "Primary safety liaison coordinating incident notifications, Field Safety Corrective Actions (FSCA), and vigilance reporting across authorities and providers.",
  },
  {
    num: "05",
    title: "Inspection & Audit Readiness",
    desc: "Structured retention of mandatory documentation, correspondence, labeling, and post-market records so everything is audit-ready upon authority inspection.",
  },
];

const whyPartnerPoints = [
  "End-to-end regulatory expertise spanning pre-market CE strategy through post-market vigilance and lifecycle control.",
  "Hands-on MDR (2017/745) and IVDR (2017/746) remediation and legacy directive transition experience.",
  "Tailored transition roadmaps designed to secure CE marking smoothly and cost-effectively.",
  "Coordinated EU Authorized Representative (EAR) and Notified Body communication governance.",
  "Integrated clinical evaluation (CER), performance evaluation (PER), risk management, and ISO 13485 QMS support.",
  "Transparent project milestones and dedicated senior consultants from gap analysis to market launch.",
];

const faqs = [
  {
    q: "01. What regulations govern medical device registration in the EU?",
    a: "Medical devices and IVDs in the European Union must comply with EU MDR (2017/745) and EU IVDR (2017/746) to obtain CE marking. These regulations establish uniform requirements for safety, performance, clinical evidence, technical documentation, and post-market surveillance.",
  },
  {
    q: "02. How are medical devices and IVDs classified in the EU?",
    a: "Devices are classified by risk and intended use. Under EU MDR, medical devices fall into Class I, IIa, IIb, and III. Under EU IVDR, in vitro diagnostics fall into Class A, B, C, and D. Higher-risk classes require Notified Body conformity assessment, deeper evidence, and longer review windows.",
  },
  {
    q: "03. What documentation is required for CE marking?",
    a: "Manufacturers must compile a Technical File or Design Dossier containing the device description, GSPR checklist, clinical or performance evidence, risk management file, labeling/IFU, PMS/PMCF plans, and ISO 13485 QMS documentation. Higher-risk devices require Notified Body review.",
  },
  {
    q: "04. Are CE-marked devices accepted across all EU countries?",
    a: "Yes. CE marking grants access across all 27 EU member states and generally the EEA region, provided country-specific national language and labeling requirements are satisfied.",
  },
  {
    q: "05. What determines the EU medical device approval process?",
    a: "The review process depends on device class, technical file readiness, conformity assessment route, and Notified Body capacity. Higher-risk Class III or Class D devices require more extensive clinical or performance evidence.",
  },
  {
    q: "06. What are post-market responsibilities after CE marking?",
    a: "Manufacturers must continuously maintain PMS, PMCF/PMPF, vigilance reporting, periodic PSUR submissions, and updated technical documentation to retain CE certification and uninterrupted EU market access.",
  },
  {
    q: "07. Do non-EU manufacturers need local representation?",
    a: "Yes. Manufacturers without a legal presence inside the EU must appoint a European Authorized Representative (EAR / EC REP) to liaise with Competent Authorities, manage vigilance notifications, and maintain compliance records.",
  },
  {
    q: "08. What challenges do manufacturers commonly face in EU registration?",
    a: "Typical delays arise from technical documentation gaps, Notified Body scheduling backlogs, unclear MDR/IVDR transition plans, multilingual labeling complexity, and incomplete clinical or PMS evidence.",
  },
  {
    q: "09. Why choose NKB Regovanta for EU MDR & IVDR compliance?",
    a: "NKB Regovanta provides integrated CE-marking consulting - covering classification, Technical Files, CER/PER authoring, Notified Body coordination, EUDAMED/UDI setup, PMS/PMCF execution, ISO 13485 integration, and EU Authorized Representative coordination under one experienced team.",
  },
];

const homeStats = [
  { icon: CalendarDays, value: "2018", label: "Experience Since", sub: "Regulatory & Quality\nExperience" },
  { icon: CheckCircle, value: "350+", label: "Completed", sub: "Regulatory & Quality\nProjects" },
  { icon: Users, value: "21+", label: "Supported", sub: "Global\nClients" },
  { icon: Globe2, value: "15+", label: "Supported", sub: "International\nCountries" },
  { icon: Layers, value: "4", label: "Focus Areas", sub: "Core\nIndustries" },
  { icon: Network, value: "Global", label: "India Based", sub: "Connected Network\nof Experts" },
];

function EUMdrIvdrHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "EU MDR & IVDR Regulatory Consulting & CE Marking",
              url: "https://www.nkbregovanta.com/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
              description:
                "End-to-end EU MDR (2017/745) and IVDR (2017/746) CE marking, Technical Files, CER/PER, EUDAMED, UDI, and EU Authorized Representative consulting.",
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
                  name: "EU MDR & IVDR CE Marking",
                  item: "https://www.nkbregovanta.com/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. DISTINCT ARCHITECTURAL LIGHT-TO-BLUE EU HERO (No duplicate breadcrumb, no AI-slop pill) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#eef4fc] to-[#dde9f8] border-b border-[#cddaf0]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #cbd9ee 1px, transparent 1px), linear-gradient(to bottom, #cbd9ee 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="inline-block border-b-2 border-[#c29b57] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b3a96]">
                  European Union · MDR (2017/745) &amp; IVDR (2017/746)
                </span>
              </div>

              <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.07] tracking-tight text-[#0e2448]">
                Medical Devices EU Market Access &amp; MDR/IVDR Compliance
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#384d6b] max-w-xl">
                Simplify European Union compliance under MDR (EU 2017/745) and IVDR (EU 2017/746). We guide manufacturers through Notified Body conformity assessment, CE technical documentation, EUDAMED registration, MDD/IVDD transition, multilingual labeling, EU Authorized Representative (EAR) coordination, and continuous post-market surveillance.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#081a36] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4 text-[#d4b06a]" /> Speak to Our EU Experts
                </Link>
                <a
                  href="#offerings"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0e2448] transition-all hover:border-[#c29b57] hover:-translate-y-0.5"
                >
                  Explore Key Offerings <ArrowRight className="h-4 w-4 text-[#c29b57]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#c8d6eb] bg-white shadow-2xl">
                <img
                  src={euHeroImg}
                  alt="European Union MDR 2017/745 and IVDR 2017/746 CE Marking Map"
                  className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. HIGH-IMPACT EU MARKET & TIMELINE STAT BAND */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#07162e] via-[#0f2c5c] to-[#07162e] text-white border-b border-[#c29b57]/40 py-8 sm:py-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,176,106,0.18),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: "27 + 3", label: "EU + EEA Markets", sub: "Plus Turkey via CE Marking" },
              { value: "Class I-III", label: "All Risk Classes", sub: "Plus IVDR Classes A-D" },
              { value: "MDR & IVDR", label: "Dual Framework", sub: "2017/745 & 2017/746" },
              { value: "EUDAMED", label: "EU Database", sub: "UDI & Actor Registration" },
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

      {/* 2A. PLAIN-ENGLISH EU INTRODUCTION: SCOPE, ELIGIBILITY & DEVICE CLASSES */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Scope &amp; Applicability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Understanding EU MDR, IVDR &amp; CE Marking
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Before diving into dossiers and Notified Body submissions, here is what EU market access requires, who needs local representation, and which device classes are covered.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* About EU Market Access */}
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-8 flex flex-col justify-between shadow-md">
                <div className="space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                    European Regulatory Framework
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    What Is EU MDR &amp; IVDR CE Marking?
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                    Every medical device and in vitro diagnostic (IVD) sold in the European Union must carry a <strong>CE mark</strong> proving it meets EU safety and performance laws - <strong>Regulation (EU) 2017/745 (MDR)</strong> for medical devices and <strong>Regulation (EU) 2017/746 (IVDR)</strong> for IVDs. A single CE mark unlocks access across all 27 EU member states plus EEA countries.
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    to="/services/eu/ce-marking"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                  >
                    Learn more about CE Marking <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </CosmeticReveal>

            {/* Who Needs an EAR? */}
            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 sm:p-8 space-y-4 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
                  Mandatory Requirement
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Who Needs an EU Authorized Representative (EAR)?
                </h3>
                <p className="text-sm sm:text-base text-[#16263d]">You must appoint an EAR (EC REP) if you:</p>
                <ul className="space-y-3 pt-1">
                  {[
                    "Do not have a legal entity established inside the EU or EEA",
                    "Manufacture medical devices or IVDs placed on the European market",
                    "Need a mandated EU contact for Competent Authorities and vigilance reporting",
                    "Must keep Declarations of Conformity and Technical Documentation accessible in the EU",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-[#1b3152]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            {/* Who We Work With */}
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
                    { icon: Globe2, label: "Global Healthcare Companies" },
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

            {/* Device Classes We Support */}
            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                      Full Risk Spectrum
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                      Device Classes We Support
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0b3a96] mb-2">
                        EU MDR 2017/745 (Medical Devices)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Class I", "Is", "Im", "Ir", "IIa", "IIb", "III"].map((cls) => (
                          <span
                            key={cls}
                            className="inline-flex items-center justify-center rounded-lg border border-[#b7cae2] bg-[#eef4fc] px-3.5 py-1.5 text-sm font-extrabold text-[#0e2448]"
                          >
                            {cls}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#9c5205] mb-2">
                        EU IVDR 2017/746 (IVDs)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Class A", "Class B", "Class C", "Class D"].map((cls) => (
                          <span
                            key={cls}
                            className="inline-flex items-center justify-center rounded-lg border border-[#ebd5a7] bg-[#fff9eb] px-3.5 py-1.5 text-sm font-extrabold text-[#7a3f03]"
                          >
                            {cls}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-[#e5ebf3] text-xs sm:text-sm font-semibold text-[#16263d]">
                  Including Software (SaMD), Active, Implantable &amp; Custom-Made Devices
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 7. WHY PARTNER WITH NKB REGOVANTA */}
      <section className="py-14 lg:py-16 bg-[#fffbf2] border-y border-[#ebd9b2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
              Senior EU Advisory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448]">
              Why Partner With NKB Regovanta?
            </h2>
            <p className="text-sm sm:text-base text-[#42556f] leading-relaxed">
              Practical, senior-led European MDR and IVDR guidance built around audit-ready dossiers, Notified Body clarity, and predictable market access.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#081a36] transition-colors"
              >
                Request EU Assessment <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
              </Link>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyPartnerPoints.map((pt) => (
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

      {/* 2B. DUAL FRAMEWORK SPOTLIGHT: EU MDR 2017/745 & EU IVDR 2017/746 */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* MDR Card */}
          <CosmeticReveal direction="left">
            <div className="h-full overflow-hidden rounded-2xl border border-[#cbd6e6] bg-white shadow-md flex flex-col">
              <div className="bg-[#0e2448] px-6 py-5 flex items-center gap-4 text-white">
                <div className="h-11 w-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Shield className="h-5 w-5 text-[#d4b06a]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                    Regulation (EU) 2017/745
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold">
                    MEDICAL DEVICES - EU MDR 2017/745
                  </h2>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-[#3e516b] leading-relaxed">
                    Support across Class I, Is, Im, Ir, IIa, IIb, and III Medical Devices, including implantable, active, software, and custom-made devices.
                  </p>
                  <img
                    src={euMdrDeviceImg}
                    alt="EU MDR Medical Device"
                    className="h-20 w-20 rounded-xl border border-[#e3eaf3] bg-[#f8fafd] object-contain shrink-0 p-1"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] font-medium text-[#1b3152]">
                  {[
                    "Product Classification & Conformity Assessment",
                    "GSPR Compliance & Risk Management",
                    "Clinical Evaluation (CEP & CER) & PMCF",
                    "Technical Documentation (Annex II & III)",
                    "Notified Body Strategy & Audit Readiness",
                    "PMS, Vigilance, PSUR & FSCA",
                    "MDD/AIMDD to MDR Transition",
                    "EUDAMED & Economic Operator Support",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e2448] mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[#d6e4f7] bg-[#f0f5fc] p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b3a96] mb-1">
                    MDR Evidence Logic
                  </p>
                  <p className="text-xs font-semibold text-[#1e3352] leading-relaxed">
                    Intended Purpose -&gt; Classification -&gt; GSPR -&gt; Risk -&gt; V&amp;V -&gt; Clinical Evidence -&gt; CER -&gt; PMCF -&gt; PMS
                  </p>
                </div>
                <div className="mt-auto pt-3 border-t border-[#e6edf6]">
                  <Link
                    to="/services/eu/eu-mdr-2017-745-regulatory-consulting"
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0e2448] hover:text-[#0b3a96] group"
                  >
                    <span>Learn more about MDR Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </CosmeticReveal>

          {/* IVDR Card */}
          <CosmeticReveal direction="right">
            <div className="h-full overflow-hidden rounded-2xl border border-[#e3c99b] bg-white shadow-md flex flex-col">
              <div className="bg-[#b45f06] px-6 py-5 flex items-center gap-4 text-white">
                <div className="h-11 w-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <FlaskConical className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-100">
                    Regulation (EU) 2017/746
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold">
                    IN VITRO DIAGNOSTICS - EU IVDR 2017/746
                  </h2>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-[#3e516b] leading-relaxed">
                    Support across Class A, B, C, and D IVDs under Rules 1-7, with deep expertise in scientific validity, analytical performance, and higher-risk scrutiny.
                  </p>
                  <img
                    src={euIvdrDeviceImg}
                    alt="EU IVDR In Vitro Diagnostic Device"
                    className="h-20 w-20 rounded-xl border border-[#f0e2c6] bg-[#fffaf0] object-contain shrink-0 p-1"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] font-medium text-[#1b3152]">
                  {[
                    "IVDR Classification & Conformity Assessment",
                    "Performance Evaluation Plan & Report (PER)",
                    "Scientific Validity",
                    "Analytical Performance",
                    "Clinical Performance",
                    "Performance Studies & Lab Strategy",
                    "PMS, PMPF, PSUR & Vigilance",
                    "IVDD to IVDR Transition & EUDAMED Support",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b45f06] mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[#ebd5a7] bg-[#fff9eb] p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9c5205] mb-1">
                    IVDR Evidence Logic
                  </p>
                  <p className="text-xs font-semibold text-[#5e3a10] leading-relaxed">
                    Intended Purpose -&gt; Rule 1-7 -&gt; Scientific Validity -&gt; Analytical -&gt; Clinical -&gt; PER -&gt; PMPF -&gt; PMS
                  </p>
                </div>
                <div className="mt-auto pt-3 border-t border-[#f0e5cf]">
                  <Link
                    to="/services/eu/eu-ivdr-2017-746-regulatory-consulting"
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#b45f06] hover:text-[#8f4a04] group"
                  >
                    <span>Learn more about IVDR Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 3. EU REGULATORY LANDSCAPE + 3-COLUMN ICON CARD GRID */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-6 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                Regulatory Landscape
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] leading-tight">
                Compliance for Medical Device Registration in the EU
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
                Together with 27 member states, 3 EEA countries, and Turkey, the European Union operates under a harmonized framework defined by EU MDR (2017/745) and EU IVDR (2017/746). Obtaining CE marking confirms compliance with uniform safety and performance standards; failing to meet these mandates risks recalls, customs seizures, certificate suspension, or loss of market access.
              </p>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-6 space-y-3">
              {euLandscapePoints.map((pt) => (
                <div
                  key={pt}
                  className="flex items-start gap-3 rounded-xl border border-[#d6e0ee] bg-[#f7faff] p-4 text-sm font-medium text-[#1b3152]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </CosmeticReveal>
          </div>

          {/* 3-Column Icon Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {euQuickParams.map((fact, idx) => (
              <CosmeticReveal
                key={fact.label}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={(idx % 3) * 60}
              >
                <div className="group h-full flex flex-col items-center text-center rounded-2xl border border-[#d6e0ee] bg-white px-6 py-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-lg">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eef4fc] to-[#e2ecfa] border border-[#cddaf0] text-[#0b3a96] transition-all duration-300 group-hover:from-[#0e2448] group-hover:to-[#13386f] group-hover:text-[#e7c985] group-hover:border-[#0e2448]">
                    <fact.icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2b3f5c]">
                    <span className="font-extrabold text-[#0e2448]">{fact.label}:</span>{" "}
                    <span className="font-medium">{fact.value}</span>
                  </p>
                </div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STEP-BY-STEP EU COMPLIANCE PROCESS (Upgraded High-Contrast Flowchart) */}
      <section className="py-14 lg:py-16 bg-[#f8fafd] border-y border-[#dce4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Step-by-Step EU Compliance Process"
            heading="From Classification to CE Marking & Post-Market Vigilance"
            subheading="Select any stage to inspect deliverables and dedicated EU guides."
            stages={euWorkflowStages}
          />
        </div>
      </section>

      {/* 5. 9 KEY EU OFFERINGS */}
      <section id="offerings" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Comprehensive EU Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Key EU MDR &amp; IVDR Service Offerings
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#42556f]">
              Click any offering below to explore our dedicated EU service page, deliverables, and compliance roadmap.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {keyOfferings.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#d6e0ee] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:bg-white hover:shadow-lg"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center transition-colors group-hover:bg-[#d4b06a] group-hover:text-[#061326]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#42556f] leading-relaxed">{item.desc}</p>
                </div>
                <span className="mt-5 pt-3 border-t border-[#e5ebf3] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96]">
                  Learn more{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EU AUTHORIZED REPRESENTATIVE (EAR) SERVICE OFFERINGS (Deep Navy Band) */}
      <section className="py-14 lg:py-16 bg-gradient-to-br from-[#061326] via-[#0e264d] to-[#13386f] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                Mandatory for Non-EU Manufacturers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold mt-1">
                EU Authorized Representative (EAR) Service Offerings
              </h2>
            </div>
            <Link
              to="/services/eu/european-authorized-representative-ec-rep-ear-services"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors shrink-0"
            >
              Explore EAR Services <ArrowRight className="h-4 w-4" />
            </Link>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {earServices.map((svc) => (
              <div
                key={svc.num}
                className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 space-y-3 backdrop-blur-xs hover:border-[#d4b06a]/60 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#d4b06a] text-xs font-extrabold text-[#061326]">
                  {svc.num}
                </span>
                <h3 className="font-display text-lg font-extrabold text-white">
                  {svc.title}
                </h3>
                <p className="text-sm text-blue-100/90 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. STATS BAR */}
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

      {/* 9. FREQUENTLY ASKED QUESTIONS (All 9 FAQs) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              EU MDR &amp; IVDR Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#d6e0ee] bg-[#f8fafd] overflow-hidden"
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
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#3e516b] border-t border-[#e6edf6] bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EditorialStatsBand
        heading="Experience Matters. Why Companies Trust NKB Regovanta."
        variant="tinted"
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "26", label: "Dedicated EU MDR & IVDR Service Pages" },
          { valueMain: "I", valueAccent: "-III", label: "CE Marking Across Devices & Class A-D IVDs" },
        ]}
      />

      <ClientFeedbackSpotlightBand
        data={{
          quote:
            "NKB Regovanta has demonstrated strong regulatory and quality expertise, combined with a highly practical and responsive working style. Their structured approach to gap assessment, documentation, compliance readiness and regulatory strategy has helped us manage complex requirements with greater clarity and confidence.",
          author: "Rolandas Ragaisis",
          role: "Managing Director",
          company: "UAB Vitacon LT",
          tag: "Medical Devices & EU MDR",
        }}
      />

      {/* 10. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#061326] via-[#0e264d] to-[#13386f] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Achieve CE Marking Under EU MDR or IVDR?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Connect with our senior EU regulatory consultants to plan your classification, Technical Documentation, CER/PER strategy, Notified Body submission, or EU Authorized Representative onboarding.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors shrink-0 shadow-md"
          >
            Schedule EU Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
