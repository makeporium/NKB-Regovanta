import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  FileCheck2,
  FlaskConical,
  Globe2,
  Layers,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { CosmeticReveal, RegionFlagBadge } from "@/components/site/CosmeticsRichElements";

import imgCosmeticsLab from "@/assets/industry-cosmetics.optimized.webp";
import imgSkincareStill from "@/assets/Elegant Neutral Skincare Still Life.optimized.webp";
import imgCosmeticsBottles from "@/assets/services/cosmetics.optimized.webp";
import imgScience from "@/assets/services/scientific-toxicology.optimized.webp";
import imgTesting from "@/assets/services/testing-lab.optimized.webp";
import imgQms from "@/assets/services/qms-iso.optimized.webp";
import imgTechDocs from "@/assets/services/technical-docs.optimized.webp";
import imgGlobalMapLight from "@/assets/Global Network Map with Golden Connections.optimized.webp";

export type ServiceVisualKey =
  | "formula"
  | "toxicology"
  | "testing"
  | "label"
  | "qms"
  | "techdocs"
  | "cosmetics"
  | "global";

const SERVICE_IMAGES: Record<ServiceVisualKey, { src: string; alt: string }> = {
  formula: {
    src: imgCosmeticsLab,
    alt: "Cosmetic regulatory chemist reviewing quantitative ingredient formulas",
  },
  toxicology: {
    src: imgScience,
    alt: "Toxicological safety assessment and Margin of Safety evaluation",
  },
  testing: {
    src: imgTesting,
    alt: "Accredited cosmetic stability, challenge PET and clinical laboratory testing",
  },
  label: {
    src: imgSkincareStill,
    alt: "Compliant cosmetic bottles and cartons for international packaging audit",
  },
  qms: {
    src: imgQms,
    alt: "ISO 22716 GMP quality assurance and audit-ready regulatory PIF dossiers",
  },
  techdocs: {
    src: imgTechDocs,
    alt: "Structured technical documentation, SDS and Product Information Files",
  },
  cosmetics: {
    src: imgCosmeticsBottles,
    alt: "Global skincare and personal care product portfolio compliance",
  },
  global: {
    src: imgGlobalMapLight,
    alt: "Global cosmetics regulatory compliance and representation network",
  },
};

export interface CosmeticServicePageData {
  slug: string;
  heroVariant?: "navy-split" | "clean-split" | "editorial-centered";
  visualKey: ServiceVisualKey;
  eyebrow: string;
  h1: string;
  subtitle: string;
  heroSummary: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; to: string };
  highlightsBar: { value: string; label: string }[];
  introSection: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    checklistHeading: string;
    checklistItems: string[];
    callout?: { title: string; text: string };
  };
  interactiveShowcase: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: {
      tag: string;
      title: string;
      summary: string;
      details: string;
      bullets: string[];
      outputLabel: string;
    }[];
  };
  breakdownCards: {
    eyebrow: string;
    heading: string;
    description: string;
    items: {
      title: string;
      tag?: string;
      desc: string;
      bullets?: string[];
      to?: string;
      linkLabel?: string;
    }[];
  };
  marketCoverage?: {
    heading: string;
    description: string;
    regions: {
      code: string;
      name: string;
      note: string;
      to: string;
    }[];
  };
  faqs: { q: string; a: string }[];
  relatedServices: {
    title: string;
    desc: string;
    to: string;
  }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export function CosmeticServicePageLayout({ data }: { data: CosmeticServicePageData }) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = data.interactiveShowcase.steps;

  useEffect(() => {
    if (paused || steps.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, steps.length]);

  const visual = SERVICE_IMAGES[data.visualKey] || SERVICE_IMAGES.cosmetics;
  const variant = data.heroVariant ?? "clean-split";
  const progressPct = Math.round(((activeStepIdx + 1) / Math.max(steps.length, 1)) * 100);
  const icons = [FlaskConical, ShieldCheck, FileCheck2, Tag, Globe2, Award, Layers];

  return (
    <div className="bg-white text-[#10203a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: data.h1,
              url: `https://www.nkbregovanta.com/industries/cosmetics/${data.slug}`,
              description: data.heroSummary,
              provider: {
                "@type": "Organization",
                name: "NKB Regovanta Solutions Pvt. Ltd.",
                url: "https://www.nkbregovanta.com",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Cosmetics Regulatory",
                  item: "https://www.nkbregovanta.com/industries/cosmetics-regulatory-compliance-support",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: data.breadcrumbLabel,
                  item: `https://www.nkbregovanta.com/industries/cosmetics/${data.slug}`,
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. Distinct Hero Architecture */}
      {variant === "navy-split" ? (
        <section className="relative overflow-hidden border-b border-[#071222] bg-[#08162c] text-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <Link to="/" className="hover:text-[#e7c985]">Home</Link>
              <span>/</span>
              <Link to="/industries/cosmetics-regulatory-compliance-support" className="hover:text-[#e7c985]">
                Cosmetics Compliance
              </Link>
              {data.parentBreadcrumb && (
                <>
                  <span>/</span>
                  <Link to={data.parentBreadcrumb.to} className="hover:text-[#e7c985]">
                    {data.parentBreadcrumb.label}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="font-semibold text-[#e7c985]">{data.breadcrumbLabel}</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">
                  <span className="h-3.5 w-[3px] bg-[#c29b57]" aria-hidden="true" />
                  <span>{data.eyebrow}</span>
                </p>
                <h1
                  data-lock-h1="true"
                  className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[42px]"
                >
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-base font-medium text-slate-200">{data.subtitle}</p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-2xl">
                  {data.heroSummary}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/contact"
                    data-track="cta"
                    className="group inline-flex items-center gap-2 rounded-md bg-[#c29b57] px-5 py-2.5 text-sm font-extrabold text-[#07162e] transition-colors hover:bg-[#d4b06a]"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/industries/cosmetics-regulatory-compliance-support"
                    className="group inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#c29b57] hover:bg-white/10"
                  >
                    <span>All Cosmetics Services</span>
                    <ArrowRight className="h-4 w-4 text-[#e7c985] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </CosmeticReveal>

              <CosmeticReveal direction="right" delay={70} className="lg:col-span-5">
                <figure className="overflow-hidden rounded-xl border border-white/15 bg-white/[0.04]">
                  <div className="h-64 sm:h-72 w-full overflow-hidden">
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs font-semibold text-[#e7c985]">
                    {data.breadcrumbLabel} · NKB Regovanta Scientific Affairs
                  </figcaption>
                </figure>
              </CosmeticReveal>
            </div>
          </div>
        </section>
      ) : variant === "editorial-centered" ? (
        <section className="relative overflow-hidden border-b border-[#dde5f1] bg-[#fafbfd]">
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#546883]">
              <Link to="/" className="hover:text-[#0e2448]">Home</Link>
              <span>/</span>
              <Link to="/industries/cosmetics-regulatory-compliance-support" className="hover:text-[#0e2448]">
                Cosmetics Compliance
              </Link>
              <span>/</span>
              <span className="font-bold text-[#0e2448]">{data.breadcrumbLabel}</span>
            </nav>

            <CosmeticReveal direction="up" className="mx-auto max-w-4xl text-center space-y-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b48c46]">
                {data.eyebrow}
              </p>
              <h1
                data-lock-h1="true"
                className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[42px]"
              >
                {data.h1}
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#3e516b]">{data.subtitle}</p>
              <p className="mx-auto max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#4f617a]">
                {data.heroSummary}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  to="/contact"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a192f]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/industries/cosmetics-regulatory-compliance-support"
                  className="group inline-flex items-center gap-2 rounded-md border border-[#0e2448]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#0e2448] hover:border-[#0e2448]"
                >
                  <span>All Cosmetics Services</span>
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={80} className="mt-7 overflow-hidden rounded-xl border border-[#d4deec] bg-white shadow-xs">
              <div className="h-52 sm:h-64 w-full overflow-hidden">
                <img
                  src={visual.src}
                  alt={visual.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </CosmeticReveal>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden border-b border-[#dde5f1] bg-gradient-to-br from-white via-[#f5f8fd] to-[#fdf9f0]">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#546883]">
              <Link to="/" className="hover:text-[#0e2448]">Home</Link>
              <span>/</span>
              <Link to="/industries/cosmetics-regulatory-compliance-support" className="hover:text-[#0e2448]">
                Cosmetics Compliance
              </Link>
              {data.parentBreadcrumb && (
                <>
                  <span>/</span>
                  <Link to={data.parentBreadcrumb.to} className="hover:text-[#0e2448]">
                    {data.parentBreadcrumb.label}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="font-bold text-[#0e2448]">{data.breadcrumbLabel}</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#b48c46]">
                  <span className="h-3.5 w-[3px] bg-[#c29b57]" aria-hidden="true" />
                  <span>{data.eyebrow}</span>
                </p>
                <h1
                  data-lock-h1="true"
                  className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[42px]"
                >
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#3e516b]">{data.subtitle}</p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4f617a] max-w-2xl">
                  {data.heroSummary}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/contact"
                    data-track="cta"
                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a192f]"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/industries/cosmetics-regulatory-compliance-support"
                    className="group inline-flex items-center gap-2 rounded-md border border-[#0e2448]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#0e2448] hover:border-[#0e2448]"
                  >
                    <span>All Cosmetics Services</span>
                    <ArrowRight className="h-4 w-4 text-[#b48c46] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </CosmeticReveal>

              <CosmeticReveal direction="right" delay={70} className="lg:col-span-5">
                <figure className="overflow-hidden rounded-xl border border-[#dce4f0] bg-white shadow-sm">
                  <div className="h-64 sm:h-72 w-full overflow-hidden">
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="border-t border-[#e5ecf5] bg-[#fafbfd] px-4 py-2.5 text-xs font-bold text-[#0e2448]">
                    {data.breadcrumbLabel} · End-to-End Advisory
                  </figcaption>
                </figure>
              </CosmeticReveal>
            </div>
          </div>
        </section>
      )}

      {/* 2. Highlighted KPI Strip */}
      <section className="bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30 py-6 sm:py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.highlightsBar.map((hl, idx) => (
              <CosmeticReveal
                key={hl.label}
                delay={idx * 45}
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-4.5 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
              >
                <div className="font-display text-lg sm:text-2xl font-extrabold text-white leading-tight">
                  {hl.value}
                </div>
                <div className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c985]">
                  {hl.label}
                </div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Side-by-Side Overview: Left from Left, Right from Right */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                {data.introSection.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                {data.introSection.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                {data.introSection.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {data.introSection.callout && (
                <div className="rounded-lg border-l-[3px] border-[#c29b57] bg-[#f8fafd] px-4 py-3.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448]">
                    {data.introSection.callout.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4f617a]">
                    {data.introSection.callout.text}
                  </p>
                </div>
              )}
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="lg:col-span-5 rounded-xl border border-[#dce4f0] bg-[#f8fafd] p-5 sm:p-6 space-y-3 shadow-xs">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0e2448] border-b border-[#dce4f0] pb-2.5">
                {data.introSection.checklistHeading}
              </h3>
              <ul className="divide-y divide-[#e4eaf4]">
                {data.introSection.checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-2.5 text-xs sm:text-[13px] font-medium text-[#253a56]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b48c46]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 4. Interactive Auto-Advancing Showcase & Animated Beam */}
      <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <CosmeticReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                {data.interactiveShowcase.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                {data.interactiveShowcase.heading}
              </h2>
              <p className="text-sm text-[#4f617a] leading-relaxed">
                {data.interactiveShowcase.subheading}
              </p>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
              <span className="text-xs font-extrabold text-[#0e2448] tabular-nums">
                0{activeStepIdx + 1} / 0{steps.length}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#dce4f0] bg-white px-3 py-1 text-[11px] font-bold text-[#0e2448] hover:border-[#c29b57]"
              >
                <span className={`h-2 w-2 rounded-full ${paused ? "bg-[#94a3b8]" : "bg-[#c29b57] animate-pulse"}`} />
                <span>{paused ? "Manual" : "Auto-Showcase"}</span>
              </button>
            </div>
          </CosmeticReveal>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e2e8f2]">
            <div
              className="cosmetic-beam-track h-full rounded-full bg-gradient-to-r from-[#0b3a96] via-[#0e2448] to-[#c29b57] transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-5 divide-y divide-[#dce4f0] overflow-hidden rounded-xl border border-[#dce4f0] bg-white shadow-xs">
              {steps.map((step, idx) => {
                const Icon = icons[idx % icons.length] ?? ShieldCheck;
                const active = activeStepIdx === idx;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveStepIdx(idx);
                    }}
                    className={`group flex w-full items-start gap-3.5 border-l-[3px] p-4 text-left transition-all duration-200 ${
                      active
                        ? "border-l-[#0e2448] bg-[#f4f7fc] text-[#0e2448]"
                        : "border-l-transparent bg-white text-[#253a56] hover:bg-[#fafbfd]"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        active ? "bg-[#0e2448] text-[#d4b06a]" : "bg-[#f4f7fc] text-[#4f617a]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#b48c46]">
                        {step.tag}
                      </span>
                      <span className="mt-0.5 block text-sm font-extrabold leading-snug text-[#0e2448]">
                        {step.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`mt-2 h-3.5 w-3.5 shrink-0 ${
                        active ? "text-[#0e2448] translate-x-0.5" : "text-[#94a3b8] opacity-60"
                      }`}
                    />
                  </button>
                );
              })}
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="lg:col-span-7">
              {steps.map((step, idx) => {
                const Icon = icons[idx % icons.length] ?? ShieldCheck;
                const active = activeStepIdx === idx;
                return (
                  <div
                    key={`${step.title}-${active ? "active" : "idle"}`}
                    className={
                      active
                        ? "cosmetic-panel-enter block rounded-xl border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-white p-6 sm:p-8 shadow-sm space-y-5"
                        : "hidden"
                    }
                  >
                    <div className="flex items-start gap-4 border-b border-[#dce4f0] pb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                          {step.tag}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-[#0e2448] leading-relaxed">{step.summary}</p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">{step.details}</p>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {step.bullets.map((b) => (
                        <div
                          key={b}
                          className="flex items-start gap-2 rounded-lg border border-[#dce4f0] bg-[#fafbfd] px-3 py-2.5 text-xs text-[#253a56]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#ebf0f7]">
                      <span className="text-xs font-bold text-[#0e2448]">{step.outputLabel}</span>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#0e2448] px-4 py-2 text-xs font-bold text-white hover:bg-[#0a192f]"
                      >
                        <span>Request Consultation</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#d4b06a]" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 5. Detailed Scope Cards Grid */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <CosmeticReveal className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
              {data.breakdownCards.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              {data.breakdownCards.heading}
            </h2>
            <p className="text-sm text-[#4f617a] leading-relaxed">
              {data.breakdownCards.description}
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.breakdownCards.items.map((item, idx) => (
              <CosmeticReveal
                key={item.title}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={(idx % 3) * 45}
                className="h-full"
              >
                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#dce4f0] border-t-[3px] border-t-[#0e2448] bg-[#fafbfd] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-t-[#c29b57] hover:bg-white hover:shadow-md">
                  <div className="space-y-3">
                    {item.tag && (
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#b48c46]">
                        {item.tag}
                      </span>
                    )}
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0e2448]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">{item.desc}</p>
                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-[#253a56]">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {item.to && (
                    <div className="mt-5 pt-3 border-t border-[#e5ecf5]">
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0e2448] hover:text-[#b48c46]"
                      >
                        <span>{item.linkLabel || "Learn more"}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#c29b57]" />
                      </Link>
                    </div>
                  )}
                </div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Market Applicability Links */}
      {data.marketCoverage && (
        <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <CosmeticReveal className="max-w-3xl space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Multi-Region Applicability
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                {data.marketCoverage.heading}
              </h2>
              <p className="text-xs sm:text-sm text-[#4f617a] leading-relaxed">
                {data.marketCoverage.description}
              </p>
            </CosmeticReveal>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {data.marketCoverage.regions.map((rm) => (
                <Link
                  key={`${rm.name}-${rm.to}`}
                  to={rm.to}
                  className="group flex items-start gap-3 rounded-lg border border-[#dce4f0] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e2448]/50 hover:shadow-xs"
                >
                  <RegionFlagBadge code={rm.code} label={rm.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-extrabold text-[#0e2448]">{rm.name}</div>
                    <div className="mt-0.5 text-xs text-[#4f617a] leading-snug">{rm.note}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#c29b57] transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQs */}
      <section className="py-10 lg:py-12 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal className="text-center mb-7">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Frequently Asked Questions
            </h2>
          </CosmeticReveal>
          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-[#dce4f0] bg-[#fafbfd] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs sm:text-sm font-bold text-[#0e2448] hover:bg-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#b48c46] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={
                      isOpen
                        ? "border-t border-[#e5ecf5] bg-white px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-[#4f617a]"
                        : "hidden"
                    }
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Related "Learn More" Cosmetics Services */}
      <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
              Connected Cosmetics Compliance Services
            </h2>
            <Link
              to="/industries/cosmetics-regulatory-compliance-support"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:text-[#b48c46]"
            >
              <span>Back to Cosmetics Hub</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.relatedServices.map((rel) => (
              <Link
                key={rel.to}
                to={rel.to}
                className="group flex flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e2448]/50 hover:shadow-sm"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-[#0e2448] group-hover:text-[#0b3a96]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4f617a] leading-relaxed">{rel.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#b48c46]">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Conversion Banner */}
      <section className="bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
              {data.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{data.ctaSubtitle}</p>
          </div>
          <Link
            to="/contact"
            data-track="cta"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#c29b57] px-6 py-3 text-sm font-extrabold text-[#0a192f] transition-colors hover:bg-[#d4b06a]"
          >
            <span>Request Proposal</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
