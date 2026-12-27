import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, FileCheck2, FlaskConical, Globe2, ShieldCheck, Tag } from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  InteractiveLabelAnatomyDiagram,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import imgHero from "@/assets/industry-cosmetics.optimized.webp";

export const Route = createFileRoute("/industries/cosmetics_/india-cosmetics-regulatory-compliance")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "India Cosmetics Regulatory Services | NKB Regovanta" },
      { name: "description", content: "CDSCO cosmetics regulatory services in India: COS-1 import registration, COS-8 manufacturing licenses, labelling compliance, and GMP inspection readiness." },
      { property: "og:title", content: "India Cosmetics Regulatory Services | NKB Regovanta" },
      { property: "og:description", content: "CDSCO cosmetics regulatory services in India: COS-1 import registration, COS-8 manufacturing licenses, labelling compliance, and GMP inspection readiness." },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/india-cosmetics-regulatory-compliance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "India Cosmetics Regulatory Services | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO cosmetics regulatory services in India: COS-1 import registration, COS-8 manufacturing licenses, labelling compliance, and GMP inspection readiness." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/india-cosmetics-regulatory-compliance" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "India Cosmetics Regulatory Services",
          "provider": {
            "@type": "Organization",
            "name": "NKB Regovanta",
            "url": "https://www.nkbregovanta.com"
          },
          "description": "CDSCO cosmetics regulatory services in India: COS-1 import registration, COS-8 manufacturing licenses, labelling compliance, and GMP inspection readiness.",
          "serviceType": "Cosmetics Regulatory Affairs"
        })
      }
    ],
  }),
  component: IndiaCosmetics,
});

const services = [
  {
    tag: "01 · Import Authorization",
    title: "Cosmetic Registration (Form COS-1 / COS-2)",
    summary: "CDSCO Central Licensing Authority registration for imported cosmetics before customs clearance.",
    desc: "Seamless CDSCO registration and approval for cosmetic products entering the Indian market via the SUGAM portal, covering multiple product variants and manufacturing facilities cleanly.",
    deliverables: [
      "SUGAM account setup & Power of Attorney legalization check",
      "INCI formula audit vs BIS IS 4707 Parts 1 & 2 negative/restricted lists",
      "Form COS-1 compilation & Form 1/undertaking filing",
      "CDSCO deficiency response through Form COS-2 issuance",
    ],
    icon: ShieldCheck,
  },
  {
    tag: "02 · Domestic Manufacturing",
    title: "Cosmetic Manufacturing License (COS-5 / COS-8)",
    summary: "State Licensing Authority plant approvals and Seventh Schedule GMP readiness for Indian factories.",
    desc: "Obtain Form COS-8 for manufacturing or Form COS-9 for loan licensing to produce cosmetics in India with complete layout review, equipment mapping, and technical staff documentation.",
    deliverables: [
      "Seventh Schedule GMP plant layout & clean-zone review",
      "Analytical laboratory & machinery equipment validation",
      "Form COS-5 / COS-6 filing with State FDA",
      "Pre-inspection readiness for Form COS-8 / COS-9 grant",
    ],
    icon: FileCheck2,
  },
  {
    tag: "03 · Foreign Representation",
    title: "Authorized Indian Agent Representation",
    summary: "Independent in-country regulatory representation separating compliance control from distributors.",
    desc: "We act as your legally authorized Indian representative for foreign cosmetic imports and registrations, ensuring uninterrupted market access and confidential formulation custody.",
    deliverables: [
      "Dedicated SUGAM registration holder accountability",
      "Multi-distributor commercial flexibility without re-filing",
      "Direct CDSCO query liaison & port customs letters",
      "Ongoing certificate custody & renewal calendar tracking",
    ],
    icon: Globe2,
  },
  {
    tag: "04 · Artwork & Legal Metrology",
    title: "Rule 34 Labeling & Claims Assistance",
    summary: "Statutory packaging reviews aligning Cosmetics Rules, 2020 with Legal Metrology MRP declarations.",
    desc: "Ensure your cosmetic labels and claims comply strictly with CDSCO guidelines before marketing, avoiding customs detentions for missing net weight, origin, or non-cosmetic claims.",
    deliverables: [
      "Rule 34 mandatory inner & outer label audit",
      "Legal Metrology (Packaged Commodities) MRP & importer blocks",
      "Marketing claim borderline screening (cosmetic vs drug)",
      "Print-ready regulatory artwork redline verification",
    ],
    icon: Tag,
  },
  {
    tag: "05 · Testing & Safety",
    title: "Cosmetic Sample Testing & Heavy-Metal Screening",
    summary: "NABL / CDSCO-accredited testing coordination for heavy metals, microbiology, and BIS standards.",
    desc: "Coordinate with accredited laboratories across India to verify arsenic, lead, mercury limits, microbiological counts, and raw-material safety declarations under Cosmetics Rules, 2020.",
    deliverables: [
      "BIS test parameter mapping by cosmetic category",
      "Heavy-metal & microbial batch COA verification",
      "Free Sale Certificate & non-animal testing declarations",
      "Stability & shelf-life substantiation dossier check",
    ],
    icon: FlaskConical,
  },
  {
    tag: "06 · Lifecycle Care",
    title: "Post-Approval Changes & Re-Registration",
    summary: "Seamless management of site transfers, variant endorsements, brand changes, and 5-year renewals.",
    desc: "Hassle-free management of changes to your existing registration certificates, endorsement of new SKUs or shades, and timely renewals before statutory expiry.",
    deliverables: [
      "New pack-size & shade variant endorsement applications",
      "Manufacturing site address or legal name update filings",
      "COS-2 re-registration ahead of 5-year expiration",
      "Port customs batch mismatch resolution",
    ],
    icon: ShieldCheck,
  },
];

const indiaFlowStages: FlowStage[] = [
  {
    step: "01",
    title: "Formula & BIS Audit",
    shortDesc: "IS 4707 screening",
    detail: "Screen every ingredient percentage, colorant, preservative, and UV filter against BIS IS 4707 Parts 1 & 2, confirming zero prohibited substances and compliance with Indian heavy-metal limits.",
    deliverables: ["100% INCI compliance matrix", "Animal-testing ban affidavit check", "Category grouping plan"],
    owner: "Regulatory Chemist",
    typicalTiming: "3 - 5 Days",
  },
  {
    step: "02",
    title: "SUGAM & POA Setup",
    shortDesc: "Portal & Agent mandate",
    detail: "Execute the Power of Attorney and apostilled manufacturer authorization, establish corporate SUGAM credentials, and align distributor or Authorized Indian Agent roles.",
    deliverables: ["Legalized Power of Attorney", "Active SUGAM login & DSC verification", "FSC & GMP verification"],
    owner: "AIR Compliance Desk",
    typicalTiming: "1 Week",
  },
  {
    step: "03",
    title: "Rule 34 Label Review",
    shortDesc: "Artwork & Legal Metrology",
    detail: "Verify inner and outer carton artwork against Rule 34 of Cosmetics Rules, 2020 alongside Legal Metrology requirements (importer name/address, MRP, net content, batch, expiry).",
    deliverables: ["Marked-up compliant carton artwork", "Cosmetic vs drug claim clearance", "Batch & Use-Before checks"],
    owner: "Artwork Specialist",
    typicalTiming: "3 - 4 Days",
  },
  {
    step: "04",
    title: "Dossier & Fee Filing",
    shortDesc: "Form COS-1 / COS-5",
    detail: "Submit Form COS-1 (imports) or State FDA Form COS-5/COS-6 (domestic manufacturing) together with treasury challan fees per product category, variant, and manufacturing site.",
    deliverables: ["Signed Form COS-1 / COS-5 package", "TR-6 challan receipt", "Technical specs & COA bundle"],
    owner: "CDSCO Filing Lead",
    typicalTiming: "1 - 2 Weeks",
  },
  {
    step: "05",
    title: "Scrutiny & Grant",
    shortDesc: "COS-2 / COS-8 approval",
    detail: "Manage technical queries from CDSCO or State Licensing Authority inspectors cleanly through grant of Form COS-2 Import Registration Certificate or Form COS-8 Manufacturing Licence.",
    deliverables: ["Deficiency query responses", "Issued Form COS-2 / COS-8", "Customs & 5-year renewal tracker"],
    owner: "Regulatory Director",
    typicalTiming: "3 - 6 Months",
  },
];

function IndiaCosmetics() {
  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveSvcIdx((prev) => (prev + 1) % services.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused]);

  const progressPct = Math.round(((activeSvcIdx + 1) / services.length) * 100);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f5f8fd] to-[#fdf9f0] border-b border-[#dce4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-3.5 w-[3px] bg-[#c29b57]" aria-hidden="true" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#b48c46]">India Regulatory Services</p>
              </div>
              <h1 className="font-display font-extrabold leading-tight text-navy" style={{ fontSize: "clamp(30px, 3.8vw, 46px)" }}>
                Cosmetics Regulatory Compliance in India
              </h1>
              <p className="text-[15px] leading-relaxed text-navy/75 font-medium max-w-2xl">
                Entering the Indian cosmetic market under the Cosmetics Rules, 2020 requires careful planning across BIS ingredient screening, CDSCO SUGAM filings, Seventh Schedule GMP, and Rule 34 labelling. We guide domestic manufacturers and global importers through every milestone.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link to="/industries/cosmetics/india/cosmetics-registration-for-importers-in-india" className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a192f] transition-colors">
                  <span>Import Registration (COS-1/2)</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </Link>
                <Link to="/industries/cosmetics/india/cosmetic-manufacturing-license-in-india" className="inline-flex items-center gap-2 rounded-md border border-navy/25 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-navy transition-colors">
                  <span>Manufacturing Licence (COS-8)</span>
                </Link>
              </div>
            </CosmeticReveal>
            <CosmeticReveal direction="right" delay={70} className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#dce4f0] shadow-md">
                <img src={imgHero} alt="Cosmetics Regulatory Compliance in India" className="h-60 sm:h-68 w-full object-cover" />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Highlighted India Benchmarks Strip */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30 py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {[
              { value: "COS-1 / COS-2", label: "CDSCO Import Certificate" },
              { value: "COS-5 / COS-8", label: "State FDA Mfg Licence" },
              { value: "IS 4707", label: "BIS Ingredient Standards" },
              { value: "5 Years", label: "Registration Validity" },
            ].map((st) => (
              <div key={st.value} className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-4.5 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <div className="font-display text-2xl sm:text-3xl font-black text-white leading-none">{st.value}</div>
                <div className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#e7c985]">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <CosmeticReveal direction="left" className="h-full">
              <div className="card-elevated h-full bg-white p-7 sm:p-8 rounded-2xl flex flex-col">
                <ShieldCheck className="h-10 w-10 text-[#b48c46] mb-4" />
                <h2 className="text-2xl font-extrabold text-navy mb-3">For Importers (Form COS-1 / COS-2)</h2>
                <p className="text-sm text-navy/75 leading-relaxed mb-6 flex-1">
                  Are you a foreign cosmetic brand looking to expand into India? Navigate SUGAM portal registration, Form COS-1 applications, BIS ingredient checks, and Authorized Agent representation to secure your Form COS-2 Import Registration Certificate.
                </p>
                <Link to="/industries/cosmetics/india/cosmetics-registration-for-importers-in-india" className="inline-flex items-center gap-2 text-sm font-extrabold text-navy hover:text-[#b48c46] transition-colors">
                  <span>Explore Import Registration Guide</span> <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="h-full">
              <div className="card-elevated h-full bg-white p-7 sm:p-8 rounded-2xl flex flex-col">
                <FileCheck2 className="h-10 w-10 text-[#b48c46] mb-4" />
                <h2 className="text-2xl font-extrabold text-navy mb-3">For Manufacturers (Form COS-8 / COS-9)</h2>
                <p className="text-sm text-navy/75 leading-relaxed mb-6 flex-1">
                  Are you establishing a cosmetic manufacturing or loan-licensing facility in India? We support Form COS-5/COS-6 applications, Seventh Schedule GMP facility compliance audits, and State Licensing Authority readiness.
                </p>
                <Link to="/industries/cosmetics/india/cosmetic-manufacturing-license-in-india" className="inline-flex items-center gap-2 text-sm font-extrabold text-navy hover:text-[#b48c46] transition-colors">
                  <span>Explore Manufacturing Licence Guide</span> <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Interactive CDSCO Support Showcase (Matches Screenshot Vertical Switcher) */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#e2e8f2]">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                India CDSCO &amp; State FDA Compliance Suite
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
                Comprehensive CDSCO Cosmetics Support
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-navy tabular-nums">
                0{activeSvcIdx + 1} / 0{services.length}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#dce4f0] bg-[#fafbfd] px-3 py-1 text-[11px] font-bold text-[#0e2448] hover:border-[#c29b57]"
              >
                <span className={`h-2 w-2 rounded-full ${paused ? "bg-[#94a3b8]" : "bg-[#c29b57] animate-pulse"}`} />
                <span>{paused ? "Manual" : "Auto-Showcase"}</span>
              </button>
            </div>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-[#ebf0f7]">
            <div
              className="cosmetic-beam-track h-full rounded-full bg-gradient-to-r from-[#0b3a96] via-[#0e2448] to-[#c29b57] transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-5 divide-y divide-[#dce4f0] overflow-hidden rounded-xl border border-[#dce4f0] bg-white shadow-xs">
              {services.map((s, idx) => {
                const Icon = s.icon;
                const active = activeSvcIdx === idx;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveSvcIdx(idx);
                    }}
                    className={`flex w-full items-start gap-3.5 border-l-[3px] p-4 text-left transition-colors duration-200 ${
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
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                        {s.tag}
                      </span>
                      <span className="mt-0.5 block text-sm font-extrabold leading-snug text-[#0e2448]">
                        {s.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </CosmeticReveal>

            <CosmeticReveal direction="right" delay={70} className="lg:col-span-7">
              {services.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div
                    key={`${s.title}-${activeSvcIdx === idx ? "active" : "idle"}`}
                    className={
                      activeSvcIdx === idx
                        ? "cosmetic-panel-enter block rounded-xl border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-[#fafbfd] p-6 sm:p-8 shadow-sm space-y-5"
                        : "hidden"
                    }
                  >
                    <div className="flex items-start gap-4 border-b border-[#dce4f0] pb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                          {s.tag}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                          {s.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[#0e2448] leading-relaxed">{s.summary}</p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#3e516b]">{s.desc}</p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {s.deliverables.map((d) => (
                        <div key={d} className="flex items-start gap-2 rounded-lg border border-[#dce4f0] bg-white px-3 py-2.5 text-xs text-[#253a56]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b48c46]" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#0a192f]">
                        <span>Discuss {s.title}</span>
                        <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                      </Link>
                      <Link to="/industries/cosmetics/cosmetic-formula-review" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#b48c46] hover:text-[#0e2448]">
                        <span>Explore Global Formula &amp; Export Support</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Interactive Launch Flowchart + Rule 34 Packaging Inspector */}
      <section className="py-12 lg:py-16 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <InteractiveComplianceFlowchart
            eyebrow="CDSCO & State FDA Launch Roadmap"
            heading="5-Stage India Cosmetic Registration & Manufacturing Workflow"
            subheading="Inspect statutory deliverables across BIS formula screening, SUGAM filing, Rule 34 artwork, and licence grant."
            stages={indiaFlowStages}
          />
          <InteractiveLabelAnatomyDiagram marketName="India Cosmetics (Rule 34 & Legal Metrology)" />
        </div>
      </section>

      <CTABand title="Ready to launch your cosmetics in India?" action="Consult an Expert" />
    </>
  );
}
