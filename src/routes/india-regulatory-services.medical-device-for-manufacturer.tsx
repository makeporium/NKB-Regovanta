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

const PAGE_URL = "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-manufacturer";
const PAGE_DESC =
  "CDSCO medical device manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), test licences (MD-12/13), ISO 13485, and SUGAM filings.";

const governedDeviceExamples = [
  "Cardiac Stents",
  "Drug Eluting Stents",
  "Catheters",
  "Intra Ocular Lenses",
  "I.V. Cannulas",
  "Bone Cements",
  "Heart Valves",
  "Scalp Vein Sets",
  "Orthopaedic Implants",
  "Internal Prosthetic Replacements",
] as const;

const deviceClasses = [
  {
    cls: "Class A",
    risk: "Low Risk",
    accent: "border-emerald-600 text-emerald-700",
    examples: "Alcohol swabs, simple surgical dressings, basic non-invasive devices",
    authority: "State Licensing Authority (Form MD-3 / MD-5)",
  },
  {
    cls: "Class B",
    risk: "Low-Moderate Risk",
    accent: "border-[#0b3a96] text-[#0b3a96]",
    examples: "Thermometers, BP measuring devices, needles, suction cannulas, disinfectants",
    authority: "State Licensing Authority (Form MD-3 / MD-5 + Audit)",
  },
  {
    cls: "Class C",
    risk: "Moderate-High Risk",
    accent: "border-amber-600 text-amber-700",
    examples: "Orthopaedic implants, haemodialysis catheters, active therapeutic equipment",
    authority: "Central Licensing Authority / CDSCO (Form MD-7 / MD-9)",
  },
  {
    cls: "Class D",
    risk: "High Risk",
    accent: "border-red-600 text-red-700",
    examples: "Heart valves, angiographic guidewires, life-sustaining implants",
    authority: "Central Licensing Authority / CDSCO (Form MD-7 / MD-9)",
  },
] as const;

const existingDeviceForms = [
  { applicant: "Importer", risk: "A, B, C, D", type: "Importer Licence", apply: "MD-14", grant: "MD-15" },
  { applicant: "Manufacturer", risk: "A, B", type: "Manufacturing Licence", apply: "MD-3", grant: "MD-5" },
  { applicant: "Manufacturer", risk: "A, B", type: "Loan Licence", apply: "MD-4", grant: "MD-6" },
  { applicant: "Manufacturer", risk: "C, D", type: "Manufacturing Licence", apply: "MD-7", grant: "MD-9" },
  { applicant: "Manufacturer", risk: "C, D", type: "Loan Licence", apply: "MD-8", grant: "MD-10" },
] as const;

const newDeviceForms = [
  { applicant: "Importer", risk: "A, B, C & D", type: "Clinical Investigation Permission", apply: "MD-22", grant: "MD-23" },
  { applicant: "Importer", risk: "A, B, C & D", type: "Import Licence", apply: "MD-26", grant: "MD-27" },
  { applicant: "Importer", risk: "A, B, C & D", type: "Test Licence", apply: "MD-16", grant: "MD-17" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Clinical Investigation Permission", apply: "MD-22", grant: "MD-23" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Manufacturing Licence", apply: "MD-26", grant: "MD-27" },
  { applicant: "Manufacturer", risk: "A, B, C & D", type: "Test Licence", apply: "MD-16 / MD-12", grant: "MD-17 / MD-13" },
] as const;

const whyAssistPillars = [
  {
    title: "Structured Regulatory Experience",
    desc: "Dedicated support for domestic medical device manufacturers navigating CDSCO and State FDA technical expectations without avoidable delays.",
    icon: Award,
  },
  {
    title: "Ethics, Integrity & Transparency",
    desc: "Pragmatic, compliant filing preparation backed by realistic timelines and clear statutory documentation governance.",
    icon: ShieldCheck,
  },
  {
    title: "Specialist Technical Teams",
    desc: "Experienced regulatory and quality engineers handling Plant Master Files, Device Master Files, and Fifth Schedule audits.",
    icon: ClipboardCheck,
  },
  {
    title: "Current MDR 2017 Alignment",
    desc: "Up-to-date tracking of GSR notifications, SUGAM portal updates, and Central or State Licensing Authority procedures.",
    icon: ShieldCheck,
  },
] as const;

const manufacturingServices = [
  {
    id: "ab-mfg",
    title: "Permission to Manufacture Class A-B Medical Devices (Form MD-3 / MD-5)",
    shortLabel: "Class A-B Mfg (MD-3 / MD-5)",
    authority: "State Licensing Authority (State FDA)",
    overview:
      "Manufacturing medical devices in Class A and Class B requires preparing and submitting Form MD-3 on the CDSCO SUGAM portal, after which the State Licensing Authority issues Form MD-5 following technical and site review.",
    requirement:
      "Applicants seeking to manufacture, sell, or distribute Class A or Class B medical devices file online through the Ministry of Health and Family Welfare portal addressed to the State Licensing Authority of the facility's jurisdiction.",
    steps: [
      "Step 1: Compile core documents including cover letter, premises ownership/tenancy agreement, firm constitution details, test licence, and quality control records.",
      "Step 2: Prepare and submit Form MD-3 to the State Licensing Authority for sale or distribution manufacturing permission.",
      "Step 3: Track technical scrutiny of submitted forms, Plant Master File (PMF), Device Master File (DMF), and Fifth Schedule compliance.",
      "Step 4: Coordinate Notified Body site audit and inspection requirements for Class B medical devices.",
      "Step 5: Receive State Licensing Authority grant of manufacturing licence in Form MD-5.",
    ],
    to: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5",
  },
  {
    id: "ab-loan",
    title: "Permission for Loan License to Manufacture Class A-B Medical Devices (Form MD-4 / MD-6)",
    shortLabel: "Class A-B Loan (MD-4 / MD-6)",
    authority: "State Licensing Authority (State FDA)",
    overview:
      "For companies expanding production capacity or manufacturing Class A and Class B medical devices at an existing licensed facility, Form MD-4 and Form MD-6 enable compliant contract loan manufacturing without capital buildout delays.",
    requirement:
      "Any company applying for a loan licence to manufacture Class A or Class B devices (including eligible low-risk items) files an online application under MDR 2017 via Form MD-4 to obtain permission in Form MD-6 from the State Licensing Authority.",
    steps: [
      "Step 1: Complete CDSCO SUGAM organization registration for the loan applicant.",
      "Step 2: Draft Form MD-4 application aligned with the host manufacturing facility's valid licence.",
      "Step 3: Upload mandatory technical and quality checklist documents prescribed for Form MD-4.",
      "Step 4: Remit the applicable Second Schedule government fee.",
      "Step 5: Submit the application on the online medical device portal and track review to Form MD-6 grant.",
    ],
    to: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6",
  },
  {
    id: "iso-13485",
    title: "Medical Device ISO 13485 Certification Assistance",
    shortLabel: "ISO 13485 Certification",
    authority: "Accredited Notified / Certification Body",
    overview:
      "Across design, R&D, testing, manufacturing, storage, and distribution, ISO 13485 establishes the Quality Management System benchmark ensuring safety, consistency, and regulatory alignment for manufacturers, designers, suppliers, and distributors.",
    requirement:
      "Organizations must implement an ISO 13485 Quality Management System following a Plan-Do-Check-Act (PDCA) framework and undergo verification by an accredited certification or notified body, typically spanning 6 to 9 months end to end.",
    steps: [
      "Define organizational scope, quality objectives, and applicable device product families.",
      "Select an accredited notified/certification body matching market scope.",
      "Build ISO 13485 QMS procedures, risk files, and Fifth Schedule alignment.",
      "Operate the implemented QMS across design, production, and traceability workflows.",
      "Conduct internal audits and pre-assessment readiness closure.",
      "Complete external audit verification to obtain ISO 13485 certification.",
    ],
    to: "/services/india/iso-13485-certification-assistance",
  },
  {
    id: "clin-inv",
    title: "Conduct Clinical Investigation (Form MD-22 / MD-23)",
    shortLabel: "Clinical Investigation (MD-22/23)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "Clinical investigation collects structured safety and effectiveness evidence for investigational medical devices in human subjects, assessing performance and potential adverse risks prior to commercial clearance.",
    requirement:
      "Manufacturers and importers planning clinical investigations of investigational medical devices in India must obtain prior Central Licensing Authority permission via the online portal.",
    steps: [
      "Prepare the clinical investigation protocol, investigator brochure, and risk analysis package.",
      "Submit Form MD-22 addressed to the Central Licensing Authority (CDSCO) on the SUGAM portal with prescribed fees.",
      "Respond to Subject Expert Committee (SEC) or CDSCO clinical queries until Form MD-23 permission is issued.",
    ],
    to: "/services/india/clinical-investigation-license-india-forms-md-22-md-23",
  },
  {
    id: "new-md",
    title: "New Medical Device Permission (Form MD-26 / MD-27)",
    shortLabel: "New Device Permit (MD-26/27)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "To manufacture or import for sale a medical device that has no approved predicate device in India, the applicant must obtain dedicated Central Licensing Authority authorization in Form MD-27 by filing Form MD-26.",
    requirement:
      "Under MDR 2017, any novel medical device without an equivalent predicate in India requires Form MD-26 approval from CDSCO prior to commercial manufacturing or import licensing.",
    steps: [
      "Step 1: Confirm regulatory registration applicability under MDR 2017.",
      "Step 2: Establish device risk classification (Class A to Class D).",
      "Step 3: Compile technical, preclinical, and clinical documentation per the Form MD-26 checklist.",
      "Step 4: Appoint an Authorized Agent (for imported novel devices) or verify Indian site eligibility.",
      "Step 5: Generate and validate the draft Form MD-26 application on the portal.",
      "Step 6: Confirm final technical accuracy before submission and follow through with CDSCO until Form MD-27 grant.",
    ],
    to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27",
  },
  {
    id: "cd-mfg",
    title: "Permission to Manufacture Class C-D Medical Devices (Form MD-7 / MD-9)",
    shortLabel: "Class C-D Mfg (MD-7 / MD-9)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "CDSCO acts as the national Central Licensing Authority supervising higher-risk Class C and Class D medical device production in India, granting manufacturing licences in Form MD-9 upon evaluation of Form MD-7.",
    requirement:
      "A manufacturer intending to produce Class C or Class D medical devices for sale or distribution files an online application in Form MD-7 with CDSCO along with comprehensive facility, technical, and quality documentation.",
    steps: [
      "Step 1: File Form MD-7 on SUGAM addressed to the Central Licensing Authority (CDSCO).",
      "Step 2: Attach Cover Letter, Plant Master File (PMF), Device Master File (DMF), Fifth Schedule QMS, and constitutional/site ownership records.",
      "Step 3: Include valid Test Licence records used for quality control validation and signed Fifth Schedule compliance undertaking.",
      "Step 4: Undergo CDSCO technical scrutiny and site inspection by Medical Device Officers / Notified Body experts to obtain Form MD-9.",
    ],
    to: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9",
  },
  {
    id: "cd-loan",
    title: "Permission for Loan License to Manufacture Class C-D Medical Devices (Form MD-8 / MD-10)",
    shortLabel: "Class C-D Loan (MD-8 / MD-10)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "Manufacturers scaling production of Class C and Class D notified medical devices at another licensed site apply for a Loan Manufacturing Licence via Form MD-8 to secure permission in Form MD-10.",
    requirement:
      "Applications for Class C and Class D loan manufacturing licences are submitted online to the Central Licensing Authority (CDSCO), with typical government review spanning approximately 4 to 5 months.",
    steps: [
      "Step 1: Register the loan licensee entity on the CDSCO SUGAM portal.",
      "Step 2: Draft Form MD-8 in alignment with the host licensed manufacturing unit.",
      "Step 3: Upload all technical, QMS, and consent checklist records under Form MD-8.",
      "Step 4: Process applicable Second Schedule government fees.",
      "Step 5: Submit the filing on the online medical device portal and track approval in Form MD-10.",
    ],
    to: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10",
  },
  {
    id: "sugam",
    title: "SUGAM Registration - MD / IVD",
    shortLabel: "SUGAM Portal Registration",
    authority: "CDSCO Online Medical Device Portal",
    overview:
      "Established by the Ministry of Health and Family Welfare, the SUGAM portal serves as India's digital gateway for submitting medical device licences, Free Sale Certificates (FSC), registration numbers, and query tracking.",
    requirement:
      "Applicants apply electronically on SUGAM, upload verified corporate and regulatory credentials, track application review and deficiency queries, and download approved permissions issued by CDSCO.",
    steps: [
      "Step 1: Create organizational user login credentials on the official CDSCO Medical Device portal.",
      "Step 2: Upload self-attested corporate undertaking records showing company name and official address.",
      "Step 3: Upload Authorized Signatory ID proof, Certificate of Incorporation, and applicable manufacturing or wholesale licence records.",
    ],
    to: "/services/india/sugam-registration-for-medical-devices-and-ivd",
  },
  {
    id: "test-mfg",
    title: "Test License to Manufacture Medical Devices (Form MD-12 / MD-13)",
    shortLabel: "Test Licence Mfg (MD-12/13)",
    authority: "Central Licensing Authority (CDSCO)",
    overview:
      "Before obtaining full commercial manufacturing approval, manufacturers produce sample batches for software validation, physical testing, clinical investigation, demonstration, or training under a Form MD-13 Test Licence.",
    requirement:
      "Under MDR 2017, limited quantities of Class A, Class B, Class C, or Class D medical devices may be manufactured for research, testing, evaluation, demonstration, or training by filing Form MD-12 on SUGAM to receive Form MD-13.",
    steps: [
      "Step 1: Complete applicant registration on the CDSCO SUGAM portal.",
      "Step 2: Draft Form MD-12 stating exact testing, evaluation, or training quantities and purpose.",
      "Step 3: Upload mandatory Form MD-12 checklist documentation.",
      "Step 4: Remit prescribed statutory government fees.",
      "Step 5: Submit the application online to obtain Form MD-13 test manufacturing permission.",
    ],
    to: "/services/india/test-license-to-manufacture-medical-devices-ivd-forms-md-12-md-13",
  },
] as const;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Medical Device Regulatory Services for Manufacturers in India",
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
        { "@type": "ListItem", position: 3, name: "Medical Device for Manufacturer", item: PAGE_URL },
      ],
    },
  ],
};

export const Route = createFileRoute("/india-regulatory-services/medical-device-for-manufacturer")({
  head: () => ({
    meta: [
      { title: "Medical Device Regulatory Services for Manufacturers India | NKB Regovanta" },
      {
        name: "description",
        content:
          "CDSCO medical device manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), test licences (MD-12/13), ISO 13485, and SUGAM filings.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Medical Device Regulatory Services for Manufacturers India | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "CDSCO medical device manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), test licences (MD-12/13), ISO 13485, and SUGAM filings.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-manufacturer",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Medical Device Regulatory Services for Manufacturers India | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "CDSCO medical device manufacturing regulatory services in India: Class A-D licensing (MD-3/5, MD-7/9), loan licences (MD-4/6, MD-8/10), test licences (MD-12/13), ISO 13485, and SUGAM filings.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/india-regulatory-services/medical-device-for-manufacturer",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: MedicalDeviceForManufacturerPage,
});

function MedicalDeviceForManufacturerPage() {
  const [activeServiceId, setActiveServiceId] = useState<string>(manufacturingServices[0].id);
  const currentService = manufacturingServices.find((s) => s.id === activeServiceId) ?? manufacturingServices[0];

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    company: "",
    deviceClass: "Class B",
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
          subject: `Medical Device Manufacturer Inquiry - ${formState.name} (${formState.company})`,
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
      {/* 1. HERO + MANUFACTURER ENQUIRY DESK */}
      <section className="relative bg-navy-deep py-12 sm:py-16 lg:py-20 text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">CDSCO India</p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.1] tracking-tight text-white">
                Regulatory Services for Medical Device Manufacturers in India
              </h1>

              <div className="h-0.5 w-16 bg-[#dca85b]" />

              <p className="text-sm sm:text-base font-semibold text-white/95 max-w-2xl">
                End-to-End CDSCO &amp; State FDA Licensing Support for Indian Medical Device Manufacturers
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-2xl">
                When fulfilling statutory manufacturing mandates under the Medical Devices Rules, 2017, Indian device
                makers need disciplined regulatory execution. NKB Regovanta pairs ethics and deep regulatory command
                with zero-defect dossier preparation across Class A to Class D licences, loan licences, ISO 13485
                QMS, and Fifth Schedule audit readiness.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#manufacturing-tree"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-6 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>View Manufacturing Flowcharts</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#manufacturing-forms"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>Forms &amp; Process Guide</span>
                </a>
              </div>
            </div>

            {/* Right Quick Enquiry Box */}
            <div className="lg:col-span-5" id="enquiry-form">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  CDSCO Manufacturing Desk
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-navy">
                  Request Manufacturing Licence Guidance
                </h2>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Speak with our team for State FDA / CDSCO filing checklists, Plant Master File review, and timelines.
                </p>

                {isSubmitted ? (
                  <div className="py-8 text-center space-y-3 border border-emerald-200 bg-emerald-50/50 rounded-md p-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-navy">Manufacturing Inquiry Received</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Our senior CDSCO manufacturing specialists will reply within 24 hours.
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
                        <label htmlFor="mfg-name" className="block text-xs font-bold text-navy mb-1">
                          Full Name *
                        </label>
                        <input
                          id="mfg-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="mfg-email" className="block text-xs font-bold text-navy mb-1">
                          Business Email *
                        </label>
                        <input
                          id="mfg-email"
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
                        <label htmlFor="mfg-company" className="block text-xs font-bold text-navy mb-1">
                          Company / Site Name *
                        </label>
                        <input
                          id="mfg-company"
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Manufacturing entity"
                          className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="mfg-cls" className="block text-xs font-bold text-navy mb-1">
                          Device Risk Class
                        </label>
                        <select
                          id="mfg-cls"
                          value={formState.deviceClass}
                          onChange={(e) => setFormState({ ...formState, deviceClass: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Class A">Class A (Low Risk)</option>
                          <option value="Class B">Class B (Low-Moderate)</option>
                          <option value="Class C">Class C (Moderate-High)</option>
                          <option value="Class D">Class D (High Risk)</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="mfg-type" className="block text-xs font-bold text-navy mb-1">
                          Licence Scope
                        </label>
                        <select
                          id="mfg-type"
                          value={formState.licenceType}
                          onChange={(e) => setFormState({ ...formState, licenceType: e.target.value })}
                          className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                        >
                          <option value="Manufacturing Licence (MD-5 / MD-9)">Own Unit (MD-5 / MD-9)</option>
                          <option value="Loan Licence (MD-6 / MD-10)">Loan Unit (MD-6 / MD-10)</option>
                          <option value="Test Licence (MD-12/13)">Test Licence (MD-12/13)</option>
                          <option value="New Device (MD-26/27)">New Device (MD-26/27)</option>
                          <option value="ISO 13485 QMS">ISO 13485 Certification</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="mfg-phone" className="block text-xs font-bold text-navy mb-1">
                          Phone / WhatsApp *
                        </label>
                        <div className="flex h-9 items-stretch gap-2">
                          <CountryCodeSelect
                            name="countryCode"
                            value={formState.countryCode}
                            onChange={(val) => setFormState({ ...formState, countryCode: val })}
                          />
                          <input
                            id="mfg-phone"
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
                      <label htmlFor="mfg-msg" className="block text-xs font-bold text-navy mb-1">
                        Device Details &amp; Plant Location *
                      </label>
                      <textarea
                        id="mfg-msg"
                        required
                        rows={2}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Device name, intended use, Indian state..."
                        className="w-full rounded-sm border border-slate-300 px-3 py-2 text-xs focus:border-[#0b3a96] focus:outline-none"
                      />
                    </div>

                    <FormConsent id="privacy-consent-india-reg-md-manufacturer" />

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
                          <Send className="h-4 w-4" /> Submit Manufacturing Inquiry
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

      {/* 2. CDSCO GOVERNANCE + 3-BRANCH MANUFACTURING TREE FLOWCHART */}
      <section id="manufacturing-tree" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                NKB Regovanta - Capable, Comprehensive
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                CDSCO - How It Governs Medical Device Manufacturing Affairs
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                In India, the Central Drugs Standard Control Organisation (CDSCO), operating under the Directorate
                General of Health Services and the Ministry of Health and Family Welfare, oversees the statutory
                ecosystem for medical devices alongside State Licensing Authorities.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Domestic medical device manufacturers must follow strict rules, quality system standards, and facility
                verification guidelines defined under MDR 2017. NKB Regovanta manages each filing end to end with a
                disciplined, zero-defect compliance workflow.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-md border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-navy">
                  Indian Manufacturer of Medical Devices: SLA vs. CLA Licensing Tree
                </h3>
                <span className="rounded-[2px] bg-navy px-2.5 py-1 text-[10px] font-bold text-[#dca85b]">
                  MDR 2017 Framework
                </span>
              </div>

              <svg
                viewBox="0 0 900 370"
                role="img"
                aria-label="Decision tree for Indian Medical Device Manufacturers splitting into Class A and B State Licensing Authority MD-3/5, Class C and D Central Licensing Authority MD-7/9, and New Medical Device Central Licensing Authority MD-22/26"
                className="w-full h-auto"
              >
                <defs>
                  <marker id="mdm-tree-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                  </marker>
                </defs>

                {/* Root */}
                <rect x="275" y="14" width="350" height="58" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="450" y="38" fill="#dca85b" fontSize="11" fontWeight="800" textAnchor="middle">
                  INDIAN MANUFACTURER OF MEDICAL DEVICES
                </text>
                <text x="450" y="57" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                  Classification of Medical Device (MDR 2017)
                </text>

                {/* 3-way split */}
                <line x1="450" y1="72" x2="450" y2="94" stroke="#0b3a96" strokeWidth="2" />
                <line x1="150" y1="94" x2="750" y2="94" stroke="#0b3a96" strokeWidth="2" />
                <line x1="150" y1="94" x2="150" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#mdm-tree-arrow)" />
                <line x1="450" y1="94" x2="450" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#mdm-tree-arrow)" />
                <line x1="750" y1="94" x2="750" y2="118" stroke="#0b3a96" strokeWidth="2" markerEnd="url(#mdm-tree-arrow)" />

                {/* Column 1: Class A & B */}
                <rect x="30" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="150" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">For Class A &amp; B</text>
                <text x="150" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">State Licensing Authority</text>
                <line x1="150" y1="176" x2="150" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="30" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="150" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">Application Filing</text>
                <text x="150" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-3 (Own) / MD-4 (Loan)</text>
                <line x1="150" y1="260" x2="150" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="30" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#93c5fd" strokeWidth="1.8" />
                <text x="150" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">Manufacturing Licence</text>
                <text x="150" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-5 / Form MD-6</text>

                {/* Column 2: Class C & D */}
                <rect x="330" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="450" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">For Class C &amp; D</text>
                <text x="450" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">Central Licensing Authority</text>
                <line x1="450" y1="176" x2="450" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="330" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="450" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">Application Filing</text>
                <text x="450" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-7 (Own) / MD-8 (Loan)</text>
                <line x1="450" y1="260" x2="450" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="330" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="450" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">Manufacturing Licence</text>
                <text x="450" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-9 / Form MD-10</text>

                {/* Column 3: New Medical Device */}
                <rect x="630" y="120" width="240" height="56" rx="4" fill="#eff6ff" stroke="#0b3a96" strokeWidth="1.8" />
                <text x="750" y="143" fill="#0b3a96" fontSize="11.5" fontWeight="800" textAnchor="middle">New Medical Device</text>
                <text x="750" y="162" fill="#334155" fontSize="10.5" fontWeight="700" textAnchor="middle">Central Licensing Authority</text>
                <line x1="750" y1="176" x2="750" y2="202" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="630" y="204" width="240" height="56" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="750" y="227" fill="#0f2340" fontSize="11.5" fontWeight="800" textAnchor="middle">Novel Device Application</text>
                <text x="750" y="246" fill="#475569" fontSize="10.5" fontWeight="600" textAnchor="middle">Form MD-22 / Form MD-26</text>
                <line x1="750" y1="260" x2="750" y2="286" stroke="#0b3a96" strokeWidth="1.8" markerEnd="url(#mdm-tree-arrow)" />

                <rect x="630" y="288" width="240" height="60" rx="4" fill="#0b274e" stroke="#dca85b" strokeWidth="2" />
                <text x="750" y="313" fill="#dca85b" fontSize="11.5" fontWeight="800" textAnchor="middle">New Device Permission</text>
                <text x="750" y="333" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">Form MD-23 / Form MD-27</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT CLASS A, B, C & D MEDICAL DEVICES */}
      <section className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-4xl space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              MDR 2017 Risk Classification
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              About Class A, B, C, and D Medical Devices
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Under the Medical Devices Rules, 2017, all medical devices in India are placed into four distinct risk
              classes: Class A, Class B, Class C, and Class D. Notified medical device categories regulated by CDSCO
              include:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {governedDeviceExamples.map((ex) => (
                <span
                  key={ex}
                  className="rounded-[2px] border border-slate-200 bg-surface px-3 py-1 text-xs font-semibold text-navy"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-md overflow-hidden">
            {deviceClasses.map((item) => (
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
                <h3 className="text-base font-extrabold text-navy">Class A and B Medical Devices</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Low-to-moderate risk products intended for diagnosis, monitoring, or prevention. Class A covers minimal
                  or non-invasive items (such as alcohol swabs and simple non-sterile instruments), while Class B covers
                  low-moderate risk items with limited invasiveness (such as thermometers, needles, and suction cannulas).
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
                <h3 className="text-base font-extrabold text-navy">Class C and D Medical Devices</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Moderate-high risk (Class C) and high-risk (Class D) devices such as orthopaedic implants, dialysis
                  catheters, and heart valves. Applications to manufacture Class C and Class D medical devices must be
                  filed directly with the Central Licensing Authority (CDSCO).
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
                <h3 className="text-base font-extrabold text-navy">New Medical Devices</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Instruments, apparatus, implants, software, or accessories intended for diagnosis, prevention, monitoring,
                  treatment, or alleviation of disease or injury on humans or animals without an existing approved Indian
                  predicate require dedicated Central Licensing Authority review.
                </p>
              </div>
              <Link
                to="/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27"
                className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#0b3a96] bg-white px-4 py-2 text-xs font-bold text-[#0b3a96] hover:bg-[#0b3a96] hover:text-white transition"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATUTORY FORMS TABLES (Existing Devices & New Devices) */}
      <section id="manufacturing-forms" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              MDR 2017 Application Forms
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Statutory Forms for Existing &amp; New Medical Devices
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
                    {existingDeviceForms.map((row) => (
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
                    {newDeviceForms.map((row) => (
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

          {/* 5. HOW IT IS REGULATED + G.S.R. 102(E) CONTEXT */}
          <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-xl font-extrabold text-navy">How It Is Regulated?</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Domestic manufacturing licences require submitting a structured technical dossier to the Licensing
                  Authority (SLA or CLA), including:
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {[
                    "Manufacturing facility and infrastructure specifications alongside owner, director, and senior technical staff details",
                    "Project report, Plant / Site Master File (PMF), and detailed manufacturing process flow",
                    "Good Manufacturing Practices (GMP / Fifth Schedule QMS) and valid ISO certifications",
                    "Full product details covering device category, technical specifications, and brand name",
                    "Technical committee evaluation, joint facility inspection, and grant of manufacturing licence",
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
                  <span>G.S.R. 102(E) Mandatory Class A &amp; B Licensing</span>
                </div>
                <h3 className="text-base font-extrabold text-navy">
                  Why Manufacturing Licensing Became Mandatory for Non-Notified Class A &amp; B Devices
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pursuant to Ministry notification G.S.R. 102(E) dated 11 February 2020, previously non-notified Class
                  A and Class B medical devices entered India&apos;s mandatory licensing regime effective 1 October 2022
                  following a 30-month transition window.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  All domestic Class A and Class B manufacturers must apply through CDSCO&apos;s online SUGAM portal so
                  State Licensing Authorities can complete application reviews and required facility audits.
                </p>
              </div>
            </div>

            {/* Horizontal Step Flowchart SVG */}
            <svg
              viewBox="0 0 1120 148"
              role="img"
              aria-label="Medical device manufacturing regulation flowchart from SUGAM application and technical files through committee inspection to licence grant"
              className="w-full h-auto bg-surface rounded-sm border border-slate-200 p-2"
            >
              <defs>
                <marker id="how-reg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0b3a96" />
                </marker>
              </defs>
              {[
                { x: 18, s: "STEP 01", t1: "SUGAM Application", t2: "MD-3/4 (A-B) or MD-7/8 (C-D)" },
                { x: 298, s: "STEP 02", t1: "Technical Dossier", t2: "PMF, DMF, GMP & ISO Files" },
                { x: 578, s: "STEP 03", t1: "Scrutiny & Audit", t2: "Committee Review & Inspection" },
                { x: 858, s: "STEP 04", t1: "Licence Issued", t2: "Form MD-5/6 or MD-9/10", final: true },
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
                      markerEnd="url(#how-reg-arrow)"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* 6. WHY NKB REGOVANTA CAN ASSIST + INTERACTIVE MANUFACTURING SERVICES DIRECTORY */}
      <section className="py-14 sm:py-20 bg-navy-deep text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
              NKB Regovanta Can Assist In
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Four Pillars of Our Manufacturer Support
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

      {/* 7. DETAILED MANUFACTURING SERVICE MODULES (9 Interactive Modules matching Original Tabs) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Complete Manufacturing Service Breakdown
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Related Services
            </h2>
            <p className="text-sm text-slate-600">
              Select any manufacturing pathway below to review statutory requirements and the exact application workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden bg-surface">
              {manufacturingServices.map((svc) => {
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
              <strong>Regulatory Notice:</strong> Manufacturing permissions, forms, and inspection schedules are governed
              by the Medical Devices Rules, 2017 and prevailing CDSCO / State Licensing Authority guidelines.
            </span>
          </div>
        </div>
      </section>

      <RegulatoryBenchmarkRibbon />
    </div>
  );
}
