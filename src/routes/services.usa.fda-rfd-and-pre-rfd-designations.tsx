import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  GitBranch,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";
import usaHeroImg from "@/assets/usa-fda-hero-statue.optimized.webp";

export const Route = createFileRoute("/services/usa/fda-rfd-and-pre-rfd-designations")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "FDA RFD & Pre-RFD Submissions | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic US FDA Request for Designation (RFD) and Pre-RFD consulting with the Office of Combination Products (OCP) under 21 CFR Part 3.",
      },
      { property: "og:title", content: "FDA RFD & Pre-RFD Submissions | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Strategic US FDA Request for Designation (RFD) and Pre-RFD consulting with the Office of Combination Products (OCP) under 21 CFR Part 3.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/usa/fda-rfd-and-pre-rfd-designations",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FDA RFD & Pre-RFD Submissions | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Strategic US FDA Request for Designation (RFD) and Pre-RFD consulting with the Office of Combination Products (OCP) under 21 CFR Part 3.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/usa/fda-rfd-and-pre-rfd-designations",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "FDA RFD and Pre-RFD Designation Consulting",
          description:
            "Determine primary mode of action (PMOA) and lead FDA center for drug-device-biologic combination products under 21 CFR Part 3.",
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
  component: FdaRfdPage,
});

const comparisonRows = [
  { info: "Product Details", rfd: "Yes", preRfd: "Yes" },
  { info: "Proposed Use / Indication of Use", rfd: "Yes", preRfd: "Yes" },
  { info: "Manufacturing Details", rfd: "Yes", preRfd: "Optional" },
  { info: "Supportive Data / Studies", rfd: "Yes", preRfd: "Optional" },
  {
    info: "Description of How Product Achieves Intended Therapeutic / Diagnostic Effects",
    rfd: "Yes",
    preRfd: "Yes",
  },
  {
    info: "Analysis of Classification, PMOA, Combination Status & Jurisdictional Assignment",
    rfd: "Yes",
    preRfd: "Optional",
  },
  { info: "Description of Related Products", rfd: "Yes", preRfd: "Optional" },
  { info: "Sponsor Recommendation", rfd: "Yes", preRfd: "Optional" },
  { info: "Page Limit", rfd: "Yes (15 pages max)", preRfd: "No limit" },
];

const expertiseItems = [
  "Regulatory due diligence across CDER, CBER, and CDRH jurisdiction",
  "Assessment to choose between formal RFD or informal Pre-RFD submissions",
  "Submission strategy across the full product development lifecycle",
  "Compiling complete scientific and PMOA submission packages",
  "Submitting RFD or Pre-RFD applications to the Office of Combination Products (OCP)",
  "Liaising with OCP through written designation and closure",
  "Managing Pre-RFD / RFD clarification meetings with OCP",
];

const advantageItems = [
  "Experience across multiple RFD and Pre-RFD submissions for diverse product categories",
  "Dedicated team aligned strictly with 21 CFR Part 3 and current US FDA guidance",
  "Responsive support to address OCP follow-up queries and jurisdictional feedback",
  "On-time compilation and submission of high-clarity briefing packages",
  "Continuous monitoring of evolving combination-product regulations",
];

function FdaRfdPage() {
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
                <GitBranch className="h-3.5 w-3.5" /> 21 CFR Part 3 · Office of Combination Products
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                FDA Request for Designation (RFD) &amp; Pre-RFD Submissions
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                RFD and Pre-RFD submissions determine the lead FDA center and appropriate regulatory pathway for combination and borderline products. Our consultants compile supporting science, draft Primary Mode of Action (PMOA) rationales, and liaise directly with the FDA Office of Combination Products (OCP).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                >
                  Start RFD / Pre-RFD Strategy <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-4 py-3 text-xs sm:text-sm font-bold text-[#e7c985]">
                  <Clock className="h-4 w-4" /> OCP Decision: 60 Calendar Days
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#d4b06a]/30 bg-white p-2 shadow-2xl max-w-[460px] mx-auto">
                <img
                  src={usaHeroImg}
                  alt="US FDA RFD and Pre-RFD Designation for Combination Products"
                  width={1015}
                  height={781}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-4xl space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              FDA Request for Designation (RFD) &amp; Pre-RFD Overview
            </h2>
            <p className="text-sm sm:text-base text-[#3e516b] leading-relaxed">
              The US FDA divides oversight across CDER (drugs), CBER (biologics), and CDRH (medical devices). Products combining a drug and device, biologic and device, drug and biologic, or all three are regulated as combination products. When borderline characteristics create uncertainty about which FDA center holds primary jurisdiction, sponsors approach the Office of Combination Products (OCP) through an RFD or Pre-RFD submission.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 space-y-3 shadow-md">
                <span className="inline-flex rounded bg-[#d4b06a] px-2.5 py-1 text-[11px] font-extrabold uppercase text-[#061326]">
                  Formal &amp; Binding
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  Request for Designation (RFD)
                </h3>
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  Codified in <strong>21 CFR Part 3</strong>, an RFD is a formal, binding application capped at <strong>15 pages</strong>. The sponsor must include product classification analysis, a Primary Mode of Action (PMOA) evaluation, and a recommended lead FDA center assignment.
                </p>
                <p className="text-xs font-semibold text-[#f3dca6] pt-2">
                  Timing: Submit before filing any investigational or marketing application, once sufficient data exists.
                </p>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 space-y-3 shadow-sm">
                <span className="inline-flex rounded bg-[#0e2448] px-2.5 py-1 text-[11px] font-extrabold uppercase text-[#e7c985]">
                  Informal &amp; Non-Binding
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#0e2448]">
                  Pre-Request for Designation (Pre-RFD)
                </h3>
                <p className="text-sm text-[#3e516b] leading-relaxed">
                  A simpler, informal, non-binding pathway with <strong>no page limit</strong>. PMOA analysis, classification rationale, and lead-center recommendations are optional; FDA conducts its own PMOA assessment even if the sponsor supplies one.
                </p>
                <p className="text-xs font-semibold text-[#8f6a27] pt-2">
                  Timing: May be submitted at any point during medical product development.
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-14 bg-[#f1f5fb] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <CosmeticReveal direction="up">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Information Required: RFD vs Pre-RFD Application
            </h2>
            <p className="text-sm text-[#42556f] mt-1">
              Based on US FDA Office of Combination Products guidance. Decision timeline for both pathways is <strong>60 calendar days</strong>.
            </p>
          </CosmeticReveal>

          <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="bg-[#0e2448] text-white">
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                    Information Element
                  </th>
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                    RFD (Binding)
                  </th>
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                    Pre-RFD (Non-Binding)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6edf6]">
                {comparisonRows.map((row, idx) => (
                  <tr key={row.info} className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}>
                    <td className="px-6 py-3.5 text-sm font-semibold text-[#1b3152]">
                      {row.info}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex rounded bg-[#0e2448]/10 px-2.5 py-0.5 text-xs font-extrabold text-[#0e2448]">
                        {row.rfd}
                      </span>
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-flex rounded px-2.5 py-0.5 text-xs font-extrabold ${
                          row.preRfd === "Yes"
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.preRfd}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Expertise & Advantages */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <CosmeticReveal direction="left">
            <div className="h-full rounded-2xl border border-[#cdd8e7] bg-[#f8fafd] p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                <Layers className="h-4 w-4" /> Expertise
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                RFD &amp; Pre-RFD Consulting Expertise
              </h2>
              <ul className="space-y-2.5">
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
            <div className="h-full rounded-2xl border border-[#cdd8e7] bg-[#0e2448] text-white p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e7c985]">
                <ShieldCheck className="h-4 w-4" /> Advantages
              </div>
              <h2 className="font-display text-2xl font-extrabold">
                Why Partner With NKB Regovanta
              </h2>
              <ul className="space-y-2.5">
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
    </>
  );
}
