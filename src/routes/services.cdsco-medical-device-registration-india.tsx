import { createFileRoute, Link } from "@tanstack/react-router";
import { CosmeticReveal } from "@/components/site/CosmeticsRichElements";
import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Factory,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Download,
  FileCheck2,
  ClipboardCheck,
  Globe,
  ClipboardList,
  BadgeCheck,
  LineChart,
  Microscope,
  User,
  Settings2,
  Handshake,
  Building2,
  Award,
  Gavel,
  TrendingUp,
  Hash,
  Globe2,
  Radio,
  Layers,
  Activity,
  Landmark,
  Pill,
} from "lucide-react";
import heroImg from "@/assets/cdsco-india-hero.optimized.webp";
import imgWorldAccess from "@/assets/India on World Map Accesing.optimized.webp";
import imgGlobeNetwork from "@/assets/Ethereal Global Network Globe.optimized.webp";
import imgManufacturingBg from "@/assets/Medtech Manufacturing Network Illustration.optimized.webp";
import imgCertificatesBg from "@/assets/CDSCO Certification Compliance Network.optimized.webp";

/* Badge positions are % of the hero artwork, matching the empty circles baked into it. */
const heroBadges = [
  { icon: ShieldCheck, lines: ["Regulatory", "Approvals"], x: 56.4, y: 22.8, side: "bottom" },
  { icon: FileCheck2, lines: ["MDR 2017", "Compliance"], x: 81.5, y: 7.5, side: "right" },
  { icon: ClipboardCheck, lines: ["CDSCO", "Licenses"], x: 52.9, y: 59.6, side: "bottom" },
  { icon: Globe, lines: ["Global Standards", "Local Access"], x: 90.2, y: 42.6, side: "bottom" },
] as const;

const importRegistrations = [
  { icon: FileText, name: "Class A Import Registration as per GSR 777(E)", desc: "Non-measuring & non-sterile devices.", link: "/services/india/class-a-import-registration-as-per-gsr-777e" },
  { icon: ClipboardList, name: "Import License for Predicate Medical Devices", desc: "Forms MD-14, MD-15 for approved devices.", link: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15" },
  { icon: ShieldCheck, name: "Import Authorization for Investigational Devices", desc: "Forms MD-18, MD-19 for clinical trials.", link: "/services/india/investigational-devices-in-govt-hospitals-forms-md-18-md-19" },
  { icon: BadgeCheck, name: "Import Authorization for Novel Medical Devices IVDs", desc: "Forms MD-26, MD-27 for new innovations.", link: "/services/india/import-authorization-for-novel-ivds-md-26-and-md-27" },
  { icon: LineChart, name: "Import Permission for IVD Clinical Evaluations", desc: "Forms MD-24, MD-25 for performance testing.", link: "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25" },
  { icon: Microscope, name: "Import License for IVD Testing & Evaluation", desc: "Forms MD-16, MD-17 for quality checks.", link: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17" },
  { icon: User, name: "Personal Use Medical Device Import License", desc: "Forms MD-20, MD-21 for individual patients.", link: "/services/india/patient-personal-use-device-import-forms-md-20-md-21" },
] as const;

const manufacturingRegistrations = [
  { icon: Factory, name: "Manufacturing Licenses for Class C & D Medical Devices", desc: "Forms MD-7, MD-9 for high-risk devices.", link: "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9" },
  { icon: Settings2, name: "Manufacturing Licenses for Class A & B Medical Devices", desc: "Forms MD-3, MD-5 for low-risk devices.", link: "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5" },
  { icon: FileCheck2, name: "Manufacturing Registration for Class A Devices", desc: "Simplified registration as per GSR 777(E).", link: "/services/india/class-a-manufacturing-registration-gsr-777e" },
  { icon: Handshake, name: "Loan Licenses for Class C & D Devices", desc: "Forms MD-8, MD-10 for third-party manufacturing.", link: "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10" },
  { icon: Building2, name: "Loan Licenses for Class A & B Devices", desc: "Forms MD-4, MD-6 for third-party manufacturing.", link: "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6" },
] as const;

const cdscoCertificates = [
  { icon: Award, name: "MD-42 Certificate (Medical Device Registration)", desc: "Formal registration certificate from CDSCO.", link: "/services/india/md-42-medical-device-registration-certificate" },
  { icon: Gavel, name: "Non-Conviction Certificate (NCC)", desc: "Declares no regulatory convictions on record.", link: "/services/india/non-conviction-certificate-ncc" },
  { icon: TrendingUp, name: "Market Standing Certificate (MSC)", desc: "Proof of the product's standing in the market.", link: "/services/india/market-standing-certificate-msc" },
  { icon: Hash, name: "Neutral Code Certificate (Special Code)", desc: "Special coding for unbranded exports.", link: "/services/india/neutral-code-certificate-special-code" },
  { icon: Globe2, name: "Free Sale Certificate (FSC)", desc: "Confirms devices are freely sold in India.", link: "/services/india/free-sale-certificate-fsc" },
] as const;

const crossFunctionalServices = [
  { icon: Pill, name: "Drug Licenses for Importers (Form 10 & Form 41)", desc: "CDSCO registration certificates, import permits & AIR representation.", link: "/services/drug-licenses-importers-india-form-10-form-41" },
  { icon: Radio, name: "WPC Framework & ETA for Wireless Medical Devices", desc: "Equipment Type Approval (ETA), DPL licenses & RF test compliance.", link: "/services/wpc-approval-wireless-medical-devices-india" },
  { icon: Activity, name: "PC-PNDT Certificate for Ultrasound & Imaging Devices", desc: "Statutory Form A & Form B registration under the PC-PNDT Act, 1994.", link: "/services/pc-pndt-registration-consultant-certificate-india" },
  { icon: Landmark, name: "Import Export Code (IEC) & AD Code Registration", desc: "DGFT registration and ICEGATE port-wise bank AD code linking.", link: "/services/iec-ad-code-registration-india" },
] as const;

type ServiceItem = { icon: LucideIcon; name: string; desc: string; link: string };

function ServiceGroup({
  icon: Icon,
  title,
  description,
  items,
  fullBleedBg = false,
  bgImage = imgGlobeNetwork,
  bgPosition = "70% 20%",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  items: readonly ServiceItem[];
  fullBleedBg?: boolean;
  bgImage?: string;
  bgPosition?: string;
}) {
  return (
    <>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eef3fb] to-[#f8fafc] px-6 py-12 sm:px-10 sm:py-14 lg:py-16">
      {fullBleedBg ? (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] w-full select-none object-cover opacity-95 md:inset-0 md:h-full"
          style={{ objectPosition: bgPosition }}
        />
      ) : (
        <img loading="lazy" decoding="async"
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 w-[640px] max-w-none select-none opacity-90 sm:w-[780px] lg:-right-8 lg:-top-12 lg:w-[900px]"
        />
      )}
      <div className="relative z-10">
        <div className="flex items-start gap-5 mb-10">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100/70 ring-8 ring-blue-50/70">
            <Icon className="h-7 w-7 text-blue-600" />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#0f2340] tracking-tight">{title}</h3>
            <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-xl">{description}</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgba(15,35,64,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,35,64,0.14)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                <item.icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h4 className="font-bold text-[#0f2340] text-[15px] leading-snug">{item.name}</h4>
              <span className="my-3 block h-[2px] w-7 bg-blue-500 transition-all duration-300 group-hover:w-12" />
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.desc}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-blue-600 text-sm font-bold">Read More</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

export const Route = createFileRoute("/services/cdsco-medical-device-registration-india")({
  component: IndiaCDSCOPage,
  head: () => ({
    meta: [
      { title: "CDSCO Medical Device Consultant India | NKB Regovanta" },
      { name: "description", content: "Premier CDSCO medical device regulatory consultancy in India: import licences (MD-14/15), manufacturing (MD-3/9), and Indian Authorized Agent services." },
      { property: "og:title", content: "CDSCO Medical Device Consultant India | NKB Regovanta" },
      { property: "og:description", content: "Premier CDSCO medical device regulatory consultancy in India: import licences (MD-14/15), manufacturing (MD-3/9), and Indian Authorized Agent services." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CDSCO Medical Device Consultant India | NKB Regovanta" },
      { name: "twitter:description", content: "Premier CDSCO medical device regulatory consultancy in India: import licences (MD-14/15), manufacturing (MD-3/9), and Indian Authorized Agent services." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india" },
    ],
  }),
});

function IndiaCDSCOPage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: `[{"@context":"https://schema.org","@type":"Service","name":"CDSCO Medical Device Regulatory Consulting India","url":"https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india","description":"Expert CDSCO medical device import and manufacturing licence consulting in India. MD-14, MD-15, GSR 777(E), Class A-D device registration, IVD licensing, and post-market compliance.","provider":{"@type":"ProfessionalService","name":"NKB Regovanta Solutions Pvt. Ltd.","url":"https://www.nkbregovanta.com"}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.nkbregovanta.com"},{"@type":"ListItem","position":2,"name":"Services","item":"https://www.nkbregovanta.com/services"},{"@type":"ListItem","position":3,"name":"India CDSCO","item":"https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india"}]}]` }}
      />
      {/* HERO SECTION */}
      <h1 data-lock-h1 className="sr-only">
              <span className="text-[#0b3a96]">CDSCO</span> Medical Device{" "}<br />
              Registration in India
            </h1>
      <section className="bg-[#f7f9fc]">
        {/* Desktop: text overlaid on the artwork, sized in container units so it scales with it */}
        <div className="@container relative hidden md:block">
          <img width={1942} height={745} src={heroImg} alt="CDSCO medical device registration and licensing in India - NKB Regovanta" loading="eager" fetchPriority="high" decoding="async" className="block w-full" />

          <div className="absolute inset-y-0 left-0 flex w-[48cqw] flex-col justify-start pt-[3.2cqw] pl-[6.6cqw]">
            <p aria-hidden="true" className="font-display text-[3.1cqw] font-bold leading-[1.18] text-[#0f2340]">
              <span className="text-[#0b3a96]">CDSCO</span> Medical Device
              <br />
              Registration in India
            </p>
            <div className="mt-[1.6cqw] flex items-center gap-[0.4cqw]">
              <span className="h-[0.2cqw] w-[3.5cqw] rounded-full bg-[#ff6b1a]" />
              <span className="h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#c9d3e0]" />
              <span className="h-[0.2cqw] w-[3.5cqw] rounded-full bg-[#0f9d3a]" />
            </div>
            <p className="mt-[1.5cqw] max-w-[39cqw] text-[clamp(15px,1.55cqw,20px)] font-medium leading-[1.6] text-[#16263d]">
              Expert CDSCO consultancy services for medical device import licenses, manufacturing licenses, MDR 2017 compliance, and seamless regulatory approvals in India.
            </p>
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
        <div className="md:hidden px-4 pt-6 pb-4 sm:px-6">
          <p aria-hidden="true" className="font-display text-3xl font-bold leading-tight text-[#0f2340] sm:text-4xl">
            <span className="text-[#0b3a96]">CDSCO</span> Medical Device Registration in India
          </p>
          <div className="mt-4 flex items-center gap-1.5">
            <span className="h-[3px] w-12 rounded-full bg-[#ff6b1a]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9d3e0]" />
            <span className="h-[3px] w-12 rounded-full bg-[#0f9d3a]" />
          </div>
          <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#16263d]">
            Expert CDSCO consultancy services for medical device import licenses, manufacturing licenses, MDR 2017 compliance, and seamless regulatory approvals in India.
          </p>
          <img width={1942} height={745} src={heroImg} alt="CDSCO medical device registration and licensing in India - NKB Regovanta" loading="eager" fetchPriority="high" decoding="async" className="mt-5 w-full rounded-xl" />
        </div>

      </section>

      {/* SCOPE & APPLICABILITY: PLAIN-ENGLISH CDSCO INTRODUCTION */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Scope &amp; Applicability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Understanding CDSCO Medical Device Registration in India
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Before filing on the SUGAM portal, here is how India&apos;s Medical Devices Rules, 2017 work, who needs an Authorized Indian Representative (AIR), and which device classes apply.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-8 flex flex-col justify-between shadow-md">
                <div className="space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                    Indian Regulatory Framework
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    What Is CDSCO &amp; MDR 2017 Licensing?
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                    Under the <strong>Drugs and Cosmetics Act, 1940</strong> and <strong>Medical Devices Rules, 2017 (MDR 2017)</strong>, every medical device and IVD manufactured or imported into India must be licensed through the <strong>Central Drugs Standard Control Organization (CDSCO)</strong> or State Licensing Authority (SLA) based on risk class.
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    to="/services/india/medical-device-licensing-and-regulatory-approvals-in-india"
                    className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors"
                  >
                    Explore Full MDR 2017 Guide <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 sm:p-8 space-y-4 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
                  Mandatory Requirement
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Who Needs an Authorized Agent (AIR) in India?
                </h3>
                <p className="text-sm sm:text-base text-[#16263d]">You must appoint an Indian Authorized Agent if you:</p>
                <ul className="space-y-3 pt-1">
                  {[
                    "Are an overseas manufacturer without a legal entity or wholesale licence in India",
                    "Plan to import Class A, B, C, or D medical devices or IVDs into India",
                    "Need to file Form MD-14 / MD-15 applications on the CDSCO SUGAM portal",
                    "Require local compliance, query resolution, and post-approval representation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-[#1b3152]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-white p-7 sm:p-8 space-y-5 shadow-sm">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                    Our Clients
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                    Who We Work With
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Download, label: "Global Importers & Foreign OEMs" },
                    { icon: Factory, label: "Indian Medical Device Manufacturers" },
                    { icon: Microscope, label: "IVD & Diagnostic Kit Brands" },
                    { icon: Building2, label: "Distributors & Healthcare Startups" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center gap-3 rounded-xl border border-[#dce4f0] bg-[#f8fafd] p-4"
                    >
                      <div className="h-10 w-10 rounded-lg bg-[#0e2448] text-[#d4b06a] flex items-center justify-center shrink-0">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-extrabold text-[#0e2448] leading-snug">
                        {c.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border border-[#cbd6e6] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-sm">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                      Full Risk Spectrum (MDR 2017)
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                      Device Classes in India
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { cls: "Class A", note: "Low Risk · State / GSR 777(E)" },
                      { cls: "Class B", note: "Low-Moderate · SLA / CDSCO" },
                      { cls: "Class C", note: "Moderate-High · CDSCO" },
                      { cls: "Class D", note: "High Risk · CDSCO" },
                    ].map((item) => (
                      <div
                        key={item.cls}
                        className="rounded-xl border border-[#b7cae2] bg-[#eef4fc] px-4 py-3"
                      >
                        <p className="text-base font-extrabold text-[#0e2448]">{item.cls}</p>
                        <p className="text-xs font-semibold text-[#16263d] mt-0.5">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-[#e5ebf3] text-xs sm:text-sm font-semibold text-[#16263d]">
                  Covering Import (MD-14/15), Manufacturing (MD-3 to MD-10), Test (MD-12/13, MD-16/17) &amp; New Devices (MD-26 to MD-29)
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>


      {/* 3 PATHWAY CARDS (For Importer | For Manufacturer | Authorized Agent in India) */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#d6e0ee]">
        {/* 3 Big Hero Pathway Options FIRST & Elevated (For Importer | For Manufacturer | Authorized Agent in India) */}
        <div className="relative z-20 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-2">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* 1. For Importer */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0e2448]/18 border-t-[5px] border-t-[#c29b57] bg-white p-5 sm:p-6 shadow-[0_14px_36px_rgba(14,36,72,0.11)] ring-1 ring-[#c29b57]/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e2448] hover:border-t-[#c29b57] hover:shadow-[0_20px_46px_rgba(14,36,72,0.18)]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0e2448] to-[#163a72] text-[#e5c27b] shadow-sm">
                    <Download className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#c29b57]/45 bg-[#fdf7ea] px-3 py-1 text-right text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8f6a27]">
                    Medical Devices &amp; IVD Imports
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                  For Importer
                </h2>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3e516b]">
                  MD-14/15 import licences, GSR 777(E) Class A registration, test licences (MD-16/17), clinical performance evaluations (MD-24/25) and novel IVD import clearances.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#d8e2f0] space-y-2.5">
                <Link
                  to="/india-regulatory-services/medical-device-for-importer"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      Medical Device Regulatory Services
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      MD-14/15, GSR 777(E) &amp; Import Clearances
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
                <Link
                  to="/india-regulatory-services/diagnostic-kit"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      In-Vitro Diagnostic Regulatory Services
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      MD-14/15, MD-16/17, MD-24/25 &amp; MD-26/27
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </div>

            {/* 2. For Manufacturer */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0e2448]/18 border-t-[5px] border-t-[#c29b57] bg-white p-5 sm:p-6 shadow-[0_14px_36px_rgba(14,36,72,0.11)] ring-1 ring-[#c29b57]/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e2448] hover:border-t-[#c29b57] hover:shadow-[0_20px_46px_rgba(14,36,72,0.18)]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0e2448] to-[#163a72] text-[#e5c27b] shadow-sm">
                    <Factory className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#c29b57]/45 bg-[#fdf7ea] px-3 py-1 text-right text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8f6a27]">
                    Medical Devices &amp; IVD Mfg
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                  For Manufacturer
                </h2>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3e516b]">
                  MD-3/5 &amp; MD-7/9 manufacturing licences, loan licences (MD-4/6, MD-8/10), Class A GSR 777(E) manufacturing registration and export certificates (FSC, MSC, Neutral Code, NCC).
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#d8e2f0] space-y-2.5">
                <Link
                  to="/india-regulatory-services/medical-device-for-manufacturer"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      Medical Device Regulatory Services
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      MD-3/5/7/9, Loan Licences &amp; Certificates
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
                <Link
                  to="/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      In-Vitro Diagnostic Regulatory Services
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      IVD Mfg MD-5/9, Loan MD-6/10 &amp; MD-24/25
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </div>

            {/* 3. Authorized Agent in India */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0e2448]/18 border-t-[5px] border-t-[#c29b57] bg-white p-5 sm:p-6 shadow-[0_14px_36px_rgba(14,36,72,0.11)] ring-1 ring-[#c29b57]/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e2448] hover:border-t-[#c29b57] hover:shadow-[0_20px_46px_rgba(14,36,72,0.18)]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0e2448] to-[#163a72] text-[#e5c27b] shadow-sm">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#c29b57]/45 bg-[#fdf7ea] px-3 py-1 text-right text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8f6a27]">
                    AIR, SUGAM &amp; Approvals
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                  Authorized Agent in India
                </h2>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3e516b]">
                  Independent Authorised Indian Representative holding compliant MD-41/42 licences to coordinate CDSCO SUGAM applications, retain licence ownership independently from distributors, and manage post-market duties.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#d8e2f0] space-y-2.5">
                <Link
                  to="/services/india/authorized-agent-in-india"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      Authorized Agent Representation Overview
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      Power of Attorney, Licence Holding &amp; SUGAM
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
                <Link
                  to="/services/india/medical-device-licensing-and-regulatory-approvals-in-india"
                  className="group/link flex items-center justify-between gap-3 rounded-xl border border-[#c5d2e6] bg-[#f2f6fc] px-3.5 py-2.5 text-[#0e2448] transition-all duration-200 hover:border-[#0e2448] hover:bg-[#0e2448] hover:text-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13.5px] font-extrabold leading-snug">
                      CDSCO Licensing &amp; AIR Services
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#475b75] group-hover/link:text-white/85">
                      MD-14/15 Import Approvals &amp; MD-42 Wholesale
                    </div>
                  </div>
                  <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-md bg-[#0e2448] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors group-hover/link:bg-[#c29b57] group-hover/link:text-[#0a192f]">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Primary Action Strip after the 3 Big Pathway Cards */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0e2448] to-[#1055b5] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
            >
              <span>Consult Our CDSCO Experts</span>
              <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
            </Link>
            <Link
              to="/services/india/medical-device-licensing-and-regulatory-approvals-in-india"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0e2448]/25 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0e2448] shadow-xs transition-colors hover:border-[#0e2448] hover:bg-blue-50/50"
            >
              <span>Medical Device Regulatory Services</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57]" />
            </Link>
            <Link
              to="/india-regulatory-services/diagnostic-kit"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0e2448]/25 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0e2448] shadow-xs transition-colors hover:border-[#0e2448] hover:bg-blue-50/50"
            >
              <span>IVD Regulatory Services</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57]" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-navy leading-tight">
                CDSCO Simplified: <br/> Your Entry to the Indian Market
              </h2>
              <p className="text-gray-700 leading-relaxed">
                The <strong>Central Drugs Standard Control Organization (CDSCO)</strong> stands as the vigilant gatekeeper of India's booming medical device market. Governed by the stringent Drugs and Cosmetics Act, 1940, and the Medical Devices Rules, 2017, CDSCO’s mandate is clear: ensure every medical device entering or manufactured in India meets the highest global benchmarks for safety, quality, and efficacy.
              </p>
              <p className="text-gray-700 leading-relaxed">
                For global and domestic innovators, navigating CDSCO’s intricate regulations - from precise device classification and exhaustive documentation to mastering the <strong>CDSCO Sugam portal</strong> and adapting to evolving guidelines - can be the most significant barrier to market entry and growth.
              </p>
              <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100 mt-8">
                <h3 className="font-bold text-navy mb-3">Redefining the Journey</h3>
                <p className="text-sm text-gray-700">
                  We don’t just guide you through compliance; we fast-track your success. Our deep-seated expertise and strategic insights cut through complexity, transforming regulatory hurdles into streamlined pathways. With NKB Regovanta, your devices achieve rapid, confident, and enduring market access.
                </p>
              </div>
            </div>
            <img width={1672} height={941}
              src={imgWorldAccess}
              alt="India connected to the United States, Canada, United Kingdom, European Union and Australia - NKB Regovanta"
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl border border-gray-100 shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* SUGAM PORTAL SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0c1f4d] via-navy to-[#081430] py-16 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(2px 2px at 8% 22%, #fff, transparent), radial-gradient(1.5px 1.5px at 15% 78%, #fff, transparent), radial-gradient(2.5px 2.5px at 22% 45%, #fff, transparent), radial-gradient(1.5px 1.5px at 30% 12%, #fff, transparent), radial-gradient(2px 2px at 38% 85%, #fff, transparent), radial-gradient(1.5px 1.5px at 45% 30%, #fff, transparent), radial-gradient(2.5px 2.5px at 52% 65%, #fff, transparent), radial-gradient(1.5px 1.5px at 60% 8%, #fff, transparent), radial-gradient(2px 2px at 67% 50%, #fff, transparent), radial-gradient(1.5px 1.5px at 74% 88%, #fff, transparent), radial-gradient(2.5px 2.5px at 80% 25%, #fff, transparent), radial-gradient(1.5px 1.5px at 87% 65%, #fff, transparent), radial-gradient(2px 2px at 93% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 97% 80%, #fff, transparent), radial-gradient(2px 2px at 5% 55%, #fff, transparent), radial-gradient(1.5px 1.5px at 12% 92%, #fff, transparent), radial-gradient(2px 2px at 25% 68%, #fff, transparent), radial-gradient(1.5px 1.5px at 35% 55%, #fff, transparent), radial-gradient(2px 2px at 55% 92%, #fff, transparent), radial-gradient(1.5px 1.5px at 70% 40%, #fff, transparent), radial-gradient(2px 2px at 90% 45%, #fff, transparent)",
            opacity: 0.8,
          }}
        ></div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-3xl font-bold text-white mb-6">CDSCO MDONLINE SUGAM Registration</h2>
          <p className="text-lg text-white/80 leading-relaxed">
            In India’s evolving medical device sector, the <strong>CDSCOMDONLINE Portal</strong> stands as the indispensable online platform for all regulatory interactions. This intuitive system is designed to simplify and accelerate your licensing journey, enabling efficient application submissions, real-time status tracking, and secure approval acquisition. Our team expertly navigates this portal on your behalf.
          </p>
        </div>
      </section>

      {/* COMPREHENSIVE SERVICES MENU */}
      <section className="py-20 lg:py-24 bg-gray-50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Our CDSCO Services</h2>
            <p className="text-lg text-gray-600">
              Select a service below to explore specific requirements, processes, and how our expert consultants can facilitate your regulatory approvals.
            </p>
          </div>

          <div className="space-y-16">

            <ServiceGroup
              icon={Download}
              title="Import Registrations"
              description="End-to-end support for import-related approvals and licenses to ensure smooth and compliant market entry in India."
              items={importRegistrations}
              fullBleedBg
            />

            <ServiceGroup
              icon={Factory}
              title="Manufacturing Registrations"
              description="Complete regulatory support for setting up and licensing medical device manufacturing in India."
              items={manufacturingRegistrations}
              fullBleedBg
              bgImage={imgManufacturingBg}
              bgPosition="78% 55%"
            />

            <ServiceGroup
              icon={FileText}
              title="CDSCO Certificates"
              description="Official certificates and documentation that support regulatory compliance and market credibility."
              items={cdscoCertificates}
              fullBleedBg
              bgImage={imgCertificatesBg}
              bgPosition="100% 85%"
            />

            <ServiceGroup
              icon={Layers}
              title="Cross-Functional & Telecommunication Services"
              description="Comprehensive outsourced retainer programs and wireless spectrum approvals across WPC, FSSAI, BIS, and CDSCO."
              items={crossFunctionalServices}
              fullBleedBg
              bgImage={imgWorldAccess}
              bgPosition="80% 30%"
            />

          </div>
        </div>
      </section>

    </div>
  );
}


