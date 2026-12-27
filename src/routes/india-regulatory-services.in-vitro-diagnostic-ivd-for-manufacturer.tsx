import { useState } from "react";
import { FormConsent } from "@/components/site/FormConsent";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { RegulatoryBenchmarkRibbon } from "@/components/site/ServicePageExtras";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ShieldCheck,
  FileText,
  Send,
  Loader2,
  ArrowRight,
  ChevronDown,
  AlertCircle,
  ClipboardCheck,
  Award,
} from "lucide-react";

const PAGE_URL = "https://www.nkbregovanta.com/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer";
const PAGE_DESC =
  "In-Vitro Diagnostics (IVD) manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), MD-24/25 CPE, MD-12/13, and SUGAM.";

const ivdClasses = [
  {
    cls: "Class A",
    risk: "Low Risk",
    accent: "border-emerald-600 text-emerald-700",
    examples: "Reagents, solutions for laboratory testing, specimen receptacles, general instruments",
    authority: "State Licensing Authority (Form MD-3 / MD-5)",
  },
  {
    cls: "Class B",
    risk: "Low-Moderate Risk",
    accent: "border-[#0b3a96] text-[#0b3a96]",
    examples: "Pregnancy test kits, blood glucose test strips, urine analysis strips, cholesterol/fertility assays",
    authority: "State Licensing Authority (Form MD-3 / MD-5 + Audit)",
  },
  {
    cls: "Class C",
    risk: "Moderate-High Risk",
    accent: "border-amber-600 text-amber-700",
    examples: "HIV, hepatitis, and cancer diagnostic kits detecting infectious or disabling conditions",
    authority: "Central Licensing Authority / CDSCO (Form MD-7 / MD-9)",
  },
  {
    cls: "Class D",
    risk: "High Risk",
    accent: "border-red-600 text-red-700",
    examples: "Genetic testing kits, companion diagnostics, life-threatening communicable disease assays",
    authority: "Central Licensing Authority / CDSCO (Form MD-7 / MD-9)",
  },
] as const;

const existingIvdForms = [
  { applicant: "Importer", risk: "A, B, C, D", type: "Importer Licence", apply: "MD-14", grant: "MD-15" },
  { applicant: "Manufacturer", risk: "A, B", type: "Manufacturing Licence", apply: "MD-3", grant: "MD-5" },
  { applicant: "Manufacturer", risk: "A, B", type: "Loan Licence", apply: "MD-4", grant: "MD-6" },
  { applicant: "Manufacturer", risk: "C, D", type: "Manufacturing Licence", apply: "MD-7", grant: "MD-9" },
  { applicant: "Manufacturer", risk: "C, D", type: "Loan Licence", apply: "MD-8", grant: "MD-10" },
] as const;

const newIvdForms = [
  { applicant: "Importer", risk: "A, B, C & D", type: "Clinical Performance Evaluation", apply: "MD-24", grant: "MD-25" },
  { applicant: "Importer", risk: "A, B, C & D", type: "Import Licence", apply: "MD-26", grant: "MD-27" },
  { applicant: "Importer", risk: "A, B, C & D", type: "Test Licence", apply: "MD-16", grant: "MD-17" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Clinical Investigation / Eval", apply: "MD-22 / MD-24", grant: "MD-23 / MD-25" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Manufacturing Licence", apply: "MD-26", grant: "MD-27" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Test Licence", apply: "MD-16 / MD-12", grant: "MD-17 / MD-13" },
] as const;

const whyAssistPillars = [
  {
    title: "Dedicated IVD Regulatory Focus",
    desc: "Structured execution for Indian IVD makers across Class A to Class D manufacturing, loan licensing, and Clinical Performance Evaluation.",
    icon: Award,
  },
  {
    title: "Ethics, Integrity & Accuracy",
    desc: "Zero-defect technical filings built around MDR 2017 Fifth Schedule compliance and transparent regulatory timelines.",
    icon: ShieldCheck,
  },
  {
    title: "Experienced Specialist Teams",
    desc: "Regulatory affairs specialists coordinating Plant Master Files (40+ elements), Device Master Files, and performance reports.",
    icon: ClipboardCheck,
  },
  {
    title: "Current Regulatory Intelligence",
    desc: "Continuous tracking of CDSCO notifications, SUGAM workflows, and State Licensing Authority inspection practices.",
    icon: ShieldCheck,
  },
] as const;

const ivdMfgServices = [
  {
    id: "ivd-ab-mfg",
    title: "Permission to Manufacture Class A & B In-Vitro Diagnostics (Form MD-3 / MD-5)",
    shortLabel: "Class A & B IVD Mfg (MD-5)",
    authority: "State Licensing Authority (State FDA)",
    overview:
      "Domestic manufacturers of Class A and Class B diagnostic kits file Form MD-3 through the online SUGAM portal to secure commercial manufacturing permission in Form MD-5 from their State Licensing Authority.",
    requirement:
      "Under the Medical Devices Rules, 2017, any company producing Class A or Class B IVDs for sale or distribution submits Form MD-3 to the State Licensing Authority (SLA) via the Ministry of Health and Family Welfare online portal.",
    steps: [
      "Cover letter and firm constitution details alongside site ownership or tenancy agreement.",
      "Duly notarized Quality Management System certificate copies for the manufacturing premises.",
      "Plant Master File (PMF), Device Master File (DMF), and Performance Evaluation Report for IVDs.",
      "Valid Test Licence obtained for analytical testing and quality control batch generation.",
      "Signed Fifth Schedule undertaking followed by SLA review and Notified Body audit (for Class B) before Form MD-5 grant.",
    ],
    to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5",
  },
  {
    id: "ivd-ab-loan",
    title: "Loan License to Manufacture Class A & B In-Vitro Diagnostics (Form MD-4 / MD-6)",
    shortLabel: "Class A & B Loan (MD-6)",
    authority: "State Licensing Authority (State FDA)",
    overview:
      "To manufacture Class A or Class B diagnostic kits using another licensee's approved manufacturing site, companies obtain a State Licensing Authority Loan Licence via Form MD-4 and Form MD-6 (typically taking 2 to 3 months).",
    requirement:
      "An eligible applicant intending to utilize an existing licensed domestic site applies to the concerned State Licensing Authority in Form MD-4 on the online portal for grant in Form MD-6.",
    steps: [
      "Prepare Form MD-4 aligned with the host manufacturing facility's valid MDR licence.",
      "Upload required technical, QMS, and site consent documents on the SUGAM online portal.",
      "Remit applicable government fees and track SLA evaluation until Form MD-6 issuance.",
    ],
    to: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6",
  },
  {
    id: "ivd-iso",
    title: "In-Vitro Diagnostics ISO 13485 Certification Assistance",
    shortLabel: "IVD ISO 13485 QMS",
    authority: "Accredited Notified Body",
    overview:
      "ISO 13485 provides the dedicated Quality Management System framework safeguarding design, testing, manufacturing, storage, and distribution across IVD manufacturers, suppliers, and distributors.",
    requirement:
      "Organizations establish and operate an ISO 13485 Quality Management System and complete an audit by an Accredited Notified Body (typical timeline 6 to 9 months).",
    steps: [
      "Step 1: Define the organizational scope and product coverage of the ISO 13485 certificate.",
      "Step 2: Select an Accredited Notified Body matching target markets.",
      "Step 3: Establish documented QMS policies, SOPs, and traceability controls.",
      "Step 4: Operate manufacturing and quality workflows in line with the implemented QMS.",
      "Step 5: Complete internal pre-assessment audit and gap closure.",
      "Step 6: Pass the external Accredited Notified Body audit (2 to 10 days based on organization size).",
    ],
    to: "/services/india/iso-13485-certification-assistance",
  },
  {
    id: "ivd-cpe",
    title: "Permission to Conduct Clinical Performance Evaluation (Form MD-24 / MD-25)",
    shortLabel: "Clinical Evaluation (MD-24/25)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "Domestic manufacturers and importers planning Clinical Performance Evaluation of a new in-vitro diagnostic kit obtain prior Central Licensing Authority permission in Form MD-25 via Form MD-24 (typically 1 to 2 months).",
    requirement:
      "Under MDR 2017, applicants must apply to CDSCO on the online portal in Form MD-24 to receive official Form MD-25 authorization before initiating specimen evaluations on new IVDs.",
    steps: [
      "Draft Form MD-24 addressed to the Central Licensing Authority (CDSCO).",
      "Prepare clinical performance protocol, specimen justification, and analytical validation documentation.",
      "Submit Form MD-24 along with required documents and prescribed government fees on SUGAM.",
      "Track CDSCO review through to grant of permission in Form MD-25.",
    ],
    to: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25",
  },
  {
    id: "ivd-cd-mfg",
    title: "Permission to Manufacture Class C & D In-Vitro Diagnostics (Form MD-7 / MD-9)",
    shortLabel: "Class C & D IVD Mfg (MD-9)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "CDSCO serves as the Central Licensing Authority overseeing the manufacture of higher-risk Class C and Class D diagnostic kits under MDR 2017 via application Form MD-7 and licence Form MD-9.",
    requirement:
      "Any domestic manufacturer producing Class C or Class D IVD kits for sale or distribution must submit an online Form MD-7 application on CDSCO SUGAM backed by complete technical and quality files.",
    steps: [
      "Submit Form MD-7 to the Central Licensing Authority (CDSCO) on the SUGAM portal with required documents and fees.",
      "Attach Plant Master File, Device Master File, Fifth Schedule QMS, and site records.",
      "Coordinate Test Licence (Form MD-12 / MD-13) and clinical performance evaluation reports.",
      "Complete CDSCO technical evaluation and site inspection for Form MD-9 grant.",
    ],
    to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9",
  },
  {
    id: "ivd-cd-loan",
    title: "Loan License to Manufacture Class C & D In-Vitro Diagnostics (Form MD-8 / MD-10)",
    shortLabel: "Class C & D Loan (MD-10)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "To manufacture Class C and Class D notified IVDs at a third-party licensed site, companies submit Form MD-8 to obtain a Loan Manufacturing Licence in Form MD-10 from CDSCO (typical processing 4 to 5 months).",
    requirement:
      "Applications for Class C and Class D loan manufacturing licences are filed online with the Central Licensing Authority (CDSCO) under MDR 2017 checklist provisions.",
    steps: [
      "Step 1: Complete SUGAM portal registration for the loan manufacturing entity.",
      "Step 2: Draft Form MD-8 referencing the host facility's approved licence.",
      "Step 3: Upload all technical, QMS, and agreement documents per the Form MD-8 checklist.",
      "Step 4: Process the mandatory statutory government fee.",
      "Step 5: Submit online on the Medical Device portal and track Form MD-10 issuance.",
    ],
    to: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10",
  },
  {
    id: "ivd-sugam",
    title: "SUGAM Registration - MD / IVD",
    shortLabel: "SUGAM Portal Registration",
    authority: "CDSCO Online Medical Device Portal",
    overview:
      "The Ministry of Health and Family Welfare's SUGAM portal provides end-to-end digital processing for IVD manufacturing licences, Free Sale Certificates (FSC), registration numbers, and query correspondence.",
    requirement:
      "All applicants must maintain active SUGAM corporate login credentials, verified corporate undertakings, and authorized signatory documentation to submit and track CDSCO applications.",
    steps: [
      "Step 1: Register an organizational login ID and credentials on the CDSCO SUGAM Medical Device portal.",
      "Step 2: Upload self-attested undertaking records containing legal entity name and official address.",
      "Step 3: Upload Authorized Person identity proof, Certificate of Incorporation, and manufacturing/wholesale licence records.",
    ],
    to: "/services/india/sugam-registration-for-medical-devices-and-ivd",
  },
  {
    id: "ivd-test",
    title: "Test License to Manufacture In-Vitro Diagnostics (Form MD-12 / MD-13)",
    shortLabel: "Test Licence Mfg (MD-12/13)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "Under MDR 2017, diagnostic kits in Class A, B, C, or D may be manufactured in limited quantities for clinical evaluation, testing, validation, examination, demonstration, or training under a Form MD-13 Test Licence (typically up to 30 days).",
    requirement:
      "A manufacturer applies to the Central Licensing Authority via Form MD-12 on SUGAM specifying purpose and batch quantity to obtain Test Licence Form MD-13 prior to commercial production.",
    steps: [
      "Verify active SUGAM portal organizational registration before initiating the application.",
      "File Form MD-12 specifying exact R&D, testing, validation, or training batch quantities.",
      "Follow CDSCO quality and technical documentation standards throughout evaluation testing.",
    ],
    to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13",
  },
] as const;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "In-Vitro Diagnostics (IVD) Manufacturing Services India",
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
        { "@type": "ListItem", position: 3, name: "IVD for Manufacturer", item: PAGE_URL },
      ],
    },
  ],
};

export const Route = createFileRoute("/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer")({
  head: () => ({
    meta: [
      { title: "In-Vitro Diagnostics (IVD) Manufacturing Services India | NKB Regovanta" },
      {
        name: "description",
        content:
          "In-Vitro Diagnostics (IVD) manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), MD-24/25 CPE, MD-12/13, and SUGAM.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "In-Vitro Diagnostics (IVD) Manufacturing Services India | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "In-Vitro Diagnostics (IVD) manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), MD-24/25 CPE, MD-12/13, and SUGAM.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "In-Vitro Diagnostics (IVD) Manufacturing Services India | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "In-Vitro Diagnostics (IVD) manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), MD-24/25 CPE, MD-12/13, and SUGAM.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: IVDForManufacturerPage,
});

function IVDForManufacturerPage() {
  const [activeServiceId, setActiveServiceId] = useState<string>(ivdMfgServices[0].id);
  const currentService = ivdMfgServices.find((s) => s.id === activeServiceId) ?? ivdMfgServices[0];

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    ivdClass: "Class B",
    licenceType: "Manufacturing Licence (MD-5 / MD-9)",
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
          subject: `IVD Manufacturer Inquiry - ${formState.name} (${formState.company})`,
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
      {/* 1. HERO + IVD MANUFACTURER DESK */}
      <section className="relative bg-navy-deep py-12 sm:py-16 lg:py-20 text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">CDSCO India</p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.1] tracking-tight text-white">
                In-Vitro Diagnostics Manufacturing Services in India
              </h1>

              <div className="h-0.5 w-16 bg-[#dca85b]" />

              <p className="text-sm sm:text-base font-semibold text-white/95 max-w-2xl">
                Backed by 350+ regulatory and quality projects delivered since 2018. We manage all regulatory and compliance mandates seamlessly.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-2xl">
                NKB Regovanta guides domestic In-Vitro Diagnostic (IVD) kit and reagent manufacturers through every
                CDSCO and State Licensing Authority obligation. From Plant Master Files and Device Master Files to
                Clinical Performance Evaluations and ISO 13485 compliance, we deliver accurate, audit-ready regulatory
                filings.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#ivd-mfg-tree"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-6 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>View IVD Mfg Flowchart</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#ivd-mfg-forms"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>Existing &amp; New IVD Forms</span>
                </a>
              </div>
            </div>

            {/* Right Quick Enquiry Box */}
            <div className="lg:col-span-5" id="enquiry-form">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  CDSCO IVD Manufacturing Desk
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-navy">
                  Consult Our IVD Manufacturing Team
                </h2>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Request support for Class A-D IVD manufacturing, loan licences, MD-12/13 test batches, or MD-24/25
                  performance evaluations.
                </p>

                {isSubmitted ? (
                  <div className="py-8 text-center space-y-3 border border-emerald-200 bg-emerald-50/50 rounded-md p-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-navy">IVD Manufacturing Inquiry Received</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Our senior IVD regulatory specialists will review your query and respond within 24 hours.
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
                        <label htmlFor="ivdm-name" className="block text-xs font-bold text-navy mb-1">
                          Full Name *
                        </label>
                        <input
                          id="ivdm-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ivdm-email" className="block text-xs font-bold text-navy mb-1">
                          Business Email *
                        </label>
                        <input
                          id="ivdm-email"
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
                        <label htmlFor="ivdm-company" className="block text-xs font-bold text-navy mb-1">
                          Company / Site Name *
                        </label>
                        <input
                          id="ivdm-company"
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Manufacturing entity"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="ivdm-cls" className="block text-xs font-bold text-navy mb-1">
                          IVD Risk Class
                        </label>
                        <select
                          id="ivdm-cls"
                          value={formState.ivdClass}
                          onChange={(e) => setFormState({ ...formState, ivdClass: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Class A">Class A (Reagents / Buffers)</option>
                          <option value="Class B">Class B (Rapid / Self-Test)</option>
                          <option value="Class C">Class C (Infectious / Oncology)</option>
                          <option value="Class D">Class D (Genetic / High-Risk)</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ivdm-type" className="block text-xs font-bold text-navy mb-1">
                          Licence Scope
                        </label>
                        <select
                          id="ivdm-type"
                          value={formState.licenceType}
                          onChange={(e) => setFormState({ ...formState, licenceType: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Manufacturing Licence (MD-5 / MD-9)">Own Unit (MD-5 / MD-9)</option>
                          <option value="Loan Licence (MD-6 / MD-10)">Loan Unit (MD-6 / MD-10)</option>
                          <option value="Clinical Performance Eval (MD-24/25)">Performance Eval (MD-24/25)</option>
                          <option value="Test Licence (MD-12/13)">Test Licence (MD-12/13)</option>
                          <option value="ISO 13485 QMS">ISO 13485 Certification</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="ivdm-phone" className="block text-xs font-bold text-navy mb-1">
                          Phone / WhatsApp *
                        </label>
                        <div className="flex h-9 items-stretch gap-2">
                          <CountryCodeSelect
                            name="countryCode"
                            value={formState.countryCode}
                            onChange={(val) => setFormState({ ...formState, countryCode: val })}
                          />
                          <input
                            id="ivdm-phone"
                            type="tel"
                            required
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="Phone number"
                            className="w-full rounded-sm border border-slate-300 px-3 text-xs focus:border-[#0b3a96] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ivdm-msg" className="block text-xs font-bold text-navy mb-1">
                        Kit &amp; Facility Scope *
                      </label>
                      <textarea
                        id="ivdm-msg"
                        required
                        rows={2}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Diagnostic assay type, state, PMF/DMF status..."
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                      />
                    </div>

                    <FormConsent id="privacy-consent-india-reg-ivd-manufacturer" />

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
                          <Send className="h-4 w-4" /> Submit IVD Manufacturing Inquiry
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

      {/* 2. CDSCO GOVERNANCE + 3-BRANCH IVD MANUFACTURING DECISION TREE */}
      <section id="ivd-mfg-tree" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Regulatory Framework Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                CDSCO - How It Governs IVD Manufacturing Regulatory Affairs
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                The Central Drugs Standard Control Organisation (CDSCO) governs the manufacture, import, and sale of
                in-vitro diagnostic devices in India. Its framework establishes binding requirements covering device
                registration, risk classification, clinical performance evaluation, labelling, adverse event reporting,
                and post-market surveillance.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manufacturers must satisfy each quality and safety safeguard to protect clinical reliability across
                India. NKB Regovanta manages the full IVD manufacturing compliance lifecycle from initial classification
                to licence issuance.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-md border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-navy">
                  Indian Manufacturer of In-Vitro Diagnostics: 3-Route Approval Tree
                </h3>
                <span className="rounded-[2px] bg-navy px-2.5 py-1 text-[10px] font-bold text-[#dca85b]">
                  MDR 2017 IVD Rules
                </span>
              </div>

              <svg
                viewBox="0 0 900 370"
                role="img"
                aria-label="Decision tree for Indian IVD Manufacturers covering Class A and B State Licensing Authority MD-3/5, Class C and D Central Licensing Authority MD-7/9, and New In-Vitro Diagnostics MD-24/25 and MD-26/27"
                className="w-full h-auto"
              >
                <defs>
                  <marker id="ivdm-tree-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                  </marker>
                </defs>

                <rect x="275" y="14" width="350" height="58" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="450" y="38" fill="#dca85b" fontSize="11" fontWeight="800" textAnchor="middle">
                  INDIAN MANUFACTURER OF IVD KITS
                </text>
                <text x="450" y="57" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                  Classification of In-Vitro Diagnostics
                </text>

                <line x1="450" y1="72" x2="450" y2="94" stroke="#0b3a96" strokeWidth="2" />
                <line x1="150" y1="94" x2="750" y2="94" stroke="#0b3a96" strokeWidth="2" />
                <line x1="150" y1="94" x2="150" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#ivdm-tree-arrow)" />
                <line x1="450" y1="94" x2="450" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#ivdm-tree-arrow)" />
                <line x1="750" y1="94" x2="750" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#ivdm-tree-arrow)" />

                {/* Branch 1: Class A & B */}
                <rect x="30" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="150" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">For Class A &amp; B</text>
                <text x="150" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">State Licensing Authority</text>
                <line x1="150" y1="176" x2="150" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="30" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="150" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">Application Filing</text>
                <text x="150" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-3 (Own) / MD-4 (Loan)</text>
                <line x1="150" y1="260" x2="150" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="30" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#93c5fd" strokeWidth="1.8" />
                <text x="150" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">Manufacturing Licence</text>
                <text x="150" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-5 / Form MD-6</text>

                {/* Branch 2: Class C & D */}
                <rect x="330" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="450" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">For Class C &amp; D</text>
                <text x="450" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">Central Licensing Authority</text>
                <line x1="450" y1="176" x2="450" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="330" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="450" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">Application Filing</text>
                <text x="450" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-7 (Own) / MD-8 (Loan)</text>
                <line x1="450" y1="260" x2="450" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="330" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="450" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">Manufacturing Licence</text>
                <text x="450" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-9 / Form MD-10</text>

                {/* Branch 3: New IVD */}
                <rect x="630" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="750" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">New In-Vitro Diagnostic</text>
                <text x="750" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">Central Licensing Authority</text>
                <line x1="750" y1="176" x2="750" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="630" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="750" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">CPE &amp; Novel Application</text>
                <text x="750" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-24 / MD-26 (MD-28)</text>
                <line x1="750" y1="260" x2="750" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#ivdm-tree-arrow)" />

                <rect x="630" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="750" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">New IVD Permission</text>
                <text x="750" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-25 / MD-27 (MD-29)</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT CLASS A, B, C & D IN-VITRO DIAGNOSTICS */}
      <section className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              MDR 2017 IVD Classification
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              About Class A, B, C, and D In-Vitro Diagnostics
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Under the Medical Devices Rules, 2017, all in-vitro diagnostic kits and reagents are organized into four
              risk classes governed by State and Central Licensing Authorities: Class A, Class B, Class C, and Class D.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-md overflow-hidden">
            {ivdClasses.map((item) => (
              <div key={item.cls} className={`p-6 border-t-4 ${item.accent} flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-extrabold text-navy">{item.cls}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">{item.risk}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.examples}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-700">
                  {item.authority}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-md border border-slate-200 bg-surface p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-navy">Class A and B In-Vitro Diagnostics</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Low-to-moderate risk diagnostic products used in disease testing and monitoring. Class A covers general
                  reagents, specimen receptacles, and laboratory instruments, while Class B covers low-moderate risk assays
                  such as pregnancy, blood glucose, cholesterol, and fertility tests.
                </p>
              </div>
              <Link
                to="/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5"
                className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-md border border-slate-200 bg-surface p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-navy">Class C and D In-Vitro Diagnostics</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Moderate-high risk (Class C) and high-risk (Class D) diagnostic kits detecting serious or infectious
                  conditions with significant clinical impact. Manufacturing and distributing Class C or Class D IVDs
                  requires CDSCO authorization applied in Form MD-7 and granted in Form MD-9.
                </p>
              </div>
              <Link
                to="/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9"
                className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-md border border-slate-200 bg-surface p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-navy">New In-Vitro Diagnostics</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Novel IVDs not yet marketed in India (or carrying substantial modifications) undergo CDSCO review across
                  technical documentation, Clinical Performance Evaluation, and labelling. Building the Plant Master File
                  (40+ documents across 12 parameters), DMF, SUGAM, and ISO 13485 files aligns with the post-October
                  2023 Class C &amp; D licensing transition.
                </p>
              </div>
              <Link
                to="/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25"
                className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATUTORY FORMS TABLES + HOW IT IS REGULATED */}
      <section id="ivd-mfg-forms" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              MDR 2017 Application Forms
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Statutory Forms for Existing &amp; New In-Vitro Diagnostics
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-slate-200 bg-white rounded-md overflow-hidden">
              <div className="bg-navy text-white px-5 py-3.5 text-sm font-extrabold">Existing Devices</div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-surface border-b border-slate-200 text-navy font-bold">
                    <tr>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Risk / Class</th>
                      <th className="px-4 py-3">Type of Licence</th>
                      <th className="px-4 py-3">Forms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {existingIvdForms.map((row) => (
                      <tr key={`${row.applicant}-${row.type}-${row.apply}`} className="hover:bg-surface/60">
                        <td className="px-4 py-3 font-extrabold text-navy">{row.applicant}</td>
                        <td className="px-4 py-3 text-slate-700">{row.risk}</td>
                        <td className="px-4 py-3 text-slate-700">{row.type}</td>
                        <td className="px-4 py-3 font-bold text-[#0b3a96]">
                          Application: {row.apply} | Licence: {row.grant}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border border-slate-200 bg-white rounded-md overflow-hidden">
              <div className="bg-[#0b3a96] text-white px-5 py-3.5 text-sm font-extrabold">New Devices</div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-surface border-b border-slate-200 text-navy font-bold">
                    <tr>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Risk / Class</th>
                      <th className="px-4 py-3">Type of Licence</th>
                      <th className="px-4 py-3">Forms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {newIvdForms.map((row) => (
                      <tr key={`${row.applicant}-${row.type}-${row.apply}`} className="hover:bg-surface/60">
                        <td className="px-4 py-3 font-extrabold text-navy">{row.applicant}</td>
                        <td className="px-4 py-3 text-slate-700">{row.risk}</td>
                        <td className="px-4 py-3 text-slate-700">{row.type}</td>
                        <td className="px-4 py-3 font-bold text-[#0b3a96]">
                          Application: {row.apply} | Grant: {row.grant}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 5. HOW IT IS REGULATED + CLASS A/B LICENSING TRANSITION */}
          <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-xl font-extrabold text-navy">How It Is Regulated?</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {[
                    "In-Vitro Diagnostics are categorized into four statutory risk tiers: Class A, Class B, Class C, and Class D.",
                    "To manufacture and sell diagnostic kits in India, domestic firms must secure a valid manufacturing licence from State FDA (Class A/B) or CDSCO (Class C/D).",
                    "Manufacturers must submit technical documentation, analytical/clinical performance data, and compliant product labelling.",
                    "Regulatory authorities and Notified Bodies conduct facility inspections to confirm adherence to MDR 2017 Fifth Schedule guidelines.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0b3a96] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 space-y-3 rounded-md border-l-4 border-[#0b3a96] bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                  <FileText className="h-4 w-4" />
                  <span>G.S.R. 102(E) Transition Milestones</span>
                </div>
                <h3 className="text-base font-extrabold text-navy">
                  Mandatory Manufacturing Licensing Across Class A, B, C &amp; D IVDs
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Following G.S.R. 102(E), non-notified Class A and Class B diagnostics transitioned to mandatory
                  manufacturing licensing from 1 October 2022, followed by Class C and Class D licensing from 1 October
                  2023. Early SUGAM preparation ensures uninterrupted Indian production and commercial supply.
                </p>
              </div>
            </div>

            <svg
              viewBox="0 0 1120 148"
              role="img"
              aria-label="IVD manufacturing governance flowchart from risk classification and technical dossier to CDSCO or State FDA inspection and licence grant"
              className="w-full h-auto bg-surface rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="ivd-how-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>
              {[
                { x: 18, s: "STEP 01", t1: "Risk Classification", t2: "MDR Class A, B, C or D" },
                { x: 298, s: "STEP 02", t1: "Technical & Perf. Files", t2: "PMF, DMF, Validation & Labels" },
                { x: 578, s: "STEP 03", t1: "Inspection & Review", t2: "SLA / CDSCO / Notified Body" },
                { x: 858, s: "STEP 04", t1: "Manufacturing Grant", t2: "Form MD-5/6 or MD-9/10", final: true },
              ].map((b, idx) => (
                <g key={b.s}>
                  <rect
                    x={b.x}
                    y="20"
                    width="244"
                    height="104"
                    rx="4"
                    fill={b.final ? "#0b274e" : "#ffffff"}
                    stroke={b.final ? "#dca85b" : "#cbd5e1"}
                    strokeWidth={b.final ? "2.2" : "1.5"}
                  />
                  <text x={b.x + 122} y="48" textAnchor="middle" fill={b.final ? "#dca85b" : "#0b3a96"} fontSize="11" fontWeight="800">
                    {b.s}
                  </text>
                  <text x={b.x + 122} y="76" textAnchor="middle" fill={b.final ? "#ffffff" : "#0f2340"} fontSize="13" fontWeight="800">
                    {b.t1}
                  </text>
                  <text x={b.x + 122} y="102" textAnchor="middle" fill={b.final ? "#cbd5e1" : "#475569"} fontSize="10.5" fontWeight="600">
                    {b.t2}
                  </text>
                  {idx < 3 && (
                    <line
                      x1={b.x + 244}
                      y1="72"
                      x2={b.x + 276}
                      y2="72"
                      stroke="#0b3a96"
                      strokeWidth="2"
                      markerEnd="url(#ivd-how-arrow)"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* 6. WHY NKB REGOVANTA CAN ASSIST */}
      <section className="py-14 sm:py-20 bg-navy-deep text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
              NKB Regovanta Can Assist In
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Partnering With Indian IVD Manufacturers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/15 py-8">
            {whyAssistPillars.map((pt) => (
              <div key={pt.title} className="border-l-2 border-[#dca85b] pl-4 space-y-2">
                <div className="flex items-center gap-2 text-[#dca85b]">
                  <pt.icon className="h-5 w-5" />
                  <h3 className="text-sm font-bold text-white">{pt.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DETAILED IVD MANUFACTURING SERVICE MODULES (8 Interactive Modules) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Complete IVD Manufacturing Service Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Related Services
            </h2>
            <p className="text-sm text-slate-600">
              Select any IVD manufacturing or evaluation pathway below to inspect statutory authority requirements and
              submission steps.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden bg-surface">
              {ivdMfgServices.map((svc) => {
                const active = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`flex items-center justify-between gap-2 px-4 py-3.5 text-left text-xs sm:text-sm font-bold transition ${
                      active ? "bg-navy text-white" : "text-navy hover:bg-white"
                    }`}
                  >
                    <span>{svc.shortLabel}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 ${active ? "text-[#dca85b] -rotate-90" : "text-slate-400"}`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-md border border-slate-200 bg-surface p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="text-lg sm:text-xl font-extrabold text-navy">{currentService.title}</h3>
                <span className="rounded-[2px] bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-bold text-[#0b3a96]">
                  {currentService.authority}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{currentService.overview}</p>

              <div className="rounded-sm border border-slate-200 bg-white p-5 space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">
                  Regulatory Body Requirement
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{currentService.requirement}</p>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-5 space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0b3a96]">How to Apply</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {currentService.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0b3a96] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-5 py-2.5 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={currentService.to as "/"}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 flex items-start gap-2.5 text-xs text-slate-500">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#0b3a96]" />
            <span>
              <strong>Regulatory Notice:</strong> IVD manufacturing rules, statutory forms, and Clinical Performance
              Evaluation conditions are governed by the Medical Devices Rules, 2017 and prevailing CDSCO guidance.
            </span>
          </div>
        </div>
      </section>

      <RegulatoryBenchmarkRibbon />
    </div>
  );
}
