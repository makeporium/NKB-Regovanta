import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileSearch,
  GraduationCap,
  Headphones,
  MessageSquare,
  Send,
  ShieldAlert,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import imgCleanroom from "@/assets/iso-cleanroom.jpg";

export const Route = createFileRoute(
  "/services/medical-device-audit-compliance-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "Audit & Inspection Support for Medical Devices | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Medical device audit and inspection support covering QMS documentation audits, on-site Notified Body and FDA QMSR inspection assistance, mock audits, training, and CAPA remediation.",
      },
      {
        property: "og:title",
        content: "Audit & Inspection Support for Medical Devices | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Prepare before the audit and strengthen before the finding. End-to-end readiness, real-time inspection support, and remediation across ISO 13485, FDA QMSR, MDSAP, and EU MDR.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/medical-device-audit-compliance-support",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Audit & Inspection Support for Medical Devices | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Prepare before the audit and strengthen before the finding. End-to-end readiness, real-time inspection support, and remediation across ISO 13485, FDA QMSR, MDSAP, and EU MDR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/medical-device-audit-compliance-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Medical Device Audit & Inspection Support",
          description:
            "Pre-audit QMS documentation reviews, mock audits, real-time Notified Body and FDA QMSR inspection support, customized team training, and CAPA remediation planning.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: AuditComplianceService,
});

const addedValueItems = [
  {
    icon: BookOpen,
    title: "Specialized Knowledge",
    desc: "Our consultants bring deep, hands-on experience in medical device regulatory compliance and quality management systems across global frameworks.",
  },
  {
    icon: FileSearch,
    title: "Comprehensive Reviews",
    desc: "We execute thorough evaluations of your controlled documentation, operational processes, and quality records to surface and close potential nonconformities early.",
  },
  {
    icon: GraduationCap,
    title: "Detailed Training",
    desc: "We run practical, role-specific training programs so your subject-matter experts stay composed, accurate, and audit-ready during external assessments.",
  },
  {
    icon: Headphones,
    title: "On-the-Spot Support",
    desc: "Our senior specialists stand beside your team for immediate issue triage and resolution during live audits and inspections, stopping minor observations from escalating.",
  },
  {
    icon: MessageSquare,
    title: "Regulatory Clarifications",
    desc: "We deliver clear, defensible interpretations of complex statutory expectations so ambiguities raised by auditors or inspectors are resolved quickly.",
  },
  {
    icon: ShieldAlert,
    title: "Risk Mitigation",
    desc: "By preparing systematically and spotting vulnerabilities in advance, we lower compliance exposure and establish practical contingency plans (Plan B).",
  },
  {
    icon: Award,
    title: "Extensive Expertise",
    desc: "NKB Regovanta's team of senior regulatory and quality consultants brings broad multi-market experience leading audits, mock inspections, and remediation programs.",
  },
];

const solutionPacks = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Audit of Quality Management System Documentation",
    desc: "Our specialists perform structured audits of your quality management system documentation to verify alignment with applicable regulatory mandates and international standards. We inspect policies, procedures, and objective records to uncover compliance gaps or improvement opportunities, strengthening your QMS ahead of the audit or inspection while building a prioritized risk mitigation plan.",
    highlights: [
      "Policies, QSPs, work instructions & controlled records review",
      "Gap identification against ISO 13485, FDA QMSR, MDSAP & EU MDR",
      "Prioritized pre-audit risk mitigation roadmap",
    ],
  },
  {
    num: "02",
    icon: Users,
    title: "Support During Audit and Inspection",
    desc: "Our team delivers hands-on front-room and back-room support throughout live audits and inspections, offering real-time guidance and rapid issue resolution. We help orchestrate structured interactions with auditors and inspectors so accurate, complete evidence is retrieved quickly and every regulatory concern is addressed cleanly.",
    highlights: [
      "Front-room facilitation & back-room document retrieval support",
      "Real-time clarification of regulatory questions and observations",
      "Accurate, controlled communication preventing misunderstandings",
    ],
  },
  {
    num: "03",
    icon: Wrench,
    title: "Support for Definition or Implementation of Remediation Plan",
    desc: "When nonconformities surface during preparation or an external audit or inspection, we partner with your team to design and execute proportionate, durable remediation plans. Our experts guide root-cause investigation, corrective action definition, objective evidence compilation, and effectiveness checks to prevent recurrence.",
    highlights: [
      "Impact assessment, containment & root-cause investigation",
      "Actionable CAPA definition with clear owners & evidence criteria",
      "Effectiveness verification & regulator response tracking",
    ],
  },
];

const coreCapabilities = [
  {
    title: "Internal Audits",
    desc: "Independent assessment of QMS processes, records, and regulatory compliance.",
  },
  {
    title: "Supplier Audits",
    desc: "Evaluate critical supplier controls, qualification files, and ongoing performance.",
  },
  {
    title: "Regulatory Gap Assessment",
    desc: "Identify compliance gaps against applicable statutory and quality standards.",
  },
  {
    title: "Mock Audits",
    desc: "Simulate live inspection conditions and pinpoint vulnerabilities before arrival.",
  },
  {
    title: "CAPA Support",
    desc: "Root-cause analysis, corrective action implementation, and effectiveness checks.",
  },
];

const auditWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Scope & Readiness Audit",
    shortDesc: "QMS docs & records baseline",
    owner: "Lead QMS Auditors",
    typicalTiming: "",
    detail:
      "Assess your QMS policies, SOPs, technical documentation, and objective quality records against the exact audit scope - Notified Body, FDA QMSR (effective 2 February 2026), MDSAP, CDSCO, or Competent Authority.",
    deliverables: [
      "Audit-scope gap assessment report",
      "Risk-ranked pre-audit mitigation plan",
    ],
  },
  {
    step: "02",
    title: "Team Training & Mock Audit",
    shortDesc: "Rehearse roles & evidence flow",
    owner: "Senior Inspection Coaches",
    typicalTiming: "",
    detail:
      "Prepare front-room hosts, SMEs, and back-room runners with customized training and realistic mock inspections so evidence retrieval, interview discipline, and escalation paths operate smoothly.",
    deliverables: [
      "Customized on-site or remote team training",
      "Mock inspection findings & action log",
    ],
  },
  {
    step: "03",
    title: "Live Audit / Inspection Support",
    shortDesc: "Real-time triage & liaison",
    owner: "Audit Response Specialists",
    typicalTiming: "",
    detail:
      "Provide real-time operational support during the external assessment - coordinating evidence checks, clarifying regulatory interpretations, managing communication accuracy, and resolving minor concerns before escalation.",
    deliverables: [
      "Controlled request-and-retrieval tracker",
      "Daily debrief & observation risk summary",
    ],
  },
  {
    step: "04",
    title: "Finding Impact & Containment",
    shortDesc: "Root cause & immediate action",
    owner: "RA/QA Remediation Leads",
    typicalTiming: "",
    detail:
      "Immediately evaluate every audit or inspection finding for product safety, market impact, and any separate vigilance or authority reporting duties, establishing proportionate containment and root-cause analysis.",
    deliverables: [
      "Finding severity & reporting impact review",
      "Containment & root-cause investigation memo",
    ],
  },
  {
    step: "05",
    title: "CAPA & Remediation Closure",
    shortDesc: "Objective proof & effectiveness",
    owner: "Quality Systems Team",
    typicalTiming: "",
    detail:
      "Execute corrective and preventive actions with assigned ownership, update QSPs and templates where needed, compile objective closure evidence, and verify long-term effectiveness ahead of auditor review.",
    deliverables: [
      "Structured regulator response package",
      "CAPA closure & effectiveness evidence",
    ],
  },
];

const relatedServices = [
  {
    title: "Technical Documentation & DHF",
    desc: "Design History File, Risk Management File, STED, eSTAR, and global submission compilation.",
    to: "/services/medical-device-technical-documentation-consulting",
  },
  {
    title: "ISO 13485 & QMS Implementation",
    desc: "Quality management system creation, QSP updates, internal audits, and FDA QMSR alignment.",
    to: "/services/iso-13485-implementation-certification-consulting",
  },
  {
    title: "MDSAP Audit Readiness",
    desc: "Single-audit preparation uniting US, Canada, Brazil, Australia, and Japan requirements.",
    to: "/services/mdsap-audit-readiness-consulting",
  },
  {
    title: "EU MDR & IVDR Consulting",
    desc: "CE marking conformity, Notified Body readiness, CER, PER, PMS, PMCF, and PSUR support.",
    to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
  },
  {
    title: "US FDA Regulatory Consulting",
    desc: "510(k), De Novo, QMSR compliance, establishment registration, and inspection readiness.",
    to: "/services/us-fda-medical-device-regulatory-consulting",
  },
  {
    title: "UK MHRA & UKCA Registration",
    desc: "UKRP representation, DORS registration, UK MDR 2002 compliance, and Approved Body support.",
    to: "/services/uk-mhra-medical-device-registration-ukca",
  },
  {
    title: "Health Canada Licensing",
    desc: "MDL, MDEL, MDSAP Canada readiness, bilingual labeling, and compliance inspections.",
    to: "/services/health-canada-medical-device-licensing-consulting",
  },
  {
    title: "Australia TGA Registration",
    desc: "ARTG inclusion, Australian Sponsor services, Essential Principles, and audit defense.",
    to: "/services/australia-tga-medical-device-registration-consulting",
  },
  {
    title: "Brazil ANVISA Registration",
    desc: "Notificação, Registro, BGMP/CBPF (RDC 665/2022), and exigência response strategy.",
    to: "/services/brazil-anvisa-medical-device-registration-consulting",
  },
  {
    title: "Regulatory Due Diligence",
    desc: "Independent QMS maturity, technical file gap reviews, and valuation risk audits.",
    to: "/services/medical-device-ivd-regulatory-due-diligence",
  },
];

const faqs = [
  {
    q: "What is audit and inspection support for medical devices?",
    a: "Audit and inspection support helps a manufacturer prepare for, manage, and follow up on an external assessment by a Notified Body, Competent Authority, auditing organization, or regulator. It centers on objective evidence, clear team roles, accurate responses, finding assessment, and corrective actions proving control of your quality and regulatory system.",
  },
  {
    q: "Can NKB Regovanta help prepare for a Notified Body or FDA inspection?",
    a: "Yes. NKB Regovanta supports readiness for Notified Body conformity audits and US FDA inspections - covering documentation reviews, team coaching, mock inspections, and post-assessment finding follow-up. Each program is tailored to the assessment scope and regulatory framework. For US FDA readiness, preparation directly addresses the Quality Management System Regulation (QMSR) and inspection model in effect since 2 February 2026.",
  },
  {
    q: "What happens after audit or inspection findings?",
    a: "Following a medical device audit or inspection, every finding should be evaluated for severity and broader system impact. Implement immediate corrections or containment where warranted, investigate root cause, and establish proportionate corrective actions. Document assigned responsibilities, objective evidence, and effectiveness verification, adhere strictly to the auditor or authority response deadline, and check whether separate vigilance or regulatory reporting obligations are triggered.",
  },
  {
    q: "How is inspection support different from a QMS audit?",
    a: "A QMS audit is a structured assessment performed against defined criteria and standards. Inspection support is a wider readiness, hosting, and response engagement surrounding an external assessment - covering pre-audit preparation, live participation, clarification of regulatory questions, and post-audit closure of findings. Both services complement each other effectively.",
  },
];

function AuditComplianceService() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. EXECUTIVE MIDNIGHT NAVY HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#173c73] text-white">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#d4b06a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3dca6]">
                  Our Services | Audit &amp; Inspection Readiness
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] tracking-tight text-white"
              >
                Audit &amp; Inspection Support for Medical Devices
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                Prepare before the audit. Strengthen before the finding. NKB Regovanta supports manufacturers, distributors, importers, authorized representatives, and subcontractors through QMS documentation audits, mock inspections, live audit facilitation, and structured remediation across Notified Bodies, MDSAP auditing organizations, Competent Authorities, and US FDA QMSR inspections.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Connect with Our Audit Experts
                </Link>
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
                >
                  Explore Solution Packs <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-white shadow-2xl">
                <img
                  src={imgCleanroom}
                  width={1200}
                  height={800}
                  alt="Medical Device Audit and Inspection Support Cleanroom Compliance"
                  className="w-full h-[270px] sm:h-[340px] lg:h-[370px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITY STRIP */}
      <section className="bg-gradient-to-r from-[#0a1d3d] via-[#123060] to-[#0a1d3d] text-white border-y border-[#d4b06a]/40 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreCapabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#d4b06a]/60"
              >
                <p className="font-display text-sm font-extrabold text-[#f3dca6]">
                  {cap.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-blue-100/85">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY ARE AUDIT AND INSPECTION SUPPORT IMPORTANT? (1:1 Rewritten Depth) */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Compliance &amp; Market Continuity
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448]">
              Why Are Audit and Inspection Support Important?
            </h2>

            <div className="space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#16263d] pt-1">
              <p>
                Audits and inspections are primary mechanisms used by Notified Bodies and regulatory authorities to verify ongoing medical device compliance. Independent support benefits every stakeholder across the supply chain - manufacturers, distributors, importers, authorized representatives, and critical subcontractors - by exposing blind spots that internal teams often struggle to spot alone. Because assessments conducted by Notified Bodies, auditing organizations, Competent Authorities, and the US FDA are exacting processes, disciplined preparation and role-specific training make management smoother, reduce avoidable nonconformities, and foster constructive interactions.
              </p>
              <p>
                First, structured audit and inspection support equips organizations to prepare thoroughly ahead of evaluation. That preparation spans a detailed review of controlled documentation, core quality processes, and objective records against applicable regulations and standards. Identifying and correcting potential nonconformities in advance helps prevent costly consequences of an unfavorable audit or inspection, including product recalls, financial penalties, or even market withdrawal.
              </p>
              <p>
                Second, seasoned guidance during the live audit or inspection delivers a decisive operational advantage. Specialists immersed in regulatory compliance bring tested judgment that keeps every stage of the assessment organized and responsive. They support immediate issue triage, clarify statutory expectations accurately, and verify that auditors or inspectors receive complete, well-supported evidence.
              </p>
              <p>
                Third, disciplined communication shapes audit outcomes. Dedicated support promotes clear, accurate dialogue between your organization and regulatory reviewers, which is critical for keeping proceedings constructive and on track. Misunderstandings or inconsistent answers can introduce avoidable delays and complications that threaten certification or approval status, making internal alignment and hosting structure essential.
              </p>
              <p>
                Ultimately, audit and inspection support is foundational to sustaining regulatory compliance, reducing risk exposure, and protecting both market entry and long-term commercial continuity. By relying on experienced specialists, organizations approach rigorous regulatory assessments with confidence - safeguarding patient safety, product access, and corporate reputation.
              </p>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#c2d2e6] bg-white shadow-xl">
              <img
                src="/assets/brain/insight_fda_inspections_1786440998246.webp"
                alt="US FDA QMSR and Notified Body Inspection Readiness Review"
                loading="lazy"
                className="w-full h-[270px] sm:h-[320px] object-cover object-center"
              />
            </div>

            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-6 sm:p-7 shadow-md space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                <ShieldCheck className="h-4 w-4 text-[#d4b06a]" /> Stakeholders We Support
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Manufacturers",
                  "Distributors",
                  "Importers",
                  "Authorized Representatives",
                  "Subcontractors",
                ].map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-[#d4b06a]/45 bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed pt-1">
                Covers assessments by Notified Bodies, MDSAP Auditing Organizations, Competent Authorities, CDSCO, and US FDA (including QMSR effective 2 February 2026).
              </p>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 4. WHAT IS OUR ADDITIONAL VALUE? (All 7 Value Cards) */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Partner Advantage
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              What Is Our Additional Value?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Core reasons medical device organizations rely on NKB Regovanta for audit and inspection support services.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {addedValueItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group rounded-2xl border border-[#c2d2e6] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg ${
                    idx === addedValueItems.length - 1 ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6] transition-colors group-hover:bg-[#16386e]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#16263d]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR SOLUTIONS (3 Audit and Inspection Support Solution Packs) */}
      <section id="solutions" className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Structured Service Packs
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Our Solutions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d]">
              NKB Regovanta offers three targeted Audit and Inspection Support solution packs tailored to your readiness stage.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {solutionPacks.map((pack) => {
              const Icon = pack.icon;
              return (
                <div
                  key={pack.num}
                  className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-2xl font-black text-[#c2d2e6]">
                        {pack.num}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold leading-snug text-[#0e2448] mb-3">
                      {pack.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#16263d] mb-5">
                      {pack.desc}
                    </p>
                    <ul className="space-y-2.5 border-t border-[#cbd6e6] pt-4">
                      {pack.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0e2448]"
                        >
                          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b7261] mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE AUDIT & INSPECTION WORKFLOW */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Execution Methodology"
            heading="Interactive Audit & Inspection Readiness Flowchart"
            subheading="Select any phase below to review accountability, key activities, and audit deliverables from pre-assessment through remediation closure."
            stages={auditWorkflowStages}
          />
        </div>
      </section>

      {/* 7. NEED OF TRAINING? & NEED TO UPDATE YOUR QMS? (2 Action Callouts from Reference) */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <CosmeticReveal direction="left">
            <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0a1d3d] via-[#0e2750] to-[#16386e] text-white p-8 shadow-lg flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4b06a]/20 border border-[#d4b06a]/50 text-[#f3dca6]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Need Training?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-blue-100/95">
                  We deliver customized audit and regulatory training sessions on demand - either on-site at your facility or remotely - with no participant cap for the same fixed engagement fee.
                </p>
              </div>
              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors"
                >
                  Discover Training Options <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div className="h-full rounded-2xl border-2 border-[#d4b06a]/65 bg-gradient-to-br from-[#fffaf0] to-[#f8edd4] p-8 shadow-md flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                  <Wrench className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Need to Update Your QMS?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#16263d]">
                  We can adapt your quality management system to current regulatory requirements through tailored quality system procedures (QSPs), SOP updates, and controlled templates built around how your team actually works.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-[#f3dca6] hover:bg-[#16386e] transition-colors"
                >
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services/iso-13485-implementation-certification-consulting"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-5 py-3 text-sm font-bold text-[#0e2448] hover:border-[#0e2448] transition-colors"
                >
                  Explore ISO 13485 QMS
                </Link>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 8. FAQs (All 4 Original FAQs Rewritten 1:1) */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Audit &amp; Inspection Guide
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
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

      {/* 9. OUR OTHER SERVICES */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <CosmeticReveal direction="left" className="lg:col-span-8">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                Expert in Medical Device Compliance
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
                Our Other Services
              </h2>
            </CosmeticReveal>
            <CosmeticReveal direction="right" className="lg:col-span-4 hidden lg:block">
              <div className="overflow-hidden rounded-xl border border-[#c2d2e6] shadow-sm">
                <img
                  src="/assets/brain/qms_inspection_office.jpg"
                  alt="Medical Device Regulatory and QMS Consulting Office"
                  loading="lazy"
                  className="h-24 w-full object-cover object-center"
                />
              </div>
            </CosmeticReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {relatedServices.map((srv) => (
              <Link
                key={srv.to}
                to={srv.to}
                className="group rounded-xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-md flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-display text-sm font-extrabold text-[#0e2448] group-hover:text-[#a67c2e] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3e516b]">
                    {srv.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0e2448] group-hover:text-[#a67c2e]">
                  Explore <ArrowRight className="h-3.5 w-3.5 text-[#d4b06a]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLOSING CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Strengthen Your Compliance Before the Next Audit?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Connect with our senior audit and inspection specialists to schedule a QMS documentation review, mock inspection, team training session, or CAPA remediation plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule Audit Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
