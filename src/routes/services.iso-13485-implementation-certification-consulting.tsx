import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cog,
  FileText,
  Globe2,
  Lightbulb,
  LineChart,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import imgISO from "@/assets/iso.optimized.webp";

export const Route = createFileRoute("/services/iso-13485-implementation-certification-consulting")({
  head: () => ({
    meta: [
      { title: "ISO 13485 Implementation Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert ISO 13485:2016 QMS implementation, certification consulting, FDA QMSR alignment, ISO 14971 risk management, and mock audits.",
      },
      { property: "og:title", content: "ISO 13485 Implementation Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert ISO 13485:2016 QMS implementation, certification consulting, FDA QMSR alignment, ISO 14971 risk management, and mock audits.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/iso-13485-implementation-certification-consulting" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ISO 13485 Implementation Consultant | NKB Regovanta" },
      { name: "twitter:description", content: "Expert ISO 13485:2016 QMS implementation, certification consulting, FDA QMSR alignment, ISO 14971 risk management, and mock audits." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/services/iso-13485-implementation-certification-consulting" },
    ],
  }),
  component: Iso13485,
});

const approach = [
  { icon: Search, title: "Gap Assessment", desc: "Identify gaps & opportunities." },
  { icon: ClipboardCheck, title: "QMS Design", desc: "Build a risk-based QMS framework." },
  { icon: Cog, title: "Implementation", desc: "Document, implement & train your team." },
  { icon: ClipboardCheck, title: "Internal Audit", desc: "Ensure readiness with internal audits." },
  { icon: LineChart, title: "Management Review", desc: "Drive continual improvement." },
  { icon: ShieldCheck, title: "Certification Support", desc: "Support through certification audit." },
];

const trusted = [
  { icon: Users, title: "Experienced QMS Experts" },
  { icon: ClipboardCheck, title: "Proven Methodologies" },
  { icon: ShieldCheck, title: "Regulatory Compliance" },
  { icon: LineChart, title: "Improved Quality & Efficiency" },
  { icon: Globe2, title: "Global Industry Experience" },
];

function Iso13485() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-white overflow-hidden" style={{ maxHeight: 280 }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 items-stretch h-[280px]">
          {/* Left */}
          <div className="flex flex-col justify-center py-6 pr-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy mb-3">ISO 13485</p>
            <h1 data-lock-h1 className="font-display font-extrabold leading-tight text-navy" style={{ fontSize: "clamp(26px, 3vw, 38px)" }}>
              ISO 13485 Implementation &amp;{" "}<br />Certification Consulting
            </h1>
            <p className="mt-2 text-sm font-bold text-accent">
              Build a QMS That Works Beyond Certification
            </p>
            <p className="mt-4 text-[13.5px] text-navy/70 leading-relaxed max-w-sm">
              End-to-end support for ISO 13485 Quality Management System implementation and certification.
            </p>
          </div>

          {/* Right - image flush to edge, no extra padding */}
          <div className="relative hidden lg:block h-full">
            <img width={1022} height={406}
              src={imgISO}
              alt="ISO 13485 Certification"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ── Implementation Approach ── */}
      <section className="py-10 border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[15px] font-bold text-navy mb-8">Our ISO 13485 Implementation Approach</h2>
          <div className="flex flex-wrap justify-center items-start gap-0">
            {approach.map((a, i) => (
              <div key={a.title} className="flex items-start gap-4">
                <div className="flex flex-col items-center text-center w-[110px]">
                  <div className="mb-3">
                    <a.icon className="h-8 w-8 text-navy" />
                  </div>
                  <h3 className="text-[11.5px] font-bold text-navy">{a.title}</h3>
                  <p className="mt-1 text-[11px] text-navy/60 leading-snug">{a.desc}</p>
                </div>
                {i < approach.length - 1 && (
                  <div className="text-navy/30 font-bold text-lg mt-3 mx-1">›</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trusted By ── */}
      <section className="py-10 border-t border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-[14px] font-bold text-navy mb-7">Trusted by Medical Device Companies Worldwide</h3>
          <div className="flex flex-nowrap justify-center items-center gap-0 overflow-x-auto">
            {trusted.map((t, i) => (
              <Fragment key={t.title}>
                <div key={t.title} className="flex items-center gap-2 px-4 shrink-0">
                  <t.icon className="h-4 w-4 text-navy shrink-0" />
                  <span className="text-[11.5px] font-semibold text-navy whitespace-nowrap">{t.title}</span>
                </div>
                {i < trusted.length - 1 && (
                  <div className="w-px h-5 bg-border shrink-0" />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline, Flowchart, India MDR 2017 Alignment & Essential Tips ── */}
      <section className="py-12 sm:py-16 border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-5 sm:p-6 border border-[#c29b57]/30 shadow-lg text-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Certification Timeline</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1.5 leading-snug">6 to 9 Months</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Notified Body Audit</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1.5 leading-snug">2 to 10 Days (Org Size)</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">India MDR Alignment</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1.5 leading-snug">Fifth Schedule QMS / MD &amp; IVD</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Certificate Validity</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1.5 leading-snug">3-Year Cycle (Surveillance Audits)</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Visual Certification Process</p>
              <h2 className="font-display text-2xl font-extrabold text-navy mt-1">
                ISO 13485 QMS Implementation &amp; Notified Body Audit Flowchart
              </h2>
            </div>
            <svg
              viewBox="0 0 1120 330"
              role="img"
              aria-label="Six-stage ISO 13485 certification flowchart from scope definition and notified body selection to QMS setup, PDCA operation, internal audit, and accredited certification grant"
              className="w-full h-auto bg-surface rounded-md border border-slate-200 p-2"
            >
              <defs>
                <marker id="iso-flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>
              <line x1="340" y1="76" x2="396" y2="76" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#iso-flow-arrow)" />
              <line x1="720" y1="76" x2="776" y2="76" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#iso-flow-arrow)" />
              <line x1="940" y1="132" x2="940" y2="192" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#iso-flow-arrow)" />
              <line x1="780" y1="252" x2="724" y2="252" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#iso-flow-arrow)" />
              <line x1="400" y1="252" x2="344" y2="252" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#iso-flow-arrow)" />
              {[
                { x: 20, y: 20, s: "STEP 01", t: "Define Scope & Gap", sub: "MD / IVD Product Coverage" },
                { x: 400, y: 20, s: "STEP 02", t: "Select Notified Body", sub: "Match Target Regulatory Markets" },
                { x: 780, y: 20, s: "STEP 03", t: "Build QMS & SOPs", sub: "Quality Manual & 5th Schedule" },
                { x: 780, y: 196, s: "STEP 04", t: "Operate PDCA Cycle", sub: "Execute & Train Plant Teams" },
                { x: 400, y: 196, s: "STEP 05", t: "Internal & Pre-Audit", sub: "Verify CAPA & Record Readiness" },
                { x: 20, y: 196, s: "STEP 06", t: "NB Certification Audit", sub: "2-10 Days Audit & ISO Issue", final: true },
              ].map((b) => (
                <g key={b.s}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width="320"
                    height="112"
                    rx="4"
                    fill={b.final ? "#0b274e" : "#ffffff"}
                    stroke={b.final ? "#dca85b" : "#cbd5e1"}
                    strokeWidth={b.final ? "2.2" : "1.5"}
                  />
                  <text x={b.x + 160} y={b.y + 28} textAnchor="middle" fill={b.final ? "#dca85b" : "#0b3a96"} fontSize="11" fontWeight="800">
                    {b.s}
                  </text>
                  <text x={b.x + 160} y={b.y + 58} textAnchor="middle" fill={b.final ? "#ffffff" : "#0f2340"} fontSize="13.5" fontWeight="800">
                    {b.t}
                  </text>
                  <text x={b.x + 160} y={b.y + 84} textAnchor="middle" fill={b.final ? "#cbd5e1" : "#475569"} fontSize="11" fontWeight="600">
                    {b.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 rounded-md border border-slate-200 bg-surface p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                <FileText className="h-4 w-4" />
                <span>Important ISO 13485 Documents</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  "Quality Management System Manual",
                  "Medical Device / IVD Technical Files",
                  "Document & Record Control Procedures",
                  "Mandatory Personnel Training Procedures",
                  "Design & Development Control Records",
                  "Responsibility & Authority Matrices",
                  "Internal Audit & Management Review Logs",
                  "CAPA, Risk (ISO 14971) & Traceability SOPs",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0b3a96] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-md border border-amber-200 bg-amber-50/50 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <Lightbulb className="h-4 w-4" />
                <span>Essential Tips &amp; India CDSCO MDR Alignment</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Plan QMS implementation at least 6 to 9 months ahead of CDSCO Form MD-3, MD-4, MD-7, or MD-8 manufacturing filings.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Harmonize ISO 13485 clauses directly with MDR 2017 Fifth Schedule requirements so one QMS passes both Notified Body and CDSCO inspections.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Certification fees vary based on employee headcount, cleanroom scope, and Accredited Notified Body accreditation track.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-surface p-6 space-y-4">
            <h3 className="text-base font-extrabold text-navy">Frequently Asked Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              {[
                {
                  q: "Does ISO 13485:2016 compliance replace statutory GMP obligations?",
                  a: "No. GMP regulations (such as MDR 2017 Fifth Schedule in India or FDA QMSR in the US) are statutory legal mandates, while ISO 13485:2016 is a voluntary international standard used to demonstrate compliant QMS operations.",
                },
                {
                  q: "Is an ISO 9001 certificate sufficient for medical device manufacturers?",
                  a: "No. ISO 9001 lacks medical-device-specific controls for risk management (ISO 14971), cleanroom controls, technical Device Master Files, and post-market vigilance.",
                },
                {
                  q: "What is the current ISO 13485 revision and typical timeline?",
                  a: "ISO 13485:2016 (published March 2016) is the current standard. Full implementation through Notified Body certification typically requires 6 to 9 months.",
                },
                {
                  q: "Are product testing protocols part of ISO 13485 certification?",
                  a: "ISO 13485 audits verify QMS documentation, verification/validation controls, and traceability procedures rather than acting as a standalone laboratory testing standard.",
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-sm border border-slate-200 bg-white p-4 space-y-1.5">
                  <h4 className="font-extrabold text-navy">{faq.q}</h4>
                  <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-surface p-6 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-navy">
              India ISO 13485 &amp; CDSCO Manufacturing Pathways
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "India ISO 13485 Assistance", to: "/services/india/iso-13485-certification-assistance" },
                { label: "Class A & B Mfg (MD-3 / MD-5)", to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
                { label: "Class C & D Mfg (MD-7 / MD-9)", to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
                { label: "Medical Device Manufacturers Hub", to: "/india-regulatory-services/medical-device-for-manufacturer" },
              ].map((rel) => (
                <Link
                  key={rel.to}
                  to={rel.to as "/"}
                  className="flex items-center justify-between gap-2 rounded-sm border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-navy hover:border-[#0b3a96] hover:text-[#0b3a96] transition"
                >
                  <span>{rel.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Band ── */}
      <section className="bg-navy text-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-[17px] font-bold text-white">Let's strengthen your Quality Management System.</h2>
            <p className="mt-1 text-[13px] text-white/75">Partner with NKB for ISO 13485 success.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-white text-navy font-semibold px-8 py-3 text-[13.5px] transition-colors hover:bg-white/90 shrink-0"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
