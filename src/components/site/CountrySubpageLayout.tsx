import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export interface CountrySubpagePillar {
  title: string;
  desc: string;
}

export interface CountrySubpageTableRow {
  col1: string;
  col2: string;
  col3?: string;
}

export interface CountrySubpageFaq {
  q: string;
  a: string;
}

export interface CountrySubpageLink {
  label: string;
  to: string;
}

export interface CountrySubpageData {
  backTo: string;
  backLabel: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  ctaLabel: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  highlightTitle: string;
  highlightPoints: string[];
  pillarsHeading: string;
  pillarsSubheading: string;
  pillars: CountrySubpagePillar[];
  tableHeading?: string;
  tableHeaders?: string[];
  tableRows?: CountrySubpageTableRow[];
  checklistHeading: string;
  checklistItems: string[];
  faqs: CountrySubpageFaq[];
  relatedLinks: CountrySubpageLink[];
}

export function CountrySubpageLayout({ data }: { data: CountrySubpageData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const back = data.backTo.toLowerCase();
  const isEu = back.includes("eu-mdr");
  const isUk = back.includes("uk-mhra");
  const isCanada = back.includes("canada");
  const isAustralia = back.includes("australia");

  return (
    <>
      {/* 1. COUNTRY-SPECIFIC HERO ARCHITECTURE */}
      {isEu ? (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#eef4fc] to-[#dde9f8] border-b border-[#c5d6ee]">
          <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0e3a8a] via-[#2563eb] to-[#d4b06a]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Link
              to={data.backTo}
              className="inline-flex items-center gap-2 text-[#0e2448]/70 hover:text-[#0e2448] transition-colors mb-6 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5 border-l-4 border-[#1d4ed8] pl-6">
                <div className="inline-block border-b-2 border-[#d4b06a] pb-1">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1d4ed8]">
                    {data.eyebrow}
                  </span>
                </div>
                <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.07] tracking-tight text-[#07162e]">
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#1e3556] max-w-2xl">
                  {data.heroSummary}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#1d4ed8] hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4 text-[#d4b06a]" /> {data.ctaLabel}
                  </Link>
                  <a
                    href="#overview"
                    className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0e2448] transition-all hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                  >
                    View Requirements <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </CosmeticReveal>
              <CosmeticReveal direction="right" className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#bfd3f0] bg-white shadow-xl">
                  <img
                    src={data.heroImage}
                    alt={data.heroImageAlt}
                    className="w-full h-[260px] sm:h-[320px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </CosmeticReveal>
            </div>
          </div>
        </section>
      ) : isUk ? (
        <section className="relative overflow-hidden bg-[#081224] text-white">
          <div className="absolute inset-0">
            <img
              src={data.heroImage}
              alt={data.heroImageAlt}
              className="h-full w-full object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081224] via-[#0e1f3e]/92 to-[#162f5c]/65" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#d4b06a] via-[#f3dca6] to-[#3b82f6]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
            <Link
              to={data.backTo}
              className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </Link>
            <CosmeticReveal direction="left" className="max-w-3xl space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#e7c985]">
                  {data.eyebrow}
                </span>
              </div>
              <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.06] tracking-tight text-white">
                {data.h1}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                {data.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#081224] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> {data.ctaLabel}
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20"
                >
                  View Requirements <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>
          </div>
        </section>
      ) : isCanada ? (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#fafbfc] via-[#f1f4f9] to-[#e7edf6] border-b border-[#cbd6e6]">
          <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#9e1b32] via-[#d4b06a] to-[#0e2448]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Link
              to={data.backTo}
              className="inline-flex items-center gap-2 text-[#0e2448]/70 hover:text-[#9e1b32] transition-colors mb-6 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <CosmeticReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -top-3 -left-3 h-full w-full rounded-2xl border-2 border-[#9e1b32]/25 bg-[#9e1b32]/5" />
                  <div className="relative overflow-hidden rounded-2xl border border-[#cbd6e6] bg-white shadow-xl">
                    <img
                      src={data.heroImage}
                      alt={data.heroImageAlt}
                      className="w-full h-[260px] sm:h-[320px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </CosmeticReveal>
              <CosmeticReveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-5 border-l-4 border-[#9e1b32] pl-6">
                <div className="inline-block border-b-2 border-[#d4b06a] pb-1">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9e1b32]">
                    {data.eyebrow}
                  </span>
                </div>
                <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.07] tracking-tight text-[#07162e]">
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#1e3556] max-w-2xl">
                  {data.heroSummary}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#9e1b32] hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4 text-[#d4b06a]" /> {data.ctaLabel}
                  </Link>
                  <a
                    href="#overview"
                    className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0e2448] transition-all hover:border-[#9e1b32] hover:text-[#9e1b32]"
                  >
                    View Requirements <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </CosmeticReveal>
            </div>
          </div>
        </section>
      ) : isAustralia ? (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#051d30] via-[#09344c] to-[#0a5260] text-white">
          <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-[34rem] rounded-full bg-[#38bdf8]/12 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-0">
            <Link
              to={data.backTo}
              className="inline-flex items-center gap-2 text-cyan-100/80 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </Link>
            <CosmeticReveal direction="up" className="max-w-4xl mx-auto text-center space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                  {data.eyebrow}
                </span>
              </div>
              <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.07] tracking-tight text-white">
                {data.h1}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-cyan-50/90 max-w-3xl mx-auto">
                {data.heroSummary}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#051d30] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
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
            <CosmeticReveal direction="up" className="mt-8 max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-t-2xl border-x border-t border-[#d4b06a]/45 bg-white shadow-2xl">
                <img
                  src={data.heroImage}
                  alt={data.heroImageAlt}
                  className="w-full h-[180px] sm:h-[240px] object-cover object-center"
                />
              </div>
            </CosmeticReveal>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white">
          <div className="pointer-events-none absolute -top-20 right-1/3 h-72 w-72 rounded-full bg-[#c29b57]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Link
              to={data.backTo}
              className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
                <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e7c985]">
                    {data.eyebrow}
                  </span>
                </div>
                <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.07] tracking-tight text-white">
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                  {data.heroSummary}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#07162e] shadow-md transition-all hover:bg-[#e1c07d] hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" /> {data.ctaLabel}
                  </Link>
                  <a
                    href="#overview"
                    className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
                  >
                    View Requirements <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                  </a>
                </div>
              </CosmeticReveal>
              <CosmeticReveal direction="right" className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#d4b06a]/30 bg-white shadow-2xl">
                  <img
                    src={data.heroImage}
                    alt={data.heroImageAlt}
                    className="w-full h-[260px] sm:h-[320px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </CosmeticReveal>
            </div>
          </div>
        </section>
      )}

      {/* 2. Overview + Highlight Card */}
      <section id="overview" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Regulatory Overview
            </p>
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
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e7c985]">
                <ShieldCheck className="h-4 w-4" /> Key Takeaways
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

      {/* 3. Service Scope Pillars */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Service Scope
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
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
                className="rounded-2xl border border-[#c2d2e6] bg-white p-6 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-lg"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0e2448] text-xs font-extrabold text-[#d4b06a]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#0e2448]">{p.title}</h3>
                <p className="text-sm text-[#16263d] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Optional Structured Table */}
      {data.tableHeading && data.tableHeaders && data.tableRows && (
        <section className="py-14 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <CosmeticReveal direction="up">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                {data.tableHeading}
              </h2>
            </CosmeticReveal>
            <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#0e2448] text-white">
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
                      {row.col3 !== undefined && (
                        <td className="px-6 py-4 text-sm text-[#16263d]">{row.col3}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 5. Deliverables Checklist & Related Links */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7">
            <div className="rounded-2xl border border-[#c2d2e6] bg-white p-6 sm:p-8 space-y-5 shadow-xs">
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                {data.checklistHeading}
              </h2>
              <ul className="space-y-3">
                {data.checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#16263d]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 space-y-4 shadow-md">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                Related Services
              </p>
              <h3 className="font-display text-xl font-extrabold">
                Explore Connected Regulatory Guides
              </h3>
              <div className="space-y-2.5 pt-2">
                {data.relatedLinks.map((lnk) => (
                  <Link
                    key={lnk.to}
                    to={lnk.to}
                    className="flex items-center justify-between gap-3 rounded-lg bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                  </Link>
                ))}
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Common Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#c2d2e6] bg-[#f8fafd] overflow-hidden"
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

      {/* 7. Final CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold">
              Need Expert Support for This Requirement?
            </h2>
            <p className="text-sm text-blue-100 mt-1 max-w-2xl">
              Speak directly with our senior regulatory consultants to plan your compliance, documentation, and authority submissions.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors shrink-0"
          >
            Schedule Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
