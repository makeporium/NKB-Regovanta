import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="border-b border-border bg-gradient-to-br from-white via-[#f5f8fd] to-[#fdf9f0]">
      <div className={`mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 ${compact ? "pt-4 pb-6 lg:pt-5 lg:pb-7" : "gap-8 pt-6 pb-10 lg:pt-8 lg:pb-12"}`}>
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#b48c46]">
            <span className="h-3.5 w-[3px] bg-[#c29b57]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b48c46]">{eyebrow}</p>
      )}
      <h2 className="mt-2.5 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl leading-tight">{title}</h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export function CTABand({
  title,
  description,
  action,
  btnText,
}: {
  title: string;
  description?: string;
  action?: string;
  btnText?: string;
}) {
  const buttonLabel = action || btnText || "Book a Consultation";

  return (
    <section className="bg-gradient-to-b from-slate-50 to-blue-50/40 py-12 sm:py-16 border-t border-slate-200/80 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-navy via-[#0d2857] to-[#0a1e3f] p-8 sm:p-12 shadow-xl border border-blue-900/60 overflow-hidden text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Subtle luminous background accents */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#dca85b]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -top-16 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              {title}
            </h2>
            {description && (
              <p className="mt-2.5 text-sm sm:text-base text-blue-100/90 font-medium leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <div className="relative z-10 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#dca85b] hover:bg-[#c9954a] px-7 py-3.5 text-sm font-extrabold text-navy shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatRow({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-5 sm:p-7 border border-[#c29b57]/30 shadow-lg">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
        {items.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/15 bg-white/[0.06] px-5 py-6 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
          >
            <div className="font-display text-3xl sm:text-[40px] font-black tracking-tight text-white leading-none">
              {s.value}
            </div>
            <div className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e7c985]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-sm text-foreground/85">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}