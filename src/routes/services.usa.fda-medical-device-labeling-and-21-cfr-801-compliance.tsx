import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Layers,
  ShieldCheck,
  Tag,
  Globe2,
  Barcode,
} from "lucide-react";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";

export const Route = createFileRoute(
  "/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "US FDA Medical Device Labeling (21 CFR 801) | NKB Regovanta" },
      {
        name: "description",
        content:
          "US FDA medical device labeling compliance under 21 CFR Part 801, 21 CFR 809 for IVDs, eIFU, ISO 15223-1 symbols, UDI placement, and FDA artwork review.",
      },
      {
        property: "og:title",
        content: "US FDA Medical Device Labeling (21 CFR 801) | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "US FDA medical device labeling compliance under 21 CFR Part 801, 21 CFR 809 for IVDs, eIFU, ISO 15223-1 symbols, UDI placement, and FDA artwork review.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "US FDA Medical Device Labeling (21 CFR 801) | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "US FDA medical device labeling compliance under 21 CFR Part 801, 21 CFR 809 for IVDs, eIFU, ISO 15223-1 symbols, UDI placement, and FDA artwork review.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
      },
    ],
  }),
  component: FdaLabelingPage,
});

const labelingPillars = [
  {
    icon: FileText,
    title: "21 CFR Part 801 General Device Labeling",
    desc: "Review of manufacturer name and place of business, intended use, adequate directions for use, prescription statements (Rx Only), and warning requirements.",
  },
  {
    icon: Layers,
    title: "21 CFR Part 809 IVD Labeling",
    desc: "Verification of reagents, intended use, specimen collection, assay limitations, performance characteristics, and Research Use Only (RUO) or IUO wording.",
  },
  {
    icon: Barcode,
    title: "UDI & Direct Marking Compliance",
    desc: "Alignment of Device Identifier (DI), Production Identifier (PI), human-readable and AIDC barcode formats, and date formatting (YYYY-MM-DD) with GUDID.",
  },
  {
    icon: ShieldCheck,
    title: "Recognized Symbols & Glossary Alignment",
    desc: "Evaluation of standalone symbols under ISO 15223-1 and FDA Final Rule on Use of Symbols in Labeling, including mandatory symbols glossary checks.",
  },
  {
    icon: Tag,
    title: "Claims & Misbranding Risk Review",
    desc: "Cross-checking primary labels, outer cartons, IFUs, brochures, and website claims against cleared 510(k) Indications for Use to avoid misbranding.",
  },
  {
    icon: Globe2,
    title: "Multi-Market Labeling Harmonization",
    desc: "Coordinating US FDA artwork with EU MDR/IVDR, UKCA, Health Canada, and CDSCO India labels to reduce SKU proliferation while staying compliant.",
  },
];

const labelingChecklist = [
  "Official product name, model/catalog number, and accurate device description",
  "Name and place of business of manufacturer, packer, or distributor (21 CFR 801.1)",
  "Prescription device statement ('Rx Only') or adequate OTC directions for use",
  "Intended use and indications matched strictly to 510(k), De Novo, or PMA clearance",
  "Sterility status, single-use symbol, latex/material disclosures, and storage conditions",
  "Standardized date format (YYYY-MM-DD), lot/serial number, and expiration date",
  "Unique Device Identifier (UDI) in both plain text and machine-readable AIDC form",
  "Contraindications, warnings, precautions, and adverse reaction disclosures",
];

function FdaLabelingPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "US FDA Medical Device Labeling Compliance (21 CFR Part 801)",
      url: "https://www.nkbregovanta.com/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
      description:
        "Regulatory artwork review, IFU compliance, UDI alignment, and claims verification for US FDA medical devices and IVDs.",
      provider: {
        "@type": "ProfessionalService",
        name: "NKB Regovanta Solutions Pvt. Ltd.",
        url: "https://www.nkbregovanta.com",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.nkbregovanta.com/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: "US FDA Consulting",
          item: "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "FDA Labeling (21 CFR 801)",
          item: "https://www.nkbregovanta.com/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#15396e] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-200 mb-5">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <Link to="/services/us-fda-medical-device-regulatory-consulting" className="hover:text-white">
              US FDA
            </Link>
            <span>/</span>
            <span className="text-[#e7c985]">Labeling Compliance (21 CFR 801)</span>
          </div>

          <CosmeticReveal direction="left" className="max-w-4xl space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d4b06a]/40 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#f0d394]">
              <Tag className="h-3.5 w-3.5" /> 21 CFR Part 801 &amp; Part 809
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              US FDA Medical Device Labeling &amp; Artwork Compliance
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-3xl">
              Accurate, compliant labeling is mandatory before marketing any medical device or IVD in the United States. NKB Regovanta reviews device labels, Instructions for Use (IFUs), symbols, UDI carriers, and promotional claims against 21 CFR Part 801, 21 CFR Part 809, and cleared premarket submissions to prevent FDA import detentions and misbranding observations.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0a192f] hover:bg-[#e1c07d] transition-colors"
              >
                Request Labeling Review <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services/usa/fda-udi-and-gudid-compliance-solutions"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Explore UDI &amp; GUDID Services
              </Link>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">Service Scope</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
              End-to-End US FDA Labeling Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {labelingPillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-[#d6e0ee] bg-[#f8fafd] p-6 space-y-3 hover:border-[#c29b57] transition-colors">
                <div className="w-11 h-11 rounded-lg bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0e2448]">{p.title}</h3>
                <p className="text-sm text-[#435670] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#f1f5fb] border-y border-[#dce4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <CosmeticReveal direction="left" className="lg:col-span-7">
            <div className="rounded-2xl border border-[#cdd8e7] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                Key Elements Verified in Every Artwork Audit
              </h2>
              <ul className="space-y-3">
                {labelingChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#243b5c]">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#c29b57] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0e2448] text-white p-7 space-y-4 shadow-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#e7c985]">
                Related Compliance
              </p>
              <h3 className="font-display text-xl font-extrabold">
                Connect Labeling with UDI, QMSR &amp; Clearance
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Labeling changes can trigger new 510(k) Letter-to-File evaluations, GUDID updates, or QMSR document control revisions. Coordinate your updates across one regulatory team.
              </p>
              <div className="space-y-2 pt-2">
                <Link
                  to="/services/usa/fda-udi-and-gudid-compliance-solutions"
                  className="flex items-center justify-between rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/15 transition-colors"
                >
                  <span>UDI &amp; GUDID Compliance</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </Link>
                <Link
                  to="/services/usa/fda-qmsr-and-inspection-preparation"
                  className="flex items-center justify-between rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/15 transition-colors"
                >
                  <span>QMSR (21 CFR Part 820)</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </Link>
                <Link
                  to="/services/usa/fda-post-clearance-and-device-lifecycle-support"
                  className="flex items-center justify-between rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/15 transition-colors"
                >
                  <span>Post-Clearance Change Control</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </Link>
              </div>
            </div>
          </CosmeticReveal>
        </div>
      </section>
    </>
  );
}
