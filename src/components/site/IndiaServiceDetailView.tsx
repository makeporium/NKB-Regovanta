import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  IndianRupee,
  Landmark,
  Lightbulb,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export interface FlowchartStep {
  step: string;
  title: string;
  subtitle: string;
  highlight?: boolean;
}

export interface DetailTwoCard {
  title: string;
  description: string;
  bullets?: readonly string[];
}

export interface ApplyStep {
  title: string;
  description: string;
}

export interface RelatedServiceLink {
  label: string;
  to: string;
  tag?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface IndiaServiceDetailProps {
  eyebrow: string;
  backLink: { label: string; to: string };
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  timeline: string;
  validity: string;
  govtFeeSummary: string;
  authoritySummary: string;
  overviewTitle: string;
  overviewParagraphs: readonly string[];
  whoCanApply: string;
  comparisonCards?: readonly DetailTwoCard[];
  flowchartTitle: string;
  flowchartAriaLabel: string;
  flowchartSteps: readonly FlowchartStep[];
  howToApplyIntro?: string;
  applySteps: readonly ApplyStep[];
  feeBreakdown: readonly string[];
  validityNote: string;
  importantDocuments: readonly string[];
  essentialTips: readonly string[];
  expertAdvice: readonly string[];
  faqs: readonly FAQItem[];
  sidebarTitle: string;
  sidebarIntro: string;
  sidebarBullets: readonly string[];
  relatedServices: readonly RelatedServiceLink[];
}

function ProcessFlowchartSvg({
  ariaLabel,
  steps,
}: {
  ariaLabel: string;
  steps: readonly FlowchartStep[];
}) {
  const count = steps.length;
  const markerId = "india-svc-flow-arrow";

  if (count <= 4) {
    const colWidth = 244;
    const gap = 36;
    const startX = 18;
    return (
      <svg
        viewBox="0 0 1120 154"
        role="img"
        aria-label={ariaLabel}
        className="w-full h-auto bg-surface rounded-md border border-slate-200 p-2"
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
          </marker>
        </defs>
        {steps.map((node, idx) => {
          const x = startX + idx * (colWidth + gap);
          const isFinal = Boolean(node.highlight ?? idx === count - 1);
          return (
            <g key={node.step}>
              <rect
                x={x}
                y="20"
                width={colWidth}
                height="112"
                rx="4"
                fill={isFinal ? "#0b274e" : "#ffffff"}
                stroke={isFinal ? "#dca85b" : "#cbd5e1"}
                strokeWidth={isFinal ? "2.2" : "1.5"}
              />
              <text
                x={x + colWidth / 2}
                y="48"
                textAnchor="middle"
                fill={isFinal ? "#dca85b" : "#0b3a96"}
                fontSize="11"
                fontWeight="800"
              >
                {node.step}
              </text>
              <text
                x={x + colWidth / 2}
                y="78"
                textAnchor="middle"
                fill={isFinal ? "#ffffff" : "#0f2340"}
                fontSize="13"
                fontWeight="800"
              >
                {node.title}
              </text>
              <text
                x={x + colWidth / 2}
                y="104"
                textAnchor="middle"
                fill={isFinal ? "#cbd5e1" : "#475569"}
                fontSize="10.5"
                fontWeight="600"
              >
                {node.subtitle}
              </text>
              {idx < count - 1 && (
                <line
                  x1={x + colWidth}
                  y1="76"
                  x2={x + colWidth + gap - 4}
                  y2="76"
                  stroke="#0b3a96"
                  strokeWidth="2"
                  markerEnd={`url(#${markerId})`}
                />
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // Serpentine 2-row layout supporting 5 or 6 crisp stages without crowding
  const col0 = 20;
  const col1 = 400;
  const col2 = 780;
  const boxW = 320;
  const boxH = 112;
  const row1Y = 20;
  const row2Y = 196;
  const visibleSteps = steps.slice(0, 6);

  const getCoords = (idx: number): { x: number; y: number } => {
    const colForIdx = (c: number) => (c === 0 ? col0 : c === 1 ? col1 : col2);
    if (idx < 3) {
      return { x: colForIdx(idx), y: row1Y };
    }
    const row2Col = idx === 3 ? 2 : idx === 4 ? 1 : 0;
    return { x: colForIdx(row2Col), y: row2Y };
  };

  return (
    <svg
      viewBox="0 0 1120 330"
      role="img"
      aria-label={ariaLabel}
      className="w-full h-auto bg-surface rounded-md border border-slate-200 p-2"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
        </marker>
      </defs>

      {/* Row 1 horizontal connectors: 0 -> 1, 1 -> 2 */}
      <line
        x1={col0 + boxW}
        y1={row1Y + boxH / 2}
        x2={col1 - 4}
        y2={row1Y + boxH / 2}
        stroke="#0b3a96"
        strokeWidth="2"
        markerEnd={`url(#${markerId})`}
      />
      <line
        x1={col1 + boxW}
        y1={row1Y + boxH / 2}
        x2={col2 - 4}
        y2={row1Y + boxH / 2}
        stroke="#0b3a96"
        strokeWidth="2"
        markerEnd={`url(#${markerId})`}
      />

      {/* Connector down from step 3 (col 2, row 1) to step 4 (col 2, row 2) */}
      <line
        x1={col2 + boxW / 2}
        y1={row1Y + boxH}
        x2={col2 + boxW / 2}
        y2={row2Y - 4}
        stroke="#0b3a96"
        strokeWidth="2"
        markerEnd={`url(#${markerId})`}
      />

      {/* Row 2 right-to-left connectors: step 4 -> step 5 */}
      {visibleSteps.length >= 5 && (
        <line
          x1={col2}
          y1={row2Y + boxH / 2}
          x2={col1 + boxW + 4}
          y2={row2Y + boxH / 2}
          stroke="#0b3a96"
          strokeWidth="2"
          markerEnd={`url(#${markerId})`}
        />
      )}

      {/* Row 2 right-to-left connector: step 5 -> step 6 */}
      {visibleSteps.length >= 6 && (
        <line
          x1={col1}
          y1={row2Y + boxH / 2}
          x2={col0 + boxW + 4}
          y2={row2Y + boxH / 2}
          stroke="#0b3a96"
          strokeWidth="2"
          markerEnd={`url(#${markerId})`}
        />
      )}

      {visibleSteps.map((node, idx) => {
        const { x, y } = getCoords(idx);
        const isFinal = Boolean(node.highlight ?? idx === visibleSteps.length - 1);
        return (
          <g key={node.step}>
            <rect
              x={x}
              y={y}
              width={boxW}
              height={boxH}
              rx="4"
              fill={isFinal ? "#0b274e" : "#ffffff"}
              stroke={isFinal ? "#dca85b" : "#cbd5e1"}
              strokeWidth={isFinal ? "2.2" : "1.5"}
            />
            <text
              x={x + boxW / 2}
              y={y + 28}
              textAnchor="middle"
              fill={isFinal ? "#dca85b" : "#0b3a96"}
              fontSize="11"
              fontWeight="800"
            >
              {node.step}
            </text>
            <text
              x={x + boxW / 2}
              y={y + 58}
              textAnchor="middle"
              fill={isFinal ? "#ffffff" : "#0f2340"}
              fontSize="13.5"
              fontWeight="800"
            >
              {node.title}
            </text>
            <text
              x={x + boxW / 2}
              y={y + 84}
              textAnchor="middle"
              fill={isFinal ? "#cbd5e1" : "#475569"}
              fontSize="11"
              fontWeight="600"
            >
              {node.subtitle}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function IndiaServiceDetailView(props: IndiaServiceDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER */}
      <section className="relative bg-navy-deep text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={props.backLink.to as "/"}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-[#dca85b] transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{props.backLink.label}</span>
            </Link>
            <div className="flex items-center gap-2 text-[11px] text-white/65">
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
              <span>/</span>
              <Link to="/services/cdsco-medical-device-registration-india" className="hover:text-white transition">
                India CDSCO
              </Link>
              <span>/</span>
              <span className="text-[#dca85b] font-semibold">{props.breadcrumbLabel}</span>
            </div>
          </div>

          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">{props.eyebrow}</p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.12] tracking-tight text-white">
              {props.title}
            </h1>
            <div className="h-0.5 w-16 bg-[#dca85b]" />
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-3xl">{props.subtitle}</p>
          </div>
        </div>
      </section>

      {/* 2. AT-A-GLANCE METRIC STRIP (Highlighted Navy-Cobalt-Gold Stat Cards) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30 py-7 sm:py-9">
        <div className="pointer-events-none absolute -top-20 left-1/4 h-48 w-48 rounded-full bg-[#3b82f6]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 h-48 w-48 rounded-full bg-[#c29b57]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 flex items-start gap-3.5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
              <div className="rounded-lg bg-white/10 border border-[#d4b06a]/30 p-2.5 text-[#d4b06a] shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Approval Timeline</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1 leading-snug">{props.timeline}</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 flex items-start gap-3.5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
              <div className="rounded-lg bg-white/10 border border-[#d4b06a]/30 p-2.5 text-[#d4b06a] shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Licence Validity</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1 leading-snug">{props.validity}</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 flex items-start gap-3.5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
              <div className="rounded-lg bg-white/10 border border-[#d4b06a]/30 p-2.5 text-[#d4b06a] shrink-0">
                <IndianRupee className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Statutory Fee</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1 leading-snug">{props.govtFeeSummary}</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 flex items-start gap-3.5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
              <div className="rounded-lg bg-white/10 border border-[#d4b06a]/30 p-2.5 text-[#d4b06a] shrink-0">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">Regulatory Authority</p>
                <p className="font-display text-lg sm:text-xl font-black text-white mt-1 leading-snug">{props.authoritySummary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT + STICKY SIDEBAR */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-8 space-y-12">
              {/* Overview & Who Can Apply */}
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Statutory Overview</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy mt-1">
                    {props.overviewTitle}
                  </h2>
                </div>
                <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {props.overviewParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="rounded-md border-l-4 border-[#0b3a96] bg-surface p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                    <UserCheck className="h-4 w-4" />
                    <span>Who Can Apply?</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{props.whoCanApply}</p>
                </div>

                {props.comparisonCards && props.comparisonCards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    {props.comparisonCards.map((card) => (
                      <div key={card.title} className="rounded-md border border-slate-200 bg-surface p-5 space-y-2.5">
                        <h3 className="text-base font-extrabold text-navy">{card.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.description}</p>
                        {card.bullets && card.bullets.length > 0 && (
                          <ul className="space-y-1.5 pt-1">
                            {card.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#0b3a96] shrink-0 mt-1.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Process Flowchart */}
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Visual Process Flow</p>
                  <h2 className="font-display text-2xl font-extrabold text-navy mt-1">{props.flowchartTitle}</h2>
                </div>
                <ProcessFlowchartSvg ariaLabel={props.flowchartAriaLabel} steps={props.flowchartSteps} />
              </div>

              {/* How To Apply Steps */}
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Application Procedure</p>
                  <h2 className="font-display text-2xl font-extrabold text-navy mt-1">How to Apply Step-by-Step</h2>
                  {props.howToApplyIntro && (
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{props.howToApplyIntro}</p>
                  )}
                </div>

                <div className="space-y-4">
                  {props.applySteps.map((step, i) => (
                    <div
                      key={step.title}
                      className="flex gap-4 rounded-xl border border-[#dce4f0] bg-gradient-to-r from-[#fafcff] to-white p-5 items-start transition-all duration-300 hover:border-[#c29b57]/60 hover:shadow-md"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-black text-[#e7c985] shadow-xs">
                        {i + 1}
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-extrabold text-navy">{step.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fee Involved & Validity Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-md border border-slate-200 bg-surface p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                    <IndianRupee className="h-4 w-4" />
                    <span>Government Fee Breakdown</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {props.feeBreakdown.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#0b3a96] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-slate-200 bg-surface p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                    <Clock className="h-4 w-4" />
                    <span>Validity, Retention &amp; Timeline</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{props.validityNote}</p>
                  <div className="pt-2 border-t border-slate-200 text-xs font-bold text-navy">
                    Typical Processing Window: <span className="text-[#0b3a96]">{props.timeline}</span>
                  </div>
                </div>
              </div>

              {/* Important Documents Checklist */}
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Dossier Requirements</p>
                  <h2 className="font-display text-2xl font-extrabold text-navy mt-1">Important Documents Checklist</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-md border border-slate-200 bg-surface p-5 sm:p-6">
                  {props.importantDocuments.map((doc) => (
                    <div key={doc} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#0b3a96] shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Essential Tips & Expert Advice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-md border border-amber-200 bg-amber-50/50 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                    <Lightbulb className="h-4 w-4" />
                    <span>Essential Tips for Applicants</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {props.essentialTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0 mt-2" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-slate-200 bg-navy-deep text-white p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#dca85b]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>NKB Regovanta Expert Advice</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-white/85">
                    {props.expertAdvice.map((adv) => (
                      <li key={adv} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#dca85b] shrink-0 mt-0.5" />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQs */}
              {props.faqs.length > 0 && (
                <div className="space-y-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Common Queries</p>
                    <h2 className="font-display text-2xl font-extrabold text-navy mt-1">Frequently Asked Questions</h2>
                  </div>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden bg-white">
                    {props.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-navy hover:bg-surface/60 transition"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#0b3a96] transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT STICKY SIDEBAR */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="rounded-md bg-navy-deep text-white p-6 sm:p-7 space-y-5 border border-navy">
                <h3 className="text-lg font-extrabold text-white">{props.sidebarTitle}</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{props.sidebarIntro}</p>
                <ul className="space-y-3 text-xs sm:text-sm text-white/90">
                  {props.sidebarBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#dca85b] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-5 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>Consult Our CDSCO Experts</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-white/80">
                  <Phone className="h-3.5 w-3.5 text-[#dca85b]" />
                  <span>Direct Desk: +91 91803 51425</span>
                </div>
              </div>

              {props.relatedServices.length > 0 && (
                <div className="rounded-md border border-slate-200 bg-surface p-6 space-y-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy">Related Regulatory Services</h4>
                  <ul className="space-y-2.5">
                    {props.relatedServices.map((rel) => (
                      <li key={rel.to}>
                        <Link
                          to={rel.to as "/"}
                          className="group flex items-start justify-between gap-2 rounded-sm border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-navy hover:border-[#0b3a96] hover:text-[#0b3a96] transition"
                        >
                          <span className="flex items-start gap-2">
                            <FileText className="h-3.5 w-3.5 text-[#0b3a96] shrink-0 mt-0.5" />
                            <span>{rel.label}</span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400 group-hover:text-[#0b3a96]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
