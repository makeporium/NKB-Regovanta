import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute("/industries/cosmetics_/india/cosmetics-registration-for-importers-in-india")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetics Import Registration India | NKB Regovanta" },
      { name: "description", content: "Import cosmetics into India with CDSCO Form COS-1 and COS-2 registration. Expert support for SUGAM portal filings, wholesale licenses, and compliance." },
      { property: "og:title", content: "Cosmetics Import Registration India | NKB Regovanta" },
      { property: "og:description", content: "Import cosmetics into India with CDSCO Form COS-1 and COS-2 registration. Expert support for SUGAM portal filings, wholesale licenses, and compliance." },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/india/cosmetics-registration-for-importers-in-india" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetics Import Registration India | NKB Regovanta" },
      { name: "twitter:description", content: "Import cosmetics into India with CDSCO Form COS-1 and COS-2 registration. Expert support for SUGAM portal filings, wholesale licenses, and compliance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/india/cosmetics-registration-for-importers-in-india" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Cosmetics Registration for Importers in India",
          "provider": {
            "@type": "Organization",
            "name": "NKB Regovanta",
            "url": "https://www.nkbregovanta.com"
          },
          "description": "Import cosmetics into India with CDSCO Form COS-1 and COS-2 registration. Expert support for SUGAM portal filings, wholesale licenses, and compliance.",
          "serviceType": "Cosmetics Import Registration"
        })
      }
    ],
  }),
  component: ForImporter,
});

const steps = [
  "Registration of importer on the SUGAM Portal",
  "Document compilation for application filing",
  "Upload essential documents online",
  "Pay government fees and upload challan",
  "Generate COS-1 and upload the signed Form COS-1",
];

const stepDetails = [
  "Create an official importer corporate account on the Ministry of Health & Family Welfare's CDSCO SUGAM portal and register authorized signatories.",
  "Compile the manufacturer Power of Attorney, Free Sale Certificate, full quantitative ingredient breakdown, and Rule 34 Indian packaging mockups.",
  "Upload notarized/apostilled product safety documentation, ISO 22716 GMP declarations, and test methods cleanly into SUGAM.",
  "Process statutory CDSCO fees via TR-6 / Bharatkosh treasury challan per product category, variant count, and overseas manufacturing site.",
  "Generate, digitally verify, and upload the signed Form COS-1 to receive CDSCO scrutiny and your Form COS-2 Import Registration Certificate.",
];

function ForImporter() {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  const progressPct = Math.round(((activeStep + 1) / steps.length) * 100);

  return (
    <>
      <article className="bg-white pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[11px] text-navy/60 font-semibold mb-8">
            <Link to="/industries" className="hover:text-navy transition-colors">Industries</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/industries/cosmetics-regulatory-compliance-support" className="hover:text-navy transition-colors">Cosmetics</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/industries/cosmetics/india-cosmetics-regulatory-compliance" className="hover:text-navy transition-colors">India</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-navy">For Importers</span>
          </div>

          <CosmeticReveal direction="left" className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-4">
              Cosmetics Registration for Importers in India
            </h1>
            <p className="text-lg text-navy/70 leading-relaxed">
              No cosmetic can be imported into India unless the product is registered under the rules by the Central Licensing Authority (CDSCO). We simplify the entire import licensing process for you.
            </p>
          </CosmeticReveal>

          {/* Interactive Highlighted Government Fee Benchmarks */}
          <div className="my-8 rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-5 sm:p-6 text-white border border-[#c29b57]/30 shadow-lg">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#e7c985] mb-3">
              CDSCO Statutory Import Fee Schedule (Cosmetics Rules, 2020)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs">
                <div className="font-display text-3xl font-black text-white">1,000 USD</div>
                <div className="mt-1 text-xs font-semibold text-blue-100/85">Per Product Category</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs">
                <div className="font-display text-3xl font-black text-white">50 USD</div>
                <div className="mt-1 text-xs font-semibold text-blue-100/85">Per Additional Variant</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs">
                <div className="font-display text-3xl font-black text-white">500 USD</div>
                <div className="mt-1 text-xs font-semibold text-blue-100/85">Per Manufacturing Site</div>
              </div>
            </div>
          </div>

          <div className="prose prose-blue max-w-none text-navy/80">
            <h2>The Registration Process</h2>
            <p>
              An application for the registration of a cosmetic product intended to be imported into India must be made through the Central Government&apos;s online SUGAM portal. This application (Form COS-1) can be submitted by the manufacturer, an authorized Indian agent, the importer in India, or a registered subsidiary.
            </p>

            {/* Interactive Step-by-Step Approval Showcase */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="not-prose my-8 rounded-2xl border border-[#dce4f0] bg-white p-5 sm:p-7 shadow-xs space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#b48c46]">
                    Interactive SUGAM Workflow
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-navy mt-0.5">
                    Step-by-Step Import Approval (Form COS-1 → COS-2)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dce4f0] bg-[#fafbfd] px-3 py-1 text-[11px] font-bold text-[#0e2448]"
                >
                  <span className={`h-2 w-2 rounded-full ${paused ? "bg-[#94a3b8]" : "bg-[#c29b57] animate-pulse"}`} />
                  <span>{paused ? "Manual" : "Auto-Showcase"}</span>
                </button>
              </div>

              <div className="h-1 w-full overflow-hidden rounded-full bg-[#ebf0f7]">
                <div
                  className="cosmetic-beam-track h-full rounded-full bg-gradient-to-r from-[#0b3a96] via-[#0e2448] to-[#c29b57] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <CosmeticReveal direction="left" className="lg:col-span-5 divide-y divide-[#dce4f0] rounded-xl border border-[#dce4f0] overflow-hidden">
                  {steps.map((step, idx) => {
                    const active = activeStep === idx;
                    return (
                      <button
                        key={step}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          setActiveStep(idx);
                        }}
                        className={`flex w-full items-center gap-3 border-l-[3px] px-4 py-3 text-left text-xs sm:text-sm font-bold transition-colors ${
                          active
                            ? "border-l-[#0e2448] bg-[#f4f7fc] text-[#0e2448]"
                            : "border-l-transparent bg-white text-navy/75 hover:bg-[#fafbfd]"
                        }`}
                      >
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black ${active ? "bg-[#0e2448] text-[#e7c985]" : "bg-[#f4f7fc] text-navy/60"}`}>
                          {idx + 1}
                        </span>
                        <span className="flex-1">{step}</span>
                      </button>
                    );
                  })}
                </CosmeticReveal>
                <CosmeticReveal direction="right" delay={70} className="lg:col-span-7">
                  {steps.map((step, idx) => (
                    <div
                      key={`${step}-${activeStep === idx ? "active" : "idle"}`}
                      className={activeStep === idx ? "cosmetic-panel-enter block rounded-xl border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-[#fafbfd] p-6 space-y-3" : "hidden"}
                    >
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b48c46]">
                        Stage 0{idx + 1} of 0{steps.length}
                      </span>
                      <h4 className="font-display text-lg sm:text-xl font-extrabold text-navy">{step}</h4>
                      <p className="text-sm text-navy/80 leading-relaxed">{stepDetails[idx]}</p>
                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96] hover:underline">
                          <CheckCircle2 className="h-4 w-4 text-[#c29b57]" />
                          <span>Need help with Step {idx + 1}? Talk to our AIR Desk</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link to="/industries/cosmetics/free-sales-certificate" className="inline-flex items-center gap-1 text-xs font-bold text-[#b48c46] hover:underline">
                          <span>Learn more about Free Sales Certificate</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </CosmeticReveal>
              </div>
            </div>

            <h2>Important Forms</h2>
            <ul>
              <li><strong>Form COS-1:</strong> This is the initial application submitted to the Central Licensing Authority to import cosmetics for sale or distribution.</li>
              <li><strong>Form COS-2:</strong> This is the final Import Registration Certificate issued by CDSCO after the successful review and verification of the COS-1 application, granting you the license to import and market.</li>
            </ul>

            <h2>Government Fee Structure</h2>
            <p>
              To obtain an import registration certificate in India, CDSCO charges specific government fees:
            </p>
            <ul>
              <li><strong>1000 USD</strong> per product category</li>
              <li><strong>50 USD</strong> per product variant</li>
              <li><strong>500 USD</strong> per manufacturing site</li>
            </ul>

            <h2>Need an Authorized Agent?</h2>
            <p>
              If you are a foreign brand without a registered office in India, you are legally required to appoint an Authorized Indian Agent. NKB Regovanta acts as your trusted regulatory representative, handling all SUGAM portal submissions, queries, and compliance on your behalf.
            </p>
          </div>
        </div>
      </article>

      <CTABand title="Start Your Import Registration Today" action="Contact Us" />
    </>
  );
}
