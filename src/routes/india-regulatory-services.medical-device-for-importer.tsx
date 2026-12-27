import { useState } from "react";
import { FormConsent } from "@/components/site/FormConsent";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { RegulatoryBenchmarkRibbon } from "@/components/site/ServicePageExtras";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ShieldCheck,
  Building2,
  FileText,
  Send,
  Loader2,
  ArrowRight,
  ChevronDown,
  Quote,
  AlertCircle,
  ClipboardCheck,
  FileCheck2,
  Layers,
  Globe2,
  Scale,
} from "lucide-react";
import imgWorldAccess from "@/assets/India on World Map Accesing.optimized.webp";
import logoKusum from "@/assets/clients/kusum.png";
import logoTcs from "@/assets/clients/tcs.png";

const PAGE_URL = "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-importer";
const PAGE_DESC =
  "Import medical devices into India with CDSCO MD-14/15 licences. Expert guidance for foreign manufacturers, authorized agents (IAA/AIR), and SUGAM filings.";

const deviceClasses = [
  {
    cls: "Class A",
    risk: "Low Risk",
    accent: "border-emerald-600 text-emerald-700",
    examples: "Absorbent cotton wool, non-sterile dressings, simple manual surgical instruments",
    note: "Non-sterile and non-measuring Class A devices follow streamlined registration norms under GSR 777(E); sterile or measuring Class A devices require formal import licensing.",
  },
  {
    cls: "Class B",
    risk: "Low-Moderate Risk",
    accent: "border-[#0b3a96] text-[#0b3a96]",
    examples: "Clinical thermometers, suction pumps, non-invasive monitoring probes",
    note: "Regulated by CDSCO Central Licensing Authority for imports via Form MD-14 / MD-15 with ISO 13485 and Plant/Device Master File alignment.",
  },
  {
    cls: "Class C",
    risk: "Moderate-High Risk",
    accent: "border-amber-600 text-amber-700",
    examples: "Orthopaedic implants, urinary catheters, infusion pumps, dialysis devices",
    note: "Requires thorough technical safety verification, clinical evidence documentation, risk management file (ISO 14971), and predicate review.",
  },
  {
    cls: "Class D",
    risk: "High Risk",
    accent: "border-red-600 text-red-700",
    examples: "Heart valves, coronary stents, implantable pacemakers, neurological shunts",
    note: "Highest CDSCO scrutiny covering full clinical evaluation history, prior reference-country approvals, and stringent post-market vigilance.",
  },
] as const;

const importerCategories = [
  {
    name: "Predicate Medical Devices (Existing in India)",
    forms: "Application: Form MD-14 | Licence Grant: Form MD-15",
    summary:
      "Applies where a substantially equivalent medical device already holds approval in India. Import applications are filed through an Authorized Indian Representative via the CDSCO SUGAM portal.",
  },
  {
    name: "New Medical Devices (First Time in India)",
    forms: "MD-22/23 (Clinical) + MD-16/17 (Test) + MD-26/27 (Import)",
    summary:
      "Applies where neither the device nor an equivalent predicate is registered in India, requiring a structured three-layer regulatory pathway for clinical evaluation, test sampling, and commercial permission.",
  },
  {
    name: "Class A Non-Sterile / Non-Measuring Devices",
    forms: "Online Registration per GSR 777(E)",
    summary:
      "Streamlined online undertaking and registration mechanism for eligible low-risk non-sterile and non-measuring devices imported into India.",
  },
] as const;

const whyChoosePoints = [
  {
    title: "Independent Regulatory Strategy",
    desc: "Protect your technical documentation and brand flexibility across one or multiple Indian distributors without surrendering commercial control.",
    icon: ShieldCheck,
  },
  {
    title: "Complete SUGAM & Dossier Execution",
    desc: "End-to-end compilation of Plant Master Files (PMF), Device Master Files (DMF), Essential Principles checklists, and ISO 13485 evidence.",
    icon: FileText,
  },
  {
    title: "Query Resolution & Portal Governance",
    desc: "Proactive technical responses to CDSCO Central Licensing Authority scrutiny queries, minimizing avoidable clock-stops.",
    icon: ClipboardCheck,
  },
  {
    title: "Post-Approval Lifecycle & MvPI Alignment",
    desc: "Continuous coordination for Materiovigilance Programme of India (MvPI), variation notifications, labelling updates, and periodic retention.",
    icon: Layers,
  },
] as const;

const relatedModules = [
  {
    title: "SUGAM Registration",
    role: "Importer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "Medical device importers seeking registration or an import licence complete their electronic onboarding and filings through the CDSCO SUGAM portal, the statutory platform used to submit licence applications, Free Sale Certificates (FSC), and device registration numbers.",
    to: "/services/india/sugam-registration-for-medical-devices-and-ivd",
  },
  {
    title: "Authorized Agent",
    role: "Importer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "Overseas manufacturers without an established Indian entity can appoint an Authorized Agent in India to register and manage their medical devices locally. Formally designated by the foreign manufacturer, the Authorized Agent oversees Indian regulatory submissions, import activities, and compliance under the Drugs and Cosmetics Act and Rules.",
    to: "/services/india/authorized-agent-in-india",
  },
  {
    title: "Import License Application and Approval",
    role: "Importer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "With India growing as a global hub for medical device access and supply, the Central Drugs Standard Control Organisation (CDSCO) reviews and approves medical device import applications. Commercial import permission is pursued by filing Form MD-14 on SUGAM for CDSCO grant.",
    to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
  },
  {
    title: "Import License for New Medical Devices",
    role: "Importer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "CDSCO grants approval to import first-in-India medical devices lacking an approved predicate through Form MD-26 and Form MD-27. Manufacturers and importers submit applications to the Central Licensing Authority via an eligible Authorized Agent holding the applicable manufacturing or wholesale licence for medical device sale or distribution.",
    to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27",
  },
  {
    title: "Clarification Letter / No Objection Certificate for Medical Device",
    role: "Importer / Manufacturer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "The Central Drugs Standard Control Organisation (CDSCO) is India's national regulatory authority overseeing the safety, efficacy, and performance of medical devices. CDSCO also issues formal Clarification Letters and No Objection Certificates (NOCs) to help importers and manufacturers establish clear product regulatory status.",
    to: "/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
  },
  {
    title: "Test License to Import Medical Devices in India - MD 16 & MD 17",
    role: "Importer | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "Under CDSCO MDR 2017 provisions, limited quantities of medical devices across Class A, Class B, Class C, and Class D may be imported into India for testing, clinical evaluation, demonstration, or training under a Test Licence granted in Form MD-17 (applied via Form MD-16).",
    to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
  },
  {
    title: "Free Sale Certificate for Medical Devices",
    role: "Manufacturer / Exporter | Regulatory Body: CDSCO",
    category: "Medical Device",
    desc: "A Free Sale Certificate (FSC), commonly known as a Certificate for Export, is an official document issued by the national regulatory authority verifying that approved medical devices are freely cleared for export and commercial sale.",
    to: "/services/india/free-sale-certificate-fsc",
  },
  {
    title: "Assistance in ISO 13485 Certification in India",
    role: "Importer / Manufacturer | Quality Standard: ISO 13485",
    category: "Medical Device & IVD",
    desc: "End-to-end advisory to achieve ISO 13485 Quality Management System certification in India. Recognized as an essential compliance standard across the supply chain, ISO 13485 applies to manufacturers, designers, suppliers, distributors, and service providers of medical devices and in-vitro diagnostics (IVDs).",
    to: "/services/india/iso-13485-certification-assistance",
  },
] as const;

const faqs = [
  {
    q: "Is it possible for multiple importers to register and handle the same medical device in India?",
    a: "Yes. Under the Medical Devices Rules, 2017, more than one eligible importer may import the same foreign medical device into India, provided each importer obtains authorization from the manufacturer and submits its own complete application with required documentation and statutory fees.",
  },
  {
    q: "How are manufacturing-site fees calculated when importing devices across multiple risk classes (Class A, B, C, or D)?",
    a: "Government fee schedules under the Second Schedule set distinct site and per-device charges based on product risk class. When a single overseas site manufactures devices spanning multiple risk classes, site registration fees are typically assessed against the highest risk category included in the application alongside per-device fees.",
  },
  {
    q: "If a first importer has already cleared a new medical device in India, do subsequent importers repeat the clinical investigation?",
    a: "Once a new medical device receives initial marketing authorization in India, subsequent importers applying to bring in the same approved device generally follow the standard import licensing route (Form MD-14 / MD-15) rather than repeating full clinical investigation clearances, subject to documentation verification.",
  },
  {
    q: "Why does importing a foreign medical device into India require an Authorized Agent?",
    a: "Under CDSCO rules, an overseas manufacturer without a legal corporate presence in India cannot submit import applications directly. An appointed Authorized Agent acts as the accountable local entity handling SUGAM filings, authority correspondence, customs documentation, and post-market vigilance.",
  },
  {
    q: "How does appointing an independent regulatory partner differ from naming a commercial distributor on the import licence?",
    a: "Because an import licence in India is linked to the filing entity, relying solely on a distributor means switching distributors later can force you to repeat registrations from zero. Partnering with an independent regulatory consultant keeps governance separated from commercial distribution agreements.",
  },
] as const;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Medical Device Regulatory Solutions for Importers in India",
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
        { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.nkbregovanta.com/industries" },
        {
          "@type": "ListItem",
          position: 3,
          name: "India CDSCO",
          item: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india",
        },
        { "@type": "ListItem", position: 4, name: "For Importers", item: PAGE_URL },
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

export const Route = createFileRoute(
  "/india-regulatory-services/medical-device-for-importer"
)({
  head: () => ({
    meta: [
      { title: "Medical Device Import Registration India | NKB Regovanta" },
      {
        name: "description",
        content:
          "Import medical devices into India with CDSCO MD-14/15 licences. Expert guidance for foreign manufacturers, authorized agents (IAA/AIR), and SUGAM filings.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Medical Device Import Registration India | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Import medical devices into India with CDSCO MD-14/15 licences. Expert guidance for foreign manufacturers, authorized agents (IAA/AIR), and SUGAM filings.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-importer",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medical Device Import Registration India | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Import medical devices into India with CDSCO MD-14/15 licences. Expert guidance for foreign manufacturers, authorized agents (IAA/AIR), and SUGAM filings.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-importer",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: MedicalDeviceForImporterPage,
});

function MedicalDeviceForImporterPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    deviceClass: "Class B",
    pathway: "Predicate Import Licence (MD-14 / MD-15)",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
          subject: `Medical Device Importer Inquiry - ${formState.name} (${formState.company})`,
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
      setSubmitError("Network error. Please check your connection or email contact@nkbregovanta.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-800 antialiased">
      {/* 1. HERO + INLINE IMPORTER ASSESSMENT FORM */}
      <section className="relative bg-navy-deep py-12 sm:py-16 lg:py-20 text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
                CDSCO India Medical Device Rules, 2017
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
                CDSCO Medical Device Regulatory Services for Importers in India
              </h1>

              <p className="text-base sm:text-lg font-bold text-blue-200 leading-snug">
                Seamless Market Entry &amp; Compliance Navigation for Foreign Manufacturers and Importers
              </p>

              <div className="h-0.5 w-16 bg-[#dca85b]" />

              <p className="text-sm sm:text-[15px] leading-relaxed text-white/85 max-w-2xl">
                India is one of the fastest-expanding global healthcare markets, driven by continuous regulatory
                modernization under MDR 2017. NKB Regovanta equips overseas manufacturers and Indian importers with
                classification reviews, SUGAM dossier compilation, Form MD-14/15 filings, and New Device approvals to
                enter the Indian market smoothly.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {["Class A-D Coverage", "Form MD-14 / MD-15", "New Devices (MD-26/27)", "Test Licence (MD-16/17)"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#import-flowcharts"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-6 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>View Import Pathways &amp; Forms</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/services/india/authorized-agent-in-india"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>Authorized Agent Role</span>
                </Link>
              </div>
            </div>

            {/* Inline Importer Inquiry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  Importer Assessment Desk
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-navy">
                  Consult Our Medical Device Importer Desk
                </h2>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Share your device description and existing clearances (US FDA / EU CE / ISO 13485) for a clear CDSCO
                  import strategy.
                </p>

                {isSubmitted ? (
                  <div className="py-8 text-center space-y-3 border border-emerald-200 bg-emerald-50/50 rounded-md p-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-navy">Inquiry Submitted</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Our CDSCO medical device specialists will review your query and respond within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {submitError && (
                      <div className="rounded-sm border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                        {submitError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="imp-name" className="block text-xs font-bold text-navy mb-1">
                          Full Name *
                        </label>
                        <input
                          id="imp-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="imp-email" className="block text-xs font-bold text-navy mb-1">
                          Business Email *
                        </label>
                        <input
                          id="imp-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="imp-company" className="block text-xs font-bold text-navy mb-1">
                          Company Name *
                        </label>
                        <input
                          id="imp-company"
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Company name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="imp-class" className="block text-xs font-bold text-navy mb-1">
                          Expected Risk Class
                        </label>
                        <select
                          id="imp-class"
                          value={formState.deviceClass}
                          onChange={(e) => setFormState({ ...formState, deviceClass: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Class A">Class A (Low Risk)</option>
                          <option value="Class B">Class B (Low-Moderate Risk)</option>
                          <option value="Class C">Class C (Moderate-High Risk)</option>
                          <option value="Class D">Class D (High Risk)</option>
                          <option value="Unsure">Not Sure / Classify for Me</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="imp-phone" className="block text-xs font-bold text-navy mb-1">
                        Phone / WhatsApp *
                      </label>
                      <div className="flex h-9 items-stretch gap-2">
                        <CountryCodeSelect
                          name="countryCode"
                          value={formState.countryCode}
                          onChange={(val) => setFormState({ ...formState, countryCode: val })}
                        />
                        <input
                          id="imp-phone"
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
                      <label htmlFor="imp-msg" className="block text-xs font-bold text-navy mb-1">
                        Device &amp; Requirement Details *
                      </label>
                      <textarea
                        id="imp-msg"
                        required
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Describe your device, intended use, and CE / FDA clearances..."
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                      />
                    </div>

                    <FormConsent id="privacy-consent-routes-industries-medical-devices-india-" />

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
                          <Send className="h-4 w-4" /> Submit Importer Inquiry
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

      {/* 2. REGULATORY FRAMEWORK EXPLAINED + 4-CLASS DEVICE CLASSIFICATION */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Regulatory Framework Explained
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Reforms-Driven Medical Device Imports Under CDSCO MDR 2017
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Under the Medical Devices Rules, 2017 (enforced by the Central Drugs Standard Control Organisation -
                CDSCO), overseas manufacturers lacking a registered physical entity in India cannot submit import
                applications directly to the regulator. Applications must be filed through a formally appointed Indian
                representative holding relevant compliance standing.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                NKB Regovanta supports international manufacturers and Indian importers across the entire risk spectrum
                - from Class A registration under GSR 777(E) to Class B, C, and D commercial import licensing and
                first-in-India novel medical device approvals.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                <img
                  src={imgWorldAccess}
                  alt="Global medical device manufacturers entering the Indian healthcare market under CDSCO rules"
                  loading="lazy"
                  decoding="async"
                  width={1672}
                  height={941}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Class Device Classification Table-Cards */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-navy/70 mb-4">
              CDSCO Risk-Based Medical Device Classification
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-md overflow-hidden">
              {deviceClasses.map((item) => (
                <div key={item.cls} className={`p-6 border-t-4 ${item.accent}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-extrabold text-navy">{item.cls}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">{item.risk}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 mb-2">Examples: {item.examples}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. IMPORT LICENSE APPLICATION FLOWCHARTS (Predicate vs New Devices) */}
      <section id="import-flowcharts" className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Import License Application Process
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
              Step-by-Step Regulatory Flowcharts for Medical Device Imports
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The regulatory pathway depends on whether your medical device has an already-approved predicate in India
              (existing category) or introduces novel technology / indications for the first time in India.
            </p>
          </div>

          {/* Flowchart 1: Decision-Branching Import Licence Pathway */}
          <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-navy">
                  Flowchart A: Predicate &amp; Class A Import Decision Pathway (GSR 777(E) vs. Form MD-14 / MD-15)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Routing by risk class under MDR 2017 from First Schedule classification through SUGAM clearance
                </p>
              </div>
              <span className="rounded-[2px] bg-navy px-3 py-1 text-[11px] font-bold text-[#dca85b]">
                Standard Import Route
              </span>
            </div>

            <svg
              viewBox="0 0 1160 310"
              role="img"
              aria-label="Branching flowchart for Indian Medical Device Import License from Classification through Class A GSR 777(E) Registration or Authorized Agent, Technical Dossier, Form MD-14 Filing, and Form MD-15 Grant"
              className="w-full h-auto bg-white rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="md-imp-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
                <marker id="md-imp-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0f766e" />
                </marker>
              </defs>

              {/* Step 1: Classification */}
              <rect x="18" y="102" width="176" height="96" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="32" y="126" fill="#0b3a96" fontSize="11" fontWeight="800">STEP 01</text>
              <text x="32" y="146" fill="#0f2340" fontSize="12.5" fontWeight="800">Risk Classification</text>
              <text x="32" y="165" fill="#475569" fontSize="10.5">MDR First Schedule</text>
              <text x="32" y="181" fill="#64748b" fontSize="10">Check predicate in India</text>
              <line x1="194" y1="150" x2="222" y2="150" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#md-imp-blue)" />

              {/* Decision Diamond */}
              <polygon points="310,88 396,150 310,212 224,150" fill="#eff6ff" stroke="#0b3a96" strokeWidth="2" />
              <text x="310" y="139" fill="#0b274e" fontSize="11" fontWeight="800" textAnchor="middle">Class A</text>
              <text x="310" y="154" fill="#0b3a96" fontSize="10.5" fontWeight="800" textAnchor="middle">Non-Sterile &amp;</text>
              <text x="310" y="169" fill="#475569" fontSize="10" fontWeight="700" textAnchor="middle">Non-Measuring?</text>

              {/* Upper Fast-Track Branch: YES */}
              <path d="M 310 88 V 44 H 442" fill="none" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#md-imp-teal)" />
              <rect x="330" y="34" width="38" height="18" rx="2" fill="#ccfbf1" stroke="#14b8a6" />
              <text x="349" y="47" fill="#115e59" fontSize="10" fontWeight="800" textAnchor="middle">YES</text>

              <rect x="444" y="14" width="330" height="68" rx="4" fill="#f0fdfa" stroke="#14b8a6" strokeWidth="1.5" />
              <text x="460" y="36" fill="#0f766e" fontSize="11" fontWeight="800">FAST-TRACK PORTAL NOTIFICATION</text>
              <text x="460" y="54" fill="#0f2340" fontSize="12" fontWeight="800">Class A Registration under GSR 777(E)</text>
              <text x="460" y="70" fill="#475569" fontSize="10">Self-declaration + ISO 13485 + importer details</text>

              <line x1="774" y1="48" x2="914" y2="48" stroke="#0f766e" strokeWidth="1.8" markerEnd="url(#md-imp-teal)" />
              <rect x="916" y="14" width="222" height="68" rx="4" fill="#0f766e" stroke="#99f6e4" strokeWidth="1.5" />
              <text x="932" y="38" fill="#ccfbf1" fontSize="10.5" fontWeight="800">IMMEDIATE CLEARANCE</text>
              <text x="932" y="56" fill="#ffffff" fontSize="12" fontWeight="800">Class A File Number Issued</text>
              <text x="932" y="71" fill="#e2e8f0" fontSize="10">Legal import &amp; distribution</text>

              {/* Lower Standard Licensing Branch: NO */}
              <path d="M 310 212 V 252 H 396 V 196 H 418" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#md-imp-blue)" />
              <rect x="318" y="242" width="34" height="18" rx="2" fill="#dbeafe" stroke="#93c5fd" />
              <text x="335" y="255" fill="#0b3a96" fontSize="10" fontWeight="800" textAnchor="middle">NO</text>

              {/* Step 2 (Standard) */}
              <rect x="420" y="142" width="160" height="114" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="434" y="166" fill="#0b3a96" fontSize="11" fontWeight="800">STEP 02</text>
              <text x="434" y="186" fill="#0f2340" fontSize="12" fontWeight="800">Appoint Indian AIR</text>
              <text x="434" y="205" fill="#475569" fontSize="10.5">Apostilled PoA</text>
              <text x="434" y="221" fill="#64748b" fontSize="10">Undertaking Form 9</text>
              <text x="434" y="237" fill="#64748b" fontSize="10">MD-42 / Wholesale setup</text>
              <line x1="580" y1="199" x2="604" y2="199" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#md-imp-blue)" />

              {/* Step 3 (Standard) */}
              <rect x="606" y="142" width="168" height="114" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="620" y="166" fill="#0b3a96" fontSize="11" fontWeight="800">STEP 03</text>
              <text x="620" y="186" fill="#0f2340" fontSize="12" fontWeight="800">Dossier Assembly</text>
              <text x="620" y="205" fill="#475569" fontSize="10.5">Plant &amp; Device Master Files</text>
              <text x="620" y="221" fill="#64748b" fontSize="10">ISO 13485 &amp; Free Sale</text>
              <text x="620" y="237" fill="#64748b" fontSize="10">IFU, Clinical &amp; Risk File</text>
              <line x1="774" y1="199" x2="798" y2="199" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#md-imp-blue)" />

              {/* Step 4 (Standard) */}
              <rect x="800" y="142" width="150" height="114" rx="4" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.5" />
              <text x="814" y="166" fill="#0b3a96" fontSize="11" fontWeight="800">STEP 04</text>
              <text x="814" y="186" fill="#0f2340" fontSize="12" fontWeight="800">SUGAM MD-14</text>
              <text x="814" y="205" fill="#475569" fontSize="10.5">Pay Schedule II fees</text>
              <text x="814" y="221" fill="#64748b" fontSize="10">Technical scrutiny</text>
              <text x="814" y="237" fill="#64748b" fontSize="10">Query closure cycle</text>
              <line x1="950" y1="199" x2="972" y2="199" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#md-imp-blue)" />

              {/* Step 5 (Final Grant) */}
              <rect x="974" y="138" width="166" height="122" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2.5" />
              <text x="988" y="164" fill="#dca85b" fontSize="11" fontWeight="800">STEP 05 - GRANT</text>
              <text x="988" y="186" fill="#ffffff" fontSize="13" fontWeight="800">Form MD-15</text>
              <text x="988" y="206" fill="#bfdbfe" fontSize="10.5" fontWeight="600">Import Licence</text>
              <text x="988" y="223" fill="#cbd5e1" fontSize="10">Perpetual validity</text>
              <text x="988" y="239" fill="#cbd5e1" fontSize="10">(5-yr retention fee)</text>

              <text x="580" y="294" fill="#64748b" fontSize="10.5" fontWeight="600" textAnchor="middle">
                Lower branch applies to Class A (Sterile / Measuring) and all Class B, Class C, and Class D predicate devices
              </text>
            </svg>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/services/india/class-a-import-registration-as-per-gsr-777e"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Class A G.S.R. 777(E): Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services/india/authorized-agent-in-india"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Authorized Agent in India: Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Import Licence MD-14/15: Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Flowchart 2: New Medical Device 3-Layer + Commercial Converging Pathway */}
          <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-navy">
                  Flowchart B: New Medical Device (&quot;First Time in India&quot;) 3-Layer + MD-15 Commercialization Flow
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Applicable across Class A to D devices without an approved Indian predicate (including SEC clinical review)
                </p>
              </div>
              <span className="rounded-[2px] bg-[#0b3a96] px-3 py-1 text-[11px] font-bold text-white">
                3-Layer CLA Route
              </span>
            </div>

            <svg
              viewBox="0 0 1160 225"
              role="img"
              aria-label="Three-layer approval flowchart for new medical devices entering India without predicate leading to Form MD-15 commercial import licence"
              className="w-full h-auto bg-white rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="md-new-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>

              {[
                {
                  x: 18,
                  step: "LAYER 01 - CLINICAL EVIDENCE",
                  title: "Clinical Investigation Permit",
                  forms: "Apply MD-22 -> Grant Form MD-23",
                  sub: "SEC / CDSCO clinical plan review",
                },
                {
                  x: 304,
                  step: "LAYER 02 - SAMPLE TESTING",
                  title: "Import Test Licence",
                  forms: "Apply MD-16 -> Grant Form MD-17",
                  sub: "Evaluation & lab analysis batches",
                },
                {
                  x: 590,
                  step: "LAYER 03 - NOVEL CLEARANCE",
                  title: "New Device Import Approval",
                  forms: "Apply MD-26 -> Grant Form MD-27",
                  sub: "First-in-India CLA authorization",
                },
                {
                  x: 876,
                  step: "FINAL STAGE - COMMERCIAL",
                  title: "Commercial Import Licence",
                  forms: "Apply MD-14 -> Grant Form MD-15",
                  sub: "Full customs & market launch",
                  final: true,
                },
              ].map((layer, idx) => (
                <g key={layer.step}>
                  <rect
                    x={layer.x}
                    y="22"
                    width="260"
                    height="136"
                    rx="4"
                    fill={layer.final ? "#0b274e" : "#f8fafc"}
                    stroke={layer.final ? "#dca85b" : "#93c5fd"}
                    strokeWidth={layer.final ? "2.5" : "1.5"}
                  />
                  <text
                    x={layer.x + 130}
                    y="50"
                    textAnchor="middle"
                    fill={layer.final ? "#dca85b" : "#0b3a96"}
                    fontSize="10.5"
                    fontWeight="800"
                  >
                    {layer.step}
                  </text>
                  <text
                    x={layer.x + 130}
                    y="78"
                    textAnchor="middle"
                    fill={layer.final ? "#ffffff" : "#0f2340"}
                    fontSize="13"
                    fontWeight="800"
                  >
                    {layer.title}
                  </text>
                  <text
                    x={layer.x + 130}
                    y="106"
                    textAnchor="middle"
                    fill={layer.final ? "#bfdbfe" : "#334155"}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {layer.forms}
                  </text>
                  <text
                    x={layer.x + 130}
                    y="132"
                    textAnchor="middle"
                    fill={layer.final ? "#cbd5e1" : "#64748b"}
                    fontSize="10"
                  >
                    {layer.sub}
                  </text>
                  {idx < 3 && (
                    <line
                      x1={layer.x + 260}
                      y1="90"
                      x2={layer.x + 284}
                      y2="90"
                      stroke="#0b3a96"
                      strokeWidth="2"
                      markerEnd="url(#md-new-arrow)"
                    />
                  )}
                </g>
              ))}

              <rect x="18" y="176" width="1118" height="32" rx="3" fill="#eff6ff" stroke="#bfdbfe" />
              <text x="577" y="196" fill="#0b274e" fontSize="10.5" fontWeight="700" textAnchor="middle">
                Note: Once Form MD-27 establishes predicate status in India, subsequent eligible applicants can route directly via Form MD-14 &rarr; MD-15.
              </text>
            </svg>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/services/india/clinical-investigation-license-india-forms-md-22-md-23"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Clinical Investigation MD-22/23: Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services/india/test-license-for-ivd-devices-forms-md-16-md-17"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Import Test Licence MD-16/17: Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>New Medical Device MD-26/27: Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATUTORY FORMS MATRIX + REGULATORY CLASSIFICATION */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Statutory Forms Matrix
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Regulatory Framework as per Classification of Products
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every import application is filed on CDSCO SUGAM through an Authorized Indian Agent using the applicable
              MDR 2017 statutory form pair below:
            </p>
          </div>

          {/* Diagram C: Technical Dossier & SUGAM Dependency Architecture */}
          <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  Diagram C - Technical Dossier Architecture
                </p>
                <h3 className="text-lg font-extrabold text-navy">
                  MDR 2017 Import Dossier Inputs &amp; Post-Approval Lifecycle Governance
                </h3>
              </div>
              <span className="rounded-[2px] bg-slate-100 px-3 py-1 text-[11px] font-bold text-navy">
                Fourth Schedule Alignment
              </span>
            </div>

            <svg
              viewBox="0 0 1160 264"
              role="img"
              aria-label="Technical dossier dependency diagram showing Overseas OEM Documents, Indian Authorized Agent Credentials, CDSCO SUGAM Portal Review, and Customs ICEGATE Release"
              className="w-full h-auto"
            >
              <defs>
                <marker id="md-doc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>

              {/* Left Column: Foreign Manufacturer Inputs */}
              <rect x="18" y="20" width="308" height="98" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="34" y="44" fill="#0b3a96" fontSize="11" fontWeight="800">OVERSEAS OEM DOCUMENTS</text>
              <text x="34" y="64" fill="#0f2340" fontSize="11" fontWeight="700">PMF, DMF &amp; Quality Certificates</text>
              <text x="34" y="83" fill="#475569" fontSize="10">ISO 13485, Free Sale Certificate (FSC)</text>
              <text x="34" y="100" fill="#64748b" fontSize="10">Clinical evidence, IFU, labels &amp; risk file</text>

              <rect x="18" y="140" width="308" height="98" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="34" y="164" fill="#0b3a96" fontSize="11" fontWeight="800">INDIAN AUTHORIZED AGENT (AIR)</text>
              <text x="34" y="184" fill="#0f2340" fontSize="11" fontWeight="700">PoA, Form 9 &amp; Local Standing</text>
              <text x="34" y="203" fill="#475569" fontSize="10">Apostilled Power of Attorney</text>
              <text x="34" y="220" fill="#64748b" fontSize="10">Wholesale Licence / MD-42 &amp; SUGAM ID</text>

              {/* Converge to SUGAM Review */}
              <path d="M 326 69 H 366 V 114 H 398" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#md-doc-arrow)" />
              <path d="M 326 189 H 366 V 140 H 398" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#md-doc-arrow)" />

              {/* Center Review */}
              <rect x="400" y="54" width="320" height="148" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
              <text x="560" y="84" fill="#0b3a96" fontSize="11" fontWeight="800" textAnchor="middle">
                CDSCO SUGAM SCRUTINY
              </text>
              <text x="560" y="108" fill="#0f2340" fontSize="12.5" fontWeight="800" textAnchor="middle">
                Central Licensing Authority Review
              </text>
              <text x="560" y="132" fill="#334155" fontSize="10.5" textAnchor="middle">
                Fee verification (per site + per device)
              </text>
              <text x="560" y="152" fill="#334155" fontSize="10.5" textAnchor="middle">
                Technical deficiency query resolution
              </text>
              <text x="560" y="172" fill="#475569" fontSize="10" fontWeight="600" textAnchor="middle">
                Independent distributor access control
              </text>

              <line x1="720" y1="127" x2="770" y2="127" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#md-doc-arrow)" />

              {/* Right Outcomes */}
              <rect x="772" y="34" width="368" height="86" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
              <text x="790" y="60" fill="#dca85b" fontSize="11" fontWeight="800">CUSTOMS &amp; COMMERCIAL RELEASE</text>
              <text x="790" y="80" fill="#ffffff" fontSize="11.5" fontWeight="800">Form MD-15 Endorsed on ICEGATE / Port</text>
              <text x="790" y="100" fill="#cbd5e1" fontSize="10">Clear shipments across Indian ports</text>

              <rect x="772" y="138" width="368" height="86" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="790" y="164" fill="#0b3a96" fontSize="11" fontWeight="800">POST-APPROVAL LIFECYCLE</text>
              <text x="790" y="184" fill="#0f2340" fontSize="11.5" fontWeight="800">Post-Approval Changes &amp; Retention</text>
              <text x="790" y="204" fill="#475569" fontSize="10">Shelf-life, site updates &amp; vigilance</text>
              <path d="M 720 150 H 746 V 181 H 770" fill="none" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#md-doc-arrow)" />
            </svg>
          </div>

          <div className="overflow-x-auto border border-slate-200 bg-white rounded-md">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Device Category</th>
                  <th className="px-5 py-3.5">Applicable Scope</th>
                  <th className="px-5 py-3.5">Statutory Forms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {importerCategories.map((row) => (
                  <tr key={row.name} className="hover:bg-surface/70">
                    <td className="px-5 py-4 font-extrabold text-navy">{row.name}</td>
                    <td className="px-5 py-4 text-slate-600 leading-relaxed">{row.summary}</td>
                    <td className="px-5 py-4 font-bold text-[#0b3a96] whitespace-nowrap">{row.forms}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE NKB REGOVANTA + RELATED IMPORTER SERVICES */}
      <section className="py-14 sm:py-20 bg-navy-deep text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
              Why Choose NKB Regovanta
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Partner With Dedicated CDSCO Import Specialists
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Practical execution designed to reduce dossier deficiencies, protect commercial distribution rights, and
              keep product registrations audit-ready.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/15 py-8">
            {whyChoosePoints.map((pt) => (
              <div key={pt.title} className="border-l-2 border-[#dca85b] pl-4 space-y-2">
                <div className="flex items-center gap-2 text-[#dca85b]">
                  <pt.icon className="h-5 w-5" />
                  <h3 className="text-sm font-bold text-white">{pt.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <h3 className="text-lg font-bold text-white">Related Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedModules.map((mod) => (
                <div
                  key={mod.title}
                  className="flex flex-col justify-between rounded-sm border border-white/15 bg-white/5 p-5 hover:border-[#dca85b]/70 transition"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-semibold text-white/65">{mod.role}</span>
                      <span className="rounded-[2px] border border-[#dca85b]/40 bg-[#dca85b]/10 px-2 py-0.5 text-[10px] font-bold text-[#dca85b]">
                        {mod.category}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#dca85b]">
                      <Link to={mod.to as "/"} className="hover:underline">
                        {mod.title}
                      </Link>
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed">{mod.desc}</p>
                  </div>
                  <div className="mt-4 pt-2 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-4 py-2 text-xs font-bold text-navy-deep transition"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={mod.to as "/"}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white hover:text-navy px-4 py-2 text-xs font-bold text-white transition"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED PARTNER TESTIMONIALS + STATS */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">NKB Regovanta Track Record</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
                With You Through Every Regulatory Milestone
              </h2>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-[#c29b57]/30 bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-4 sm:p-5 text-white shadow-lg">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">2018</div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">Experience Since</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">350+</div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">Projects Delivered</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">21+</div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">Global Clients</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">15+</div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">Countries Served</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                company: "Kusum Healthcare Pvt Ltd",
                rep: "N. Chandra Shekhar, Executive Vice President",
                logo: logoKusum,
                quote:
                  "What stands out about NKB Regovanta is their structured and solution-oriented approach to regulatory challenges. They bring clarity to complex requirements and work with high ownership throughout the engagement.",
              },
              {
                company: "TCS (Life Sciences & Digital Health)",
                rep: "Prashant Singh, Lead Consultant",
                logo: logoTcs,
                quote:
                  "NKB Regovanta has a strong understanding of regulatory requirements applicable to medical devices and IVD products. We appreciated their practical approach and clear process coordination.",
              },
            ].map((t) => (
              <div key={t.company} className="rounded-md border border-slate-200 bg-white p-6 space-y-4">
                <Quote className="h-5 w-5 text-slate-300" />
                <blockquote className="text-sm text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                  <img src={t.logo} alt={t.company} className="h-8 w-16 object-contain border border-slate-100 p-1 rounded-sm" />
                  <div className="text-xs font-bold text-navy">{t.rep}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Common Questions on Medical Device Imports in India
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Key regulatory details covering multiple importers, Schedule II site fees, new devices, and Authorized
                Agent independence.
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
              <strong>Regulatory Notice:</strong> Licence classifications, forms, and government fees are subject to the
              Medical Devices Rules, 2017 and prevailing CDSCO gazette notifications.
            </span>
          </div>
        </div>
      </section>

      <RegulatoryBenchmarkRibbon />
    </div>
  );
}
