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
  Layers,
  Network,
  Scale,
  Send,
  Shield,
  ShieldCheck,
  Stethoscope,
  Tag,
  UserCheck,
  Users,
} from "lucide-react";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";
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
  "/services/uk-mhra-medical-device-registration-ukca",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "UK MHRA Medical Device Registration & UKCA | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "UK MHRA medical device registration via DORS, UK Responsible Person (UKRP), UKCA marking, CE recognition strategy, technical documentation, and post-market compliance under UK MDR 2002.",
      },
      {
        property: "og:title",
        content: "UK MHRA Medical Device Registration & UKCA | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "UK MHRA medical device registration via DORS, UK Responsible Person (UKRP), UKCA marking, CE recognition strategy, technical documentation, and post-market compliance under UK MDR 2002.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk-mhra-medical-device-registration-ukca",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "UK MHRA Medical Device Registration & UKCA | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "UK MHRA medical device registration via DORS, UK Responsible Person (UKRP), UKCA marking, CE recognition strategy, technical documentation, and post-market compliance under UK MDR 2002.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk-mhra-medical-device-registration-ukca",
      },
    ],
  }),
  component: UKMhraHubPage,
});

const ukQuickParams = [
  {
    icon: Building2,
    label: "Regulatory Authority",
    value: "Medicines and Healthcare products Regulatory Agency (MHRA)",
  },
  {
    icon: Scale,
    label: "Governing Regulation",
    value: "UK Medical Devices Regulations 2002 (UK MDR 2002, as amended)",
  },
  {
    icon: Database,
    label: "Registration Portal",
    value: "Device Online Registration System (DORS)",
  },
  {
    icon: UserCheck,
    label: "Local Representative",
    value: "Mandatory UK Responsible Person (UKRP) for non-UK manufacturers",
  },
  {
    icon: BadgeCheck,
    label: "Conformity Marks",
    value: "UKCA marking (with transitional CE marking recognition in GB)",
  },
  {
    icon: FileCheck2,
    label: "Market Scope",
    value: "Great Britain (UKCA / CE recognition) & Northern Ireland (CE / UKNI)",
  },
];

const ukWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Classification & Route",
    shortDesc: "UK MDR 2002 & CE / UKCA",
    owner: "NKB UK Strategy Team",
    typicalTiming: "Week 1",
    detail:
      "Confirm risk classification under UK MDR 2002, verify whether your device leverages transitional CE marking recognition or requires UKCA conformity assessment, and map Great Britain vs Northern Ireland obligations.",
    deliverables: [
      "UK MDR classification assessment",
      "CE recognition vs UKCA roadmap",
      "GB & NI market-entry checklist",
    ],
    learnMoreTo: "/services/uk/ce-recognition-and-ukca-market-access-strategy",
    learnMoreLabel: "Learn more about CE & UKCA",
  },
  {
    step: "02",
    title: "UKRP Onboarding",
    shortDesc: "Appoint UK Responsible Person",
    owner: "UK Representation Lead",
    typicalTiming: "Days 3 - 7",
    detail:
      "For manufacturers established outside the United Kingdom, onboard a designated UK Responsible Person (UKRP) under Regulation 40 obligations before initiating MHRA registration.",
    deliverables: [
      "Signed UKRP mandate agreement",
      "UKRP address & labeling alignment",
      "MHRA communication channel setup",
    ],
    learnMoreTo: "/services/uk/uk-responsible-person-ukrp-services",
    learnMoreLabel: "Learn more about UKRP",
  },
  {
    step: "03",
    title: "Technical File Audit",
    shortDesc: "DoC, certificates & gap check",
    owner: "Technical Documentation Team",
    typicalTiming: "1 - 2 Weeks",
    detail:
      "Verify that Declarations of Conformity, CE or UKCA certificates, Technical Files, clinical evaluations, and labeling are complete, current, and ready for MHRA inspection on request.",
    deliverables: [
      "Technical documentation gap report",
      "Declaration of Conformity check",
      "UK Approved Body readiness (if applicable)",
    ],
    learnMoreTo: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
    learnMoreLabel: "Learn more about Technical Files",
  },
  {
    step: "04",
    title: "DORS Registration",
    shortDesc: "MHRA portal filing & fee",
    owner: "MHRA Registration Specialist",
    typicalTiming: "1 - 2 Weeks",
    detail:
      "Create accounts, upload accurate device and manufacturer data into the MHRA Device Online Registration System (DORS), pay statutory registration fees, and track agency validation.",
    deliverables: [
      "Complete DORS account & device listing",
      "Fee payment & submission confirmation",
      "Registration verification letter",
    ],
    learnMoreTo: "/services/uk/mhra-dors-device-registration-system",
    learnMoreLabel: "Learn more about DORS",
  },
  {
    step: "05",
    title: "Labeling & Artwork",
    shortDesc: "UKCA / CE & UKRP pack check",
    owner: "Labeling Compliance Team",
    typicalTiming: "1 Week",
    detail:
      "Audit primary labels, outer cartons, IFUs, and symbols to confirm correct UKCA/CE marks, UKRP name and address, English language clarity, and device traceability details.",
    deliverables: [
      "UKCA/CE artwork redline audit",
      "IFU & symbol conformity check",
      "Traceability & lot labeling review",
    ],
    learnMoreTo: "/services/uk/ukca-labeling-and-artwork-compliance",
    learnMoreLabel: "Learn more about UKCA Labeling",
  },
  {
    step: "06",
    title: "PMS & Vigilance Watch",
    shortDesc: "PMSR, PSUR & FSCA reporting",
    owner: "Post-Market Compliance Team",
    typicalTiming: "Continuous",
    detail:
      "Maintain ongoing post-market surveillance (PMS), periodic safety update reports (PSUR/PMSR), adverse incident reporting, Field Safety Corrective Actions (FSCA), and prompt DORS updates.",
    deliverables: [
      "UK PMS plan, PMSR & PSUR workflows",
      "Vigilance & FSCA escalation support",
      "Prompt DORS change updates",
    ],
    learnMoreTo: "/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
    learnMoreLabel: "Learn more about UK PMS",
  },
];

const ukKeyOfferings = [
  {
    icon: Database,
    title: "Device Registration (DORS)",
    desc: "Complete MHRA registration through the Device Online Registration System (DORS), ensuring accurate device data and timely approvals across all classes.",
    to: "/services/uk/mhra-dors-device-registration-system",
  },
  {
    icon: UserCheck,
    title: "UK Responsible Person (UKRP)",
    desc: "Dedicated UKRP representation to liaise with the MHRA, maintain required records, manage communications, and uphold continuous compliance and vigilance.",
    to: "/services/uk/uk-responsible-person-ukrp-services",
  },
  {
    icon: FileText,
    title: "Technical File / Dossier Compilation",
    desc: "Compile and audit technical files and dossiers aligned with UK MDR 2002 and UKCA requirements for Approved Body reviews and MHRA inspections.",
    to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
  },
  {
    icon: ShieldCheck,
    title: "QMS Support (ISO 13485)",
    desc: "Implement and maintain ISO 13485-compliant Quality Management Systems tailored to UK MDR 2002 and evolving MHRA expectations.",
    to: "/services/uk/qms-implementation-and-uk-mdr-alignment",
  },
  {
    icon: ClipboardList,
    title: "Regulatory & Clinical Writing",
    desc: "Structured authoring of Clinical Evaluation Reports (CERs), PMS plans, PSURs, and risk management documentation with clear scientific rigor.",
    to: "/services/uk/uk-regulatory-and-clinical-writing-services",
  },
  {
    icon: Tag,
    title: "Labeling & UKCA Compliance",
    desc: "Verify device labels, Instructions for Use (IFUs), symbols, and packaging meet UKCA, UKRP address, and English-language compliance rules.",
    to: "/services/uk/ukca-labeling-and-artwork-compliance",
  },
  {
    icon: Shield,
    title: "Post-Market Surveillance & Vigilance",
    desc: "Ongoing PMS operations including adverse event reporting, vigilance submissions, FSCA coordination, and timely MHRA registration updates.",
    to: "/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca",
  },
];

const ukrpOfferings = [
  {
    num: "01",
    title: "Device Registration with MHRA",
    desc: "End-to-end MHRA registration via the DORS platform so every device is accurately listed, verified, and eligible for sale in Great Britain.",
  },
  {
    num: "02",
    title: "Documentation & Conformity Assurance",
    desc: "Confirm Declarations of Conformity, technical documentation, and product certifications remain current and accessible to MHRA upon request.",
  },
  {
    num: "03",
    title: "Responding to MHRA Queries",
    desc: "Direct, structured handling of communications and clarification requests from the MHRA to prevent delays or post-market disruptions.",
  },
  {
    num: "04",
    title: "Vigilance & Incident Communication",
    desc: "Primary safety liaison coordinating between manufacturers, healthcare professionals, patients, and the MHRA for adverse events and FSCAs.",
  },
  {
    num: "05",
    title: "Inspection & Audit Readiness",
    desc: "Maintain mandatory technical records, labeling archives, and regulatory correspondence ready for MHRA audits and inspections.",
  },
];

const faqs = [
  {
    q: "01. What is the UK Medical Device Registration process?",
    a: "UK Medical Device Registration requires notifying the MHRA (Medicines and Healthcare products Regulatory Agency) before marketing a device in Great Britain. Manufacturers submit company details, device classification, and technical documentation via DORS. Non-UK manufacturers must appoint a UK Responsible Person (UKRP) to handle registration and ongoing compliance communications.",
  },
  {
    q: "02. Who needs to appoint a UK Responsible Person (UKRP)?",
    a: "Any manufacturer established outside the United Kingdom must appoint a UK Responsible Person before placing devices on the Great Britain market. The UKRP acts as the regulatory contact ensuring technical documentation, declarations, and MHRA communications are maintained. UK-based manufacturers may deal with the MHRA directly.",
  },
  {
    q: "03. What documentation is required for MHRA registration?",
    a: "Essential documentation includes the Declaration of Conformity, device description and classification, manufacturer details, and labeling information. For higher-risk devices, full technical files and clinical evidence may also be reviewed during inspections or Approved Body assessments.",
  },
  {
    q: "04. What affects the MHRA registration review?",
    a: "Review depends on device class, completeness of technical documentation, and UKRP onboarding readiness. Lower-risk Class I devices involve simpler administrative verification than higher-risk portfolios.",
  },
  {
    q: "05. What is the difference between CE marking and UKCA marking?",
    a: "CE marking demonstrates compliance with European Union regulations, while UKCA (UK Conformity Assessed) applies to devices marketed in Great Britain. Since Brexit, UKCA has been introduced for GB, though transitional CE marking recognition continues under MHRA timelines. Northern Ireland continues to recognize CE and CE UKNI marks.",
  },
  {
    q: "06. What are post-market responsibilities after registration?",
    a: "Manufacturers and UKRPs must conduct ongoing post-market surveillance, report adverse incidents, notify MHRA of product or labeling changes, and retain technical documentation for at least 10 years to safeguard patient safety throughout the device lifecycle.",
  },
  {
    q: "07. How often should MHRA registration information be updated?",
    a: "Registration details must be updated promptly whenever there is a change in device classification, labeling, manufacturing site, or responsible entity. Regular internal compliance reviews keep records aligned with evolving MHRA rules.",
  },
  {
    q: "08. What are the penalties for non-compliance with MHRA regulations?",
    a: "Non-compliance with UK registration or post-market mandates can lead to regulatory warnings, product withdrawal, fines, prosecution, or suspension/revocation of market authorization.",
  },
  {
    q: "09. How does NKB Regovanta simplify UK medical device registration?",
    a: "NKB Regovanta delivers integrated UK regulatory support - from UKRP coordination and DORS filings to technical file readiness, CE-to-UKCA transition planning, QMS alignment, labeling review, and continuous post-market vigilance.",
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

function UKMhraHubPage() {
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
              name: "UK MHRA Medical Device Registration & UKCA Consulting",
              url: "https://www.nkbregovanta.com/services/uk-mhra-medical-device-registration-ukca",
              description:
                "UK MHRA device registration via DORS, UK Responsible Person (UKRP), UKCA marking, CE recognition, technical files, and post-market vigilance.",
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
                  name: "UK MHRA Registration",
                  item: "https://www.nkbregovanta.com/services/uk-mhra-medical-device-registration-ukca",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. DISTINCT UK FULL-BLEED PANORAMIC SCRIM HERO */}
      <section className="relative overflow-hidden bg-[#081224] text-white">
        <div className="absolute inset-0">
          <img
            src={ukHeroImg}
            alt="UK MHRA Medical Device Registration and UKCA Market Access"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081224] via-[#0d1e3b]/90 to-[#142c57]/60" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#d4b06a] via-[#f3dca6] to-[#3b82f6]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <CosmeticReveal direction="left" className="lg:col-span-8 space-y-6">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#e7c985]">
                  United Kingdom · MHRA &amp; UK MDR 2002
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.2rem] leading-[1.05] tracking-tight text-white"
              >
                UK MHRA Medical Device Registration &amp; UKCA Services
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                Navigate Great Britain market access with end-to-end support across MHRA Device Online Registration System (DORS) submissions, UK Responsible Person (UKRP) representation, technical documentation verification, CE-to-UKCA transition planning, and ongoing vigilance compliance.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0c1a33] shadow-md transition-all hover:bg-[#e1c07d] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Speak to Our UK Experts
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 hover:-translate-y-0.5"
                >
                  Understand UK MDR 2002 <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-4">
              <div className="rounded-2xl border border-[#d4b06a]/40 bg-[#0b1a33]/80 p-6 backdrop-blur-md shadow-2xl space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                  Great Britain &amp; Northern Ireland
                </p>
                <p className="font-display text-lg font-extrabold text-white">
                  UKCA · CE Recognition · UKRP
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-blue-100/90">
                  Regulation 40 representation, MHRA DORS device listing, and Post-Market Surveillance compliance under UK MDR 2002.
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. HIGH-IMPACT UK STAT & TIMELINE BAND */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#091529] via-[#13294d] to-[#091529] text-white border-y border-[#c29b57]/40 py-8 sm:py-10">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: "UKCA / CE", label: "Conformity Marks", sub: "GB & NI Market Access" },
              { value: "UK MDR 2002", label: "Governing Law", sub: "As Amended Post-Brexit" },
              { value: "UKRP", label: "Mandatory Agent", sub: "For Non-UK Manufacturers" },
              { value: "DORS", label: "MHRA Portal", sub: "Online Device Listing" },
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
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "12", label: "Dedicated UK MHRA & UKCA Service Pages" },
          { valueMain: "2002", valueAccent: "", label: "UK MDR Regulatory Framework Coverage" },
        ]}
      />

      {/* 7. UPGRADED 2x2 EXECUTIVE CARDS (Previously cramped into 1 narrow row at top!) */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Scope &amp; Applicability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Eligibility, Clients &amp; Supported Device Classes
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* About UK Market Access */}
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-8 flex flex-col justify-between shadow-md">
                <div className="space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                    Post-Brexit Framework
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    About UK Market Access
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                    Since Brexit, the United Kingdom maintains its own regulatory framework for medical devices - UK MDR 2002. Manufacturers must comply with UKCA marking requirements (or valid transitional CE recognition) and, for non-UK firms, appoint a UK Responsible Person (UKRP) to act as their local representative and regulatory contact.
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    to="/services/uk/ce-recognition-and-ukca-market-access-strategy"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0c1a33] hover:bg-[#e1c07d] transition-colors"
                  >
                    Learn more about UK MDR 2002 <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </CosmeticReveal>

            {/* Who Needs a UKRP? */}
            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 sm:p-8 space-y-4 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
                  Mandatory Requirement
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Who Needs a UKRP?
                </h3>
                <p className="text-sm sm:text-base text-[#42556f]">You need a UK Responsible Person if you:</p>
                <ul className="space-y-3 pt-1">
                  {[
                    "Are not established in Great Britain",
                    "Place medical devices or IVDs on the Great Britain market",
                    "Need a local representative to meet Regulation 40 obligations",
                    "Need structured support with MHRA communications and vigilance reporting",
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
                    { icon: Stethoscope, label: "Medical Device Manufacturers" },
                    { icon: FlaskConical, label: "IVD Manufacturers" },
                    { icon: Globe2, label: "Global Healthcare Companies" },
                    { icon: Users, label: "Startups & Emerging Companies" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center gap-3 rounded-xl border border-[#dce4f0] bg-[#f8fafd] p-4 transition-colors hover:border-[#c29b57]"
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
                  <div className="flex flex-wrap gap-3">
                    {["Class I", "Class Is", "Class Im", "Class Ir", "Class IIa", "Class IIb", "Class III"].map(
                      (cls) => (
                        <span
                          key={cls}
                          className="inline-flex items-center justify-center rounded-xl border border-[#cbd6e6] bg-[#eef4fc] px-5 py-2.5 text-sm sm:text-base font-extrabold text-[#0e2448] transition-colors hover:bg-[#0e2448] hover:text-[#e7c985] hover:border-[#0e2448]"
                        >
                          {cls}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <p className="mt-6 pt-4 border-t border-[#e5ebf3] text-sm font-semibold text-[#42556f]">
                  Including Custom-Made, Active, Software (SaMD) &amp; Implantable Devices
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 3. FIRST EXPLAIN THE REGULATION CLEARLY + 3-COLUMN ICON CARD GRID */}
      <section id="overview" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              UK Market Access Explained
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] leading-tight">
              Ensuring Seamless Compliance for UK Medical Device Regulations &amp; Registration
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
              Since Brexit, Great Britain operates under its own regulatory framework: the UK Medical Devices Regulations 2002 (as amended). Every medical device and IVD must be registered with the MHRA before sale in the UK, and non-UK manufacturers must appoint a UK Responsible Person (UKRP). Navigating UKCA marking, transitional CE recognition, DORS submissions, and evolving post-market rules can be complex without a structured regulatory partner.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ukQuickParams.map((fact, idx) => (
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

      {/* 4. STEP-BY-STEP UK REGISTRATION WORKFLOW */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Step-by-Step UK Registration Process"
            heading="From UK MDR Classification to MHRA DORS Approval"
            subheading="Click any stage to inspect deliverables and dedicated UK guides."
            stages={ukWorkflowStages}
          />
        </div>
      </section>

      {/* 5. 7 KEY UK MHRA SERVICE OFFERINGS */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              UK Regulatory Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Key UK MHRA Medical Device Offerings
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#42556f]">
              Click any service below to view full scope details, documentation requirements, and compliance roadmaps.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ukKeyOfferings.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#d6e0ee] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:bg-white hover:shadow-lg"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center transition-colors group-hover:bg-[#d4b06a] group-hover:text-[#0c1a33]">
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

      {/* 6. UK RESPONSIBLE PERSON (UKRP) SERVICE OFFERINGS (Deep Navy Band) */}
      <section className="py-14 lg:py-16 bg-gradient-to-br from-[#0c1a33] via-[#172b52] to-[#243b6b] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                Regulation 40 Representation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold mt-1">
                UK Responsible Person (UKRP) Service Offerings
              </h2>
            </div>
            <Link
              to="/services/uk/uk-responsible-person-ukrp-services"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0c1a33] hover:bg-[#e1c07d] transition-colors shrink-0"
            >
              Explore UKRP Services <ArrowRight className="h-4 w-4" />
            </Link>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ukrpOfferings.map((svc) => (
              <div
                key={svc.num}
                className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 space-y-3 backdrop-blur-xs hover:border-[#d4b06a]/60 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#d4b06a] text-xs font-extrabold text-[#0c1a33]">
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

      <ClientFeedbackSpotlightBand
        data={{
          quote:
            "My experience with NKB Regovanta has been positive, particularly in the area of EU IVDR requirements. Their team has been responsive and clear in explaining the regulatory expectations and documentation requirements. They bring a practical approach to IVDR projects and are easy to work with.",
          author: "Mohd Farrukh Khan",
          role: "Senior Manager",
          company: "Genpact",
          tag: "EU IVDR Compliance",
        }}
      />

      {/* 9. FREQUENTLY ASKED QUESTIONS (All 9 FAQs) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              UK MHRA Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions (FAQs)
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

      {/* 10. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#0c1a33] via-[#172b52] to-[#243b6b] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Register Your Medical Device in the UK?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Speak with our UK regulatory experts for DORS registration, UK Responsible Person onboarding, technical documentation reviews, or CE-to-UKCA transition planning.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#0c1a33] hover:bg-[#e1c07d] transition-colors shrink-0 shadow-md"
          >
            Schedule UK Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
