import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileCheck2,
  FlaskConical,
  Globe2,
  Layers,
  ShieldCheck,
  Tag,
} from "lucide-react";

import imgSkincareStill from "@/assets/Elegant Neutral Skincare Still Life.optimized.webp";
import imgCosmeticsLab from "@/assets/industry-cosmetics.optimized.webp";
import imgCosmeticsBottles from "@/assets/services/cosmetics.optimized.webp";
import imgToxicology from "@/assets/services/scientific-toxicology.optimized.webp";
import imgTesting from "@/assets/services/testing-lab.optimized.webp";
import imgQmsCleanroom from "@/assets/services/qms-iso.optimized.webp";
import imgTechDocs from "@/assets/services/technical-docs.optimized.webp";
import imgSydney from "@/assets/australia-hero-sydney.optimized.webp";
import imgGlobalMapLight from "@/assets/Global Network Map with Golden Connections.optimized.webp";
import imgGlobalMapDark from "@/assets/services/international-global.optimized.webp";
import imgDawnGlobe from "@/assets/Futuristic Globe Cityscape at Dawn.optimized.webp";
import imgCitySkyline from "@/assets/about-city.jpg";

const DEFAULT_REGION_VISUALS: Record<string, { src: string; alt: string }> = {
  eu: {
    src: imgSkincareStill,
    alt: "European cosmetic skincare formulations and EC 1223/2009 safety compliance",
  },
  gb: {
    src: imgCosmeticsLab,
    alt: "United Kingdom cosmetic regulatory testing and SCPN compliance assessment",
  },
  us: {
    src: imgCitySkyline,
    alt: "United States cosmetic regulatory market access and FDA compliance",
  },
  mocra: {
    src: imgTechDocs,
    alt: "US FDA MoCRA Section 608 safety substantiation and Cosmetic Direct dossiers",
  },
  "ca-us": {
    src: imgCosmeticsBottles,
    alt: "California clean-beauty formulation and state chemical compliance",
  },
  ca: {
    src: imgToxicology,
    alt: "Canada Health Canada Hotlist ingredient screening and toxicology",
  },
  au: {
    src: imgSydney,
    alt: "Australia AICIS chemical categorization and ACCC cosmetic market entry",
  },
  cn: {
    src: imgDawnGlobe,
    alt: "China NMPA CSAR cosmetic filing and international regulatory gateway",
  },
  jp: {
    src: imgSkincareStill,
    alt: "Japan MHLW cosmetics and quasi-drug compliance formulations",
  },
  kr: {
    src: imgTesting,
    alt: "South Korea MFDS functional and general cosmetic laboratory review",
  },
  tw: {
    src: imgQmsCleanroom,
    alt: "Taiwan TFDA Product Information File and GMP quality compliance",
  },
  asean: {
    src: imgGlobalMapDark,
    alt: "ASEAN Cosmetic Directive harmonized market access across Southeast Asia",
  },
  gcc: {
    src: imgDawnGlobe,
    alt: "GCC and Middle East cosmetic compliance across SFDA and Montaji portals",
  },
  za: {
    src: imgToxicology,
    alt: "South Africa cosmetic ingredient compliance and safety verification",
  },
  br: {
    src: imgCosmeticsBottles,
    alt: "Brazil ANVISA RDC 907/2024 and Mercosur cosmetic compliance",
  },
  can: {
    src: imgTechDocs,
    alt: "Andean Community Decision 833 NSO technical regulatory dossier",
  },
  intl: {
    src: imgGlobalMapLight,
    alt: "Global multi-country cosmetic regulatory compliance network",
  },
};

function resolveVisual(flagCode?: string, imageSrc?: string, imageAlt?: string, fallbackTitle?: string) {
  if (imageSrc) {
    return { src: imageSrc, alt: imageAlt || fallbackTitle || "Cosmetics regulatory services" };
  }
  const key = (flagCode || "").toLowerCase();
  const mapped = DEFAULT_REGION_VISUALS[key] || {
    src: imgSkincareStill,
    alt: imageAlt || fallbackTitle || "Cosmetics regulatory consulting visual",
  };
  return { src: mapped.src, alt: imageAlt || mapped.alt };
}

const PNG_FLAGS = new Set(["ae", "au", "br", "ca", "eu", "gb", "in", "jp", "kr", "sa", "us"]);

export function RegionFlagBadge({
  code,
  label,
  size = "md",
}: {
  code: string;
  label?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "h-4 w-6 text-[9px]"
      : size === "lg"
        ? "h-7 w-10 text-[11px]"
        : "h-5 w-7.5 text-[10px]";

  if (PNG_FLAGS.has(code)) {
    return (
      <img
        loading="lazy"
        decoding="async"
        src={`/flags/w40/${code}.png`}
        srcSet={`/flags/w80/${code}.png 2x`}
        alt={label ? `${label} flag` : `${code.toUpperCase()} flag`}
        className={`${dims} shrink-0 rounded-[3px] border border-black/10 object-cover shadow-2xs`}
      />
    );
  }

  const badgeColors: Record<string, string> = {
    cn: "bg-[#b91c1c] text-[#fde047] border-[#991b1b]",
    tw: "bg-[#1d4ed8] text-white border-[#1e40af]",
    asean: "bg-gradient-to-br from-[#0e2448] to-[#1e3a8a] text-[#e6c57a] border-[#c29b57]/60",
    za: "bg-gradient-to-br from-[#065f46] via-[#0e2448] to-[#b45309] text-white border-[#c29b57]/50",
    can: "bg-gradient-to-br from-[#0e2448] to-[#1d4ed8] text-[#fde047] border-[#c29b57]/60",
    "ca-us": "bg-gradient-to-br from-[#0e2448] to-[#b48c46] text-white border-[#c29b57]",
    mocra: "bg-gradient-to-br from-[#0e2448] to-[#163a72] text-[#e6c57a] border-[#c29b57]",
    gcc: "bg-gradient-to-br from-[#064e3b] to-[#0e2448] text-[#e6c57a] border-[#c29b57]/60",
    intl: "bg-gradient-to-br from-[#0e2448] via-[#163a72] to-[#0a192f] text-[#e6c57a] border-[#c29b57]",
  };

  const badgeText: Record<string, string> = {
    cn: "CN",
    tw: "TW",
    asean: "ASEAN",
    za: "ZA",
    can: "CAN",
    "ca-us": "CA-US",
    mocra: "MoCRA",
    gcc: "GCC",
    intl: "INTL",
  };

  const cls = badgeColors[code] || "bg-[#0e2448] text-[#e6c57a] border-[#c29b57]/50";
  const txt = badgeText[code] || code.toUpperCase().slice(0, 4);

  return (
    <span
      className={`${dims} ${cls} inline-flex shrink-0 items-center justify-center rounded-[3px] border px-1 font-extrabold tracking-tight shadow-2xs`}
      aria-hidden="true"
    >
      {txt}
    </span>
  );
}

export function CosmeticsScrollProgress() {
  return null;
}

export function CosmeticReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<"ssr" | "hidden" | "visible">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPhase("visible");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setPhase("visible");
      return;
    }
    setPhase("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 100px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animClass = phase === "hidden" ? "reveal-hidden" : phase === "visible" ? "reveal-visible" : "";

  return (
    <div
      ref={ref}
      style={phase === "visible" && delay > 0 ? { animationDelay: `${Math.min(delay, 200)}ms` } : undefined}
      className={`${animClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

/**
 * Clean Editorial Media Frame rendering genuine bundled studio/market visuals
 * with subtle hairline framing and zero placeholder boilerplate.
 */
export function VisualPlaceholderCard({
  placeholderId,
  title,
  suggestedVisual,
  imageSrc,
  imageAlt,
  badgeText,
  heightClass = "h-56 sm:h-64",
}: {
  placeholderId: string;
  title: string;
  suggestedVisual: string;
  imageSrc?: string;
  imageAlt?: string;
  badgeText?: string;
  heightClass?: string;
}) {
  const inferredCode = placeholderId
    .replace(/^cosmetics-/, "")
    .replace(/-hero$/, "")
    .replace("all-markets", "intl")
    .replace("korea", "kr")
    .replace("south-africa", "za")
    .replace("australia", "au")
    .replace("brazil", "br")
    .replace("canada", "ca")
    .replace("california", "ca-us")
    .replace("china", "cn")
    .replace("japan", "jp")
    .replace("taiwan", "tw");

  const visual = resolveVisual(inferredCode, imageSrc, imageAlt, title);

  return (
    <figure className="group overflow-hidden rounded-lg border border-[#dce4f0] bg-white">
      <div className={`relative ${heightClass} w-full overflow-hidden bg-[#f4f7fc]`}>
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <figcaption className="border-t border-[#e5ecf5] bg-[#fafbfd] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-sm font-bold text-[#0e2448] leading-snug">
            {title}
          </span>
          {badgeText && (
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#b48c46]">
              {badgeText}
            </span>
          )}
        </div>
        {suggestedVisual && !suggestedVisual.toLowerCase().startsWith("placeholder") && (
          <p className="mt-1 text-xs leading-relaxed text-[#4f617a]">{suggestedVisual}</p>
        )}
      </figcaption>
    </figure>
  );
}

export interface FlowStage {
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
  deliverables: string[];
  owner: string;
  typicalTiming: string;
}

export function InteractiveComplianceFlowchart({
  eyebrow = "End-to-End Compliance Blueprint",
  heading,
  subheading,
  stages,
}: {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  stages: FlowStage[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="rounded-lg border border-[#d9e2ef] bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between border-b border-[#e8eef6] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
            {eyebrow}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mt-1">
            {heading}
          </h3>
          {subheading && (
            <p className="mt-1 text-xs sm:text-sm text-[#4f617a] max-w-2xl">{subheading}</p>
          )}
        </div>
        <span className="text-xs font-semibold text-[#546883] self-start md:self-auto">
          Select a stage below to inspect deliverables
        </span>
      </div>

      {/* Interactive Connected Flowchart Track */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {stages.map((st, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group relative flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors duration-200 ${
                isActive
                  ? "border-[#0e2448] bg-[#0e2448] text-white"
                  : "border-[#dce4f0] bg-[#fafbfd] text-[#0e2448] hover:border-[#0e2448]/40 hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded text-[11px] font-extrabold ${
                      isActive
                        ? "bg-[#c29b57] text-[#0a192f]"
                        : "bg-white border border-[#dce4f0] text-[#0e2448]"
                    }`}
                  >
                    {st.step}
                  </span>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 hidden sm:block ${
                        isActive ? "text-[#d4b06a]" : "text-[#94a3b8]"
                      }`}
                    />
                  )}
                </div>
                <p className="text-xs font-extrabold leading-snug">{st.title}</p>
                <p
                  className={`mt-1 text-[11px] leading-snug ${
                    isActive ? "text-white/80" : "text-[#4f617a]"
                  }`}
                >
                  {st.shortDesc}
                </p>
              </div>
              <div
                className={`mt-3 pt-2 border-t text-[10px] font-bold uppercase tracking-wider ${
                  isActive
                    ? "border-white/15 text-[#d4b06a]"
                    : "border-[#e5ebf3] text-[#8f6a27]"
                }`}
              >
                {st.typicalTiming}
              </div>
            </button>
          );
        })}
      </div>

      {/* All Stages in SSR DOM (hidden vs active toggle preserves full crawlability) */}
      <div className="rounded-lg border border-[#dce4f0] bg-[#f8fafd] p-5 sm:p-6">
        {stages.map((st, idx) => (
          <div
            key={st.step}
            className={activeIdx === idx ? "block space-y-4" : "hidden"}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dce4f0] pb-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#0e2448] text-xs font-extrabold text-[#d4b06a]">
                  {st.step}
                </span>
                <div>
                  <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0e2448]">
                    {st.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#b48c46]">Accountability: {st.owner}</p>
                </div>
              </div>
              <span className="border-l-2 border-[#c29b57] pl-3 text-xs font-bold text-[#0e2448]">
                Indicative Window: {st.typicalTiming}
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">{st.detail}</p>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e2448] mb-2">
                Stage Deliverables &amp; Verification Gates
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {st.deliverables.map((d) => (
                  <div
                    key={d}
                    className="flex items-start gap-2 rounded border border-[#e0e6f0] bg-white px-3 py-2 text-xs text-[#253a56]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface DecisionCase {
  id: string;
  label: string;
  tag: string;
  headline: string;
  explanation: string;
  actionItems: string[];
}

export function InteractiveDecisionSwitch({
  eyebrow = "Interactive Regulatory Classifier",
  heading,
  description,
  cases,
}: {
  eyebrow?: string;
  heading: string;
  description?: string;
  cases: DecisionCase[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <div className="rounded-lg border border-[#d9e2ef] bg-white p-5 sm:p-7 space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">{eyebrow}</p>
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mt-1">
          {heading}
        </h3>
        {description && (
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4f617a]">{description}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {cases.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`rounded-md border px-3.5 py-2 text-xs font-bold transition-colors duration-200 ${
              selectedIdx === idx
                ? "border-[#0e2448] bg-[#0e2448] text-white"
                : "border-[#dce4f0] bg-[#fafbfd] text-[#0e2448] hover:border-[#0e2448]/40 hover:bg-white"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-[#dce4f0] bg-[#f8fafd] p-5 sm:p-6">
        {cases.map((c, idx) => (
          <div
            key={c.id}
            className={selectedIdx === idx ? "block space-y-3" : "hidden"}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                {c.tag}
              </p>
              <h4 className="mt-1 font-display text-base sm:text-lg font-extrabold text-[#0e2448]">
                {c.headline}
              </h4>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">{c.explanation}</p>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
              {c.actionItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded border border-[#dce4f0] bg-white px-3 py-2 text-xs text-[#253a56]"
                >
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_HOTSPOTS = [
  {
    pin: "01",
    zone: "Product Identity & Intended Function",
    rule: "Clear product function statement unless self-evident by presentation (e.g., lipstick vs peel-off mask), written in official local market languages.",
    check: "Matches notification category and marketing claims without drifting into drug/therapeutic territory.",
  },
  {
    pin: "02",
    zone: "Full INCI Ingredient List",
    rule: "Ingredients listed in descending order of weight at the time of incorporation (above 1% threshold), using standardized INCI nomenclature and CI numbers for colorants.",
    check: "Fragrance allergens, nanomaterials ([nano]), and botanical extract names strictly verified.",
  },
  {
    pin: "03",
    zone: "Local Responsible Person / Agent Details",
    rule: "Name and physical street address of the designated Responsible Person (EU/UK), importer/agent, or MAH underlined or prominently marked as primary origin contact.",
    check: "P.O. Box alone is typically non-compliant for EU, UK, and major port inspections.",
  },
  {
    pin: "04",
    zone: "Nominal Content (Weight / Volume)",
    rule: "Metric weight or volume at packaging time (e.g., 50 ml / 50 g), plus dual customary units (fl. oz. / oz.) when distributing in the United States.",
    check: "Font height must meet net-content PDP rules and Legal Metrology / FPLA sizing.",
  },
  {
    pin: "05",
    zone: "Durability: Date of Minimum Durability or PAO",
    rule: "Hourglass symbol + Best Before date for products stable <= 30 months, or Period-After-Opening (PAO) open-jar symbol (e.g., 12M) backed by stability data.",
    check: "Supported directly by accelerated & real-time stability study reports in the dossier.",
  },
  {
    pin: "06",
    zone: "Batch Number & Traceability Reference",
    rule: "Unique lot, batch, or production code printed on both primary container and outer secondary carton for full supply-chain recall readiness.",
    check: "Aligned with ISO 22716 GMP batch release records.",
  },
  {
    pin: "07",
    zone: "Precautions & Mandatory Consumer Warnings",
    rule: "Annex-triggered warnings (e.g., AHAs, sunscreens, hair dyes, propellants, child safety notices, Prop 65 or allergen contact details) in required local languages.",
    check: "Must appear clearly on primary/secondary artwork and match the safety assessor's conditions.",
  },
];

export function InteractiveLabelAnatomyDiagram({
  marketName = "Global Cosmetic Packaging",
  hotspots = DEFAULT_HOTSPOTS,
}: {
  marketName?: string;
  hotspots?: typeof DEFAULT_HOTSPOTS;
}) {
  const [activePin, setActivePin] = useState(0);

  return (
    <div className="rounded-lg border border-[#d9e2ef] bg-white p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e8eef6] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
            Interactive Artwork Inspector
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mt-1">
            {marketName} Label &amp; Artwork Anatomy
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#546883]">
          <Tag className="h-3.5 w-3.5 text-[#b48c46]" />
          <span>Select checkpoints 01 - 0{hotspots.length} to inspect rules</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-lg border border-[#0e2448] bg-[#0e2448] p-4 text-white">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#d4b06a] font-bold border-b border-white/15 pb-2.5 mb-3">
            <span>Outer Carton &amp; Primary Container</span>
            <span>INCI / GMP</span>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {hotspots.map((h, idx) => {
              const active = activePin === idx;
              return (
                <button
                  key={h.pin}
                  type="button"
                  onClick={() => setActivePin(idx)}
                  className={`flex items-center justify-between rounded border px-3 py-2 text-left text-xs transition-colors duration-200 ${
                    active
                      ? "border-[#c29b57] bg-[#c29b57] text-[#0a192f] font-extrabold"
                      : "border-white/15 bg-white/5 text-white/90 hover:border-white/35 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-extrabold ${
                        active ? "bg-[#0a192f] text-[#e6c57a]" : "bg-white/10 text-[#d4b06a]"
                      }`}
                    >
                      {h.pin}
                    </span>
                    <span className="truncate">{h.zone}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {hotspots.map((h, idx) => (
            <div
              key={h.pin}
              className={
                activePin === idx
                  ? "block rounded-lg border border-[#dce4f0] bg-[#f8fafd] p-5 space-y-4"
                  : "hidden"
              }
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#0e2448] text-xs font-extrabold text-[#d4b06a]">
                  {h.pin}
                </span>
                <h4 className="font-display text-lg font-extrabold text-[#0e2448]">{h.zone}</h4>
              </div>
              <div className="space-y-3">
                <div className="rounded border border-[#dce4f0] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#b48c46] mb-1">
                    Statutory Artwork Requirement
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#253a56]">{h.rule}</p>
                </div>
                <div className="rounded border-l-2 border-[#c29b57] bg-white px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e2448] mb-1">
                    Compliance Verification Checkpoint
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">{h.check}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const READINESS_ITEMS = [
  { id: "inci", label: "Quantitative 100% formulation breakdown with CAS & INCI nomenclature verified" },
  { id: "coa", label: "Raw material Technical Data Sheets (TDS), SDS, IFRA & allergen certificates collected" },
  { id: "stability", label: "Accelerated / real-time stability & packaging compatibility reports available" },
  { id: "pet", label: "ISO 11930 preservative efficacy (challenge) and microbiological COA completed" },
  { id: "safety", label: "Signed toxicological Safety Assessment (CPSR / MoCRA substantiation / Margin of Safety)" },
  { id: "claims", label: "Primary & secondary packaging artwork, claims and mandatory warnings localized" },
  { id: "rep", label: "Designated local Responsible Person / Agent / Importer established before shipment" },
];

export function InteractiveReadinessCheck({
  heading = "Cosmetic Market Readiness Self-Check",
}: {
  heading?: string;
}) {
  const [checked, setChecked] = useState<string[]>(["inci", "coa"]);

  const toggle = (id: string) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const pct = Math.round((checked.length / READINESS_ITEMS.length) * 100);
  const verdict =
    pct === 100
      ? "Submission & Notification Ready - Proceed to portal filing and artwork lock."
      : pct >= 57
        ? "Partial Readiness - Complete outstanding safety assessment, stability, or local representation before launch."
        : "Early Gap Phase - Start with an INCI Formula Review and testing roadmap to prevent reformulation delays.";

  return (
    <div className="rounded-lg border border-[#d9e2ef] bg-white p-5 sm:p-7 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#e8eef6] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
            Interactive Pre-Launch Audit Tool
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mt-1">
            {heading}
          </h3>
        </div>
        <div className="flex items-center gap-3 rounded-lg bg-[#0e2448] px-4 py-2 text-white shrink-0">
          <span className="font-display text-xl font-extrabold text-[#d4b06a]">{pct}%</span>
          <div className="text-[11px] leading-tight">
            <div className="font-bold">Readiness</div>
            <div className="text-white/75">
              {checked.length} / {READINESS_ITEMS.length} checks
            </div>
          </div>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded bg-[#e5ebf3]">
        <div
          className="h-full bg-[#0e2448] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {READINESS_ITEMS.map((item) => {
          const isChecked = checked.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors duration-200 ${
                isChecked
                  ? "border-[#0e2448] bg-[#f4f7fc]"
                  : "border-[#dce4f0] bg-white hover:border-[#0e2448]/40"
              }`}
            >
              <span
                className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                  isChecked
                    ? "border-[#0e2448] bg-[#0e2448] text-[#d4b06a]"
                    : "border-[#b6c3d8] bg-white text-transparent"
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#253a56] leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#e8eef6] pt-4">
        <p className="text-xs sm:text-sm font-bold text-[#0e2448]">{verdict}</p>
        <a
          href="#enquire"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0e2448] px-4 py-2 text-xs font-bold text-white hover:bg-[#0a192f]"
        >
          <span>Request Gap Review</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#d4b06a]" />
        </a>
      </div>
    </div>
  );
}

export interface CosmeticMarketSection {
  id: string;
  title: string;
  eyebrow?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: { title: string; text: string };
}

export type CosmeticHeroVariant =
  | "split-classic"
  | "centered-executive"
  | "navy-editorial"
  | "visual-left"
  | "statutory-grid";

export interface CosmeticPageData {
  heroVariant?: CosmeticHeroVariant;
  flagCode: string;
  regionLabel: string;
  breadcrumbParent?: string;
  h1: string;
  subtitle: string;
  heroSummary: string;
  heroVisual: {
    placeholderId: string;
    title: string;
    suggestedVisual: string;
    imageSrc?: string;
    imageAlt?: string;
  };
  snapshotStats: { label: string; value: string }[];
  frameworkOverview: {
    heading: string;
    paragraphs: string[];
    keyHighlights: { title: string; desc: string }[];
  };
  flowchart: {
    heading: string;
    subheading: string;
    stages: FlowStage[];
  };
  decisionWidget?: {
    heading: string;
    description: string;
    cases: DecisionCase[];
  };
  deepSections: CosmeticMarketSection[];
  serviceCards: {
    title: string;
    desc: string;
    deliverable: string;
  }[];
  labelHotspots?: typeof DEFAULT_HOTSPOTS;
  faqs: { q: string; a: string }[];
  relatedMarkets: {
    code: string;
    name: string;
    tagline: string;
    to: string;
  }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export function CosmeticMarketPageLayout({
  data,
  afterFrameworkSlot,
}: {
  data: CosmeticPageData;
  afterFrameworkSlot?: ReactNode;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const variant = data.heroVariant ?? "centered-executive";
  const heroImg = resolveVisual(
    data.flagCode,
    data.heroVisual.imageSrc,
    data.heroVisual.imageAlt,
    data.heroVisual.title,
  );

  const heroCtas = (darkBg = false) => (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <a
        href="#enquire"
        data-track="cta"
        className={`group inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold transition-colors duration-300 ${
          darkBg
            ? "bg-[#c29b57] text-[#0a192f] hover:bg-[#d4b06a]"
            : "bg-[#0e2448] text-white hover:bg-[#0a192f]"
        }`}
      >
        <span>Discuss {data.regionLabel} Compliance</span>
        <ArrowRight
          className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
            darkBg ? "text-[#0a192f]" : "text-[#d4b06a]"
          }`}
        />
      </a>
      <Link
        to="/industries/cosmetics-regulatory-compliance-support"
        className={`group inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-bold transition-colors duration-300 ${
          darkBg
            ? "border-white/30 bg-transparent text-white hover:border-[#c29b57] hover:bg-white/10"
            : "border-[#0e2448]/25 bg-white text-[#0e2448] hover:border-[#0e2448]"
        }`}
      >
        <span>All Global Cosmetic Markets</span>
        <ArrowRight className="h-4 w-4 text-[#b48c46] transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );

  const hasIntegratedHeroStats =
    variant === "navy-editorial" ||
    variant === "centered-executive" ||
    variant === "statutory-grid";

  return (
    <div className="bg-white text-[#10203a]">
      {/* 1. Distinct Editorial & Photographic Hero Architectures */}
      {variant === "navy-editorial" ? (
        <section className="relative overflow-hidden border-b border-[#071222] bg-[#08162c] text-white">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block">
            <img
              src={heroImg.src}
              alt={heroImg.alt}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08162c] via-[#08162c]/80 to-[#08162c]/30" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                <RegionFlagBadge code={data.flagCode} label={data.regionLabel} size="sm" />
                <span>{data.regionLabel} Regulatory Affairs</span>
              </div>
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
              {heroCtas(true)}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
              {data.snapshotStats.map((st, idx) => (
                <div key={st.label} className="lg:px-5 lg:first:pl-0 lg:last:pr-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d4b06a]">
                    0{idx + 1} · {st.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-white leading-snug">
                    {st.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : variant === "centered-executive" ? (
        <section className="relative overflow-hidden border-b border-[#dde5f1] bg-[#fafbfd]">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="w-full text-center space-y-3">
              <div className="inline-flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4f617a]">
                <RegionFlagBadge code={data.flagCode} label={data.regionLabel} size="sm" />
                <span>{data.regionLabel} Cosmetics Regulatory Consulting</span>
              </div>
              <h1
                data-lock-h1="true"
                className="font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#0e2448] sm:text-3xl lg:text-[34px] xl:text-[38px]"
              >
                {data.h1}
              </h1>
              <p className="mx-auto max-w-5xl text-sm sm:text-base font-medium text-[#3e516b]">
                {data.subtitle}
              </p>
              <p className="mx-auto max-w-5xl text-sm sm:text-[15px] leading-relaxed text-[#4f617a]">
                {data.heroSummary}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {heroCtas(false)}
              </div>
            </div>

            <div className="mt-7 overflow-hidden rounded-lg border border-[#d4deec] bg-white">
              <div className="relative h-48 sm:h-60 w-full overflow-hidden">
                <img
                  src={heroImg.src}
                  alt={heroImg.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15 bg-[#0a192f] text-white">
                {data.snapshotStats.map((st) => (
                  <div key={st.label} className="px-4 py-3.5 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4b06a]">
                      {st.label}
                    </p>
                    <p className="mt-1 font-display text-xs sm:text-sm font-bold text-white leading-snug">
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : variant === "statutory-grid" ? (
        <section className="relative overflow-hidden border-b border-[#dde5f1] bg-[#f8fafd]">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-3.5">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4f617a]">
                  <RegionFlagBadge code={data.flagCode} label={data.regionLabel} size="sm" />
                  <span>{data.regionLabel} Statutory Compliance</span>
                </div>
                <h1
                  data-lock-h1="true"
                  className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[40px]"
                >
                  {data.h1}
                </h1>
                <p className="text-sm sm:text-[15px] font-medium text-[#3e516b]">{data.subtitle}</p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4f617a] max-w-2xl">
                  {data.heroSummary}
                </p>
                {heroCtas(false)}
              </div>

              <div className="lg:col-span-6 overflow-hidden rounded-lg border border-[#d4deec] bg-white">
                <div className="h-36 sm:h-44 w-full overflow-hidden border-b border-[#e5ecf5]">
                  <img
                    src={heroImg.src}
                    alt={heroImg.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#ebf0f7] pb-2.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e2448]">
                      Mandatory Entry Gatekeepers
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#b48c46]" />
                  </div>
                  <div className="divide-y divide-[#f1f5f9]">
                    {data.snapshotStats.map((st) => (
                      <div key={st.label} className="flex items-start justify-between gap-4 py-2 first:pt-0 last:pb-0">
                        <span className="text-xs font-bold text-[#4f617a]">{st.label}</span>
                        <span className="text-right text-xs font-extrabold text-[#0e2448]">{st.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden border-b border-[#dde5f1] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className={`lg:col-span-7 space-y-3.5 ${variant === "visual-left" ? "lg:order-2" : ""}`}>
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4f617a]">
                  <RegionFlagBadge code={data.flagCode} label={data.regionLabel} size="sm" />
                  <span>{data.regionLabel} Regulatory Framework</span>
                </div>

                <div className="h-0.5 w-10 bg-[#c29b57]" />

                <div className="space-y-2">
                  <h1
                    data-lock-h1="true"
                    className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[40px]"
                  >
                    {data.h1}
                  </h1>
                  <p className="text-sm sm:text-[15px] font-medium text-[#3e516b]">{data.subtitle}</p>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4f617a] max-w-2xl">
                  {data.heroSummary}
                </p>

                {heroCtas(false)}
              </div>

              <div className={`lg:col-span-5 ${variant === "visual-left" ? "lg:order-1" : ""}`}>
                <figure className="overflow-hidden rounded-lg border border-[#d4deec] bg-[#fafbfd]">
                  <div className="h-64 sm:h-72 lg:h-[340px] w-full overflow-hidden">
                    <img
                      src={heroImg.src}
                      alt={heroImg.alt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="border-t border-[#e5ecf5] px-4 py-2.5 text-xs font-bold text-[#0e2448]">
                    {data.heroVisual.title}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Snapshot Credibility Bar (Shown only when Hero layout does not integrate stats) */}
      {!hasIntegratedHeroStats && (
        <section className="bg-[#0a192f] text-white border-b border-[#071222]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
              {data.snapshotStats.map((st, idx) => (
                <CosmeticReveal key={st.label} delay={idx * 50} className="px-4 py-4 sm:py-5 text-center">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d4b06a]">
                    {st.label}
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                    {st.value}
                  </p>
                </CosmeticReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Legislative Framework & Deep Landscape */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Regulatory Framework &amp; Statutory Obligations
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                {data.frameworkOverview.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                {data.frameworkOverview.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="lg:col-span-5 divide-y divide-[#dce4f0] rounded-lg border border-[#dce4f0] bg-[#f8fafd]">
              {data.frameworkOverview.keyHighlights.map((hl) => (
                <div key={hl.title} className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b48c46]" />
                    <div>
                      <h3 className="text-sm font-extrabold text-[#0e2448]">{hl.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4f617a]">{hl.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {afterFrameworkSlot}

      {/* 4. Interactive Compliance Flowchart */}
      <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal>
            <InteractiveComplianceFlowchart
              heading={data.flowchart.heading}
              subheading={data.flowchart.subheading}
              stages={data.flowchart.stages}
            />
          </CosmeticReveal>

          {data.decisionWidget && (
            <CosmeticReveal delay={70}>
              <InteractiveDecisionSwitch
                heading={data.decisionWidget.heading}
                description={data.decisionWidget.description}
                cases={data.decisionWidget.cases}
              />
            </CosmeticReveal>
          )}
        </div>
      </section>

      {/* 5. Deep Regulatory Sections */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {data.deepSections.map((sec, idx) => (
              <CosmeticReveal key={sec.id} delay={(idx % 2) * 60} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-lg border border-[#dce4f0] bg-[#fafbfd] p-6 sm:p-7 transition-colors duration-300 hover:border-[#0e2448]/35 hover:bg-white">
                  <div className="space-y-3.5">
                    {sec.eyebrow && (
                      <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#b48c46]">
                        {sec.eyebrow}
                      </span>
                    )}
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                      {sec.title}
                    </h2>
                    <div className="space-y-3 text-xs sm:text-[13.5px] leading-relaxed text-[#3e516b]">
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#253a56]">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c29b57]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {sec.callout && (
                    <div className="mt-5 border-l-2 border-[#c29b57] bg-white px-4 py-3">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448]">
                        {sec.callout.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4f617a]">{sec.callout.text}</p>
                    </div>
                  )}
                </div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Complete Compliance Service Scope Grid */}
      <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                Turnkey Regulatory Deliverables
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                {data.regionLabel} Cosmetics Regulatory Services &amp; Deliverables
              </h2>
            </div>
            <a
              href="#enquire"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:text-[#b48c46]"
            >
              <span>Request Custom Scope</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57]" />
            </a>
          </CosmeticReveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#d6e0ee] bg-[#d6e0ee] md:grid-cols-2 lg:grid-cols-3">
            {data.serviceCards.map((card, idx) => {
              const Icons = [Globe2, FileCheck2, FlaskConical, ShieldCheck, Layers, Tag];
              const Icon = Icons[idx % Icons.length] ?? Globe2;
              return (
                <div key={card.title} className="flex flex-col justify-between bg-white p-6">
                  <div>
                    <div className="mb-3 flex items-center gap-2.5 text-[#0e2448]">
                      <Icon className="h-4.5 w-4.5 text-[#b48c46]" />
                      <h3 className="text-base font-extrabold text-[#0e2448]">{card.title}</h3>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#ebf0f7]">
                    <span className="text-[11px] font-bold text-[#0e2448]">
                      Output: {card.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Interactive Packaging Label Anatomy & Readiness Check */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal>
            <InteractiveLabelAnatomyDiagram
              marketName={data.regionLabel}
              {...(data.labelHotspots ? { hotspots: data.labelHotspots } : {})}
            />
          </CosmeticReveal>
          <CosmeticReveal delay={80}>
            <InteractiveReadinessCheck heading={`${data.regionLabel} Market Entry Readiness Audit`} />
          </CosmeticReveal>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <CosmeticReveal className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              {data.regionLabel} Cosmetics Compliance FAQs
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#dce4f0] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs sm:text-sm font-bold text-[#0e2448] hover:bg-[#f8fafd]"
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
                        ? "border-t border-[#ebf0f7] px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-[#4f617a]"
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

      {/* 9. Connected International Cosmetics Markets */}
      <section className="py-10 lg:py-12 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
              Expand Into Connected Cosmetics Markets
            </h2>
            <Link
              to="/industries/cosmetics/all-international-cosmetic-markets"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:text-[#b48c46]"
            >
              <span>View All 16+ International Markets</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {data.relatedMarkets.map((rm) => (
              <Link
                key={rm.to}
                to={rm.to}
                className="group flex items-start gap-3 rounded-lg border border-[#dce4f0] bg-[#fafbfd] p-4 transition-colors duration-200 hover:border-[#0e2448]/50 hover:bg-white"
              >
                <RegionFlagBadge code={rm.code} label={rm.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold text-[#0e2448] group-hover:text-[#163a70]">
                    {rm.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#4f617a] leading-snug">{rm.tagline}</div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#c29b57] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Conversion Banner */}
      <section className="bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
              {data.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{data.ctaSubtitle}</p>
          </div>
          <a
            href="#enquire"
            data-track="cta"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#c29b57] px-6 py-3 text-sm font-extrabold text-[#0a192f] transition-colors hover:bg-[#d4b06a]"
          >
            <span>Start Your {data.regionLabel} Review</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
