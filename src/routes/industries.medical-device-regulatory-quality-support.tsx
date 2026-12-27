import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight, ChevronRight } from "lucide-react";
import imgHero from "@/assets/industry-medical.optimized.webp";

export const Route = createFileRoute("/industries/medical-device-regulatory-quality-support")({
  head: () => ({
    meta: [
      { title: "Medical Device Regulatory Consulting | NKB Regovanta" },
      { name: "description", content: "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS." },
      { property: "og:title", content: "Medical Device Regulatory Consulting | NKB Regovanta" },
      { property: "og:description", content: "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS." },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/medical-device-regulatory-quality-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medical Device Regulatory Consulting | NKB Regovanta" },
      { name: "twitter:description", content: "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/industries/medical-device-regulatory-quality-support" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Medical Device Regulatory Consulting",
          "provider": {
            "@type": "Organization",
            "name": "NKB Regovanta",
            "url": "https://www.nkbregovanta.com"
          },
          "description": "Global medical device regulatory consulting: CDSCO, US FDA, EU MDR, UK MHRA, TGA Australia. End-to-end strategy, registrations, technical files, and QMS.",
          "serviceType": "Medical Device Regulatory Affairs"
        })
      }
    ],
  }),
  component: MedicalDevices,
});

const services = [
  "Regulatory strategy and product classification",
  "US FDA 510(k), De Novo and applicable submission support",
  "EU MDR and CE Marking support",
  "Technical documentation preparation and remediation",
  "ISO 13485 Quality Management Systems",
  "Risk management support",
  "Clinical evaluation and evidence strategy",
  "Labeling and regulatory documentation",
  "Post-Market Surveillance and vigilance",
  "Regulatory submissions and authority interactions",
  "Audit and inspection readiness",
  "Product change and lifecycle management",
];

const markets = [
  { code: "in", name: "India", auth: "CDSCO", route: "/services/cdsco-medical-device-registration-india" },
  { code: "us", name: "USA", auth: "FDA", route: "/services/us-fda-medical-device-regulatory-consulting" },
  { code: "eu", name: "European Union", auth: "EU MDR", route: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
  { code: "gb", name: "United Kingdom", auth: "UK requirements", route: "/services/uk-mhra-medical-device-registration-ukca" },
  { code: "ca", name: "Canada", auth: "Health Canada", route: "/services/health-canada-medical-device-licensing-consulting" },
  { code: "au", name: "Australia", auth: "TGA", route: "/services/australia-tga-medical-device-registration-consulting" },
  { code: "br", name: "Brazil", auth: "ANVISA", route: "/markets" },
  { code: "sa", name: "Saudi Arabia", auth: "SFDA", route: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
  { code: "ae", name: "UAE", auth: "MOHAP", route: "/services/uae-mohap-medical-device-registration-consulting" },
  { code: "nz", name: "New Zealand", auth: "Medsafe", route: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
];

const steps = ["Assess", "Strategize", "Prepare", "Submit", "Support", "Maintain"];

function MedicalDevices() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white overflow-hidden" style={{ maxHeight: 300 }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 items-stretch h-[300px]">
          <div className="flex flex-col justify-center py-6 pr-8">
            <div className="flex items-center gap-2 text-[11px] text-navy/60 font-semibold mb-4">
              <Link to="/industries" className="hover:text-navy transition-colors">Industries</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-navy">Medical Devices</span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy mb-2">Medical Devices</p>
            <h1 className="font-display font-extrabold leading-tight text-navy" style={{ fontSize: "clamp(22px, 2.8vw, 34px)" }}>
              Medical Device Regulatory{" "}<br />& Quality Support
            </h1>
            <p className="mt-3 text-[13px] text-navy/70 leading-relaxed max-w-md font-medium italic">
              Navigate Complex Regulations. Accelerate Market Access.
            </p>
          </div>
          <div className="hidden lg:block h-full overflow-hidden">
            <img width={1024} height={1024} src={imgHero} alt="Medical Devices" className="w-full h-full object-cover object-center" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10 border-t border-border bg-surface/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[14px] text-navy/80 leading-relaxed">
            Bringing a medical device to market requires a coordinated approach across regulatory strategy, quality systems, technical documentation, clinical evidence and post-market compliance. NKB Regovanta supports medical device manufacturers from early regulatory planning through market authorization and ongoing lifecycle compliance.
          </p>
        </div>
      </section>

      {/* How We Support You */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-[26px] font-extrabold text-navy mb-6">How We Support You</h2>
          <div className="grid md:grid-cols-2 gap-3.5">
            {services.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-xl border border-[#dce4f0] bg-[#f8fafd] px-4 py-3.5 transition-all duration-200 hover:border-[#c29b57]/60 hover:bg-white hover:shadow-xs">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#0b3a96] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-navy/85">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="py-12 bg-surface/40 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[18px] font-bold text-navy mb-8">Markets We Support</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {markets.map((m) => (
              <Link key={m.name} to={m.route} className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border border-border text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-md group">
                <img loading="lazy" decoding="async"
                    src={`/flags/w40/${m.code}.png`}
                    srcSet={`/flags/w80/${m.code}.png 2x`}
                    width="32"
                    alt={m.name}
                    className="rounded-[2px] shadow-sm border border-black/10 group-hover:shadow-md transition-shadow"
                />
                <div>
                  <div className="text-[12px] font-bold text-navy group-hover:text-accent transition-colors">{m.name}</div>
                  <div className="text-[11px] text-navy/60 group-hover:text-navy/80">{m.auth}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-12 bg-white border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[18px] font-bold text-navy mb-3">Our Approach</h2>
          <p className="text-[13.5px] text-navy/70 leading-relaxed mb-8 max-w-3xl">
            We first understand your device, intended use, classification and target markets. We then identify regulatory gaps and establish a practical roadmap covering documentation, evidence, quality-system requirements and submission activities.
          </p>
          <div className="flex flex-wrap items-center gap-0">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <div className="px-4 py-2 bg-navy text-white text-[12.5px] font-semibold rounded-sm">{step}</div>
                {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-navy/40 mx-1" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-t border-[#c29b57]/30 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-white leading-snug">Ready to accelerate your medical device market access?</h2>
            <p className="mt-1.5 text-sm text-blue-100/85">Let NKB Regovanta guide your regulatory journey.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center justify-center rounded-xl bg-[#c29b57] text-[#07162e] font-extrabold px-8 py-3.5 text-sm transition-colors hover:bg-[#d4b06a] shadow-lg shrink-0 whitespace-nowrap">
            Discuss Your Medical Device Project
          </Link>
        </div>
      </section>
    </>
  );
}
