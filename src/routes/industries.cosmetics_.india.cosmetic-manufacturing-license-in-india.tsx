import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute("/industries/cosmetics_/india/cosmetic-manufacturing-license-in-india")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Cosmetics Manufacturing License in India | NKB Regovanta" },
      { name: "description", content: "Obtain CDSCO cosmetic manufacturing licenses (COS-5 & COS-8) in India. Expert guidance for GMP inspections, plant master files, and SLA compliance." },
      { property: "og:title", content: "Cosmetics Manufacturing License in India | NKB Regovanta" },
      { property: "og:description", content: "Obtain CDSCO cosmetic manufacturing licenses (COS-5 & COS-8) in India. Expert guidance for GMP inspections, plant master files, and SLA compliance." },
      { property: "og:url", content: "https://www.nkbregovanta.com/industries/cosmetics/india/cosmetic-manufacturing-license-in-india" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cosmetics Manufacturing License in India | NKB Regovanta" },
      { name: "twitter:description", content: "Obtain CDSCO cosmetic manufacturing licenses (COS-5 & COS-8) in India. Expert guidance for GMP inspections, plant master files, and SLA compliance." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/industries/cosmetics/india/cosmetic-manufacturing-license-in-india" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Cosmetics Manufacturing License in India",
          "provider": {
            "@type": "Organization",
            "name": "NKB Regovanta",
            "url": "https://www.nkbregovanta.com"
          },
          "description": "Obtain CDSCO cosmetic manufacturing licenses (COS-5 & COS-8) in India. Expert guidance for GMP inspections, plant master files, and SLA compliance.",
          "serviceType": "Cosmetics Manufacturing Licensing"
        })
      }
    ],
  }),
  component: ForManufacturer,
});

const steps = [
  "Prepare layout plan and Good Manufacturing Practices (GMP) compliance documents",
  "Compile list of machinery, equipment, and technical personnel",
  "Submit online application (Form COS-5 or COS-6) to the SLA",
  "Upload ownership/rent agreements and approved layout plans",
  "SLA scrutiny and facility inspection",
  "Grant of Manufacturing License (Form COS-8 or COS-9)",
];

const stepDetails = [
  "Design manufacturing, raw-material storage, filling, packaging, and testing zones aligned cleanly with Seventh Schedule Good Manufacturing Practices.",
  "Document complete manufacturing machinery specifications, QC testing instruments, and qualified technical staff credentials.",
  "Submit Form COS-5 (own manufacturing unit) or Form COS-6 (loan licence arrangement) electronically with your State Licensing Authority.",
  "Upload property ownership or lease agreements, competent technical staff approvals, and SLA-endorsed plant architectural layouts.",
  "Complete State FDA technical scrutiny and physical on-site GMP verification covering hygiene, calibration, and water treatment systems.",
  "Obtain official State Licensing Authority grant of Form COS-8 Manufacturing Licence or Form COS-9 Loan Manufacturing Licence.",
];

function ForManufacturer() {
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
            <span className="text-navy">For Manufacturers</span>
          </div>

          <CosmeticReveal direction="left" className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-navy leading-tight mb-4">
              Cosmetic Manufacturing License in India
            </h1>
            <p className="text-lg text-navy/70 leading-relaxed">
              Establishing a cosmetic manufacturing facility in India requires strict adherence to State Licensing Authority (SLA) regulations and Good Manufacturing Practices (GMP). We guide domestic manufacturers through every step of the licensing journey.
            </p>
          </CosmeticReveal>

          {/* Highlighted Statutory Form Benchmarks */}
          <div className="my-8 rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-5 sm:p-6 text-white border border-[#c29b57]/30 shadow-lg">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#e7c985] mb-3">
              State Licensing Authority (SLA) Manufacturing Forms
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                { val: "COS-5", lbl: "Own Factory Application" },
                { val: "COS-8", lbl: "Manufacturing Licence Grant" },
                { val: "COS-6", lbl: "Loan Licence Application" },
                { val: "COS-9", lbl: "Loan Licence Grant" },
              ].map((f) => (
                <div key={f.val} className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs text-center">
                  <div className="font-display text-3xl font-black text-white">{f.val}</div>
                  <div className="mt-1 text-xs font-semibold text-blue-100/85">{f.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="prose prose-blue max-w-none text-navy/80">
            <h2>Understanding the Licenses</h2>
            <p>
              Unlike import registrations which are handled by the central CDSCO, manufacturing licenses for cosmetics in India are regulated and granted by the respective <strong>State Licensing Authority (SLA)</strong>.
            </p>
            <ul>
              <li><strong>Form COS-5:</strong> The application form to obtain a primary manufacturing license.</li>
              <li><strong>Form COS-8:</strong> The actual manufacturing license granted by the SLA.</li>
              <li><strong>Form COS-6:</strong> The application form for a loan license (using another facility).</li>
              <li><strong>Form COS-9:</strong> The actual loan license granted by the SLA.</li>
            </ul>

            {/* Interactive Manufacturing Pathway Showcase */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="not-prose my-8 rounded-2xl border border-[#dce4f0] bg-white p-5 sm:p-7 shadow-xs space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#b48c46]">
                    Interactive SLA Workflow
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-navy mt-0.5">
                    The 6-Stage Manufacturing Licensing Pathway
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
                          <span>Consult on Stage {idx + 1} Seventh Schedule GMP &amp; SLA Filing</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link to="/industries/cosmetics/cosmetic-label-review" className="inline-flex items-center gap-1 text-xs font-bold text-[#b48c46] hover:underline">
                          <span>Learn more about Label &amp; Claims Review</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </CosmeticReveal>
              </div>
            </div>

            <h2>GMP Compliance & Facility Layout</h2>
            <p>
              Under the Seventh Schedule of the Cosmetics Rules 2020, manufacturers must adhere strictly to GMP guidelines covering manufacturing, packaging, labeling, and testing. Preparing an SLA-approved layout plan is a crucial first step to demonstrate that your facility prevents contamination and ensures product safety.
            </p>

            <h2>Post Approval Changes (PAC)</h2>
            <p>
              Already hold a Form COS-8 or COS-9 license but need to update product details or manufacturing site information? We facilitate Post Approval Changes with the SLA, ensuring your updated product range remains fully compliant.
            </p>

            <h2>Labeling Compliance</h2>
            <p>
              Indian cosmetic labels must comply with Rule 34 of the Cosmetics Rules 2020. Our experts review your label artwork, ensuring there are no non-cosmetic claims and that all legal metrology requirements are satisfied prior to market launch.
            </p>
          </div>
        </div>
      </article>

      <CTABand title="Ready to setup your manufacturing unit?" action="Contact Us" />
    </>
  );
}
