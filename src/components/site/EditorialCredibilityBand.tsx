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
      : "bg-white border-y border-[#e2e8f2]";

  return (
    <section className={`${bg} py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CosmeticReveal direction="up" className="text-center mb-12 sm:mb-14">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#07162e]">
            {heading}
          </h2>
        </CosmeticReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
          {stats.map((s) => (
            <CosmeticReveal
              key={s.label}
              direction="up"
              className="flex flex-col items-center text-center px-2"
            >
              <p className="font-display whitespace-nowrap text-5xl sm:text-6xl lg:text-[4.25rem] font-light tracking-tight leading-none">
                <span className="text-[#07162e] font-normal">{s.valueMain}</span>
                {s.valueAccent && (
                  <span className="text-[#1248d8] font-normal">{s.valueAccent}</span>
                )}
              </p>
              <p className="mt-4 max-w-[210px] text-sm sm:text-[15px] font-semibold leading-snug text-[#16263d]">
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
    <section className="relative overflow-hidden bg-gradient-to-r from-[#071426] via-[#0c234d] to-[#0e42c9] text-white py-16 sm:py-20">
      <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#3b82f6]/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <CosmeticReveal direction="up" className="space-y-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-100/90">
            {data.eyebrow ?? "Client Feedback"}
          </p>

          <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.85rem] font-medium leading-[1.45] text-white/95 max-w-5xl">
            <span className="text-[#93c5fd] mr-1">&ldquo;</span>
            {data.quote}
            <span className="text-[#93c5fd] ml-1">&rdquo;</span>
          </blockquote>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/15 border border-white/25 text-white shrink-0">
              <Quote className="h-4 w-4 fill-current" />
            </span>
            <p className="text-sm sm:text-base italic font-medium text-blue-50">
              {data.sourceLine ?? `${data.author}, ${data.role} at ${data.company}`}
            </p>
            {data.tag && (
              <span className="ml-auto inline-flex items-center rounded-md border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold text-blue-50">
                {data.tag}
              </span>
            )}
          </div>
        </CosmeticReveal>
      </div>
    </section>
  );
}
