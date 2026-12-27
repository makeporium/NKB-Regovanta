import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";
import nzHeroImg from "@/assets/nz-hero-auckland.optimized.webp";

export type NzHeroVariant = "harbour-pine" | "silver-fern" | "tasman-banner";

export interface NzSubpageData {
  heroVariant?: NzHeroVariant;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  ctaLabel: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  highlightTitle: string;
  highlightPoints: string[];
  tableHeading: string;
  tableHeaders: [string, string, string];
  tableRows: { col1: string; col2: string; col3: string }[];
  pillarsHeading: string;
  pillarsSubheading: string;
  pillars: { title: string; desc: string }[];
  triggersTitle?: string;
  triggers: string[];
  challengesTitle?: string;
  challenges: string[];
  supportTitle: string;
  supportItems: string[];
  principleTitle: string;
  principleText: string;
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; to: string }[];
  bottomCtaTitle: string;
  bottomCtaDesc: string;
}

function NzSubpageHero({ data }: { data: NzSubpageData }) {
  const variant = data.heroVariant ?? "harbour-pine";

  if (variant === "silver-fern") {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f6f8f7] via-[#edf3f1] to-[#dfe9e6] border-b border-[#bdd0cb]">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0b4f4a] via-[#1f7a6e] to-[#0e2448]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/services/new-zealand-medsafe-medical-device-registration-consulting"
            className="inline-flex items-center gap-2 text-[#0b4f4a]/80 hover:text-[#07162e] transition-colors mb-6 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> Back to New Zealand Medsafe Hub
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border-2 border-[#0b4f4a]/25 bg-[#0b4f4a]/5" />
                <div className="relative overflow-hidden rounded-2xl border border-[#b4ccc6] bg-white shadow-xl">
                  <img
                    src={nzHeroImg}
                    alt={data.h1}
                    className="w-full h-[250px] sm:h-[310px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-5 border-l-4 border-[#0b4f4a] pl-6">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b4f4a]">
                  {data.eyebrow}
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[#0a2321]"
              >
                {data.h1}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#1d3c39] max-w-2xl">
                {data.heroSummary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0b4f4a] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#073633] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4 text-[#f3dca6]" /> {data.ctaLabel}
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0b4f4a]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0a2321] transition-all hover:border-[#0b4f4a]"
                >
                  View Requirements <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "tasman-banner") {
    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0b1f24] via-[#113138] to-[#17464e] text-white">
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-[34rem] rounded-full bg-[#2dd4bf]/12 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/services/new-zealand-medsafe-medical-device-registration-consulting"
            className="inline-flex items-center gap-2 text-teal-100/80 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> Back to New Zealand Medsafe Hub
          </Link>

          <CosmeticReveal direction="up" className="max-w-4xl space-y-5">
            <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                {data.eyebrow}
              </span>
            </div>

            <h1
              data-lock-h1
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.07] tracking-tight text-white"
            >
              {data.h1}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-teal-50/90 max-w-3xl">
              {data.heroSummary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0b1f24] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" /> {data.ctaLabel}
              </Link>
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20"
              >
                View Requirements <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
              </a>
            </div>
          </CosmeticReveal>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {data.highlightPoints.slice(0, 3).map((pt) => (
              <div
                key={pt}
                className="flex items-start gap-2.5 rounded-xl border border-white/20 bg-white/[0.08] p-4 backdrop-blur-xs"
              >
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#f3dca6] mt-0.5" />
                <span className="text-xs sm:text-[13px] font-medium text-teal-50/95 leading-snug">
                  {pt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#0c1d21] text-white">
      <div className="absolute inset-0">
        <img
          src={nzHeroImg}
          alt={data.h1}
          className="h-full w-full object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1d21] via-[#0f292e]/92 to-[#143d44]/65" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#2dd4bf] via-[#d4b06a] to-[#0e2448]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <Link
          to="/services/new-zealand-medsafe-medical-device-registration-consulting"
          className="inline-flex items-center gap-2 text-teal-100/80 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" /> Back to New Zealand Medsafe Hub
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <CosmeticReveal direction="left" className="lg:col-span-8 space-y-5">
            <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                {data.eyebrow}
              </span>
            </div>

            <h1
              data-lock-h1
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.07] tracking-tight text-white"
            >
              {data.h1}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-teal-50/90 max-w-2xl">
              {data.heroSummary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0c1d21] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" /> {data.ctaLabel}
              </Link>
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20"
              >
                View Requirements <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
              </a>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-4">
            <div className="rounded-2xl border border-[#d4b06a]/40 bg-[#0b1d22]/80 p-5 backdrop-blur-md shadow-2xl space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                Medsafe &amp; WAND Legal Status
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                TPA 2023 repealed December 2024: Medsafe &amp; WAND remain fully active under Medicines Act 1981 and 2003 Regulations.
              </p>
              <p className="text-[11px] text-teal-100/85">
                30-day statutory WAND notification for devices; IVDs currently exempt from mandatory notification.
              </p>
            </div>
          </CosmeticReveal>
        </div>
      </div>
    </section>
  );
}

export function NzSubpageLayout({ data }: { data: NzSubpageData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <NzSubpageHero data={data} />

      {/* 2. Regulatory Overview + Key Takeaways */}
      <section id="overview" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Regulatory Overview
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              {data.overviewHeading}
            </h2>
            {data.overviewParagraphs.map((p) => (
              <p key={p} className="text-sm sm:text-base leading-relaxed text-[#16263d]">
                {p}
              </p>
            ))}
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 space-y-4 shadow-md">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                <ShieldCheck className="h-4 w-4 text-[#d4b06a]" /> Key Takeaways
              </div>
              <h3 className="font-display text-xl font-extrabold">{data.highlightTitle}</h3>
              <ul className="space-y-3">
                {data.highlightPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-blue-100/95">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 3. Structured Reference Table */}
      <section className="py-14 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <CosmeticReveal direction="up">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Regulatory Matrix
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
              {data.tableHeading}
            </h2>
          </CosmeticReveal>

          <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#0b4f4a] text-white">
                  {data.tableHeaders.map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6edf6]">
                {data.tableRows.map((row, idx) => (
                  <tr
                    key={row.col1}
                    className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}
                  >
                    <td className="px-6 py-4 text-sm font-extrabold text-[#0e2448]">
                      {row.col1}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#16263d]">{row.col2}</td>
                    <td className="px-6 py-4 text-sm text-[#16263d]">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. 6 Numbered Scope Pillars */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Key Compliance Pillars
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
              {data.pillarsHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d] leading-relaxed">
              {data.pillarsSubheading}
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.pillars.map((p, idx) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b4f4a] text-xs font-extrabold text-[#f3dca6]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#0e2448]">{p.title}</h3>
                <p className="text-sm text-[#16263d] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Original Triggers & Challenges */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <CosmeticReveal direction="left">
            <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-8 shadow-sm">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b4f4a] mb-3">
                Key Triggers
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-5">
                {data.triggersTitle ?? "When This Support Is Needed"}
              </h2>
              <ul className="space-y-3">
                {data.triggers.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-3.5 text-sm leading-relaxed text-[#16263d]"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b7261] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div className="h-full rounded-2xl border-2 border-[#d4b06a]/55 bg-gradient-to-br from-[#fffaf0] to-[#f8edd4] p-7 sm:p-8 shadow-sm">
              <span className="inline-block border-b-2 border-[#b4832c] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#8c641e] mb-3">
                Risk &amp; Readiness Review
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-5">
                {data.challengesTitle ?? "What We Challenge Before Submission"}
              </h2>
              <ul className="space-y-3">
                {data.challenges.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#e3cfa2] bg-white p-3.5 text-sm leading-relaxed text-[#16263d]"
                  >
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-[#b4832c] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 6. Full Support Checklist, Principle & Related Links */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b4f4a] mb-2">
              Deliverables &amp; Scope
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              {data.supportTitle}
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.supportItems.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0b7261] mt-0.5" />
                <span className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#16263d]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <CosmeticReveal direction="up">
            <div className="rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0b1f24] via-[#0e3238] to-[#164a4f] text-white p-6 sm:p-8 shadow-lg">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3dca6] mb-2">
                {data.principleTitle}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-teal-50/95">
                {data.principleText}
              </p>
            </div>
          </CosmeticReveal>

          <div className="pt-2">
            <h3 className="font-display text-lg font-extrabold text-[#0e2448] mb-4">
              Related New Zealand Medsafe Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {data.relatedLinks.map((lnk) => (
                <Link
                  key={lnk.to}
                  to={lnk.to}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#c2d2e6] bg-[#f8fafd] px-4 py-3.5 text-sm font-bold text-[#0e2448] hover:border-[#d4b06a] hover:text-[#0b4f4a] transition-colors shadow-xs"
                >
                  <span>{lnk.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive FAQs */}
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
            {data.faqs.map((faq, idx) => {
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

      {/* 8. Final CTA */}
      <section className="bg-gradient-to-r from-[#0b1f24] via-[#0f363c] to-[#0e2448] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {data.bottomCtaTitle}
            </h2>
            <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed">
              {data.bottomCtaDesc}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#0b1f24] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule NZ Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
