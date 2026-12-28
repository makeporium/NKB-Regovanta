import { Quote } from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export interface EditorialStatItem {
  valueMain: string;
  valueAccent?: string;
  label: string;
}

export interface ClientSpotlightData {
  eyebrow?: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sourceLine?: string;
  tag?: string;
}

export function EditorialStatsBand({
  heading,
  stats,
  variant = "white",
}: {
  heading: string;
  stats: EditorialStatItem[];
  variant?: "white" | "tinted";
}) {
  const bg =
    variant === "tinted"
      ? "bg-gradient-to-b from-[#f4f7fc] to-[#eef3fa] border-y border-[#d6e0ee]"
      : "bg-white border-y border-[#d6e0ee]";

  return (
    <section className={`${bg} py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CosmeticReveal direction="up" className="text-center mb-12 sm:mb-14 space-y-3">
          <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
            Track Record &amp; Scope
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold tracking-tight text-[#0e2448]">
            {heading}
          </h2>
        </CosmeticReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#d6e0ee] items-start">
          {stats.map((s) => (
            <CosmeticReveal
              key={s.label}
              direction="up"
              className="flex flex-col items-center text-center px-4 sm:px-6"
            >
              <p className="font-display whitespace-nowrap text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-none">
                <span className="text-[#0e2448]">{s.valueMain}</span>
                {s.valueAccent && (
                  <span className="text-[#a67c2e]">{s.valueAccent}</span>
                )}
              </p>
              <p className="mt-4 max-w-[220px] text-sm sm:text-[15px] font-semibold leading-snug text-[#16263d]">
                {s.label}
              </p>
            </CosmeticReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClientFeedbackSpotlightBand({
  data,
}: {
  data: ClientSpotlightData;
}) {
  return (
    <section className="relative overflow-hidden border-y border-[#d4b06a]/30 bg-gradient-to-r from-[#07162e] via-[#0e2448] to-[#13366b] text-white py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#d4b06a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[#1f4f99]/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <CosmeticReveal direction="up" className="space-y-6">
          <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#e7c985]">
            {data.eyebrow ?? "Client Feedback"}
          </span>

          <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.8rem] font-semibold leading-[1.45] text-white/95 max-w-5xl">
            <span className="text-[#d4b06a] mr-1">&ldquo;</span>
            {data.quote}
            <span className="text-[#d4b06a] ml-1">&rdquo;</span>
          </blockquote>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d4b06a]/45 bg-[#d4b06a]/15 text-[#e7c985] shrink-0">
              <Quote className="h-4 w-4 fill-current" />
            </span>
            <p className="text-sm sm:text-base italic font-medium text-slate-100">
              {data.sourceLine ?? `${data.author}, ${data.role} at ${data.company}`}
            </p>
            {data.tag && (
              <span className="ml-auto inline-flex items-center rounded-md border border-[#d4b06a]/35 bg-[#123063]/65 px-3 py-1 text-xs font-bold text-[#f3dca6]">
                {data.tag}
              </span>
            )}
          </div>
        </CosmeticReveal>
      </div>
    </section>
  );
}
