import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Globe2,
  ShieldCheck,
  AlertTriangle,
  Building2,
  BookOpen,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "US FDA BIMO Audit & Inspection Readiness | NKB Regovanta" },
      {
        name: "description",
        content:
          "US FDA Bioresearch Monitoring (BIMO) audit readiness for medical devices, IVDs, CROs, IRBs, and sponsors under 21 CFR Parts 50, 54, 56, 58, 809, and 812.",
      },
      {
        property: "og:title",
        content: "US FDA BIMO Audit & Inspection Readiness | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "US FDA Bioresearch Monitoring (BIMO) audit readiness for medical devices, IVDs, CROs, IRBs, and sponsors under 21 CFR Parts 50, 54, 56, 58, 809, and 812.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "US FDA BIMO Audit & Inspection Readiness | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "US FDA Bioresearch Monitoring (BIMO) audit readiness for medical devices, IVDs, CROs, IRBs, and sponsors under 21 CFR Parts 50, 54, 56, 58, 809, and 812.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
      },
    ],
  }),
  component: FdaBimoAuditPage,
});

const bimoObjectives = [
  "Audit clinical data submitted to support premarket applications",
  "Inspect ongoing clinical research sites and protocol execution",
  "Inspect non-clinical testing laboratories for GLP conformity",
  "Inspect Institutional Review Boards (IRBs) overseeing subject safety",
];

const sixCenters = [
  { code: "CDRH", name: "Center for Devices and Radiological Health" },
  { code: "CDER", name: "Center for Drug Evaluation and Research" },
  { code: "CBER", name: "Center for Biologics Evaluation and Research" },
  { code: "CFSAN", name: "Center for Food Safety and Applied Nutrition" },
  { code: "CTP", name: "Center for Tobacco Products" },
  { code: "CVM", name: "Center for Veterinary Medicine" },
];

const coveredEntities = [
  "Non-clinical testing laboratories subject to Good Laboratory Practice (GLP) rules",
  "Clinical investigators subject to Good Clinical Practice (GCP) requirements",
  "Study sponsors overseeing FDA-regulated investigations",
  "Contract Research Organizations (CROs)",
  "Clinical trial monitors verifying source data and protocol adherence",
  "In vivo bioequivalence facilities",
  "Institutional Review Boards (IRBs)",
];

const sevenPrograms = [
  {
    num: "01",
    title: "Clinical Investigator (CI) & Sponsor Investigator (SI) Inspection",
    desc: "Evaluates site-level protocol execution, informed consent records, source documentation, and adverse event reporting.",
  },
  {
    num: "02",
    title: "Institutional Review Board (IRB) Inspection",
    desc: "Reviews ethics committee composition, continuing review schedules, meeting minutes, and human subject protections.",
  },
  {
    num: "03",
    title: "CRO / Sponsor / Monitor Inspection",
    desc: "Assesses study oversight, investigator selection, monitoring visit reports, and data management controls.",
  },
  {
    num: "04",
    title: "Good Laboratory Practice (GLP) Inspection",
    desc: "Examines non-clinical laboratory quality systems, instrument calibration, raw data traceability, and final study reports.",
  },
  {
    num: "05",
    title: "Bioequivalence-Bioavailability (BEQ) Inspection",
    desc: "Audits analytical and clinical phases of BEQ studies to validate study reproducibility and integrity.",
  },
  {
    num: "06",
    title: "Post-Marketing Adverse Drug Experience (PADE) Inspection",
    desc: "Verifies timely safety surveillance capture, triage, and regulatory escalation after market launch.",
  },
  {
    num: "07",
    title: "Risk Evaluation & Mitigation Strategy (REMS) Inspection",
    desc: "Checks implementation and documentation of required risk-minimization controls and assessments.",
  },
];

const cfrRules = [
  { part: "21 CFR Part 50", title: "Protection of Human Subjects" },
  { part: "21 CFR Part 54", title: "Financial Disclosure by Clinical Investigators" },
  { part: "21 CFR Part 56", title: "Institutional Review Boards (IRBs)" },
  { part: "21 CFR Part 58", title: "Good Laboratory Practice for Non-Clinical Studies" },
  { part: "21 CFR Part 809", title: "In Vitro Diagnostic (IVD) Products for Human Use" },
  { part: "21 CFR Part 812", title: "Investigational Device Exemptions (IDE)" },
];

const auditOutcomes = [
  {
    code: "NAI",
    title: "No Action Indicated",
    color: "bg-emerald-50 border-emerald-200 text-emerald-900",
    badge: "bg-emerald-600 text-white",
    desc: "The FDA field investigator identified no objectionable practices or only minor observations that do not warrant further regulatory action.",
  },
  {
    code: "VAI",
    title: "Voluntary Action Indicated",
    color: "bg-amber-50 border-amber-200 text-amber-900",
    badge: "bg-amber-600 text-white",
    desc: "Objectionable conditions or practices were found during the inspection, but they do not meet the threshold for formal administrative action.",
  },
  {
    code: "OAI",
    title: "Official Action Indicated",
    color: "bg-rose-50 border-rose-200 text-rose-900",
    badge: "bg-rose-600 text-white",
    desc: "Significant objectionable practices were observed that compromise data integrity or human subject rights, potentially triggering regulatory escalation.",
  },
];

const commonFindings = [
  "Failure to maintain complete, accurate, and traceable study records",
  "Deviations from the approved investigational plan or protocol",
  "Failure to comply with applicable 21 CFR regulations",
  "Inadequate monitoring of clinical sites and study protocols",
  "Insufficient protection of human subjects or informed consent gaps",
  "Inadequate accountability and tracking of the investigational product",
];

function FdaBimoAuditPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "US FDA BIMO Audit & Clinical Inspection Readiness",
      url: "https://www.nkbregovanta.com/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
      description:
        "Comprehensive US FDA Bioresearch Monitoring (BIMO) audit preparation covering GLP, GCP, IRB, sponsor, CRO, and IDE clinical compliance.",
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
          name: "US FDA Consulting",
          item: "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "BIMO Audit Readiness",
          item: "https://www.nkbregovanta.com/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero: Executive Midnight Navy */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#15396e] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-200 mb-5">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <Link to="/services/us-fda-medical-device-regulatory-consulting" className="hover:text-white">
              US FDA
            </Link>
            <span>/</span>
            <span className="text-[#e7c985]">BIMO Audit Readiness</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-8 space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d4b06a]/40 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#f0d394]">
                <ClipboardCheck className="h-3.5 w-3.5" /> US FDA Bioresearch Monitoring Program
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                US FDA BIMO Audit &amp; Clinical Inspection Readiness
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-3xl">
                Established in 1977, the FDA Bioresearch Monitoring (BIMO) program conducts on-site inspections and data audits to monitor the conduct and reporting of FDA-regulated research. It protects the quality and integrity of data submitted in marketing applications while safeguarding the rights and welfare of human and animal subjects.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0a192f] hover:bg-[#e1c07d] transition-colors"
                >
                  Schedule BIMO Readiness Review <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services/us-fda-medical-device-regulatory-consulting"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Back to US FDA Overview
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-4">
              <div className="rounded-2xl border border-[#d4b06a]/30 bg-white/[0.06] p-6 backdrop-blur-xs space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#e7c985]">
                  Program Snapshot
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display text-3xl font-black text-white">1977</p>
                    <p className="text-xs text-blue-200">Program Established</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-black text-[#e7c985]">1,000+</p>
                    <p className="text-xs text-blue-200">Annual Inspections</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-black text-white">6</p>
                    <p className="text-xs text-blue-200">FDA Product Centers</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-black text-[#e7c985]">7</p>
                    <p className="text-xs text-blue-200">Compliance Programs</p>
                  </div>
                </div>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Objectives + Covered Products & Centers */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <CosmeticReveal direction="left" className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Key Objectives of the BIMO Program
            </h2>
            <p className="text-sm sm:text-base text-[#42556f] leading-relaxed">
              With over 1,000 inspections carried out annually, BIMO verifies whether research sites, sponsors, and laboratories generate reliable, audit-ready evidence.
            </p>
            <ul className="space-y-3 pt-2">
              {bimoObjectives.map((obj) => (
                <li key={obj} className="flex items-start gap-3 rounded-lg border border-[#dce4f0] bg-[#f7faff] p-3.5 text-sm font-medium text-[#1b3152]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Products &amp; FDA Centers Under BIMO
            </h2>
            <p className="text-sm sm:text-base text-[#42556f] leading-relaxed">
              BIMO applies to medical devices, drugs, biologics, food, tobacco, and veterinary products overseen by the six FDA product centers:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {sixCenters.map((c) => (
                <div key={c.code} className="rounded-lg border border-[#d6e0ee] bg-white p-4 shadow-2xs">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#b48c46]">{c.code}</p>
                  <p className="text-sm font-bold text-[#0e2448] mt-1">{c.name}</p>
                </div>
              ))}
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* Entities & 7 Multi-Center Compliance Programs */}
      <section className="py-14 bg-[#f1f5fb] border-y border-[#dce4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">Scope &amp; Governance</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
              Companies &amp; Seven Multi-Center Compliance Programs
            </h2>
            <p className="text-sm sm:text-base text-[#42556f] mt-2 leading-relaxed">
              Both domestic and international organizations conducting FDA-regulated research may be inspected at any time under these seven multi-center programs.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sevenPrograms.map((p) => (
              <div key={p.num} className="rounded-xl border border-[#cdd8e7] bg-white p-5 shadow-2xs hover:border-[#c29b57] transition-colors">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0e2448] text-xs font-extrabold text-[#d4b06a]">
                  {p.num}
                </span>
                <h3 className="font-display text-base font-extrabold text-[#0e2448] mt-3">{p.title}</h3>
                <p className="text-sm text-[#4a5d78] mt-1.5 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#cdd8e7] bg-white p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Building2 className="h-5 w-5 text-[#c29b57]" />
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Entities Subject to BIMO Audits
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {coveredEntities.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#243b5c]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0b3a96] mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Applicable 21 CFR Regulations & Remote Regulatory Assessments */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
              <BookOpen className="h-4 w-4" /> Statutory Basis
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Applicable Regulations for BIMO Audits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {cfrRules.map((r) => (
                <div key={r.part} className="rounded-lg border border-[#d6e0ee] bg-[#f8fafd] p-4">
                  <p className="text-sm font-extrabold text-[#0b3a96]">{r.part}</p>
                  <p className="text-xs sm:text-sm text-[#324663] mt-1">{r.title}</p>
                </div>
              ))}
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0e2448] text-white p-6 sm:p-7 space-y-4 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e7c985]">
                <Globe2 className="h-4 w-4" /> Remote Evaluations
              </div>
              <h3 className="font-display text-xl font-extrabold">
                Remote Regulatory Assessments (RRAs)
              </h3>
              <p className="text-sm text-blue-100/90 leading-relaxed">
                During the COVID-19 pandemic, FDA introduced Remote Regulatory Assessments (RRAs) conducted via video teleconference to evaluate research records and processes remotely. Following the FDA guidance on Remote Interactive Evaluations issued in April 2021, RRA adoption expanded significantly.
              </p>
              <p className="text-sm text-[#f3dca6] leading-relaxed font-medium">
                Important note: RRAs are voluntary evaluations and are not legally equivalent to or a replacement for an on-site FDA inspection.
              </p>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* Audit Outcomes + Common Non-Conformances */}
      <section className="py-14 bg-[#f8fafd] border-t border-[#dce4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mb-6">
              Possible Outcomes of a BIMO Audit
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {auditOutcomes.map((o) => (
                <div key={o.code} className={`rounded-xl border p-6 space-y-3 ${o.color}`}>
                  <span className={`inline-flex rounded-md px-3 py-1 text-xs font-extrabold ${o.badge}`}>
                    {o.code}
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{o.title}</h3>
                  <p className="text-sm leading-relaxed opacity-90">{o.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <AlertTriangle className="h-5 w-5 text-[#c29b57]" />
              <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                Most Common Non-Conformances Issued Under BIMO
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {commonFindings.map((f) => (
                <div key={f} className="flex items-start gap-3 rounded-lg border border-[#e3e9f2] bg-[#fafbfd] p-3.5 text-sm text-[#243b5c]">
                  <FileSearch className="h-4 w-4 shrink-0 text-[#b48c46] mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#07162e] to-[#13366b] p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-extrabold">
                Need Support Preparing for an FDA BIMO Inspection?
              </h3>
              <p className="text-sm text-blue-100 mt-1.5 max-w-2xl">
                Our senior regulatory and quality consultants perform mock BIMO audits, gap assessments, CAPA remediation, and inspection-room readiness across domestic and international sites.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#0a192f] hover:bg-[#e1c07d] transition-colors shrink-0"
            >
              Speak to an FDA Expert <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
