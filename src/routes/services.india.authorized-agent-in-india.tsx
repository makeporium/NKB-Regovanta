import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Globe2,
  Factory,
  Building2,
  FileCheck2,
  Users,
  Stethoscope,
  Microscope,
  Pill,
  Apple,
  FlaskConical,
  FileText,
  Truck,
  RefreshCw,
  Activity,
  Clock,
  Warehouse,
  Quote,
  AlertCircle,
  ClipboardCheck,
  ArrowDown,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { EnquiryForm, Field, inputClass } from "@/components/site/EnquiryForm";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import roleIllustration from "@/assets/authorized-agent-india-role.optimized.webp";
import imgMedical from "@/assets/industry-medical.optimized.webp";
import imgIvd from "@/assets/industry-ivd.optimized.webp";
import imgPharma from "@/assets/industry-pharma.optimized.webp";
import imgCosmetics from "@/assets/industry-cosmetics.optimized.webp";
import imgBiologicals from "@/assets/Taking Liquid Out of Test Tubes.optimized.webp";
import imgFood from "@/assets/mfg-healthcare-products.optimized.webp";
import logoRoche from "@/assets/clients/roche.png";
import logoAbbott from "@/assets/clients/abbott.png";
import logoCipla from "@/assets/clients/cipla.png";
import logoDrReddys from "@/assets/clients/dr-reddys.png";
import logoNovartis from "@/assets/clients/novartis.png";
import logoPfizer from "@/assets/clients/pfizer.png";
import logoKusum from "@/assets/clients/kusum.png";
import logoTcs from "@/assets/clients/tcs.png";

const PAGE_URL = "https://www.nkbregovanta.com/services/india/authorized-agent-in-india";
const PAGE_DESC =
  "Act as your Indian Authorized Agent for CDSCO registration, import licensing and post-market duties. Licence details and responsibilities explained.";

const faqs = [
  {
    q: "Why is Authorized Agent support necessary?",
    a: "To legally introduce an overseas manufacturer's regulated product into India, registrations and import licences must be filed and held through an eligible Indian entity. When a foreign manufacturer does not maintain its own incorporated subsidiary in India, appointing an Authorized Agent bridges this legal requirement and handles regulatory coordination on its behalf.",
  },
  {
    q: "What advantages do I gain by selecting NKB Regovanta over a commercial distributor?",
    a: "Because Indian registrations tie licences to the local holder, appointing a sales distributor as your regulatory representative can lock you into a single partner: if you later change distributors, registrations frequently have to be refiled from scratch. Choosing NKB Regovanta as an independent Authorized Agent keeps licence control firmly with you while letting you work with one or multiple distributors freely.",
  },
  {
    q: "In addition to acting as an Authorized Agent, what other services does NKB Regovanta provide?",
    a: "Beyond statutory registration holding, we assist with import permit coordination and customs clearance documentation, post-market surveillance and vigilance coordination, registration renewals and variations, warehousing or carrying-and-forwarding (CFA) coordination, and regulatory readiness prior to commercial launch.",
  },
  {
    q: "What engagement model does NKB Regovanta offer?",
    a: "We operate as a dedicated, conflict-free regulatory consulting and representation partner. Rather than competing with your distributors or taking commercial margins on product sales, our team supports licence preparation, statutory filings, import compliance documentation, and lifecycle maintenance under a transparent agreement.",
  },
  {
    q: "What legal responsibilities are managed by the designated Authorized Agent?",
    a: "Under Indian regulatory frameworks such as MDR 2017 and the Drugs and Cosmetics Act, the appointed agent serves as the accountable local point of contact for CDSCO and state authorities, managing pre-approval queries, post-market safety notifications, field safety actions or recalls, and statutory record keeping.",
  },
  {
    q: "Can overseas manufacturers appoint an Indian representative before selecting a distributor?",
    a: "In many product pathways, separating regulatory appointment from commercial distribution lets international brands prepare dossiers and assess regulatory strategy early. Feasibility and exact licensing steps are structured around the specific product classification and proposed import model.",
  },
] as const;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Indian Authorized Agent for Foreign Medical Device and IVD Manufacturers",
      url: PAGE_URL,
      description: PAGE_DESC,
      areaServed: { "@type": "Country", name: "India" },
      provider: {
        "@type": "ProfessionalService",
        name: "NKB Regovanta Solutions Pvt. Ltd.",
        url: "https://www.nkbregovanta.com",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.nkbregovanta.com/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: "India CDSCO",
          item: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india",
        },
        { "@type": "ListItem", position: 4, name: "Authorized Agent in India", item: PAGE_URL },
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

export const Route = createFileRoute("/services/india/authorized-agent-in-india")({
  head: () => ({
    meta: [
      { title: "Indian Authorized Agent for Foreign Medical Device Manufacturers | NKB Regovanta" },
      {
        name: "description",
        content:
          "Act as your Indian Authorized Agent for CDSCO registration, import licensing and post-market duties. Licence details and responsibilities explained.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Indian Authorized Agent for Foreign Medical Device Manufacturers | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Act as your Indian Authorized Agent for CDSCO registration, import licensing and post-market duties. Licence details and responsibilities explained.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/india/authorized-agent-in-india" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Indian Authorized Agent for Foreign Medical Device Manufacturers | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Act as your Indian Authorized Agent for CDSCO registration, import licensing and post-market duties. Licence details and responsibilities explained.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/india/authorized-agent-in-india" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: AuthorizedAgentIndiaPage,
});

const heroCategoryPills = [
  "Medical Devices",
  "IVD",
  "Pharmaceuticals",
  "Biologicals",
  "Food",
  "Cosmetics",
] as const;

const productIndustries = [
  {
    name: "Medical Devices",
    desc: "CDSCO MDR 2017 import representation, MD-14/15 coordination, and lifecycle governance.",
    icon: Stethoscope,
    to: "/services/india/medical-device-licensing-and-regulatory-approvals-in-india",
  },
  {
    name: "In-Vitro Diagnostics (IVD)",
    desc: "Diagnostic reagent and analyser registrations, performance evaluations, and import filings.",
    icon: Microscope,
    to: "/india-regulatory-services/diagnostic-kit",
  },
  {
    name: "Drugs & Pharmaceuticals",
    desc: "Form 41 site and product registration, Form 10 import permits, and distributor coordination.",
    icon: Pill,
    to: "/services/drug-licenses-importers-india-form-10-form-41",
  },
  {
    name: "Biologicals",
    desc: "Import permit documentation, CDSCO submission coordination, and post-approval oversight.",
    icon: FlaskConical,
    to: "/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
  },
  {
    name: "Food & Nutraceuticals",
    desc: "FSSAI import clearance documentation, safety guidance, and Indian pack compliance.",
    icon: Apple,
    to: "/contact",
  },
  {
    name: "Cosmetics",
    desc: "COS-1/COS-2 registration support, ingredient feasibility checks, and label compliance.",
    icon: ShieldCheck,
    to: "/industries/cosmetics/india/cosmetics-registration-for-importers-in-india",
  },
] as const;

const representationSteps = [
  {
    title: "Foreign Manufacturer",
    subtitle: "Overseas brand owner retaining full commercial flexibility and IP control",
    icon: Factory,
  },
  {
    title: "Authorized Representative (NKB Regovanta)",
    subtitle: "Independent regulatory holder managing authorities, dossiers, and compliance",
    icon: ShieldCheck,
    highlight: true,
  },
  {
    title: "Distributors",
    subtitle: "Appointed commercial partners focused on logistics, warehousing, and sales",
    icon: Users,
  },
  {
    title: "Indian Market",
    subtitle: "Hospitals, diagnostic networks, retail pharmacies, and healthcare buyers",
    icon: Globe2,
  },
] as const;

const whyAppointPoints = [
  {
    title: "Regulatory Compliance & Market Entry",
    desc: "Fulfil mandatory local-entity representation rules so overseas manufacturers can legally register and introduce regulated goods into India.",
  },
  {
    title: "Independence from Commercial Distributors",
    desc: "Avoid tying regulatory ownership to a single sales partner; change or add distributors smoothly without starting registrations over.",
  },
  {
    title: "Authority Communication & Liaison",
    desc: "Maintain an accountable in-country point of contact to respond promptly to CDSCO, State Licensing Authorities, and statutory queries.",
  },
  {
    title: "Import & Customs Coordination",
    desc: "Align import documentation, clearance workflows, and shipment records with licence conditions to prevent customs bottlenecks.",
  },
  {
    title: "Post-Market Vigilance & Safety",
    desc: "Coordinate ongoing safety reporting, adverse event follow-ups, product recalls, and periodic regulatory updates.",
  },
  {
    title: "End-to-End Dossier Stewardship",
    desc: "Keep technical files, certificates, renewals, and variations organized and audit-ready throughout the product lifecycle.",
  },
] as const;

const capabilities = [
  {
    title: "Authorized Representation",
    desc: "Independent in-country regulatory representation acting cleanly on behalf of overseas manufacturers.",
    icon: Building2,
  },
  {
    title: "Regulatory Dossier Review",
    desc: "Structured technical documentation, Plant Master File, and product compliance preparation.",
    icon: ClipboardCheck,
  },
  {
    title: "Licensing & Approvals",
    desc: "End-to-end coordination of SUGAM submissions, import permits, and statutory clearances.",
    icon: FileCheck2,
  },
  {
    title: "Lifecycle & Post-Approval",
    desc: "Ongoing support for renewals, variations, labelling updates, and post-market vigilance.",
    icon: RefreshCw,
  },
] as const;

const segmentServices = [
  {
    name: "Medical Devices",
    image: imgMedical,
    icon: Stethoscope,
    summary:
      "Dedicated Authorized Indian Representative support under Medical Devices Rules, 2017 - separating your regulatory licence control from local commercial distribution.",
    bullets: [
      "Primary regulatory contact bridging manufacturer and Indian distributors",
      "Import licence coordination (MD-14/15 and Class A registration)",
      "Customs clearance documentation and port release coordination",
      "Post-market surveillance and Materiovigilance support",
      "ISO 13485 QMS and technical documentation alignment",
      "Change notifications and post-approval licence maintenance",
    ],
  },
  {
    name: "In-Vitro Diagnostics (IVD)",
    image: imgIvd,
    icon: Microscope,
    summary:
      "Comprehensive regulatory representation for diagnostic analysers, reagents, and test kits entering the Indian healthcare and laboratory sector.",
    bullets: [
      "Import licence and test licence application coordination",
      "Clinical performance evaluation and dossier compliance",
      "Customs clearance support and shipment coordination",
      "Post-market surveillance and complaint handling liaison",
      "Field safety notice and product recall coordination",
      "Ongoing regulatory authority communication",
    ],
  },
  {
    name: "Drugs & Pharmaceuticals",
    image: imgPharma,
    icon: Pill,
    summary:
      "Structured representation for overseas pharmaceutical manufacturers pursuing India import registration and multi-distributor supply.",
    bullets: [
      "Single-point regulatory import coordination for authorised distributors",
      "Registration Certificate (Form 41) and Form 10 dossier preparation",
      "Customs documentation and port consignment coordination",
      "Technical regulatory compilation and query resolution",
      "Distributor onboarding and compliance alignment",
      "Post-approval variations and renewal management",
    ],
  },
  {
    name: "Food & Nutraceuticals",
    image: imgFood,
    icon: Apple,
    summary:
      "Practical FSSAI compliance and documentation support enabling international food, supplement, and nutraceutical brands to enter India smoothly.",
    bullets: [
      "Documentation management for FSSAI import licensing",
      "Guidance on Indian food safety standards and product categories",
      "Ingredient and additive regulatory permissibility assessment",
      "Health claims and Indian packaging label review",
      "Import clearance preparation and documentation checks",
      "Ongoing regulatory updates and modification filings",
    ],
  },
  {
    name: "Biologicals",
    image: imgBiologicals,
    icon: FlaskConical,
    summary:
      "Specialized regulatory dossier and permit coordination for vaccines, blood-derived products, and biological therapeutics imported into India.",
    bullets: [
      "Regulatory documentation preparation for biological products",
      "Application coordination for import licences and permissions",
      "Single-point compliance liaison for authorised distributors",
      "Cold-chain import documentation and customs coordination",
      "Post-approval safety compliance and regulatory retention",
    ],
  },
  {
    name: "Cosmetics",
    image: imgCosmetics,
    icon: ShieldCheck,
    summary:
      "Clear market-entry evaluation and CDSCO import registration coordination for global skincare, haircare, and personal care brands.",
    bullets: [
      "Product feasibility analysis against Indian cosmetic guidelines",
      "Checking formulations against prohibited or restricted ingredient lists",
      "COS-1 / COS-2 import registration documentation support",
      "Pack, artwork, and mandatory India labelling verification",
      "Coordination with customs and appointed local importers",
      "Post-approval variant additions and certificate renewals",
    ],
  },
] as const;

const connectionOrbitNodes = [
  { label: "Regulatory application coordination", x: 190, y: 36, align: "top" },
  { label: "Liaison with relevant authorities", x: 332, y: 112, align: "right" },
  { label: "Import-related documentation", x: 332, y: 268, align: "right" },
  { label: "Distributor coordination", x: 190, y: 344, align: "bottom" },
  { label: "Regulatory record maintenance", x: 48, y: 268, align: "left" },
  { label: "Post-approval assistance", x: 48, y: 112, align: "left" },
] as const;

const servicePortfolio = [
  {
    title: "Import License Support",
    desc: "Streamlined preparation and submission of statutory import licence dossiers to CDSCO and relevant Indian portals to prevent avoidable delays.",
    icon: FileText,
  },
  {
    title: "Custom Clearance",
    desc: "Coordinated assistance with import orders, dispatch paperwork, and regulatory documentation required for smooth port customs clearance.",
    icon: Truck,
  },
  {
    title: "Post Registration Regulatory Support",
    desc: "Ongoing lifecycle management covering re-registrations, licence amendments, safety reports (PSUR/ADR), and Indian labelling compliance.",
    icon: RefreshCw,
  },
  {
    title: "Pharmacovigilance",
    desc: "Structured monitoring and reporting workflows in partnership with safety specialists to maintain post-marketing drug and device vigilance.",
    icon: Activity,
  },
  {
    title: "Re-Registration",
    desc: "Proactive tracking of licence validity windows and timely renewal filings well ahead of expiry so commercial distribution never pauses.",
    icon: Clock,
  },
  {
    title: "Warehouse and CFA Support",
    desc: "Coordination of compliant warehousing and carrying-and-forwarding (CFA) supply flows connecting overseas manufacturers to Indian distributors.",
    icon: Warehouse,
  },
] as const;

const licensingFrameworks = [
  {
    title: "Wholesale License (Form 20B, 21B)",
    role: "Importer",
    authority: "State Licensing Authority (SLA)",
    desc: "Guidance and documentation alignment for statutory wholesale drug and medical device storage/distribution licensing processes.",
    to: "/services/drug-licenses-importers-india-form-10-form-41",
  },
  {
    title: "Import License (Form MD-15 / Form 10)",
    role: "Importer",
    authority: "CDSCO",
    desc: "End-to-end assistance securing commercial import licences for Medical Devices, IVDs (Form MD-14/MD-15), and pharmaceuticals under Indian rules.",
    to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
  },
  {
    title: "Test License (Form 11 / Form MD-17)",
    role: "Importer",
    authority: "CDSCO",
    desc: "Complete dossier support for laboratory testing, clinical batch evaluation, and investigational trial import licences.",
    to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
  },
  {
    title: "Food Product Compliance",
    role: "Importer",
    authority: "FSSAI",
    desc: "Comprehensive assistance with FSSAI import approvals, nutraceutical classification, and regulatory compliance across food supplements.",
    to: "/contact",
  },
  {
    title: "Biological Import License (Form 10)",
    role: "Importer",
    authority: "CDSCO",
    desc: "Structured regulatory support from initial application compilation through final import permission for biological products.",
    to: "/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
  },
] as const;

const globalMarketFlags = [
  { code: "us", name: "USA" },
  { code: "eu", name: "EU" },
  { code: "gb", name: "UK" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
  { code: "br", name: "Brazil" },
  { code: "sa", name: "Saudi Arabia" },
  { code: "ae", name: "UAE" },
  { code: "nz", name: "New Zealand" },
  { code: "in", name: "India" },
] as const;

const verifiedClientLogos = [
  { name: "Roche", logo: logoRoche },
  { name: "Abbott", logo: logoAbbott },
  { name: "Cipla", logo: logoCipla },
  { name: "Dr. Reddy's", logo: logoDrReddys },
  { name: "Novartis", logo: logoNovartis },
  { name: "Pfizer", logo: logoPfizer },
] as const;

const partnerFeedback = [
  {
    company: "Kusum Healthcare Pvt Ltd",
    representative: "N. Chandra Shekhar",
    designation: "Executive Vice President",
    category: "Pharmaceutical Regulatory Strategy",
    logo: logoKusum,
    feedback:
      "What stands out about NKB Regovanta is their structured and solution-oriented approach to regulatory challenges. They bring clarity to complex requirements, maintain strong attention to compliance detail, and work with a high level of ownership and responsiveness throughout the engagement.",
  },
  {
    company: "UAB Vitacon LT",
    representative: "Rolandas Ragaisis",
    designation: "Managing Director",
    category: "Medical Devices & International Compliance",
    feedback:
      "NKB Regovanta has demonstrated strong regulatory and quality expertise, combined with a highly practical and responsive working style. Their structured approach to gap assessment, documentation, compliance readiness and regulatory strategy has helped us manage complex requirements with greater clarity and confidence.",
  },
  {
    company: "TCS (Life Sciences & Digital Health)",
    representative: "Prashant Singh",
    designation: "Lead Consultant",
    category: "Medical Devices & IVD Compliance",
    logo: logoTcs,
    feedback:
      "NKB Regovanta has a good understanding of the regulatory requirements applicable to medical devices and IVD products. I have appreciated their practical approach, attention to detail, and the way they keep the process clear and well coordinated.",
  },
] as const;

function AuthorizedAgentIndiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white text-slate-800 antialiased">
      {/* 1. HERO + INLINE ENQUIRY FORM */}
      <section className="relative bg-navy-deep py-12 sm:py-16 lg:py-20 text-white border-b border-navy/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left */}
            <div className="lg:col-span-7 space-y-5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
                NKB Regovanta: Global Compliance &amp; Regulatory Expertise
              </p>

              <h1 data-lock-h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
                Indian Authorized Agent for Foreign Medical Device and IVD Manufacturers
              </h1>

              <p className="text-base sm:text-lg font-bold text-blue-200 leading-snug">
                Your Products. Your Distribution Strategy. Our Regulatory Expertise.
              </p>

              <div className="h-0.5 w-16 bg-[#dca85b]" />

              <div className="space-y-3 max-w-2xl pt-1">
                <h2 className="text-lg font-bold text-white">
                  Your Trusted Regulatory Representative for Entering the Indian Market
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-white/80">
                  When expanding into regulated national and international markets, having an accountable local partner
                  is essential. Our Authorized Agent services give overseas manufacturers a practical strategic advantage
                  by streamlining CDSCO and statutory registrations while keeping full control of your distribution
                  roadmap.
                </p>
              </div>

              {/* Category Strip */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 pt-2">
                {heroCategoryPills.map((pill, i) => (
                  <span key={pill} className="inline-flex items-center gap-2.5">
                    <span className="rounded-[2px] border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                      {pill}
                    </span>
                    {i < heroCategoryPills.length - 1 && (
                      <span className="text-white/25 text-xs hidden sm:inline">|</span>
                    )}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href="#what-is-authorized-agent"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-6 py-3 text-xs sm:text-sm font-bold text-navy-deep transition"
                >
                  <span>Explore Regulatory Support</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Hero Right White Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0b3a96]">
                  Enquiry Form
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-navy">
                  Need assistance with Indian regulatory requirements?
                </h2>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Connect with our regulatory specialists to review applicable rules, eligibility, and India market
                  authorisation procedures for your products.
                </p>

                <EnquiryForm
                  subject="Authorized Agent in India - Hero Enquiry"
                  submitLabel="Submit Enquiry"
                  formName="authorized_agent_india_hero"
                >
                  <input type="hidden" name="source_page" value={PAGE_URL} />
                  <Field id="aa-hero-name" label="Full Name *">
                    <input id="aa-hero-name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
                  </Field>
                  <Field id="aa-hero-email" label="Business Email *">
                    <input id="aa-hero-email" name="email" type="email" required placeholder="you@company.com" className={inputClass} />
                  </Field>
                  <Field id="aa-hero-category" label="Product Category *">
                    <select id="aa-hero-category" name="product_category" required defaultValue="" className={inputClass}>
                      <option value="">Select category</option>
                      {heroCategoryPills.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="aa-hero-country" label="Country *">
                    <input id="aa-hero-country" name="country" type="text" required placeholder="e.g. Germany, USA, Japan" className={inputClass} />
                  </Field>
                  <Field id="aa-hero-phone" label="Contact Number *" wide>
                    <div className="flex h-10 items-stretch gap-2">
                      <CountryCodeSelect name="countryCode" />
                      <input id="aa-hero-phone" name="phone" type="tel" required placeholder="Phone / WhatsApp number" className={`${inputClass} h-full`} />
                    </div>
                  </Field>
                  <Field id="aa-hero-req" label="Your Requirements *" wide>
                    <textarea
                      id="aa-hero-req"
                      name="message"
                      required
                      rows={3}
                      placeholder="Briefly describe your product and Indian regulatory needs..."
                      className={inputClass}
                    />
                  </Field>
                </EnquiryForm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO IS AN AUTHORIZED AGENT? (Placed Immediately After Hero) */}
      <section id="what-is-authorized-agent" className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Authorized Representative Definition &amp; Eligibility
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Who Is an Authorized Agent?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                An international company that does not have a registered subsidiary or physical branch in India must
                appoint a local Authorized Agent (also called an Authorized Indian Representative or Registration Holder)
                to register and oversee its regulated products in India.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Formally designated by the overseas manufacturer (typically via Power of Attorney), the Authorized
                Representative serves as the official legal liaison accountable for regulatory filings, import
                coordination, authority correspondence, and compliance governance on the manufacturer&apos;s behalf.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Depending on the applicable product legislation - such as MDR 2017 or the Drugs and Cosmetics Act - the
                appointed entity must be legally established in India, hold relevant statutory licences where required
                (such as Wholesale Drug Licences where applicable), and maintain active capability on government portals
                like CDSCO SUGAM.
              </p>

              {/* Radial SVG Responsibilities Diagram */}
              <div className="pt-2">
                <svg
                  viewBox="0 0 560 220"
                  role="img"
                  aria-label="Core responsibilities of an Authorized Agent in India"
                  className="w-full h-auto rounded-md border border-slate-200 bg-white p-2"
                >
                  <line x1="280" y1="110" x2="95" y2="42" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
                  <line x1="280" y1="110" x2="465" y2="42" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
                  <line x1="280" y1="110" x2="95" y2="178" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
                  <line x1="280" y1="110" x2="465" y2="178" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
                  <line x1="280" y1="110" x2="280" y2="26" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />

                  <circle cx="280" cy="110" r="46" fill="#0b274e" stroke="#dca85b" strokeWidth="3" />
                  <text x="280" y="105" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                    Authorized
                  </text>
                  <text x="280" y="121" textAnchor="middle" fill="#dca85b" fontSize="11" fontWeight="700">
                    Agent
                  </text>

                  <g>
                    <rect x="195" y="10" width="170" height="28" rx="4" fill="#eff6ff" stroke="#93c5fd" />
                    <text x="280" y="28" textAnchor="middle" fill="#0f2340" fontSize="10.5" fontWeight="700">
                      Authority Communication
                    </text>
                  </g>
                  <g>
                    <rect x="12" y="26" width="166" height="32" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
                    <text x="95" y="46" textAnchor="middle" fill="#0f2340" fontSize="10.5" fontWeight="700">
                      Coordinating Applications
                    </text>
                  </g>
                  <g>
                    <rect x="382" y="26" width="166" height="32" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
                    <text x="465" y="46" textAnchor="middle" fill="#0f2340" fontSize="10.5" fontWeight="700">
                      Maintaining Documentation
                    </text>
                  </g>
                  <g>
                    <rect x="12" y="162" width="166" height="32" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
                    <text x="95" y="182" textAnchor="middle" fill="#0f2340" fontSize="10.5" fontWeight="700">
                      Import Coordination
                    </text>
                  </g>
                  <g>
                    <rect x="382" y="162" width="166" height="32" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
                    <text x="465" y="182" textAnchor="middle" fill="#0f2340" fontSize="10.5" fontWeight="700">
                      Post-Market Compliance
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                <img
                  src={roleIllustration}
                  alt="International medical device manufacturer transferring compliance dossiers to an Indian regulatory representative"
                  loading="lazy"
                  decoding="async"
                  width={1152}
                  height={864}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY IS AN AUTHORIZED AGENT REQUIRED? + HAVE A QUERY / REACH US + INDIA OFFICE */}
      <section id="reach-us" className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Why is an Authorized Agent required? */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Regulatory &amp; Commercial Importance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Why Is an Authorized Agent Required?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                An Authorized Agent simplifies Indian market entry by ensuring regulatory compliance, protecting your
                licence ownership independently from commercial distributors, and giving foreign manufacturers a reliable
                in-country operational anchor.
              </p>

              <p className="text-xs font-bold uppercase tracking-wider text-[#0b3a96]">
                Key reasons why an Authorized Agent is necessary:
              </p>

              <div className="divide-y divide-slate-200 border-y border-slate-200 bg-surface rounded-md px-5">
                {whyAppointPoints.map((pt, i) => (
                  <div key={pt.title} className="py-3.5 flex items-start gap-4">
                    <span className="text-xs font-extrabold text-[#0b3a96] pt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-navy">{pt.title}</h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* India Office Contact Strip */}
              <div className="bg-navy text-white p-6 rounded-md border-l-4 border-[#dca85b] space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#dca85b]">
                  India Office - NKB Regovanta Solutions Pvt. Ltd.
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/85 pt-1">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#dca85b] mt-0.5" />
                    <span>Building No 20, Awadh Kunj, Faridi Nagar, CIMAP, Lucknow, UP 226015, India</span>
                  </div>
                  <div className="space-y-1.5">
                    <a href="tel:+919180351425" className="flex items-center gap-2 hover:text-[#dca85b] transition-colors">
                      <Phone className="h-3.5 w-3.5 text-[#dca85b]" />
                      <span>+91 91803 51425</span>
                    </a>
                    <a href="mailto:contact@nkbregovanta.com" className="flex items-center gap-2 hover:text-[#dca85b] transition-colors">
                      <Mail className="h-3.5 w-3.5 text-[#dca85b]" />
                      <span>contact@nkbregovanta.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Have a Query? Contact Box */}
            <div className="lg:col-span-5">
              <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-7 shadow-lg">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Have a Query? Reach Us</p>
                <h3 className="mt-1 text-xl font-extrabold text-navy">
                  Let&apos;s Discuss Your India Market Entry Plans
                </h3>
                <p className="mt-1.5 mb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Have questions about product registration, regulatory representation, or import permissions? Share your
                  product profile and our regulatory specialists will map your pathway.
                </p>

                <EnquiryForm
                  subject="Authorized Agent in India - Have a Query"
                  submitLabel="Talk to Our Experts"
                  formName="authorized_agent_india_reach_us"
                >
                  <input type="hidden" name="source_page" value={PAGE_URL} />
                  <Field id="aa-reach-name" label="Name *" wide>
                    <input id="aa-reach-name" name="name" type="text" required placeholder="Your name" className={inputClass} />
                  </Field>
                  <Field id="aa-reach-email" label="Email Address *" wide>
                    <input id="aa-reach-email" name="email" type="email" required placeholder="name@company.com" className={inputClass} />
                  </Field>
                  <Field id="aa-reach-cat" label="Product Category *" wide>
                    <select id="aa-reach-cat" name="product_category" required defaultValue="" className={inputClass}>
                      <option value="">Select product category</option>
                      {heroCategoryPills.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="aa-reach-phone" label="Phone Number *" wide>
                    <div className="flex h-10 items-stretch gap-2">
                      <CountryCodeSelect name="countryCode" />
                      <input id="aa-reach-phone" name="phone" type="tel" required placeholder="Contact number" className={`${inputClass} h-full`} />
                    </div>
                  </Field>
                  <Field id="aa-reach-msg" label="Message *" wide>
                    <textarea id="aa-reach-msg" name="message" required rows={3} placeholder="Tell us about your products and timeline..." className={inputClass} />
                  </Field>
                </EnquiryForm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW THE REPRESENTATION MODEL WORKS + NKB REGOVANTA - UNLOCKING GLOBAL OPPORTUNITIES */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Vertical Circular Flowchart: Structured Connection */}
          <div id="representation-model" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                How the Representation Model Works
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                A Structured Connection Between Manufacturers and the Indian Market
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Our authorised representation framework connects international manufacturers with India&apos;s regulatory
                authorities and your chosen distributors without mixing regulatory compliance with commercial exclusivity.
              </p>
              <div className="border-l-4 border-[#0b3a96] bg-white pl-4 pr-4 py-3.5 text-sm text-slate-700 leading-relaxed border border-slate-200 rounded-r-md">
                NKB Regovanta holds and coordinates the regulatory interface cleanly so your commercial partners can
                focus on logistics, sales, and hospital access across India.
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-lg rounded-md border border-slate-200 bg-white px-6 py-9">
                <div className="flex flex-col items-center">
                  {representationSteps.map((step, idx) => (
                    <div key={step.title} className="flex flex-col items-center text-center">
                      <div
                        className={`flex h-22 w-22 items-center justify-center rounded-full border-[6px] shadow-md ${
                          "highlight" in step && step.highlight
                            ? "border-[#0b3a96] bg-navy text-[#dca85b]"
                            : "border-navy bg-surface text-[#0b3a96]"
                        }`}
                      >
                        <step.icon className="h-8 w-8" />
                      </div>
                      <h3 className="mt-2.5 text-sm sm:text-[15px] font-extrabold text-navy">{step.title}</h3>
                      <p className="mt-0.5 max-w-xs text-xs text-slate-600">{step.subtitle}</p>
                      {idx < representationSteps.length - 1 && (
                        <div className="my-2.5 flex flex-col items-center text-[#0b3a96]">
                          <div className="h-4 w-px bg-[#0b3a96]/50" />
                          <ArrowDown className="h-4 w-4 -mt-1" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* NKB Regovanta - Unlocking Global Opportunities + 6 Industry Tiles */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start pt-10 border-t border-slate-200">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Your Pathway to Success with Our Authorized Agent Services
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                NKB Regovanta - Unlocking Global Opportunities
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Looking to enter India&apos;s fast-growing healthcare sector without compliance delays? Speak with our
                team to explore how independent Authorized Agent representation helps international businesses establish a
                confident regulatory presence in India.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                NKB Regovanta acts as your dependable Authorized Agent for Medical Devices, IVDs, Pharmaceuticals,
                Biologicals, Food, and Cosmetics - coordinating import documentation, authority interactions, and
                post-approval compliance obligations cleanly.
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy/70 mb-4">
                Regulatory Representation Across Multiple Industries
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {productIndustries.map((item) => (
                  <Link
                    key={item.name}
                    to={item.to as "/"}
                    className="group flex items-start gap-3.5 rounded-md border border-slate-200 bg-white p-4 hover:border-[#0b3a96] transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-blue-50 text-[#0b3a96] group-hover:bg-navy group-hover:text-white transition-colors">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy group-hover:text-[#0b3a96] transition-colors">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NKB REGOVANTA CAPABILITIES + PRODUCT CATEGORIES ASSOCIATED (Dark Navy Visual Grid) */}
      <section className="py-14 sm:py-20 bg-navy-deep text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#dca85b]">
              NKB Regovanta May Assist You For
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Comprehensive Support for International Manufacturers
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Structured regulatory support across four core execution areas:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/15 py-8">
            {capabilities.map((cap) => (
              <div key={cap.title} className="border-l-2 border-[#dca85b] pl-4 space-y-2">
                <div className="flex items-center gap-2 text-[#dca85b]">
                  <cap.icon className="h-5 w-5" />
                  <h3 className="text-sm font-bold text-white">{cap.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-6">
              Product Categories Associated - Regulatory Expertise Across Segments
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {segmentServices.map((seg) => (
                <a
                  key={seg.name}
                  href={`#seg-${seg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="group overflow-hidden rounded-sm border border-white/15 bg-white/5 hover:border-[#dca85b] transition"
                >
                  <div className="aspect-4/3 overflow-hidden">
                    <img
                      src={seg.image}
                      alt={seg.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5 text-xs font-bold text-white">{seg.name}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SERVICES BY PRODUCT CATEGORY */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Detailed Segment Scope
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Authorized Agent Support by Product Category
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-md">
            {segmentServices.map((seg) => (
              <div
                key={seg.name}
                id={`seg-${seg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-blue-50 text-[#0b3a96] border border-blue-100">
                    <seg.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-navy">{seg.name}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{seg.summary}</p>
                  </div>
                </div>
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {seg.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b3a96] mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL CLIENTS & EXPERIENCE + CONCENTRIC ORBIT CONNECTION DIAGRAM */}
      <section className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Verified NKB Regovanta Global Reach Stats & Flags */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Our Happy Clients &amp; Global Reach
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Trusted by International Life Sciences &amp; Healthcare Brands
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Since 2018, NKB Regovanta has guided over 550 regulatory and quality engagements across 15+
                international markets, helping manufacturers enter India and global jurisdictions with full regulatory
                clarity.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-[#c29b57]/30 bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] p-4 sm:p-5 text-white shadow-lg">
                <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                  <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">2018</div>
                  <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">
                    Experience Since
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                  <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">550+</div>
                  <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">
                    Completed Projects
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                  <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">31+</div>
                  <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">
                    Global Clients
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                  <div className="font-display text-3xl sm:text-[34px] font-black text-[#e7c985] leading-none">15+</div>
                  <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-blue-100/85">
                    Countries Supported
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {globalMarketFlags.map((c) => (
                  <span
                    key={c.code}
                    className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-surface px-2.5 py-1 text-xs font-semibold text-navy"
                  >
                    <img
                      src={`/flags/w40/${c.code}.png`}
                      alt={c.name}
                      width={20}
                      height={14}
                      loading="lazy"
                      decoding="async"
                      className="h-3.5 w-5 object-cover rounded-[1px] border border-slate-200"
                    />
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Client Logos */}
          <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 shrink-0">
              Trusted by Global Healthcare Organizations
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-7">
              {verifiedClientLogos.map((c) => (
                <div key={c.name} className="h-10 w-24 flex items-center justify-center opacity-85 hover:opacity-100 transition">
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-7 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* NKB Regovanta - Your Dedicated Authorized Agent + Orbit Infographic */}
          <div className="rounded-md border border-slate-200 bg-surface p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Your Local Regulatory Connection in India
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                NKB Regovanta - Your Dedicated Authorized Agent
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Overseas enterprises operating without an incorporated Indian entity need a dependable local
                representative to hold regulatory accountability under applicable Indian rules. We serve as your
                dedicated in-country point of contact across six core responsibilities:
              </p>
              <ul className="space-y-2 pt-2">
                {connectionOrbitNodes.map((n, i) => (
                  <li key={n.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-navy">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-navy text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{n.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <svg
                viewBox="0 0 600 380"
                role="img"
                aria-label="NKB Regovanta Authorized Representative Hub connecting six core India compliance functions"
                className="w-full max-w-xl h-auto bg-white rounded-md border border-slate-200 p-3 shadow-xs"
              >
                <circle cx="300" cy="190" r="136" fill="none" stroke="#dbeafe" strokeWidth="2" />
                <circle cx="300" cy="190" r="98" fill="none" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="5 4" />

                {[
                  { lx: 300, ly: 28, nx: 300, ny: 92, label: "1. Application Coordination" },
                  { lx: 504, ly: 112, nx: 385, ny: 141, label: "2. Authority Liaison" },
                  { lx: 504, ly: 268, nx: 385, ny: 239, label: "3. Import Documentation" },
                  { lx: 300, ly: 352, nx: 300, ny: 288, label: "4. Distributor Coordination" },
                  { lx: 96, ly: 268, nx: 215, ny: 239, label: "5. Record Maintenance" },
                  { lx: 96, ly: 112, nx: 215, ny: 141, label: "6. Post-Approval Support" },
                ].map((node) => (
                  <g key={node.label}>
                    <line x1="300" y1="190" x2={node.lx} y2={node.ly} stroke="#cbd5e1" strokeWidth="1.5" />
                    <circle cx={node.nx} cy={node.ny} r="7" fill="#0b3a96" stroke="#ffffff" strokeWidth="2" />
                    <rect
                      x={node.lx - 84}
                      y={node.ly - 15}
                      width="168"
                      height="30"
                      rx="3"
                      fill="#f8fafc"
                      stroke="#cbd5e1"
                    />
                    <text
                      x={node.lx}
                      y={node.ly + 4}
                      textAnchor="middle"
                      fill="#0f2340"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                <circle cx="300" cy="190" r="58" fill="#0b274e" stroke="#dca85b" strokeWidth="3.5" />
                <text x="300" y="185" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
                  NKB Regovanta
                </text>
                <text x="300" y="203" textAnchor="middle" fill="#dca85b" fontSize="10" fontWeight="700">
                  INDIA AIR HUB
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NKB REGOVANTA SERVICE PORTFOLIO (Swiss Hairline Grid) */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Our Service Portfolio
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Regulatory Services Designed Around Your Business Requirements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-md overflow-hidden">
            {servicePortfolio.map((svc, idx) => (
              <div
                key={svc.title}
                className={`p-6 sm:p-7 ${idx >= 3 ? "lg:border-t lg:border-slate-200" : ""}`}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-[#0b3a96]">
                  <svc.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-navy">{svc.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LICENSING & REGULATORY AUTHORITY PATHWAYS (Importer | Authority Badges) */}
      <section className="py-14 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              Licensing &amp; Approval Assistance
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-navy">
              Navigate India&apos;s Regulatory Approval Framework
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Service pathways covered by our India representation and consulting portfolio. Applicable forms and
              authorities are confirmed against current regulations and exact product classification.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-md bg-white">
            {licensingFrameworks.map((item) => (
              <Link
                key={item.title}
                to={item.to as "/"}
                className="group p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-navy group-hover:text-[#0b3a96] transition-colors">
                      {item.title}
                    </h3>
                    <span className="rounded-[2px] bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-bold text-[#0b3a96]">
                      {item.role} | Regulatory Body: {item.authority}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3a96] shrink-0">
                  <span>Explore Pathway</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLIENT FEEDBACK */}
      <section className="py-14 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">Client Feedback</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-navy">
              What Our Business Partners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {partnerFeedback.map((t) => (
              <div
                key={t.representative}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0b3a96]">
                      {t.category}
                    </span>
                    <Quote className="h-5 w-5 text-slate-300" />
                  </div>
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.feedback}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                  {"logo" in t && t.logo ? (
                    <div className="h-10 w-10 rounded-sm border border-slate-200 bg-white p-1 flex items-center justify-center shrink-0">
                      <img src={t.logo} alt={t.company} loading="lazy" decoding="async" className="max-h-7 max-w-full object-contain" />
                    </div>
                  ) : (
                    <div className="h-10 w-10 rounded-sm bg-navy text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                      {t.company.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-bold text-navy">{t.representative}</div>
                    <div className="text-xs text-slate-500">
                      {t.designation}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Common Questions on Appointing an Authorized Agent in India
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Essential clarifications on regulatory representation, distributor independence, and ongoing statutory
                responsibilities.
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
                    {isOpen && (
                      <div className="pb-4 pr-8 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. CLOSING CTA + DISCLAIMER */}
      <section className="py-12 sm:py-16 bg-navy-deep text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Take the Next Step Towards Entering India
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Whether you are planning your first Indian product registration or structuring an independent
                Authorized Agent arrangement across multiple distributors, our regulatory specialists can map the exact
                pathway.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#dca85b] hover:bg-[#c9954a] px-7 py-3.5 text-sm font-bold text-navy-deep transition"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="pt-5 flex items-start gap-2.5 text-xs text-white/65 leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#dca85b]" />
            <span>
              <strong>Disclaimer:</strong> Regulatory requirements may change. Services and recommendations are subject to
              current legislation, product classification and applicable regulatory authority requirements.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
