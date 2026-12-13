import heroImg from "@/assets/cdsco-india-hero.optimized.webp";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Factory, ClipboardList, ShieldAlert, FileText, ArrowRight, ShieldCheck, FileCheck2, ClipboardCheck, Globe } from "lucide-react";

export const Route = createFileRoute("/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9")({
  component: MfgClassCDPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { name: "description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { property: "og:title", content: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { property: "og:description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Class C & D Manufacturing License (MD-9) | NKB Regovanta" },
      { name: "twitter:description", content: "CDSCO MD-7 & MD-9 manufacturing license consulting for Class C & D medical devices in India. Plant audit readiness, technical files, and CLA support." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Class C & D Medical Device Manufacturing License (MD-7 & MD-9)",
          description: "CDSCO MD-7 and MD-9 manufacturing licenses for high-risk Class C and D medical devices in India.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "Country",
            name: "India",
          },
        }),
      },
    ],
  }),
});

function MfgClassCDPage() {
  return (
    <div className="bg-white">
            {/* HERO SECTION */}
      <h1 className="sr-only">
              <span className="text-[#0b3a96]">Class</span> C & D Manufacturing{" "}<br/>(Forms MD-7 & MD-9)
            </h1>
      <section className="bg-[#f7f9fc]">
        {/* Desktop: text overlaid on the artwork, sized in container units so it scales with it */}
        <div className="@container relative hidden md:block">
          <img width={1942} height={745} src={heroImg} alt="Class C & D Manufacturing  (Forms MD-7 & MD-9)" className="block w-full" />

          <div className="absolute inset-y-0 left-0 flex w-[48cqw] flex-col justify-center pl-[6.6cqw]">
            <Link to="/services/cdsco-medical-device-registration-india" className="inline-flex items-center text-[#465569] hover:text-[#0b3a96] transition-colors mb-[1cqw] font-semibold text-[0.9cqw]">
              <ArrowLeft className="mr-[0.4cqw] h-[1cqw] w-[1cqw]" />
              Back to India CDSCO Services
            </Link>
            <p aria-hidden="true" className="font-display text-[2.8cqw] font-bold leading-[1.2] text-[#0f2340]">
              <span className="text-[#0b3a96]">Class</span> C & D Manufacturing <br/> (Forms MD-7 & MD-9)
            </p>
            <div className="mt-[1.8cqw] flex items-center gap-[0.4cqw]">
              <span className="h-[0.2cqw] w-[3.5cqw] rounded-full bg-[#ff6b1a]" />
              <span className="h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#c9d3e0]" />
              <span className="h-[0.2cqw] w-[3.5cqw] rounded-full bg-[#0f9d3a]" />
            </div>
            <p className="mt-[1.8cqw] max-w-[34cqw] text-[1.15cqw] leading-[1.7] text-[#465569]">
              Navigate stringent CDSCO regulations to secure your MD-9 license for manufacturing high-risk and moderate-risk medical devices in India.
            </p>
            <Link
              to="/contact"
              className="mt-[2.2cqw] inline-flex w-fit items-center gap-[1.2cqw] rounded-[0.45cqw] bg-gradient-to-r from-[#0a3d96] to-[#1055b5] px-[1.9cqw] py-[0.95cqw] text-[1.05cqw] font-bold text-white shadow-lg shadow-[#0a3d96]/20 transition-opacity hover:opacity-90"
            >
              Consult Our CDSCO Experts
              <ArrowRight className="h-[1.3cqw] w-[1.3cqw]" />
            </Link>
          </div>

          {heroBadges.map(({ icon: Icon, lines, x, y, side }) => (
            <div
              key={lines.join(" ")}
              className="absolute flex h-[5cqw] w-[5cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_4px_16px_rgba(15,35,64,0.10)] ring-1 ring-[#e4ecf7]"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <Icon className="h-[2.5cqw] w-[2.5cqw] text-[#12306f]" strokeWidth={1.6} />
              <p
                className={
                  side === "right"
                    ? "absolute left-full top-1/2 ml-[0.9cqw] -translate-y-1/2 whitespace-nowrap text-[0.85cqw] font-bold leading-[1.35] text-[#12306f]"
                    : "absolute left-1/2 top-full mt-[0.7cqw] -translate-x-1/2 whitespace-nowrap text-center text-[0.85cqw] font-bold leading-[1.35] text-[#12306f]"
                }
              >
                {lines[0]}
                <br />
                {lines[1]}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="md:hidden px-4 pt-12 pb-8 sm:px-6">
          <Link to="/services/cdsco-medical-device-registration-india" className="inline-flex items-center text-[#465569] hover:text-[#0b3a96] transition-colors mb-4 font-semibold text-sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to India CDSCO Services
          </Link>
          <p aria-hidden="true" className="font-display text-3xl font-bold leading-tight text-[#0f2340] sm:text-4xl">
            <span className="text-[#0b3a96]">Class</span> C & D Manufacturing <br/> (Forms MD-7 & MD-9)
          </p>
          <div className="mt-5 flex items-center gap-1.5">
            <span className="h-[3px] w-12 rounded-full bg-[#ff6b1a]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9d3e0]" />
            <span className="h-[3px] w-12 rounded-full bg-[#0f9d3a]" />
          </div>
          <p className="mt-5 text-base leading-relaxed text-[#465569]">
            Navigate stringent CDSCO regulations to secure your MD-9 license for manufacturing high-risk and moderate-risk medical devices in India.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#0a3d96] to-[#1055b5] px-6 py-3.5 text-sm font-bold text-white"
          >
            Consult Our CDSCO Experts
            <ArrowRight className="h-4 w-4" />
          </Link>
          <img loading="lazy" decoding="async" width={1942} height={745} src={heroImg} alt="Class C & D Manufacturing  (Forms MD-7 & MD-9)" className="mt-8 w-full" />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Left Content Column */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                  <ShieldAlert className="h-7 w-7 text-blue-600" />
                  High & Moderate Risk Devices
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Companies established in India intending to manufacture and distribute high-risk or moderate-high risk medical devices must obtain a manufacturing license from the Central Licensing Authority (CLA).
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h3 className="font-bold text-navy mb-3 text-lg">Class C: Moderate-High Risk</h3>
                    <p className="text-sm text-gray-600 mb-4">Requires strict regulatory controls compared to lower classes.</p>
                    <ul className="space-y-2">
                      {["Blood Bags", "Catheters", "Disposable Perfusion Sets", "Ablation Devices"].map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-gray-700 items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h3 className="font-bold text-navy mb-3 text-lg">Class D: High Risk</h3>
                    <p className="text-sm text-gray-600 mb-4">Subject to the most stringent regulations to ensure patient safety.</p>
                    <ul className="space-y-2">
                      {["Aneurysm clips", "Heart Valves", "Cortical electrodes", "Cervical spine immobilization"].map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-gray-700 items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <hr className="border-gray-100" />

              <div>
                <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
                  <Factory className="h-7 w-7 text-blue-600" />
                  The MD-7 to MD-9 Process
                </h2>
                <p className="text-gray-700 leading-relaxed mb-8">
                  Form MD-7 is the application submitted electronically via the CDSCO portal. Upon successful review, the CLA grants Form MD-9, the official manufacturing license.
                </p>

                <div className="space-y-6">
                  {[
                    { title: "Application via MD-7 | NKB Regovanta", desc: "Electronic submission to the Central Licensing Authority." },
                    { title: "Rigorous Documentation | NKB Regovanta", desc: "Submit Plant & Device Master Files (MDR 2017 format), robust QMS documentation, valid Quality Certificates, Test Licenses, and IVD performance evaluation reports if applicable." },
                    { title: "CDSCO Audit & Inspection | NKB Regovanta", desc: "The CLA will review the dossier and conduct a thorough physical inspection of the manufacturing site to verify Fifth Schedule QMS compliance." },
                    { title: "MD-9 Issuance | NKB Regovanta", desc: "The license is granted indefinitely, contingent on the payment of retention fees every 5 years to avoid suspension." },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <span className="font-bold text-blue-700">{i + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">{step.title}</h4>
                        <p className="text-gray-600 mt-1 text-sm">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-navy rounded-2xl p-8 border border-gray-100 sticky top-24 text-white">
                <h3 className="text-xl font-bold mb-6">Expert Regulatory Guidance</h3>
                <p className="text-sm text-white/80 mb-6 leading-relaxed">
                  Due to the critical risk associated with Class C & D devices, CDSCO scrutiny is intense. We ensure your facility and dossiers are perfectly compliant.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex gap-3 text-sm text-white/90 items-start">
                    <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                    <span>Site readiness & mock audits for licensing</span>
                  </li>
                  <li className="flex gap-3 text-sm text-white/90 items-start">
                    <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                    <span>MDR 2017 compliant Device/Site Master Files</span>
                  </li>
                  <li className="flex gap-3 text-sm text-white/90 items-start">
                    <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                    <span>ISO 13485 QMS implementation support</span>
                  </li>
                </ul>
                <Link to="/contact" className="w-full inline-flex justify-center items-center px-6 py-3 rounded-lg text-sm font-bold text-navy bg-gold hover:bg-white transition-colors">
                  Consult an Expert
                </Link>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Related Services</h4>
                  <ul className="space-y-3">
                    <li>
                      <Link to="/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" className="text-sm text-gold hover:underline flex items-start gap-2">
                        <FileText className="h-4 w-4 shrink-0 mt-0.5" />
                        Loan License for Class C & D
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}



const heroBadges = [
  { icon: ShieldCheck, lines: ["Regulatory", "Approvals"], x: 56.4, y: 22.8, side: "bottom" },
  { icon: FileCheck2, lines: ["MDR 2017", "Compliance"], x: 81.5, y: 7.5, side: "right" },
  { icon: ClipboardCheck, lines: ["CDSCO", "Licenses"], x: 52.9, y: 59.6, side: "bottom" },
  { icon: Globe, lines: ["Global Standards", "Local Access"], x: 90.2, y: 42.6, side: "bottom" },
] as const;
