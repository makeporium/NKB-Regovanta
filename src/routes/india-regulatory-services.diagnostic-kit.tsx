import { useState } from "react";
import { FormConsent } from "@/components/site/FormConsent";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { RegulatoryBenchmarkRibbon } from "@/components/site/ServicePageExtras";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Factory,
  FileCheck2,
  Send,
  Loader2,
  Globe2,
  AlertCircle,
  Building2,
} from "lucide-react";

const PAGE_URL = "https://www.nkbregovanta.com/india-regulatory-services/diagnostic-kit";
const PAGE_DESC =
  "CDSCO In-Vitro Diagnostic (IVD) regulatory consulting in India: Risk Classes A-D, MD-14/15 import licences, MD-16/17 test licences, MD-5/9 manufacturing, and MD-24/25/28/29 approvals.";

const riskClasses = [
  {
    cls: "Class A",
    risk: "Low",
    accent: "border-emerald-600 text-emerald-700",
    examples: "General laboratory reagents, wash buffers, specimen receptacles, instruments",
    authority: "State Licensing Authority (Mfg) / Central Licensing Authority (Import)",
  },
  {
    cls: "Class B",
    risk: "Low-Moderate",
    accent: "border-[#0b3a96] text-[#0b3a96]",
    examples: "Glucose testing strips, urine strips, pregnancy and self-testing rapid kits",
    authority: "State Licensing Authority (Mfg) / Central Licensing Authority (Import)",
  },
  {
    cls: "Class C",
    risk: "Moderate-High",
    accent: "border-amber-600 text-amber-700",
    examples: "Infectious disease diagnostic panels, oncology markers, companion assays",
    authority: "Central Licensing Authority (CDSCO)",
  },
  {
    cls: "Class D",
    risk: "High",
    accent: "border-red-600 text-red-700",
    examples: "Serious disease screening assays including HIV, Hepatitis screening, cancer panels",
    authority: "Central Licensing Authority (CDSCO)",
  },
] as const;

const overviewForms = [
  { applicant: "Importer", risk: "A, B, C, D", type: "Importer Licence", apply: "MD-14", grant: "MD-15" },
  { applicant: "Manufacturer", risk: "A, B", type: "Manufacturing Licence", apply: "MD-3", grant: "MD-5" },
  { applicant: "Manufacturer", risk: "A, B", type: "Loan Licence", apply: "MD-4", grant: "MD-6" },
  { applicant: "Manufacturer", risk: "C, D", type: "Manufacturing Licence", apply: "MD-7", grant: "MD-9" },
  { applicant: "Manufacturer", risk: "C, D", type: "Loan Licence", apply: "MD-8", grant: "MD-10" },
  { applicant: "Importer", risk: "A, B, C, D", type: "Clinical Performance Evaluation", apply: "MD-24", grant: "MD-25" },
  { applicant: "Manufacturer", risk: "A, B, C, D", type: "Clinical Performance Evaluation", apply: "MD-24", grant: "MD-25" },
  { applicant: "Importer (New In-Vitro Device)", risk: "A, B, C, D", type: "Import Licence", apply: "MD-28", grant: "MD-29" },
  { applicant: "Manufacturer (New In-Vitro Device)", risk: "A, B, C, D", type: "Manufacturing Licence", apply: "MD-28", grant: "MD-29" },
] as const;

const relatedIvdServices = [
  {
    title: "Import License For In-Vitro Diagnostic Kits in India - Form MD14 & MD15",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Import licensing for in-vitro diagnostic kits (IVDs) in India is governed under the Drugs and Cosmetics Act, 1940 and Rules alongside the Medical Devices Rules, 2017, with commercial import authorization granted in Form MD-15 upon filing Form MD-14.",
    to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
  },
  {
    title: "Authorized Agent Support In-Vitro Diagnostic Kits",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Across India, the manufacture, import, sale, and distribution of diagnostic kits are overseen under the Drugs and Cosmetics Act and Rules by the Central Drugs Standard Control Organization (CDSCO) through an appointed Indian Authorized Agent.",
    to: "/services/india/authorized-agent-in-india",
  },
  {
    title: "Clarification Letter / No Objection Certificate for In-Vitro Diagnostic Kit",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "The Central Drugs Standard Control Organisation (CDSCO) regulates diagnostic kit safety, quality, and performance while providing importers and manufacturers official regulatory status clarity through Clarification Letters and NOCs.",
    to: "/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
  },
  {
    title: "Test License to Import In-vitro Diagnostics in India",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Indian medical device rules set out dedicated authorization provisions distinguishing regulated diagnostic kits from non-notified categories, supporting controlled test-quantity imports for evaluation.",
    to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
  },
  {
    title: "In-Vitro Diagnostic Kits Label Compliance",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Diagnostic kit registrations, label alignment, Free Sale Certificate submissions, and regulatory filings are coordinated centrally through CDSCO's online SUGAM portal.",
    to: "/services/india/sugam-registration-for-medical-devices-and-ivd",
  },
  {
    title: "Permission For Test License To Manufacture In-Vitro Diagnostic Kits (IVD) - (Form MD 12, MD 13)",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Diagnostic kits across Class A, Class B, Class C, and Class D may be manufactured domestically in small quantities for clinical performance evaluation, testing, validation, examination, demonstration, or training under Form MD-12 / MD-13.",
    to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13",
  },
  {
    title: "Permission to Manufacture Class C & D In-Vitro Diagnostics in India",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Before commencing commercial production of Class C and Class D diagnostic kits, manufacturers must secure a valid CDSCO manufacturing licence (including when operating on another manufacturer's licensed site).",
    to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9",
  },
  {
    title: "Post Approval Changes For In-Vitro Diagnostic Kits",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Dedicated Authorized Agent coordination for managing post-approval regulatory amendments and updates affecting already approved IVD products and manufacturing sites.",
    to: "/services/india/post-approval-changes-medical-devices-and-ivd",
  },
  {
    title: "Permission for Loan License to Manufacture Class A & B In-Vitro Diagnostics in India",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Contract loan manufacturing licences for producing Class A and Class B in-vitro diagnostic kits for sale and distribution are reviewed and regulated by the State Licensing Authority.",
    to: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6",
  },
  {
    title: "Free Sale Certificate For IVD",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "A Free Sale Certificate (FSC), also termed a Certificate for Export, is issued by CDSCO through a structured application workflow for notified in-vitro diagnostic kits approved in India.",
    to: "/services/india/free-sale-certificate-fsc",
  },
  {
    title: "Assistance in ISO 13485 Certification in India",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Advisory support to complete ISO 13485 Quality Management System certification in India, a core compliance benchmark for manufacturers, designers, suppliers, distributors, and service providers of medical devices and IVDs.",
    to: "/services/india/iso-13485-certification-assistance",
  },
  {
    title: "Permission to Manufacture Class A & B In Vitro Diagnostics in India",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Securing domestic manufacturing permission for Class A and Class B IVDs under Form MD-5 of the Medical Devices Rules, 2017, reviewed and issued through the State Licensing Authority.",
    to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5",
  },
  {
    title: "Permission for Loan License to Manufacture Class C & D In-Vitro Diagnostics in India",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Obtaining a CDSCO Loan Manufacturing Licence in Form MD-10 under the Medical Devices Rules, 2017 to manufacture Class C and Class D diagnostic kits at an approved facility.",
    to: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10",
  },
  {
    title: "Registration For Non-Notified In Vitro Diagnostic in India",
    role: "Importer | Regulatory Body: CDSCO",
    desc: "Structured CDSCO portal registration support for diagnostic kits falling outside legacy notified categories in accordance with current Indian MDR schedules.",
    to: "/services/india/class-a-import-registration-as-per-gsr-777e",
  },
  {
    title: "Test License to Import In-vitro Diagnostics in India - MD 16 & MD 17",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "CDSCO provisions allow Class A, Class B, Class C, and Class D diagnostic kits to be imported into India in limited quantities for testing, evaluation, or demonstration under a Form MD-17 Test Licence.",
    to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
  },
  {
    title: "Permission to conduct Clinical Performance Evaluation in India - MD-24 & MD-25",
    role: "Manufacturer | Regulatory Body: CDSCO",
    desc: "Preparing Central Licensing Authority (CDSCO) applications under Form MD-24 / MD-25 to obtain official permission for conducting Clinical Performance Evaluations on all new in-vitro diagnostics (IVDs).",
    to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25",
  },
] as const;

const faqs = [
  {
    q: "How are diagnostic kits and In-Vitro Diagnostics regulated in India?",
    a: "Under the Medical Devices Rules, 2017 (effective 1 January 2018), diagnostic kits used in-vitro or in-vivo are regulated across four risk classes (Class A, B, C, and D) by State Licensing Authorities (Class A/B manufacturing) and the Central Licensing Authority / CDSCO (Class C/D manufacturing, all imports, and novel kits).",
  },
  {
    q: "Can more than one importer apply for the same diagnostic kit in India?",
    a: "Yes. Under MDR 2017, multiple importers are permitted to import the same diagnostic kit into India, provided each importer secures manufacturer authorization and submits a separate Form MD-14 application on the CDSCO SUGAM portal.",
  },
  {
    q: "When is a Test Licence (Form MD-16 / MD-17) required to import IVD kits?",
    a: "When an importer needs to bring diagnostic kits into India in small quantities for testing, clinical evaluation, demonstration, or training prior to commercial import approval, an application is submitted to CDSCO in Form MD-16 and granted in Form MD-17.",
  },
  {
    q: "Who grants manufacturing licences for Class A & B vs. Class C & D diagnostic kits?",
    a: "Applications for Class A and Class B diagnostic kits are reviewed and granted by the State Licensing Authority (State FDA) via Form MD-5 (or Loan Form MD-6), while Class C and Class D kits undergo stricter Central Licensing Authority (CDSCO) scrutiny for Form MD-9 (or Loan Form MD-10).",
  },
  {
    q: "How are New In-Vitro Diagnostic Devices (first time in India) approved?",
    a: "When no predicate diagnostic kit exists in India, the applicant must apply to CDSCO for Clinical Performance Evaluation permission (Form MD-24 / MD-25), generate evaluation findings using voluntary human participant specimens, and submit the report to CDSCO via Form MD-28 to obtain Form MD-29 approval.",
  },
] as const;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "In-Vitro Diagnostic Regulatory Services India",
      url: PAGE_URL,
      description: PAGE_DESC,
      areaServed: { "@type": "Country", name: "India" },
      provider: {
        "@type": "Organization",
        name: "NKB Regovanta",
        url: "https://www.nkbregovanta.com",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "India CDSCO",
          item: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india",
        },
        { "@type": "ListItem", position: 3, name: "In-Vitro Diagnostic Regulatory Services", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/india-regulatory-services/diagnostic-kit")({
  head: () => ({
    meta: [
      { title: "In-Vitro Diagnostic Regulatory Services India | NKB Regovanta" },
      {
        name: "description",
        content:
          "CDSCO In-Vitro Diagnostic (IVD) regulatory consulting in India: Risk Classes A-D, MD-14/15 import licences, MD-16/17 test licences, MD-5/9 manufacturing, and MD-24/25/28/29 approvals.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "In-Vitro Diagnostic Regulatory Services India | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "CDSCO In-Vitro Diagnostic (IVD) regulatory consulting in India: Risk Classes A-D, MD-14/15 import licences, MD-16/17 test licences, MD-5/9 manufacturing, and MD-24/25/28/29 approvals.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/india-regulatory-services/diagnostic-kit",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "In-Vitro Diagnostic Regulatory Services India | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "CDSCO In-Vitro Diagnostic (IVD) regulatory consulting in India: Risk Classes A-D, MD-14/15 import licences, MD-16/17 test licences, MD-5/9 manufacturing, and MD-24/25/28/29 approvals.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/india-regulatory-services/diagnostic-kit",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: IVDRegulatoryServicesIndiaPage,
});

function IVDRegulatoryServicesIndiaPage() {
  const [activeImporterTab, setActiveImporterTab] = useState<"air" | "import" | "test">("air");
  const [activeMfgTab, setActiveMfgTab] = useState<"ab" | "cd" | "test">("ab");
  const [activeNewTab, setActiveNewTab] = useState<"performance" | "permission">("performance");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    ivdClass: "Class B",
    applicantType: "Importer / Foreign Manufacturer",
    serviceType: "IVD Import License (MD-14/15)",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "52b40877-c175-4aca-852e-bb2a7e62a86a",
          subject: `IVD Regulatory Inquiry - ${formState.name} (${formState.company})`,
          from_name: "NKB Regovanta Website",
          source_page: PAGE_URL,
          ...formState,
          phone: `${formState.countryCode} ${formState.phone}`.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError("Submission failed. Please email us directly at contact@nkbregovanta.com");
      }
    } catch {
      setSubmitError("Network error. Please try again or email contact@nkbregovanta.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-800 antialiased">
      {/* 1. HERO + CONSULTATION DESK (Matches Original Title & Lead Frame) */}
      <section className="relative bg-navy-deep py-12 sm:py-16 lg:py-20 text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
                Medical Devices Rules, 2017 &amp; CDSCO India
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.1] tracking-tight text-white">
                In-Vitro Diagnostic Regulatory Services
              </h1>

              <div className="h-0.5 w-16 bg-[#dca85b]" />

              <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-2xl">
                Diagnostic kits form the foundation of modern medical screening, clinical laboratory testing, and
                surgical diagnosis. Given their vital clinical role, the Government of India established dedicated
                regulatory oversight for all diagnostic kits under the Medical Devices Rules, 2017 (effective 1 January
                2018).
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-2xl">
                Whether manufactured domestically in India or imported from overseas facilities, diagnostic kits (both
                in-vitro and in-vivo) must secure statutory clearance across four risk-based tiers governed by State and
                Central Licensing Authorities before commercial distribution.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#for-importers"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-5 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>For Importers (MD-14/15)</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#for-manufacturer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 bg-white/5 hover:bg-white/10 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>For Manufacturers (MD-5/9)</span>
                </a>
                <a
                  href="#forms-overview"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 bg-white/5 hover:bg-white/10 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>Overview of Forms</span>
                </a>
              </div>
            </div>

            {/* Hero Right Quick Inquiry Box */}
            <div className="lg:col-span-5" id="consultation">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  CDSCO IVD Regulatory Desk
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-navy">
                  Consult Our IVD Regulatory Specialists
                </h2>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Request a diagnostic kit risk classification check, Form MD-14/15 dossier review, and licensing
                  roadmap.
                </p>

                {isSubmitted ? (
                  <div className="py-8 text-center space-y-3 border border-emerald-200 bg-emerald-50/50 rounded-md p-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-navy">IVD Inquiry Received</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Our senior IVD regulatory specialists will review your submission and reply within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {submitError && (
                      <div className="rounded-sm border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                        {submitError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ivd-name" className="block text-xs font-bold text-navy mb-1">
                          Full Name *
                        </label>
                        <input
                          id="ivd-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ivd-email" className="block text-xs font-bold text-navy mb-1">
                          Business Email *
                        </label>
                        <input
                          id="ivd-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ivd-company" className="block text-xs font-bold text-navy mb-1">
                          Company Name *
                        </label>
                        <input
                          id="ivd-company"
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Company name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ivd-class" className="block text-xs font-bold text-navy mb-1">
                          IVD Risk Class
                        </label>
                        <select
                          id="ivd-class"
                          value={formState.ivdClass}
                          onChange={(e) => setFormState({ ...formState, ivdClass: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Class A">Class A (Reagents / Buffers)</option>
                          <option value="Class B">Class B (Rapid / Self-Test)</option>
                          <option value="Class C">Class C (Infectious / Oncology)</option>
                          <option value="Class D">Class D (Blood Screening)</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ivd-app" className="block text-xs font-bold text-navy mb-1">
                          Applicant Role
                        </label>
                        <select
                          id="ivd-app"
                          value={formState.applicantType}
                          onChange={(e) => setFormState({ ...formState, applicantType: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Importer / Foreign Manufacturer">Importer / Foreign Manufacturer</option>
                          <option value="Domestic Manufacturer (India)">Domestic Manufacturer (India)</option>
                          <option value="Loan Licensee">Contract Loan Licensee</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="ivd-svc" className="block text-xs font-bold text-navy mb-1">
                          Required Service
                        </label>
                        <select
                          id="ivd-svc"
                          value={formState.serviceType}
                          onChange={(e) => setFormState({ ...formState, serviceType: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="IVD Import License (MD-14/15)">Import Licence (MD-14/15)</option>
                          <option value="Authorized Agent (AIR)">Authorized Agent (AIR)</option>
                          <option value="Test License (MD-16/17)">Test Licence (MD-16/17)</option>
                          <option value="Manufacturing (MD-5/9)">Manufacturing (MD-5 / MD-9)</option>
                          <option value="Clinical Evaluation (MD-24/25)">Performance Eval (MD-24/25)</option>
                          <option value="New IVD (MD-28/29)">New IVD (MD-28/29)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ivd-phone" className="block text-xs font-bold text-navy mb-1">
                        Phone / WhatsApp *
                      </label>
                      <div className="flex h-9 items-stretch gap-2">
                        <CountryCodeSelect
                          name="countryCode"
                          value={formState.countryCode}
                          onChange={(val) => setFormState({ ...formState, countryCode: val })}
                        />
                        <input
                          id="ivd-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="Phone number"
                          className="w-full rounded-sm border border-slate-300 px-3 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ivd-msg" className="block text-xs font-bold text-navy mb-1">
                        Kit Details &amp; Scope *
                      </label>
                      <textarea
                        id="ivd-msg"
                        required
                        rows={2}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Assay type, target analyte, CE/FDA status..."
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                      />
                    </div>

                    <FormConsent id="privacy-consent-routes-services-india-in-vitro-diagnosti" />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-[2px] bg-navy hover:bg-navy-deep py-3 text-xs sm:text-sm font-bold text-white transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" /> Submit IVD Regulatory Inquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIAGNOSTIC KITS OVERVIEW + NEW IVD FIRST TIME IN INDIA (Matches diagkit.png + diagkit2.png) */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Block A: Existing Diagnostic Kits Regulatory Ecosystem (diagkit.png match) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-md border border-slate-200 bg-white p-6 sm:p-8">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Regulatory Framework Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Diagnostic Kits Licensing Across Central &amp; State Authorities
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Under MDR 2017, all in-vitro diagnostic devices and kits are organized into four fundamental risk classes.
                Licences are allotted by the respective Central Licensing Authority (CDSCO) or State Licensing Authority
                (State FDA) according to the clinical complexity and risk profile of the kit.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-sm border border-slate-200 bg-surface p-3">
                  <p className="text-[11px] font-extrabold text-navy">Manufacturers</p>
                  <p className="text-xs text-slate-600 mt-0.5">Permission to Manufacture &amp; Test Licence</p>
                </div>
                <div className="rounded-sm border border-slate-200 bg-surface p-3">
                  <p className="text-[11px] font-extrabold text-navy">Importers</p>
                  <p className="text-xs text-slate-600 mt-0.5">Import Licence, Test Licence &amp; Authorized Agent</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <svg
                viewBox="0 0 740 315"
                role="img"
                aria-label="Diagnostic Kits Regulatory Services radial diagram for Manufacturers and Importers across Class A to Class D"
                className="w-full h-auto"
              >
                <defs>
                  <marker id="diag1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                  </marker>
                  <marker id="diag1-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#b45309" />
                  </marker>
                </defs>

                {/* Left: Manufacturers */}
                <text x="16" y="24" fill="#0b3a96" fontSize="11.5" fontWeight="800" letterSpacing="1">
                  MANUFACTURERS
                </text>
                <rect x="14" y="64" width="204" height="74" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="24" y="90" fill="#0f2340" fontSize="11" fontWeight="800">Permission to Manufacture</text>
                <text x="24" y="109" fill="#475569" fontSize="10" fontWeight="600">Class A/B (MD-5) | C/D (MD-9)</text>
                <text x="24" y="125" fill="#64748b" fontSize="9.5">Own &amp; Loan (MD-6 / MD-10)</text>

                <rect x="14" y="168" width="204" height="68" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="24" y="195" fill="#0f2340" fontSize="11" fontWeight="800">Test Licence (Mfg)</text>
                <text x="24" y="213" fill="#475569" fontSize="10" fontWeight="600">Form MD-12 &rarr; Form MD-13</text>

                <path d="M 218 101 H 242 V 146 H 268" fill="none" stroke="#0b3a96" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#diag1-blue)" />
                <path d="M 218 202 H 242 V 156 H 268" fill="none" stroke="#0b3a96" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#diag1-blue)" />

                {/* Center Hub: Class A-D Ring */}
                <circle cx="370" cy="150" r="98" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 370 58 A 92 92 0 0 0 278 150 L 324 150 A 46 46 0 0 1 370 104 Z" fill="#0b3a96" />
                <text x="320" y="112" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class A</text>
                <path d="M 370 58 A 92 92 0 0 1 462 150 L 416 150 A 46 46 0 0 0 370 104 Z" fill="#1e3a8a" />
                <text x="420" y="112" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class B</text>
                <path d="M 462 150 A 92 92 0 0 1 370 242 L 370 196 A 46 46 0 0 0 416 150 Z" fill="#334155" />
                <text x="420" y="196" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class C</text>
                <path d="M 278 150 A 92 92 0 0 0 370 242 L 370 196 A 46 46 0 0 1 324 150 Z" fill="#0b274e" />
                <text x="320" y="196" fill="#dca85b" fontSize="10.5" fontWeight="800" textAnchor="middle">Class D</text>

                <circle cx="370" cy="150" r="38" fill="#ffffff" stroke="#0b274e" strokeWidth="2.5" />
                <text x="370" y="146" fill="#0b274e" fontSize="10" fontWeight="900" textAnchor="middle">DIAGNOSTIC</text>
                <text x="370" y="160" fill="#0b3a96" fontSize="10" fontWeight="800" textAnchor="middle">KIT (IVD)</text>

                {/* Right: Importers */}
                <text x="724" y="24" fill="#b45309" fontSize="11.5" fontWeight="800" letterSpacing="1" textAnchor="end">
                  IMPORTERS
                </text>
                <rect x="522" y="42" width="204" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="532" y="65" fill="#0f2340" fontSize="11" fontWeight="800">Import Licence</text>
                <text x="532" y="83" fill="#475569" fontSize="10" fontWeight="600">Form MD-14 &rarr; Form MD-15</text>

                <rect x="522" y="120" width="204" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="532" y="143" fill="#0f2340" fontSize="11" fontWeight="800">Test Licence (Import)</text>
                <text x="532" y="161" fill="#475569" fontSize="10" fontWeight="600">Form MD-16 &rarr; Form MD-17</text>

                <rect x="522" y="198" width="204" height="58" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="1.8" />
                <text x="532" y="221" fill="#dca85b" fontSize="11" fontWeight="800">Authorized Agent</text>
                <text x="532" y="239" fill="#e2e8f0" fontSize="10" fontWeight="600">Registration Holder Support</text>

                <path d="M 472 148 H 496 V 71 H 520" fill="none" stroke="#b45309" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#diag1-gold)" />
                <line x1="472" y1="149" x2="520" y2="149" stroke="#b45309" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#diag1-gold)" />
                <path d="M 472 150 H 496 V 227 H 520" fill="none" stroke="#b45309" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#diag1-gold)" />

                <text x="370" y="294" fill="#64748b" fontSize="10.5" fontWeight="600" textAnchor="middle">
                  Regulatory coverage across domestic manufacturing and overseas IVD import routes
                </text>
              </svg>
            </div>
          </div>

          {/* Block B: New In-Vitro Diagnostic Device - First Time in India (diagkit2.png match) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-md border border-slate-200 bg-white p-6 sm:p-8">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <svg
                viewBox="0 0 740 315"
                role="img"
                aria-label="New Diagnostic Kit First Time in India radial governance diagram for Manufacturer and Importer"
                className="w-full h-auto"
              >
                <defs>
                  <marker id="diag2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                  </marker>
                </defs>

                <text x="370" y="22" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle" letterSpacing="1">
                  JOINT PATHWAY FOR MANUFACTURER AND IMPORTER
                </text>

                {/* Left Side: Licensing & Test */}
                <rect x="14" y="54" width="204" height="72" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="1.8" />
                <text x="24" y="79" fill="#dca85b" fontSize="11" fontWeight="800">Import / Mfg Permission</text>
                <text x="24" y="98" fill="#ffffff" fontSize="10" fontWeight="600">New IVD: MD-28 &rarr; MD-29</text>
                <text x="24" y="114" fill="#cbd5e1" fontSize="9.5">First-in-India CLA approval</text>

                <rect x="14" y="168" width="204" height="72" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="24" y="193" fill="#0f2340" fontSize="11" fontWeight="800">Test Licence</text>
                <text x="24" y="212" fill="#475569" fontSize="9.5" fontWeight="600">Import MD-16/17 | Mfg MD-12/13</text>
                <text x="24" y="228" fill="#64748b" fontSize="9.5">Sample access for evaluation</text>

                <path d="M 218 90 H 244 V 142 H 268" fill="none" stroke="#0b3a96" strokeWidth="1.6" markerEnd="url(#diag2-arrow)" />
                <path d="M 218 204 H 244 V 158 H 268" fill="none" stroke="#0b3a96" strokeWidth="1.6" markerEnd="url(#diag2-arrow)" />

                {/* Center Hub */}
                <circle cx="370" cy="150" r="98" fill="none" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 370 58 A 92 92 0 0 0 278 150 L 324 150 A 46 46 0 0 1 370 104 Z" fill="#0b3a96" />
                <text x="320" y="112" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class A</text>
                <path d="M 370 58 A 92 92 0 0 1 462 150 L 416 150 A 46 46 0 0 0 370 104 Z" fill="#1e3a8a" />
                <text x="420" y="112" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class B</text>
                <path d="M 462 150 A 92 92 0 0 1 370 242 L 370 196 A 46 46 0 0 0 416 150 Z" fill="#334155" />
                <text x="420" y="196" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Class C</text>
                <path d="M 278 150 A 92 92 0 0 0 370 242 L 370 196 A 46 46 0 0 1 324 150 Z" fill="#0b274e" />
                <text x="320" y="196" fill="#dca85b" fontSize="10.5" fontWeight="800" textAnchor="middle">Class D</text>

                <circle cx="370" cy="150" r="38" fill="#0b274e" stroke="#dca85b" strokeWidth="2.5" />
                <text x="370" y="143" fill="#dca85b" fontSize="9.5" fontWeight="900" textAnchor="middle">NEW</text>
                <text x="370" y="156" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">DIAGNOSTIC</text>
                <text x="370" y="168" fill="#bfdbfe" fontSize="9" fontWeight="700" textAnchor="middle">KIT</text>

                {/* Right Side: AIR & Clinical Performance Evaluation */}
                <rect x="522" y="54" width="204" height="72" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="532" y="79" fill="#0f2340" fontSize="11" fontWeight="800">Authorized Agent Support</text>
                <text x="532" y="98" fill="#475569" fontSize="10" fontWeight="600">Indian Representative (AIR)</text>
                <text x="532" y="114" fill="#64748b" fontSize="9.5">Mandatory for foreign OEMs</text>

                <rect x="522" y="168" width="204" height="72" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
                <text x="532" y="193" fill="#0b3a96" fontSize="11" fontWeight="800">Clinical Perf. Evaluation</text>
                <text x="532" y="212" fill="#0f2340" fontSize="10" fontWeight="600">Form MD-24 &rarr; Form MD-25</text>
                <text x="532" y="228" fill="#475569" fontSize="9.5">Clinical Investigation / Eval</text>

                <path d="M 472 142 H 496 V 90 H 520" fill="none" stroke="#0b3a96" strokeWidth="1.6" markerEnd="url(#diag2-arrow)" />
                <path d="M 472 158 H 496 V 204 H 520" fill="none" stroke="#0b3a96" strokeWidth="1.6" markerEnd="url(#diag2-arrow)" />

                <text x="370" y="294" fill="#64748b" fontSize="10.5" fontWeight="600" textAnchor="middle">
                  Devices lacking an Indian predicate must secure Central Licensing Authority (CLA) permission
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Novel In-Vitro Diagnostics
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                New In-Vitro Diagnostic Device - First Time in India
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Any In-Vitro Diagnostic Device that has no approved predicate or comparable device already registered in
                India is categorized as a New In-Vitro Diagnostic Device. Such kits must obtain prior approval from the
                Central Licensing Authority (CDSCO) before they can be imported or manufactured in India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLASSIFICATION OF DIAGNOSTIC KITS IN INDIA (Risk Based Classification) */}
      <section className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              MDR 2017 First Schedule
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Classification of Diagnostic Kits in India
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Under the Medical Devices Rules, 2017, diagnostic kits are classified by weighing potential patient risk,
              the medical condition being diagnosed, and whether the test involves self-testing or near-patient use.
              High-impact assays used for conditions such as HIV or oncology fall into Class D, whereas lower-risk items
              such as basic reagents and routine test strips fall into Class A and Class B.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-navy">Risk Based Classification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-md overflow-hidden">
              {riskClasses.map((c) => (
                <div key={c.cls} className={`p-6 border-t-4 ${c.accent} flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base font-extrabold text-navy">{c.cls}</span>
                      <span className="text-[11px] font-bold uppercase tracking-wider">{c.risk}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{c.examples}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-700">
                    {c.authority}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
              Classification determines both the reviewing regulatory body and the technical evidence required: diagnostic
              kits intended for critical infectious diseases or blood screening demand rigorous Central Licensing Authority
              review, whereas Class A and Class B manufacturing licences are administered at the State level.
            </p>
          </div>
        </div>
      </section>

      {/* 4. OVERVIEW OF FORMS FOR APPLICATION (Unified Table matching original columns) */}
      <section id="forms-overview" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Statutory Form Reference
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Overview of Forms for Application
            </h2>
            <p className="text-sm text-slate-600">
              CDSCO prescribes distinct statutory application and grant forms depending on applicant role, device risk
              class, and whether the diagnostic kit is a predicate or novel device:
            </p>
          </div>

          <div className="border border-slate-200 bg-white rounded-md overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-navy text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">Applicant</th>
                    <th className="px-5 py-3.5">Risk / Class</th>
                    <th className="px-5 py-3.5">Type of Licence</th>
                    <th className="px-5 py-3.5">Application Form</th>
                    <th className="px-5 py-3.5">Permission / Grant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {overviewForms.map((row, i) => (
                    <tr
                      key={`${row.applicant}-${row.type}-${row.apply}`}
                      className={i % 2 === 1 ? "bg-surface/50 hover:bg-blue-50/40" : "bg-white hover:bg-blue-50/40"}
                    >
                      <td className="px-5 py-3.5 font-extrabold text-navy">{row.applicant}</td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-[2px] border border-slate-200 bg-surface px-2.5 py-0.5 text-xs font-bold text-slate-700">
                          Class {row.risk}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-700">{row.type}</td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-[2px] border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-extrabold text-[#0b3a96]">
                          Form {row.apply}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-[2px] bg-navy px-2.5 py-0.5 text-xs font-extrabold text-[#dca85b]">
                          Form {row.grant}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOR IMPORTERS (Intro + Import License Process Flowchart SVG + 3 Tabs) */}
      <section id="for-importers" className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Overseas Manufacturers &amp; Importers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">For Importers</h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              As India&apos;s healthcare infrastructure continues to expand, clinical demand for specialized diagnostic
              kits has grown substantially. The Medical Devices Rules, 2017 regulate all imported diagnostic kits -
              including products previously outside formal notification - through a unified import filing mechanism on
              CDSCO SUGAM. Unlike legacy restrictions, MDR 2017 also allows multiple importers to import the same
              diagnostic kit, provided each importer obtains its own separate import licence.
            </p>
          </div>

          {/* Subheading + Flowchart: Import License Process */}
          <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-navy">Import License Process</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Four streamlined import stages under the Medical Devices Rules, 2017
                </p>
              </div>
              <span className="rounded-[2px] bg-navy px-3 py-1 text-[11px] font-bold text-[#dca85b]">
                MD-14 to MD-15 Pathway
              </span>
            </div>

            <svg
              viewBox="0 0 1120 156"
              role="img"
              aria-label="IVD Import License Process flowchart: Classification of Medical Devices, Authorized Agent / Registration Holder Support, Application Filing (Form MD-14), and Import Licence (Form MD-15)"
              className="w-full h-auto bg-white rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="imp-proc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>

              {/* Step 1 */}
              <rect x="20" y="24" width="234" height="108" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="137" y="48" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">STAGE 01</text>
              <text x="137" y="72" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">Classification of</text>
              <text x="137" y="90" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">Diagnostic Kits / Devices</text>
              <text x="137" y="113" fill="#64748b" fontSize="10.5" textAnchor="middle">MDR 2017 Class A, B, C, D</text>
              <line x1="254" y1="78" x2="292" y2="78" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#imp-proc-blue)" />

              {/* Step 2 */}
              <rect x="294" y="24" width="244" height="108" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="416" y="48" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">STAGE 02</text>
              <text x="416" y="72" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">Authorized Agent /</text>
              <text x="416" y="90" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">Registration Holder</text>
              <text x="416" y="113" fill="#64748b" fontSize="10.5" textAnchor="middle">Power of Attorney &amp; SUGAM</text>
              <line x1="538" y1="78" x2="576" y2="78" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#imp-proc-blue)" />

              {/* Step 3 */}
              <rect x="578" y="24" width="240" height="108" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
              <text x="698" y="48" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">STAGE 03</text>
              <text x="698" y="72" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">Application Filing</text>
              <text x="698" y="90" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">(Form MD-14)</text>
              <text x="698" y="113" fill="#475569" fontSize="10.5" textAnchor="middle">Technical dossier &amp; CDSCO review</text>
              <line x1="818" y1="78" x2="856" y2="78" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#imp-proc-blue)" />

              {/* Step 4 */}
              <rect x="858" y="20" width="242" height="116" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2.5" />
              <text x="979" y="48" fill="#dca85b" fontSize="11" fontWeight="800" textAnchor="middle">STAGE 04 - GRANT</text>
              <text x="979" y="74" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="middle">Import Licence</text>
              <text x="979" y="94" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="middle">(Form MD-15)</text>
              <text x="979" y="117" fill="#cbd5e1" fontSize="10.5" textAnchor="middle">Commercial import clearance</text>
            </svg>

            {/* 3 Importer Tabs (matching original) */}
            <div className="border border-slate-200 rounded-md bg-white p-6">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-5">
                {[
                  { id: "air", label: "Authorized Agent / Registration Holder" },
                  { id: "import", label: "Permission for Import License (Form MD-14, Form MD-15)" },
                  { id: "test", label: "Permission for Test License to Import Diagnostic Kit (MD-16, MD-17)" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveImporterTab(tab.id as "air" | "import" | "test")}
                    className={`px-4 py-2 rounded-[2px] text-xs font-bold transition ${
                      activeImporterTab === tab.id
                        ? "bg-navy text-white"
                        : "bg-surface text-navy border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeImporterTab === "air" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">Authorized Agent / Registration Holder</h4>
                  <p>
                    All import licence filings for diagnostic kits must be submitted by an Authorized Agent in India, as
                    overseas manufacturers cannot apply directly to CDSCO. Under MDR 2017, an Authorized Agent is a firm
                    or organization formally appointed through a Power of Attorney to undertake regulatory submissions and
                    registration oversight for the foreign manufacturer&apos;s diagnostic kits.
                  </p>
                  <p>
                    Appointing an independent regulatory representative such as NKB Regovanta enables foreign companies
                    to coordinate documentation, maintain licence governance, and enter the Indian market without setting
                    up a local subsidiary or tying regulatory ownership to a single distributor.
                  </p>
                  <Link
                    to="/services/india/authorized-agent-in-india"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {activeImporterTab === "import" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission for Import License (Form MD-14, Form MD-15)
                  </h4>
                  <p>
                    An application to obtain an Import Licence in Form MD-15 is submitted to the Central Licensing
                    Authority (CDSCO) via Form MD-14. An eligible Authorized Agent in India holding the requisite
                    statutory wholesale/registration credentials files the MD-14 dossier on the manufacturer&apos;s
                    behalf.
                  </p>
                  <p>
                    NKB Regovanta manages the technical Plant Master File (PMF), Device Master File (DMF), ISO 13485,
                    and SUGAM deficiency responses cleanly through to Form MD-15 grant.
                  </p>
                  <Link
                    to="/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {activeImporterTab === "test" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission for Test License to Import In-Vitro Diagnostic Kit (Form MD-16, Form MD-17)
                  </h4>
                  <p>
                    Any diagnostic kit may be imported in limited quantities for clinical investigations, testing,
                    evaluation, demonstration, or training. Importers apply to the Central Licensing Authority (CDSCO) in
                    Form MD-16 and receive permission to import in Form MD-17.
                  </p>
                  <p>
                    NKB Regovanta supports complete application preparation, sample justification, and regulatory
                    follow-through so evaluation consignments clear smoothly.
                  </p>
                  <Link
                    to="/services/india/test-license-for-ivd-devices-forms-md-16-md-17"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOR MANUFACTURER (Intro + SLA vs CLA Tree Flowchart diagkit3.png + 3 Tabs) */}
      <section id="for-manufacturer" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Domestic Manufacturing in India
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">For Manufacturer</h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              The Medical Devices Rules, 2017 set out dedicated domestic manufacturing routes for diagnostic kits based on
              intended use, operational complexity, and risk tier. Applications for Class A and Class B diagnostic kits
              are reviewed and licensed by State Licensing Authorities (State FDA), whereas Class C and Class D
              diagnostic kits are evaluated and licensed by the Central Licensing Authority (CDSCO) under stricter
              review protocols and applicable statutory fee schedules.
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-navy">
                  Manufacturing License for In-Vitro Diagnostic Kits from SLA / CLA
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Top-down classification decision tree across State Licensing Authority (Class A &amp; B) and Central
                  Licensing Authority (Class C &amp; D)
                </p>
              </div>
              <span className="rounded-[2px] bg-navy px-3 py-1 text-[11px] font-bold text-[#dca85b]">
                Forms MD-3 to MD-13
              </span>
            </div>

            <svg
              viewBox="0 0 920 390"
              role="img"
              aria-label="Top-down decision tree for Indian IVD manufacturers showing Class A and B State Licensing Authority Forms MD-3/5 and MD-4/6 versus Class C and D Central Licensing Authority Forms MD-7/9 and MD-8/10"
              className="w-full h-auto bg-surface rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="mfg-tree-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>

              <rect x="260" y="16" width="400" height="60" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
              <text x="460" y="40" fill="#dca85b" fontSize="11" fontWeight="800" textAnchor="middle">
                INDIAN MANUFACTURER OF DIAGNOSTIC KIT
              </text>
              <text x="460" y="60" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                Classification of Diagnostic Kit (MDR 2017)
              </text>

              <line x1="460" y1="76" x2="460" y2="96" stroke="#0b3a96" strokeWidth="2" />
              <line x1="230" y1="96" x2="690" y2="96" stroke="#0b3a96" strokeWidth="2" />
              <line x1="230" y1="96" x2="230" y2="122" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#mfg-tree-arrow)" />
              <line x1="690" y1="96" x2="690" y2="122" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#mfg-tree-arrow)" />

              {/* Left Branch: Class A & B */}
              <rect x="65" y="124" width="330" height="54" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
              <text x="230" y="146" fill="#0b3a96" fontSize="12" fontWeight="800" textAnchor="middle">
                For Class A &amp; B
              </text>
              <text x="230" y="165" fill="#334155" fontSize="11" fontWeight="700" textAnchor="middle">
                State Licensing Authority (SLA)
              </text>
              <line x1="230" y1="178" x2="230" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mfg-tree-arrow)" />

              <rect x="65" y="204" width="330" height="56" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="230" y="226" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Application Filing
              </text>
              <text x="230" y="245" fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
                Form MD-3 (Own) | Form MD-4 (Loan)
              </text>
              <line x1="230" y1="260" x2="230" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mfg-tree-arrow)" />

              <rect x="65" y="288" width="330" height="58" rx="4" fill="#0b274e" stroke="#93c5fd" strokeWidth="1.8" />
              <text x="230" y="312" fill="#dca85b" fontSize="12" fontWeight="800" textAnchor="middle">
                Manufacturing Licence Granted
              </text>
              <text x="230" y="331" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                Form MD-5 (Own) | Form MD-6 (Loan)
              </text>

              {/* Right Branch: Class C & D */}
              <rect x="525" y="124" width="330" height="54" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
              <text x="690" y="146" fill="#0b3a96" fontSize="12" fontWeight="800" textAnchor="middle">
                For Class C &amp; D
              </text>
              <text x="690" y="165" fill="#334155" fontSize="11" fontWeight="700" textAnchor="middle">
                Central Licensing Authority (CLA / CDSCO)
              </text>
              <line x1="690" y1="178" x2="690" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mfg-tree-arrow)" />

              <rect x="525" y="204" width="330" height="56" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="690" y="226" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Application Filing + Inspection
              </text>
              <text x="690" y="245" fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
                Form MD-7 (Own) | Form MD-8 (Loan)
              </text>
              <line x1="690" y1="260" x2="690" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mfg-tree-arrow)" />

              <rect x="525" y="288" width="330" height="58" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
              <text x="690" y="312" fill="#dca85b" fontSize="12" fontWeight="800" textAnchor="middle">
                Manufacturing Licence Granted
              </text>
              <text x="690" y="331" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                Form MD-9 (Own) | Form MD-10 (Loan)
              </text>

              <rect x="65" y="356" width="790" height="24" rx="3" fill="#ffffff" stroke="#cbd5e1" />
              <text x="460" y="372" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">
                Test Licence to Manufacture Small Batches (Class A-D): Apply Form MD-12 &rarr; Permission in Form MD-13 (CDSCO)
              </text>
            </svg>

            {/* 3 Manufacturer Tabs */}
            <div className="border border-slate-200 rounded-md bg-surface p-6">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-5">
                {[
                  { id: "ab", label: "Class A & B Manufacturing / Loan Licence (Form MD-5 & MD-6)" },
                  { id: "cd", label: "Class C & D Manufacturing / Loan Licence (Form MD-9 & MD-10)" },
                  { id: "test", label: "Test Licence to Manufacture Diagnostic Kits (Form MD-12 & MD-13)" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveMfgTab(tab.id as "ab" | "cd" | "test")}
                    className={`px-4 py-2 rounded-[2px] text-xs font-bold transition ${
                      activeMfgTab === tab.id
                        ? "bg-navy text-white"
                        : "bg-white text-navy border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeMfgTab === "ab" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission to Manufacture or Loan Licence for Class A &amp; B Diagnostic Kits (Form MD-5 &amp; Form
                    MD-6)
                  </h4>
                  <p>
                    Manufacturers producing Class A and Class B diagnostic kits in India must obtain manufacturing
                    permission from the State FDA via Form MD-3 to Form MD-5. Where a company intends to manufacture
                    under a third-party licensed site arrangement, a Loan Licence is secured from the State Licensing
                    Authority via Form MD-4 to Form MD-6. NKB Regovanta prepares your facility master documentation and
                    guides the filing end to end.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                    >
                      <span>Mfg Licence (MD-5): Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                    >
                      <span>Loan Licence (MD-6): Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMfgTab === "cd" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission to Manufacture or Loan Licence for Class C &amp; D Diagnostic Kits (Form MD-9 &amp; Form
                    MD-10)
                  </h4>
                  <p>
                    Because Class C and Class D diagnostic kits carry higher clinical and public-health risk, applications
                    are subject to comprehensive Central Licensing Authority (CDSCO) scrutiny. Manufacturing permission
                    is applied for in Form MD-7 and granted in Form MD-9, while contract Loan Licences are granted in
                    Form MD-10 via Form MD-8.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                    >
                      <span>Mfg Licence (MD-9): Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                    >
                      <span>Loan Licence (MD-10): Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMfgTab === "test" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission for Test Licence to Manufacture Diagnostic Kits (Form MD-12 &amp; Form MD-13)
                  </h4>
                  <p>
                    Diagnostic kits may be manufactured in limited quantities for testing, clinical performance
                    investigation, stability studies, demonstration, or training across Class A to D. Applications are
                    submitted to CDSCO in Form MD-12 and manufacturing permission is issued in Form MD-13.
                  </p>
                  <Link
                    to="/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEW IN-VITRO DIAGNOSTIC - FIRST TIME IN INDIA (Dual-Track Flowchart diagkit4.png + 2 Tabs) */}
      <section id="new-ivd" className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              First Time in India Without Predicate
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              New In-Vitro Diagnostic - First Time in India
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              A New In-Vitro Diagnostic Device is one not yet approved for manufacture or import by the Central Licensing
              Authority and having no registered predicate kit in India. Such kits must undergo Clinical Performance
              Evaluation using specimens collected from voluntary human participants, after which the study report is
              submitted to CDSCO alongside the application for import or manufacturing authorization.
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-navy">
                  Dual-Track Approval Flow for New Diagnostic Kits (Importers &amp; Manufacturers)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Clinical Performance Evaluation &amp; Test Licence paths converging into Form MD-28 &rarr; Form MD-29
                </p>
              </div>
              <span className="rounded-[2px] bg-[#0b3a96] px-3 py-1 text-[11px] font-bold text-white">
                CLA Novel IVD Pathway
              </span>
            </div>

            <svg
              viewBox="0 0 920 422"
              role="img"
              aria-label="Dual-track converging flowchart for New IVDs: Clinical Investigation and Performance Evaluation splitting into Importer Test Licence MD-16/17 and Manufacturer Test Licence MD-12/13, converging into Form MD-28 and Form MD-29"
              className="w-full h-auto bg-white rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="novel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>

              <rect x="150" y="16" width="620" height="82" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
              <text x="460" y="38" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">
                CONDUCT CLINICAL EVALUATION FOR IVD
              </text>
              <text x="460" y="60" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Clinical Performance Evaluation (Form MD-24 / Form MD-25)
              </text>
              <text x="460" y="80" fill="#334155" fontSize="11" fontWeight="600" textAnchor="middle">
                &amp; Clinical Investigation where applicable (Form MD-22 / Form MD-23)
              </text>

              <path d="M 330 98 V 122 H 225 V 144" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#novel-arrow)" />
              <path d="M 590 98 V 122 H 695 V 144" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#novel-arrow)" />

              {/* Left Track: For Importers */}
              <rect x="65" y="146" width="320" height="74" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="225" y="169" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">
                FOR IMPORTERS
              </text>
              <text x="225" y="189" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Apply for Test Licence
              </text>
              <text x="225" y="207" fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
                (Form MD-16, Form MD-17)
              </text>

              {/* Right Track: For Manufacturer */}
              <rect x="535" y="146" width="320" height="74" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="695" y="169" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">
                FOR MANUFACTURER
              </text>
              <text x="695" y="189" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Apply for Test Licence
              </text>
              <text x="695" y="207" fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
                (Form MD-12, Form MD-13)
              </text>

              <path d="M 225 220 V 248 H 390 V 262" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#novel-arrow)" />
              <path d="M 695 220 V 248 H 530 V 262" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#novel-arrow)" />

              <rect x="150" y="264" width="620" height="64" rx="4" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.8" />
              <text x="460" y="287" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">
                CENTRAL LICENSING AUTHORITY FILING
              </text>
              <text x="460" y="309" fill="#0f2340" fontSize="12" fontWeight="800" textAnchor="middle">
                Application to Import / Manufacture New IVD - First Time in India (Form MD-28)
              </text>

              <line x1="460" y1="328" x2="460" y2="348" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#novel-arrow)" />

              <rect x="150" y="350" width="620" height="58" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2.2" />
              <text x="460" y="373" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">
                PERMISSION GRANTED (FORM MD-29)
              </text>
              <text x="460" y="393" fill="#ffffff" fontSize="11" fontWeight="600" textAnchor="middle">
                Permission to Import / Manufacture New IVD Granted in India by CDSCO
              </text>
            </svg>

            {/* 2 New IVD Tabs */}
            <div className="border border-slate-200 rounded-md bg-white p-6">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-5">
                {[
                  { id: "performance", label: "Clinical Performance Evaluation for New In-Vitro Diagnostic (MD-24 / MD-25)" },
                  { id: "permission", label: "Import / Manufacture New In-Vitro Diagnostic Without Predicate (MD-28 / MD-29)" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveNewTab(tab.id as "performance" | "permission")}
                    className={`px-4 py-2 rounded-[2px] text-xs font-bold transition ${
                      activeNewTab === tab.id
                        ? "bg-navy text-white"
                        : "bg-surface text-navy border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeNewTab === "performance" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission to Conduct Clinical Performance Evaluation for New In-Vitro Diagnostic (Form MD-24 / Form
                    MD-25)
                  </h4>
                  <p>
                    Every novel diagnostic kit lacking an approved predicate must undergo a Clinical Performance
                    Evaluation in India. Permission is applied for with the Central Licensing Authority via Form MD-24
                    (and granted in Form MD-25). NKB Regovanta prepares compliant protocols and structures your
                    Clinical Performance Report to meet CDSCO scrutiny efficiently.
                  </p>
                  <Link
                    to="/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {activeNewTab === "permission" && (
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <h4 className="text-base font-extrabold text-navy">
                    Permission to Import / Manufacture New In-Vitro Diagnostic Without a Predicate Kit (Form MD-28 /
                    Form MD-29)
                  </h4>
                  <p>
                    Once the Clinical Performance Evaluation is completed, the applicant submits the consolidated dossier
                    and generated clinical performance data under Form MD-28 to obtain commercial permission in Form
                    MD-29. Our specialists ensure both technical quality documentation and scientific rationale align with
                    MDR 2017 expectations.
                  </p>
                  <Link
                    to="/services/india/import-authorization-for-novel-ivds-md-26-and-md-27"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. RELATED SERVICES */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Complete Diagnostic Kit Directory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">Related Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedIvdServices.map((svc) => (
              <div
                key={svc.title}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 hover:border-[#0b3a96]/60 transition-colors"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex rounded-[2px] bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-bold text-[#0b3a96]">
                    {svc.role}
                  </span>
                  <h3 className="text-base font-extrabold text-navy">
                    <Link to={svc.to as "/"} className="hover:text-[#0b3a96] hover:underline transition-colors">
                      {svc.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="mt-5 pt-2 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 rounded-[2px] bg-navy hover:bg-navy-deep px-4 py-2 text-xs font-bold text-white transition"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={svc.to as "/"}
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INDIA CHAMPIONS E-GOVERNANCE / SUGAM PORTAL */}
      <section className="py-14 sm:py-20 bg-navy-deep text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
              Digital Governance &amp; CDSCO SUGAM
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              India Champions e-Governance: SUGAM Portal for Diagnostic Kits
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Under India&apos;s e-Governance framework, the CDSCO SUGAM portal serves as the central electronic window
              for diagnostic kit registrations, import and manufacturing applications, Free Sale Certificates, query
              responses, and regulatory updates.
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              NKB Regovanta supports domestic and international diagnostic companies with end-to-end SUGAM submissions,
              GMP/ISO 13485 unit self-assessments, and compliant market entry across India.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Building2, title: "SUGAM Portal Registration", text: "Electronic account setup, MD-14/MD-5/MD-9 uploads, and query tracking." },
              { icon: FileCheck2, title: "Zero-Defect PMF & DMF", text: "Plant and Device Master File auditing prior to portal submission." },
              { icon: Factory, title: "GMP / GLP Self-Assessment", text: "Unit readiness checks aligned with State FDA and CDSCO inspections." },
              { icon: Globe2, title: "Post-Approval Governance", text: "FSC applications, renewals, and variation filings managed cleanly." },
            ].map((item) => (
              <div key={item.title} className="border-l-2 border-[#dca85b] bg-white/5 p-5 space-y-1.5">
                <item.icon className="h-5 w-5 text-[#dca85b]" />
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-white/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Common Questions on IVD &amp; Diagnostic Kit Licensing
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Essential clarifications on MDR 2017 classification, test licences, multi-importer licences, and novel
                IVD routes.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left font-bold text-navy hover:text-[#0b3a96] transition-colors"
                    >
                      <span className="text-sm sm:text-base">{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0b3a96] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-4 pr-8 text-sm text-slate-600 leading-relaxed">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-200 flex items-start gap-2.5 text-xs text-slate-500">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#0b3a96]" />
            <span>
              <strong>Regulatory Notice:</strong> All diagnostic kit classifications, statutory forms, and laboratory
              evaluation obligations are governed by the Medical Devices Rules, 2017 and prevailing CDSCO guidance.
            </span>
          </div>
        </div>
      </section>

      <RegulatoryBenchmarkRibbon />
    </div>
  );
}
