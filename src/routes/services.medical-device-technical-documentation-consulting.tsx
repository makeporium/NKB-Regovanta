import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileSearch,
  FileText,
  FlaskConical,
  GitBranch,
  Globe2,
  Layers,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/services/medical-device-technical-documentation-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title:
          "Design History File (DHF) & Design Documentation Services | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Design History File (DHF) and medical device design documentation consulting aligned with FDA QMSR (ISO 13485:2016 clause 7.3), legacy 21 CFR 820.30, EU MDR, UKCA, CDSCO, and SFDA.",
      },
      {
        property: "og:title",
        content:
          "Design History File (DHF) & Design Documentation Services | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "End-to-end medical device DHF consulting covering design planning, inputs/outputs, V&V documentation, traceability matrices, gap remediation, and design transfer.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/medical-device-technical-documentation-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content:
          "Design History File (DHF) & Design Documentation Services | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "End-to-end medical device DHF consulting covering design planning, inputs/outputs, V&V documentation, traceability matrices, gap remediation, and design transfer.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/medical-device-technical-documentation-consulting",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Design History File (DHF) & Design Documentation Services for Medical Devices",
          description:
            "Structured design and development documentation and DHF consulting aligned with FDA QMSR (ISO 13485 clause 7.3), legacy 21 CFR 820.30, EU MDR, UKCA, CDSCO, and SFDA.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: DhfDesignDocumentationPage,
});

const dhfPortfolio = [
  {
    num: "01",
    icon: Compass,
    title: "Design & Development Strategy",
    bullets: [
      "Structure your design roadmap and controlled documentation hierarchy",
      "Harmonize design controls with US FDA QMSR, EU MDR/UKCA, ISO 13485, and CDSCO expectations",
    ],
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Feasibility & Risk Assessment Documentation",
    bullets: [
      "Author technical, regulatory, and commercial feasibility dossiers",
      "Build ISO 14971 risk management plans linked to design phases",
      "Embed early-stage risk mitigation and pathway alignment",
    ],
  },
  {
    num: "03",
    icon: FileText,
    title: "Design Documentation Preparation",
    bullets: [
      "Develop clear user needs, design inputs, outputs, and device specifications",
      "Maintain prototyping histories and iterative design refinement records",
      "Organize engineering drawings, acceptance criteria, and requirements logs",
    ],
  },
  {
    num: "04",
    icon: FlaskConical,
    title: "Verification & Validation (V&V) Documentation",
    bullets: [
      "Draft verification protocols, execution records, and summary reports",
      "Compile usability, performance, and clinical validation packages",
      "Confirm objective alignment with intended use and regulator expectations",
    ],
  },
  {
    num: "05",
    icon: GitBranch,
    title: "Design Control & Change Management",
    bullets: [
      "Implement controlled design and development operating procedures",
      "Document phase-gate design reviews and cross-functional approval sign-offs",
      "Maintain formal change orders with complete revision histories",
    ],
  },
  {
    num: "06",
    icon: Layers,
    title: "Design History File (DHF) Creation & Compilation",
    bullets: [
      "Assemble complete DHFs covering every stage from planning to release",
      "Integrate inputs, outputs, V&V evidence, reviews, and change records",
      "Deliver structured, traceable, inspection-ready design file packages",
    ],
  },
  {
    num: "07",
    icon: FileSearch,
    title: "DHF Gap Assessment & Remediation",
    bullets: [
      "Audit legacy DHFs and existing engineering documentation for completeness",
      "Pinpoint gaps against FDA QMSR (ISO 13485 clause 7.3) and legacy 21 CFR 820.30",
      "Execute corrective action plans and structured record remediation",
    ],
  },
  {
    num: "08",
    icon: ClipboardCheck,
    title: "Traceability Mapping & Design Transfer",
    bullets: [
      "Build end-to-end input, output, verification, and validation traceability matrices",
      "Compile manufacturing design transfer files confirming production readiness",
      "Establish strict document versioning and controlled record archiving",
    ],
  },
  {
    num: "09",
    icon: FileCheck2,
    title: "Regulatory Submission & Audit Support",
    bullets: [
      "Adapt DHF records for US FDA 510(k)/PMA, EU CE/UKCA, CDSCO, SFDA, and global filings",
      "Prepare teams for FDA inspections and Notified Body conformity audits",
      "Guide deficiency responses and corrective action closures",
    ],
  },
];

const dhfWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Design Planning & Scope",
    shortDesc: "Roadmap & regulatory alignment",
    owner: "Regulatory & QA Leads",
    typicalTiming: "",
    detail:
      "Establish the approved design and development plan, assign cross-functional responsibilities, define phase-gate review criteria, and align deliverables with FDA QMSR (ISO 13485 clause 7.3), EU MDR/UKCA, CDSCO, and SFDA requirements.",
    deliverables: [
      "Design & development plan (DDP)",
      "Phase-gate review matrix & team roles",
    ],
  },
  {
    step: "02",
    title: "Feasibility & Risk Planning",
    shortDesc: "Concept & ISO 14971 baseline",
    owner: "Systems & Risk Engineers",
    typicalTiming: "",
    detail:
      "Document early technical, regulatory, and market feasibility evaluations alongside the ISO 14971 risk management plan so hazards, usability risks, and mitigation strategies guide product engineering from day one.",
    deliverables: [
      "Feasibility & pathway assessment",
      "ISO 14971 risk management plan",
    ],
  },
  {
    step: "03",
    title: "User Needs & Design Inputs",
    shortDesc: "Measurable requirements lock",
    owner: "R&D & Clinical Stakeholders",
    typicalTiming: "",
    detail:
      "Translate stakeholder needs, intended clinical use, safety expectations, and applicable standards into unambiguous, testable design input specifications under formal approval control.",
    deliverables: [
      "Approved user needs document",
      "Design input specification matrix",
    ],
  },
  {
    step: "04",
    title: "Design Outputs & Prototypes",
    shortDesc: "Drawings, BOM & specs",
    owner: "Product Engineering Team",
    typicalTiming: "",
    detail:
      "Generate engineering drawings, software architecture specifications, materials definitions, labeling, packaging artwork, and iterative prototype evaluation histories traceable directly back to design inputs.",
    deliverables: [
      "Drawings, specifications & BOM drafts",
      "Prototype & refinement history records",
    ],
  },
  {
    step: "05",
    title: "Verification & Validation",
    shortDesc: "Bench, usability & clinical proof",
    owner: "V&V & Test Coordination",
    typicalTiming: "",
    detail:
      "Execute structured verification protocols confirming outputs meet inputs, followed by validation testing (including usability, performance, and clinical evidence) proving the finished device satisfies user needs and intended use.",
    deliverables: [
      "Verification protocols & test reports",
      "Usability, performance & clinical validation",
    ],
  },
  {
    step: "06",
    title: "Traceability & Design Transfer",
    shortDesc: "Matrix lock & manufacturing handover",
    owner: "Quality & Operations Teams",
    typicalTiming: "",
    detail:
      "Complete the full user need -> input -> output -> risk control -> V&V traceability matrix, verify revision control across all approved records, and transfer production specifications cleanly into the Medical Device File (MDF/DMR).",
    deliverables: [
      "End-to-end traceability matrix",
      "Design transfer checklist & release sign-off",
    ],
  },
  {
    step: "07",
    title: "Change Control & Audit Readiness",
    shortDesc: "Lifecycle updates & inspections",
    owner: "RA/QA Lifecycle Team",
    typicalTiming: "",
    detail:
      "Keep the design and development file continuously updated as post-market improvements, supplier updates, or regulatory findings trigger engineering changes, maintaining inspection readiness for FDA, Notified Bodies, and CDSCO.",
    deliverables: [
      "Change orders & revision history log",
      "Submission & inspection-ready DHF package",
    ],
  },
];

const qmsrMappingRows = [
  {
    legacy: "Design History File (DHF)",
    qmsr: "Design and Development File (ISO 13485 clause 7.3.10)",
    purpose:
      "Demonstrates the device was developed per the approved design plan, capturing user needs, inputs, outputs, risk files, V&V evidence, reviews, changes, and transfer records.",
  },
  {
    legacy: "Device Master Record (DMR)",
    qmsr: "Medical Device File (ISO 13485 clause 4.2.3)",
    purpose:
      "Holds the controlled specifications required to manufacture, inspect, label, package, and install the finished medical device consistently.",
  },
  {
    legacy: "Device History Record (DHR)",
    qmsr: "Production & Traceability Records (ISO 13485 clauses 7.5.1, 7.5.9)",
    purpose:
      "Documents the actual manufacturing history of each batch, lot, or unit proving production followed the approved specifications.",
  },
];

const differentiators = [
  {
    icon: Globe2,
    title: "Global Consulting Presence Across US, EU, India, UK & GCC Markets",
  },
  {
    icon: ShieldCheck,
    title: "DHF & Design Documentation Aligned with FDA QMSR & ISO 13485",
  },
  {
    icon: FileCheck2,
    title: "Support for FDA 510(k), PMA, CE Marking, UKCA, CDSCO & SFDA Submissions",
  },
  {
    icon: Award,
    title: "Senior Experience Across Medical Device Design Controls",
  },
];

const advantages = [
  {
    num: "01",
    title: "End-to-End Design Documentation & DHF Lifecycle Support",
  },
  {
    num: "02",
    title: "Deep Integration with ISO 13485 & Design Control Systems",
  },
  {
    num: "03",
    title: "Audit-Ready, Submission-Ready Documentation Packages",
  },
  {
    num: "04",
    title: "Strong Traceability, Risk Management & Change Control Expertise",
  },
];

const relatedServices = [
  {
    label: "Medical Device Quality Management System (ISO 13485)",
    to: "/services/iso-13485-implementation-certification-consulting",
  },
  {
    label: "EU MDR & CE Marking",
    to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
  },
  {
    label: "UKCA & MHRA Registration",
    to: "/services/uk-mhra-medical-device-registration-ukca",
  },
  {
    label: "US FDA (510(k), QMSR & Registration)",
    to: "/services/us-fda-medical-device-regulatory-consulting",
  },
  {
    label: "SFDA (Saudi Arabia) Registration",
    to: "/services/saudi-arabia-sfda-medical-device-registration-consulting",
  },
  {
    label: "CDSCO (India) Registration",
    to: "/services/cdsco-medical-device-registration-india",
  },
  {
    label: "Drug-Device Combination Product Consulting",
    to: "/services/drug-device-combination-product-consulting",
  },
  {
    label: "Regulatory Due Diligence for Medical Devices",
    to: "/services/medical-device-ivd-regulatory-due-diligence",
  },
  {
    label: "ANVISA (Brazil) Registration",
    to: "/services/brazil-anvisa-medical-device-registration-consulting",
  },
  {
    label: "TGA (Australia) Registration",
    to: "/services/australia-tga-medical-device-registration-consulting",
  },
  {
    label: "Health Canada Licensing",
    to: "/services/health-canada-medical-device-licensing-consulting",
  },
  {
    label: "MDSAP Audit Readiness",
    to: "/services/mdsap-audit-readiness-consulting",
  },
  {
    label: "Audit & Compliance Support",
    to: "/services/medical-device-audit-compliance-support",
  },
  {
    label: "Medsafe (New Zealand) Registration",
    to: "/services/new-zealand-medsafe-medical-device-registration-consulting",
  },
];

const faqs = [
  {
    q: "What is a Design History File (DHF)?",
    a: "A Design History File (DHF) is the controlled collection of records demonstrating that a medical device was developed in accordance with an approved design plan and applicable regulatory frameworks, including ISO 13485 and FDA design controls. Under the FDA Quality Management System Regulation (QMSR), this same body of records is formally termed the design and development file.",
  },
  {
    q: "Why is a Design History File important for medical devices?",
    a: "A DHF establishes objective, traceable proof covering the entire design and development lifecycle. It underpins regulatory submissions worldwide, supports inspections and Notified Body audits, and verifies consistent compliance with quality management system obligations.",
  },
  {
    q: "How can a Design History File consultant help?",
    a: "A specialist DHF consultant helps manufacturers author, review, and structure design documentation, build complete traceability matrices, remediate legacy compliance gaps, and confirm files satisfy updated FDA QMSR and ISO 13485 expectations before submission or inspection.",
  },
  {
    q: "What documents are included in a Design History File?",
    a: "A complete medical device DHF typically contains design and development plans, user needs, design inputs and outputs, ISO 14971 risk management records, verification and validation reports, phase-gate design reviews, engineering change records, and design transfer files. Historically, QSR split design records (DHF), manufacturing specifications (DMR), and batch history (DHR); under FDA QMSR these align directly with the design and development file, the medical device file, and production records.",
  },
  {
    q: "Is a Design History File required for FDA compliance?",
    a: "Yes, in substance. Under legacy 21 CFR 820.30(j), manufacturers had to keep a Design History File for each device type. Since FDA QMSR took effect on 2 February 2026, ISO 13485 clause 7.3.10 requires maintaining a design and development file instead, so compliance requirements now follow ISO 13485 while DHF remains the widely used industry name for the file.",
  },
];

function DhfDesignDocumentationPage() {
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
                  NKB Regovanta | Design History File &amp; Design Controls
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-tight text-white"
              >
                Design History File (DHF) &amp; Design Documentation Services for Medical Devices
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                NKB Regovanta delivers structured design and development documentation and DHF consulting covering feasibility, planning, design inputs and outputs, verification, validation, and lifecycle records expected by global medical device regulators. We partner with manufacturers to build complete, compliant, inspection-ready DHFs that accelerate worldwide approvals while reinforcing internal quality management systems.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Take the Next Step - Contact Us
                </Link>
                <a
                  href="#dhf-portfolio"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
                >
                  Explore 9 DHF Service Areas <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-white shadow-2xl">
                <img
                  src="/assets/brain/technical_documentation_hero_1786399660256.webp"
                  alt="Design History File (DHF) and Medical Device Design Documentation Services"
                  className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. QUICK ACTION BAND */}
      <section className="bg-gradient-to-r from-[#0a1d3d] via-[#123060] to-[#0a1d3d] text-white border-y border-[#d4b06a]/40 py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
              Take the Next Step
            </p>
            <p className="font-display text-lg sm:text-xl font-extrabold text-white mt-1">
              Connect with our senior consultants to discuss your next medical device DHF or design control program.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-extrabold text-[#0e2448] hover:bg-[#f3dca6] transition-colors shrink-0 shadow-sm"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3. 9-AREA DHF SERVICES PORTFOLIO */}
      <section id="dhf-portfolio" className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Services Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              NKB Regovanta Medical Device DHF Services Portfolio
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Nine integrated workstreams make up our medical device DHF services, spanning design strategy and V&amp;V documentation through full file compilation, gap remediation, and regulatory submission support.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {dhfPortfolio.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="group rounded-2xl border border-[#c2d2e6] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6] transition-colors group-hover:bg-[#16386e]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-lg font-black text-[#c2d2e6] group-hover:text-[#d4b06a] transition-colors">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold leading-snug text-[#0e2448] mb-3">
                    {item.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <CosmeticReveal direction="up">
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-6 sm:p-8 shadow-md">
              <p className="text-sm sm:text-base leading-relaxed text-blue-100/95">
                Executing comprehensive medical device DHF services demands uninterrupted continuity from early product feasibility studies into formal design and development. Our structured methodology ensures every design history file reviewed by regulators maintains clear, auditable traceability across design inputs, outputs, verification, and validation records.
              </p>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 4. INTERACTIVE DHF LIFECYCLE FLOWCHART & QMSR MAPPING */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <InteractiveComplianceFlowchart
            eyebrow="DHF Lifecycle Architecture"
            heading="Interactive Design History File & Design Control Workflow"
            subheading="Select any stage below to inspect design control accountability, key records, and traceability gates from planning through inspection readiness."
            stages={dhfWorkflowStages}
          />

          <div className="space-y-5">
            <CosmeticReveal direction="up" className="max-w-3xl">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                Legacy QSR to FDA QMSR Alignment
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
                DHF vs DMR vs DHR Under FDA QMSR (Effective 2 February 2026)
              </h2>
            </CosmeticReveal>

            <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#0e2448] text-white">
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Legacy QSR Term
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Current FDA QMSR / ISO 13485 Equivalent
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Core Regulatory Role
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6edf6]">
                  {qmsrMappingRows.map((row, idx) => (
                    <tr
                      key={row.legacy}
                      className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}
                    >
                      <td className="px-6 py-4 text-sm font-extrabold text-[#0e2448]">
                        {row.legacy}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-[#0b7261]">
                        {row.qmsr}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#16263d]">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHAT SETS US APART AS A DHF CONSULTANT */}
      <section className="py-14 lg:py-16 bg-gradient-to-b from-[#eef4fc] via-[#f6f9fd] to-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                Global Exposure &amp; Execution
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-2">
                What Sets Us Apart as a Design History File Consultant
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#16263d]">
                Global regulatory exposure, structured engineering thinking, and execution-ready expertise.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {differentiators.map((d) => {
                const Icon = d.icon;
                return (
                  <div
                    key={d.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#c2d2e6] bg-white p-5 shadow-xs transition-all hover:border-[#d4b06a] hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-sm sm:text-[15px] font-extrabold leading-snug text-[#0e2448]">
                      {d.title}
                    </h3>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
              <p>
                <strong>Audit-ready DHF &amp; design controls:</strong> We build regulatory-ready design documentation by uniting risk management, design controls, and validation evidence inside one cohesive DHF, supporting confident FDA, ISO, and Notified Body audit outcomes.
              </p>
              <p>
                Our medical device DHF services track your product from approved design plan through manufacturing transfer. Every design history file inspected by regulators should trace inputs, outputs, verification, validation, and engineering changes inside a single controlled record. We keep that file synchronized as your device evolves and link feasibility and development records directly to your QMS, US FDA, and CE Marking submissions.
              </p>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#c2d2e6] bg-white shadow-xl">
              <img
                src="/assets/brain/qms_inspection_office.jpg"
                alt="Medical Device Design Control and ISO 13485 Audit Inspection Readiness"
                loading="lazy"
                className="w-full h-[300px] sm:h-[380px] object-cover object-center"
              />
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 6. NKB REGOVANTA DHF CONSULTING ADVANTAGE */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/40 bg-white shadow-xl">
              <img
                src="/assets/brain/insight_fda_qmsr_1786440932587.webp"
                alt="FDA QMSR and ISO 13485 Clause 7.3 Design and Development File Integration"
                loading="lazy"
                className="w-full h-[290px] sm:h-[360px] object-cover object-center"
              />
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div>
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                Why Partner With NKB Regovanta
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-2">
                NKB Regovanta DHF Consulting Advantage
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
                Comprehensive design and development documentation and DHF consulting engineered for regulatory compliance, traceability, and audit readiness across global medical device markets.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {advantages.map((adv) => (
                <div
                  key={adv.num}
                  className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-5 shadow-xs flex items-start gap-3.5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0e2448] text-xs font-extrabold text-[#f3dca6]">
                    {adv.num}
                  </span>
                  <h3 className="font-display text-sm sm:text-[15px] font-extrabold leading-snug text-[#0e2448]">
                    {adv.title}
                  </h3>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
              Working alongside experienced design history file specialists ensures your technical documentation aligns cleanly with updated FDA QMSR and ISO 13485 standards. By embedding design controls inside a mature quality management system (QMS), we streamline multi-market submissions including US FDA and CE Marking.
            </p>
          </CosmeticReveal>
        </div>
      </section>

      {/* 7. YOU MIGHT ALSO BE INTERESTED IN */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Connected Services
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
              You Might Also Be Interested In
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {relatedServices.map((srv) => (
              <Link
                key={srv.to}
                to={srv.to}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#c2d2e6] bg-white px-4 py-4 text-sm font-bold text-[#0e2448] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#d4b06a] hover:text-[#a67c2e] hover:shadow-md"
              >
                <span className="leading-snug">{srv.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#d4b06a] transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              DHF Knowledge Base
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Design History File Medical Device FAQs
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

      {/* 9. CLOSING CONSULTATION CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Need Compliant Design Documentation or an Audit-Ready DHF?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Talk to a senior design history file consultant about structuring your DHF, remediating ISO 13485 clause 7.3 gaps, and preparing FDA QMSR or global design documentation.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Talk to a DHF Consultant <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
