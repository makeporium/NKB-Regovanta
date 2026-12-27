import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  ShieldCheck,
  XCircle,
  Clock,
  BookOpen,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";
import usaHeroImg from "@/assets/usa-fda-hero-statue.optimized.webp";

export const Route = createFileRoute("/services/usa/fda-513g-requests-for-information")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "FDA 513(g) Request for Information | NKB Regovanta" },
      {
        name: "description",
        content:
          "Obtain formal FDA written feedback on medical device classification, product code, and regulatory pathway with NKB Regovanta 513(g) consulting services.",
      },
      { property: "og:title", content: "FDA 513(g) Request for Information | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Obtain formal FDA written feedback on medical device classification, product code, and regulatory pathway with NKB Regovanta 513(g) consulting services.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/usa/fda-513g-requests-for-information",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FDA 513(g) Request for Information | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Obtain formal FDA written feedback on medical device classification, product code, and regulatory pathway with NKB Regovanta 513(g) consulting services.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/usa/fda-513g-requests-for-information",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "FDA 513(g) Request for Information Consulting",
          description:
            "Obtain a formal FDA written opinion on medical device classification and regulatory requirements with a 513(g) Request.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "Country",
            name: "United States",
          },
        }),
      },
    ],
  }),
  component: Fda513gPage,
});

const includedItems = [
  "Detailed description and characteristics of your device where no matching entry exists in the US FDA Medical Device classification database",
  "Fundamental regulatory rationale explaining why you believe the device belongs in a specific class (Class I, II, or III)",
];

const excludedItems = [
  "Review of data related to substantial equivalence or safety and effectiveness of the product",
  "A binding or confirmatory determination on final device classification",
  "FDA clearance or approval to market the medical device commercially",
  "Specific instructions on non-clinical, animal, or clinical testing needed for a marketing application",
];

const expertiseItems = [
  "Identify whether an FDA 513(g) Request for Information is warranted for your product scope",
  "Preparation, scientific framing, and technical review of the FDA 513(g) application",
  "Device classification, product code, and predicate landscape assessment",
  "Direct agency interaction and response coordination with FDA CDRH",
];

const advantageItems = [
  "Proven experience resolving classification uncertainties in the FDA 513(g) process",
  "Dedicated US regulatory coordination to support 513(g) filing and agency communication",
  "Post-decision support transitioning directly into 510(k), De-Novo, or PMA submissions",
];

function Fda513gPage() {
  return (
    <>
      {/* Hero: Deep Midnight Navy */}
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
                <FileSearch className="h-3.5 w-3.5" /> FD&amp;C Act Section 513(g)
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                FDA 513(g) Request for Information &amp; Submission
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                The US FDA 513(g) process gives manufacturers clarity on medical device classification and applicable regulatory pathways. NKB Regovanta helps identify when a 513(g) request is appropriate, prepares and reviews your application, and supports agency interaction through written FDA feedback.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                >
                  Discuss Your 513(g) Request <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-4 py-3 text-xs sm:text-sm font-bold text-[#e7c985]">
                  <Clock className="h-4 w-4" /> FDA Review Window: 60 Days
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#d4b06a]/30 bg-white p-2 shadow-2xl max-w-[460px] mx-auto">
                <img
                  src={usaHeroImg}
                  alt="US FDA 513(g) Request for Information and Device Classification"
                  width={1015}
                  height={781}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                FDA 513(g) Submission Overview
              </h2>
              <p className="text-sm sm:text-base text-[#3e516b] leading-relaxed">
                The US FDA medical device classification system depends largely on comparing a new device to legally marketed predicates to determine whether it falls into Class I, Class II, or Class III based on risk. Manufacturers search the FDA Medical Device classification database to identify a Substantially Equivalent (SE) predicate.
              </p>
              <p className="text-sm sm:text-base text-[#3e516b] leading-relaxed">
                When no clear predicate or SE match exists in the database, Section 513(g) of the Federal Food, Drug, and Cosmetic (FD&amp;C) Act provides a written pathway to request the agency&apos;s classification insights and applicable regulatory requirements from CDRH. Upon receipt of a complete 513(g) request, the FDA evaluates the information and responds within <strong>60 days</strong> with the probable device class, product code, and applicable regulation number.
              </p>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0e2448] text-white p-6 sm:p-7 space-y-4 shadow-md">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e7c985]">
                  <BookOpen className="h-4 w-4" /> What to Include in a 513(g)
                </div>
                <ul className="space-y-3">
                  {includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-blue-100/95">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>
          </div>

          <CosmeticReveal direction="up">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                What an FDA 513(g) Decision Does Not Cover
              </h3>
              <p className="text-sm text-[#435670]">
                A 513(g) response offers non-binding guidance on the probable class of your device and excludes the following:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {excludedItems.map((ex) => (
                  <div
                    key={ex}
                    className="flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-white p-3.5 text-sm text-[#2c3e58]"
                  >
                    <XCircle className="h-4.5 w-4.5 shrink-0 text-amber-600 mt-0.5" />
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* Expertise & Advantages */}
      <section className="py-14 bg-[#f1f5fb] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <CosmeticReveal direction="left">
            <div className="h-full rounded-2xl border border-[#cdd8e7] bg-white p-7 space-y-4 shadow-2xs">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                <ClipboardCheck className="h-4 w-4" /> Expertise
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                FDA 513(g) Submission Expertise
              </h2>
              <ul className="space-y-3">
                {expertiseItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#243b5c]">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b3a96] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] p-7 text-white space-y-4 shadow-md">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e7c985]">
                <ShieldCheck className="h-4 w-4" /> Advantages
              </div>
              <h2 className="font-display text-2xl font-extrabold">
                Why Work With NKB Regovanta
              </h2>
              <ul className="space-y-3">
                {advantageItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-blue-100/95">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-[#061326] to-[#13386f] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold">
              Ready to Clarify Your US FDA Device Classification?
            </h2>
            <p className="text-sm text-blue-100 mt-1">
              Consult our senior US regulatory team to prepare and file your Section 513(g) Request.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors shrink-0"
          >
            Consult Our Experts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
