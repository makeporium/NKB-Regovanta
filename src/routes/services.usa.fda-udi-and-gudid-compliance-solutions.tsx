import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Barcode,
  Building2,
  CheckCircle2,
  ChevronDown,
  Database,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";
import usaHeroImg from "@/assets/usa-fda-hero-statue.optimized.webp";

export const Route = createFileRoute("/services/usa/fda-udi-and-gudid-compliance-solutions")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "US FDA UDI & GUDID Compliance Solutions | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete US FDA Unique Device Identification (UDI), UDI-DI/UDI-PI barcode compliance, GS1/HIBCC/ICCBBA setup, DUNS verification, and GUDID submissions.",
      },
      { property: "og:title", content: "US FDA UDI & GUDID Compliance Solutions | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Complete US FDA Unique Device Identification (UDI), UDI-DI/UDI-PI barcode compliance, GS1/HIBCC/ICCBBA setup, DUNS verification, and GUDID submissions.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/usa/fda-udi-and-gudid-compliance-solutions",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "US FDA UDI & GUDID Compliance Solutions | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Complete US FDA Unique Device Identification (UDI), UDI-DI/UDI-PI barcode compliance, GS1/HIBCC/ICCBBA setup, DUNS verification, and GUDID submissions.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/usa/fda-udi-and-gudid-compliance-solutions",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "US FDA UDI and GUDID Compliance Solutions",
          description:
            "End-to-end Unique Device Identification (UDI) coding, issuing agency setup, DUNS verification, and GUDID data submission for US medical devices.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "United States" },
        }),
      },
    ],
  }),
  component: FdaUdiPage,
});

const competencies = [
  {
    icon: Building2,
    title: "Issuing Agency Account Setup",
    desc: "Account creation and coordination with FDA-accredited issuing agencies: GS1, HIBCC, and ICCBBA.",
  },
  {
    icon: Barcode,
    title: "UDI & Barcode Generation",
    desc: "Structuring UDI-DI and UDI-PI strings in both human-readable text and AIDC barcode formats.",
  },
  {
    icon: ShieldCheck,
    title: "GUDID Account Setup",
    desc: "Labeler DUNS verification and hands-on support creating and configuring your FDA GUDID account.",
  },
  {
    icon: Database,
    title: "GUDID Data Submission",
    desc: "Structured electronic submission, validation, and ongoing maintenance of UDI records in GUDID.",
  },
];

const faqs = [
  {
    q: "1. What is the difference between UDI-DI and UDI-PI?",
    a: "The UDI-DI (Device Identifier) is the mandatory, fixed portion that identifies the specific version or model of a device and its labeler, acting as the access key to database records. The UDI-PI (Production Identifier) is the conditional, variable portion identifying the production unit such as lot/batch number, serial number, expiration date, or manufacturing date.",
  },
  {
    q: "2. How can a labeler request a GUDID account?",
    a: "A labeler must request a GUDID account directly through the FDA's UDI portal before submitting device data, supplying accurate labeler details including a valid D-U-N-S Number.",
  },
  {
    q: "3. Where must the UDI be placed on medical devices?",
    a: "The UDI must appear on the device label and device packaging levels. For devices intended to be used more than once and reprocessed between uses, the UDI must also be permanently marked directly on the device itself.",
  },
  {
    q: "4. Does standalone software need to be labeled with a UDI?",
    a: "Yes. All standalone software (SaMD), whether packaged physically or distributed electronically (for example downloaded from a website), must display its UDI.",
  },
];

function FdaUdiPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061326] via-[#0e264d] to-[#13386f] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/services/us-fda-medical-device-regulatory-consulting"
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> Back to US FDA Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4b06a]/45 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                <Barcode className="h-3.5 w-3.5" /> FDA UDI Final Rule (Sept 24, 2013)
              </span>
              <h1 data-lock-h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                UDI and GUDID Solutions for US FDA Compliance
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                Published in the US Federal Register on September 24, 2013, the FDA Unique Device Identification (UDI) Rule mandates a standardized identification system for medical devices and IVDs marketed in the United States, strengthening post-market surveillance and patient safety.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                >
                  Book a Labeling &amp; UDI Expert <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  21 CFR 801 Labeling
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#d4b06a]/30 bg-white p-2 shadow-2xl max-w-[460px] mx-auto">
                <img
                  src={usaHeroImg}
                  alt="US FDA UDI and GUDID Compliance Solutions"
                  width={1015}
                  height={781}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* UDI + GUDID + DUNS */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <CosmeticReveal direction="left" className="rounded-2xl border border-[#d6e0ee] bg-[#f8fafd] p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                <Barcode className="h-4 w-4" /> Two-Part Identifier
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                UDI Structure &amp; Issuing Agencies
              </h2>
              <p className="text-sm sm:text-base text-[#3e516b] leading-relaxed">
                A UDI is a numeric or alphanumeric code generated using globally recognized standards from FDA-accredited issuing agencies: <strong>GS1</strong>, <strong>HIBCC</strong>, and <strong>ICCBBA</strong>. It consists of two components:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg bg-white border border-[#cdd8e7] p-4">
                  <p className="text-sm font-extrabold text-[#0b3a96]">UDI-DI (Fixed)</p>
                  <p className="text-xs text-[#4a5d78] mt-1">
                    Device Identifier linked to the specific labeler, model, or version.
                  </p>
                </div>
                <div className="rounded-lg bg-white border border-[#cdd8e7] p-4">
                  <p className="text-sm font-extrabold text-[#0b3a96]">UDI-PI (Variable)</p>
                  <p className="text-xs text-[#4a5d78] mt-1">
                    Production Identifier covering lot, serial, expiry, and manufacture date.
                  </p>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="rounded-2xl bg-[#0e2448] text-white p-7 space-y-4 shadow-md">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e7c985]">
                <Database className="h-4 w-4" /> Central FDA Repository
              </div>
              <h2 className="font-display text-2xl font-extrabold">
                GUDID &amp; Mandatory D-U-N-S Number
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                The <strong>Global Unique Device Identification Database (GUDID)</strong> serves as the FDA&apos;s central repository of device identification records for regulators, healthcare providers, insurers, and the public.
              </p>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                To submit UDI data through the FDA Electronic Submissions Gateway (ESG), both domestic and foreign manufacturers must maintain an accurate, active nine-digit <strong>D-U-N-S Number</strong> issued by Dun &amp; Bradstreet. Missing or outdated DUNS details can cause facility registration revocation.
              </p>
            </CosmeticReveal>
          </div>

          {/* 4 Competencies */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mb-6">
              Our UDI &amp; GUDID Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {competencies.map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl border border-[#d6e0ee] bg-white p-6 space-y-3 shadow-2xs hover:border-[#c29b57] transition-colors"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">{c.title}</h3>
                  <p className="text-sm text-[#435670] leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-[#f1f5fb] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              UDI &amp; GUDID Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-[#cdd8e7] bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm sm:text-base font-extrabold text-[#0e2448]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#b48c46] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#3e516b] border-t border-[#e6edf6]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[#061326] to-[#13386f] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <Globe2 className="h-8 w-8 text-[#d4b06a] shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-2xl font-extrabold">
                Need Help With UDI Implementation or GUDID Uploads?
              </h2>
              <p className="text-sm text-blue-100 mt-1">
                Ensure zero-delay barcode compliance across US medical device and SaMD product lines.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors shrink-0"
          >
            Schedule UDI Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
