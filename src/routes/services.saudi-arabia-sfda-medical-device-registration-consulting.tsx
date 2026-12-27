import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  FlaskConical,
  Languages,
  Monitor,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Syringe,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import saudiHeroImg from "@/assets/saudi-hero-riyadh.optimized.webp";
import saudiCleanImg from "@/assets/saudi-hero-clean.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";

export const Route = createFileRoute(
  "/services/saudi-arabia-sfda-medical-device-registration-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Saudi Arabia SFDA Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert Saudi Arabia SFDA regulatory consulting: MDMA marketing authorization, Saudi Authorized Representative (AR), MDS-REQ 1, and licensing.",
      },
      { property: "og:title", content: "Saudi Arabia SFDA Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert Saudi Arabia SFDA regulatory consulting: MDMA marketing authorization, Saudi Authorized Representative (AR), MDS-REQ 1, and licensing.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/saudi-arabia-sfda-medical-device-registration-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Saudi Arabia SFDA Consultant | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Expert Saudi Arabia SFDA regulatory consulting: MDMA marketing authorization, Saudi Authorized Representative (AR), MDS-REQ 1, and licensing.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/saudi-arabia-sfda-medical-device-registration-consulting",
      },
    ],
  }),
  component: SaudiArabiaHubPage,
});

const heroChecklist = [
  "SFDA Regulatory Strategy & Classification",
  "Testing Strategy & SFDA-Recognized Labs",
  "MDMA Application & Technical File (GHAD)",
  "IVD Registration & Performance Evidence",
  "Saudi Authorized Representative (AR) Services",
  "Post-Market Surveillance, Vigilance & FSCA",
  "Establishment Licensing (MDS-REQ 9)",
  "End-to-End Saudi Market Access Support",
];

const trustBarItems = [
  {
    icon: Target,
    title: "SFDA Regulatory Expertise",
    desc: "Experienced team with deep knowledge of Saudi regulations",
  },
  {
    icon: ShieldCheck,
    title: "End-to-End Support",
    desc: "From qualification to MDMA approval & post-market vigilance",
  },
  {
    icon: UserCheck,
    title: "Local AR Representation",
    desc: "Licensed Authorized Representative in the Kingdom",
  },
  {
    icon: TrendingUp,
    title: "Faster Approvals & Entry",
    desc: "Proven submission strategies for accelerated MDMA issuance",
  },
  {
    icon: Award,
    title: "Compliance You Can Trust",
    desc: "Strict adherence to MDS-REQ 1 & Medical Devices Law",
  },
];

const quickNavItems = [
  {
    title: "Regulatory Strategy & Classification",
    to: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    icon: Target,
  },
  {
    title: "MDMA Application & Technical File",
    to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    icon: FileText,
  },
  {
    title: "Authorized Representative Services",
    to: "/services/saudi-arabia/authorized-representative",
    icon: Users,
  },
  {
    title: "Establishment Licensing",
    to: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    icon: Building2,
  },
  {
    title: "Technical Documentation",
    to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    icon: BookOpen,
  },
  {
    title: "Testing & Laboratory Support",
    to: "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
    icon: FlaskConical,
  },
  {
    title: "Post-Market Compliance",
    to: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    icon: ShieldCheck,
  },
  {
    title: "Change, Variation & Renewals",
    to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    icon: RefreshCw,
  },
];

const services13 = [
  {
    num: "01",
    to: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    icon: Target,
    title: "1. SFDA Regulatory Strategy & Product Classification",
    bullets: [
      "Product classification (Class A, B, C, D) based on risk rules",
      "Identification of applicable guidance & technical requirements",
      "Regulatory roadmap with deliverables & compliance milestones",
      "Gap assessment & compliance strategy under MDS-REQ 1",
    ],
  },
  {
    num: "02",
    to: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    icon: FileText,
    title: "2. MDMA Application & Technical File Strategy",
    bullets: [
      "Application form & administrative data in GHAD",
      "Device description & intended use alignment",
      "Risk management file (ISO 14971) & Essential Principles",
      "QMS certificate (ISO 13485) & Free Sale Certificate (FSC)",
    ],
  },
  {
    num: "03",
    to: "/services/saudi-arabia/authorized-representative",
    icon: Users,
    title: "3. Saudi Authorized Representative Services",
    bullets: [
      "Legal representation & official SFDA correspondence",
      "Submission, follow-up & tracking in GHAD portal",
      "Receipt of official communications & technical queries",
      "Liaison during technical review, audits & renewals",
    ],
  },
  {
    num: "04",
    to: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    icon: Building2,
    title: "4. Medical Device Establishment Licensing & Local Supply Chain",
    bullets: [
      "Establishment license (Manufacturer / Importer / Distributor)",
      "Local site registration & approval under MDS-REQ 9",
      "QMS site compliance & warehouse storage review",
      "Local supply chain traceability & compliance",
    ],
  },
  {
    num: "05",
    to: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    icon: BookOpen,
    title: "5. Technical Documentation & Essential Principles",
    bullets: [
      "Device description, intended purpose & specifications",
      "Design & manufacturing process information",
      "Essential Principles checklist & verification evidence",
      "Biocompatibility, sterilization, electrical safety & EMC",
    ],
  },
  {
    num: "06",
    to: "/services/saudi-arabia/testing-strategy-and-laboratory-coordination-sfda",
    icon: FlaskConical,
    title: "6. Testing Strategy & Laboratory Coordination",
    bullets: [
      "Test plan based on risk, standards & device type",
      "Coordination with SFDA-recognized accredited labs",
      "Electrical safety, EMC, performance & reliability",
      "Biocompatibility & sterilization validation review",
    ],
  },
  {
    num: "07",
    to: "/services/saudi-arabia/ivd-registration-and-performance-evidence-sfda",
    icon: Syringe,
    title: "7. IVD Registration & Performance Evidence",
    bullets: [
      "IVD classification (Class A, B, C, D) by risk rules",
      "Analytical performance studies (LoD, specificity, precision)",
      "Clinical performance evaluation & comparator data",
      "Arabic labeling & Instructions for Use (IFU)",
    ],
  },
  {
    num: "08",
    to: "/services/saudi-arabia/samd-software-ai-and-cybersecurity-sfda",
    icon: Monitor,
    title: "8. SaMD / Software / AI & Cybersecurity",
    bullets: [
      "SaMD classification & GHAD submission strategy",
      "Software life cycle documentation (IEC 62304)",
      "Cybersecurity & data protection risk management",
      "AI/ML model transparency & clinical validation",
    ],
  },
  {
    num: "09",
    to: "/services/saudi-arabia/labeling-ifu-udi-and-advertising-compliance-sfda",
    icon: Languages,
    title: "9. Labeling, IFU, UDI & Advertising Compliance",
    bullets: [
      "Arabic labeling & IFU translation preparation",
      "Saudi-DI UDI assignment & database submission",
      "Packaging compliance & symbol standardisation",
      "Advertising & promotion compliance (MDS-REQ 8)",
    ],
  },
  {
    num: "10",
    to: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    icon: ShieldCheck,
    title: "10. Post-Market Surveillance, Vigilance & FSCA",
    bullets: [
      "PMS plan development & customer feedback tracking",
      "Adverse event reporting to SFDA vigilance portal",
      "Field Safety Corrective Actions (FSCA) & Recall support",
      "Trend analysis & Annual PMS report preparation",
    ],
  },
  {
    num: "11",
    to: "/services/saudi-arabia/sfda-inspection-and-quality-system-readiness",
    icon: Search,
    title: "11. SFDA Inspection & QMS Readiness",
    bullets: [
      "Pre-audit gap assessment & mock inspections",
      "QMS readiness (MDS-REQ 10 / ISO 13485)",
      "Internal audit & management review support",
      "Supplier & CAPA audit readiness & close-out",
    ],
  },
  {
    num: "12",
    to: "/services/saudi-arabia/changes-renewal-and-lifecycle-support-sfda",
    icon: RefreshCw,
    title: "12. Changes, Variations, Renewal & Lifecycle Support",
    bullets: [
      "Change classification & regulatory impact assessment",
      "Variation submission via GHAD portal",
      "MDMA registration & establishment license renewal",
      "Technical file updates & lifecycle maintenance",
    ],
  },
  {
    num: "13",
    to: "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
    icon: AlertTriangle,
    title: "13. SFDA Queries, Deficiency Response & Technical Review",
    bullets: [
      "Handling SFDA inquiries & deficiency letters",
      "Deficiency response & technical rebuttal drafting",
      "Technical review meetings & liaison support",
      "Document re-submission & structured closure",
    ],
  },
];

const sfdaWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Strategy & Classification",
    shortDesc: "Class A-D & MDMA pathway",
    owner: "SFDA Strategy Team",
    typicalTiming: "",
    detail:
      "Confirm product status, intended purpose, classification and Saudi market-access route.",
    deliverables: [
      "SFDA Class A-D classification memo",
      "MDS-REQ 1 pathway & AR plan",
    ],
    learnMoreTo: "/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification",
    learnMoreLabel: "Learn more about SFDA Classification",
  },
  {
    step: "02",
    title: "Dossier Preparation",
    shortDesc: "Technical file & Arabic IFU",
    owner: "Technical Writing Team",
    typicalTiming: "",
    detail:
      "Compile technical file, Essential Principles mapping, QMS and Arabic translations.",
    deliverables: [
      "Essential Principles & ISO 14971 file",
      "Bilingual Arabic/English IFU check",
    ],
    learnMoreTo: "/services/saudi-arabia/technical-documentation-and-essential-principles-sfda",
    learnMoreLabel: "Learn more about Technical Documentation",
  },
  {
    step: "03",
    title: "Submission to SFDA",
    shortDesc: "GHAD filing via Saudi AR",
    owner: "Authorized Representative",
    typicalTiming: "",
    detail:
      "Submit MDMA application via unified GHAD electronic portal through Saudi AR.",
    deliverables: [
      "GHAD electronic MDMA submission",
      "Legalized AR mandate alignment",
    ],
    learnMoreTo: "/services/saudi-arabia/mdma-application-and-technical-file-strategy",
    learnMoreLabel: "Learn more about MDMA Application",
  },
  {
    step: "04",
    title: "SFDA Review & Queries",
    shortDesc: "Resolve technical deficiencies",
    owner: "Query Defense Team",
    typicalTiming: "",
    detail:
      "Respond to technical questions, deficiency letters and inspection observations.",
    deliverables: [
      "Root-cause query response matrix",
      "Harmonized technical file updates",
    ],
    learnMoreTo: "/services/saudi-arabia/sfda-queries-deficiency-response-and-technical-review-support",
    learnMoreLabel: "Learn more about Query Responses",
  },
  {
    step: "05",
    title: "Approval (MDMA)",
    shortDesc: "Marketing authorization issued",
    owner: "Saudi AR & Importer Leads",
    typicalTiming: "",
    detail:
      "Receive official Medical Devices Marketing Authorization certificate from SFDA.",
    deliverables: [
      "Active MDMA certificate verification",
      "Importer & port clearance readiness",
    ],
    learnMoreTo: "/services/saudi-arabia/medical-device-establishment-licensing-and-local-supply-chain",
    learnMoreLabel: "Learn more about Establishment Licensing",
  },
  {
    step: "06",
    title: "Post-Market Compliance",
    shortDesc: "Vigilance, UDI & renewals",
    owner: "Post-Market Team",
    typicalTiming: "",
    detail:
      "Maintain vigilance, Saudi-DI UDI, FSCA, renewals, and lifecycle change control.",
    deliverables: [
      "NCMDR vigilance & FSCA workflows",
      "Saudi-DI UDI & renewal tracking",
    ],
    learnMoreTo: "/services/saudi-arabia/post-market-surveillance-vigilance-and-field-safety-actions-sfda",
    learnMoreLabel: "Learn more about SFDA Vigilance",
  },
];

const riskClasses = [
  {
    cls: "Class A",
    risk: "Low Risk",
    accent: "border-t-[#0b7261]",
    badge: "bg-[#e6f4f1] text-[#0b7261]",
    desc: "Includes general non-invasive devices and Class A sterile, measuring, or reusable surgical instruments requiring MDMA technical evidence.",
  },
  {
    cls: "Class B",
    risk: "Low - Moderate Risk",
    accent: "border-t-[#1d4f91]",
    badge: "bg-[#e8f0fb] text-[#1d4f91]",
    desc: "Moderate-risk devices and IVDs requiring structured MDS-REQ 1 technical documentation, risk files, and Essential Principles proof.",
  },
  {
    cls: "Class C",
    risk: "Moderate - High Risk",
    accent: "border-t-[#b4832c]",
    badge: "bg-[#fcf3e1] text-[#8c641e]",
    desc: "Higher-risk active, invasive, or diagnostic products undergoing deeper clinical/performance evaluation and QMS verification.",
  },
  {
    cls: "Class D",
    risk: "Highest Risk",
    accent: "border-t-[#0e2448]",
    badge: "bg-[#e6ebf4] text-[#0e2448]",
    desc: "Implantable, life-sustaining, and critical public-health IVDs subject to highest SFDA technical review and post-market scrutiny.",
  },
];

const faqs = [
  {
    q: "What is MDMA in Saudi Arabia?",
    a: "MDMA is the Saudi Food and Drug Authority marketing authorization for medical devices that are permitted to be placed on the Saudi market. The route is supported by device classification, technical documentation, safety and performance evidence and the applicable local regulatory structure.",
  },
  {
    q: "How are medical devices classified in Saudi Arabia?",
    a: "SFDA uses a risk-based Class A, B, C and D framework. The manufacturer is responsible for determining the applicable class and rule, considering intended purpose, risk, duration, invasiveness and other device characteristics.",
  },
  {
    q: "How are IVDs classified in Saudi Arabia?",
    a: "IVD medical devices are classified as Class A, B, C or D based on individual and public-health risk. The intended purpose, analyte or marker, clinical context and target population are central to the classification.",
  },
  {
    q: "Does an overseas manufacturer need a Saudi Authorized Representative?",
    a: "A manufacturer established outside Saudi Arabia must operate through the applicable Saudi Authorized Representative framework. The AR is a Saudi-based legal person authorized to represent the manufacturer with respect to the Medical Devices Law and its Implementing Regulation.",
  },
  {
    q: "Is an Authorized Representative the same as an importer?",
    a: "No. The Authorized Representative is the manufacturer's legal regulatory representative in the Kingdom, while importers and distributors perform supply-chain activities and have their own establishment and compliance obligations under MDS-REQ 9.",
  },
  {
    q: "What is included in the MDMA technical file?",
    a: "The technical file can include device description, intended purpose, classification rationale, essential-principles evidence, risk management, verification and validation, clinical or performance evidence, QMS information, labeling and other product-specific evidence required by MDS-REQ 1.",
  },
  {
    q: "Can NKB Regovanta coordinate testing laboratories?",
    a: "Yes. Where external testing is required, we can help define the regulatory testing strategy, coordinate with established laboratories, review study protocols and assess resulting reports for use in the Saudi regulatory dossier.",
  },
  {
    q: "Can an existing EU or FDA dossier be reused for Saudi Arabia?",
    a: "Existing international evidence may often be leveraged, but it should be mapped against SFDA requirements, the Saudi classification, intended purpose, essential principles, local labeling and current technical-file expectations.",
  },
  {
    q: "Does SFDA regulate post-market safety after MDMA approval?",
    a: "Yes. SFDA monitors devices throughout the lifecycle. Manufacturers and local regulatory stakeholders must maintain systems for complaints, incidents, adverse-event assessment, field safety corrective actions and other post-market obligations.",
  },
  {
    q: "Can changes after approval affect the MDMA?",
    a: "Yes. Changes to intended purpose, design, software, manufacturing, suppliers, sterilization, labeling, performance evidence or local representation may affect the technical file or regulatory record and should be assessed before implementation.",
  },
  {
    q: "Does SFDA inspect medical-device establishments?",
    a: "Yes. SFDA has requirements for establishment licensing, inspections and quality-management systems (MDS-REQ 10). The inspection scope depends on the establishment activity and applicable regulatory requirements.",
  },
  {
    q: "Are medical-device advertisements regulated in Saudi Arabia?",
    a: "Yes. Medical-device advertising and awareness/charitable campaigns are subject to SFDA controls (MDS-REQ 8), and promotional claims should remain consistent with the authorized intended purpose and supporting evidence.",
  },
];

function SaudiArabiaHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Saudi Arabia SFDA Medical Device Regulatory Consulting",
            provider: {
              "@type": "Organization",
              name: "NKB Regovanta",
              url: "https://www.nkbregovanta.com",
            },
            serviceType: "SFDA MDMA Registration & Authorized Representative Consulting",
            description:
              "Comprehensive Saudi Arabia SFDA consulting for Medical Devices and IVDs including MDMA applications and Saudi Authorized Representative services.",
            areaServed: "Saudi Arabia",
          }),
        }}
      />

      {/* 1. DISTINCT SAUDI ARABIA WARM IVORY-SAND & EMERALD ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fbf8f1] via-[#f2f5f0] to-[#e4ede7] border-b border-[#c5d6cc]">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0a5c3d] via-[#d4b06a] to-[#0e2448]" />
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#0a5c3d]/8 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5">
              <div className="inline-block border-b-2 border-[#0a5c3d] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0a5c3d]">
                  Saudi Arabia - SFDA &amp; GHAD Market Access
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-tight text-[#071f18]"
              >
                Saudi Arabia SFDA Medical Device Registration &amp; MDMA
              </h1>

              <p className="text-base sm:text-lg font-bold text-[#8c641e]">
                Your Partner for Successful Market Access in Saudi Arabia
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#1a332a] max-w-2xl">
                We help medical device, IVD and software manufacturers achieve SFDA registration, MDMA approval and long-term compliance in Saudi Arabia through expert strategy, robust documentation and end-to-end regulatory support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {heroChecklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#112c23]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0a5c3d]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0a5c3d] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#08452e] hover:-translate-y-0.5"
                >
                  Discuss Your Saudi Strategy <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
                </Link>
                <a
                  href="#sfda-services"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0a5c3d]/35 bg-white px-6 py-3.5 text-sm font-bold text-[#071f18] transition-all hover:border-[#0a5c3d] hover:text-[#0a5c3d]"
                >
                  Our Saudi Services <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border-2 border-[#d4b06a]/55 bg-[#d4b06a]/15" />
                <div className="relative overflow-hidden rounded-2xl border border-[#b8cfc2] bg-white shadow-2xl">
                  <img
                    src={saudiHeroImg}
                    alt="SFDA Medical Device Registration Saudi Arabia Riyadh"
                    className="w-full h-[290px] sm:h-[360px] lg:h-[400px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 2. 5-ITEM STRENGTHS GRID (Balanced Spacious 3+2) */}
      <section className="bg-white border-b border-[#d6e0ee] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {trustBarItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`${
                    idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                  } group flex items-start gap-5 rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0a5c3d] text-[#f3dca6] shadow-xs transition-colors group-hover:bg-[#0e2448]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-display text-lg sm:text-[1.25rem] font-extrabold leading-snug text-[#0e2448]">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EditorialStatsBand
        heading="Experience Matters. Why Companies Trust NKB Regovanta."
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "13", label: "Dedicated Saudi SFDA & MDMA Service Pages" },
          { valueMain: "A", valueAccent: "-D", label: "Full Risk-Class Coverage via GHAD Portal" },
        ]}
      />

      {/* 3. ABOUT SFDA, LEGAL FRAMEWORK, OBLIGATIONS & WHY CHOOSE (UP TOP, ZERO DUPLICATES) */}
      <section
        id="sfda-overview"
        className="py-14 lg:py-16 bg-gradient-to-b from-[#eef4fc] via-[#f6f9fd] to-white border-b border-[#d6e0ee]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Saudi Regulatory Foundation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Kingdom of Saudi Arabia Medical Device Framework
            </h2>
          </CosmeticReveal>

          {/* Row 1: About SFDA + Mandatory Entry Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <CosmeticReveal direction="left" className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0a1d3d] via-[#0e2750] to-[#16386e] text-white p-7 sm:p-9 shadow-lg flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block border-b border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3dca6]">
                    National Regulatory Authority
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    About SFDA
                  </h3>
                  <p className="text-base sm:text-[17px] leading-relaxed text-blue-100/95">
                    The Saudi Food and Drug Authority (SFDA) regulates medical devices, IVDs, and software in the Kingdom of Saudi Arabia under the Medical Devices Law and its Implementing Regulation. All devices must obtain Medical Devices Marketing Authorization (MDMA) through the unified GHAD electronic system before importation, marketing, or distribution.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/15">
                  <a
                    href="https://www.sfda.gov.sa/en"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors"
                  >
                    Visit sfda.gov.sa <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-white p-7 sm:p-8 shadow-md flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                    Mandatory Entry Requirements
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mt-2">
                    Core Access Pillars
                  </h3>
                </div>
                <ul className="space-y-3 text-sm sm:text-[15px] text-[#16263d]">
                  {[
                    "Licensed Saudi Authorized Representative (AR) with legalized mandate",
                    "MDMA technical file submission via SFDA's GHAD electronic portal",
                    "Valid ISO 13485 QMS evidence & MDS-REQ 9 establishment licensing",
                    "Bilingual Arabic/English labeling & Saudi-DI UDI compliance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b7261] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 2: Legal Framework, Post-Market Obligations, Inspections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  SFDA Legal Framework
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#16263d]">
                  {[
                    "Medical Devices Law & Implementing Regulation",
                    "MDS-REQ 1 - MDMA & Technical File",
                    "MDS-REQ 8 - Advertising & Promotion",
                    "MDS-REQ 9 - Establishment Licensing",
                    "MDS-REQ 10 - QMS & Inspections",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b7261] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="up">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  Post-Market &amp; NCMDR Obligations
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#16263d]">
                  {[
                    "Maintain active PMS & complaint handling",
                    "Report adverse events via NCMDR / vigilance portal",
                    "Execute Field Safety Corrective Actions (FSCA)",
                    "Keep Saudi-DI UDI records accurate",
                    "Assess changes before implementation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b7261] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right">
              <div className="h-full rounded-2xl border-2 border-[#d4b06a]/65 bg-gradient-to-br from-[#fffaf0] to-[#f9efd8] p-7 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#8c641e] text-white">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-3">
                    SFDA Inspections &amp; Audits
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                    SFDA inspects Authorized Representatives, importers, distributors, warehouses, and manufacturers under MDS-REQ 10. Maintain objective records, ISO 13485 evidence, and CAPA traceability ready for audit.
                  </p>
                </div>
                <Link
                  to="/services/saudi-arabia/sfda-inspection-and-quality-system-readiness"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0e2448] hover:text-[#a67c2e] transition-colors"
                >
                  SFDA Inspection Readiness <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 3: Why Choose NKB Regovanta + Ready to Enter Saudi Market */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <CosmeticReveal direction="left" className="lg:col-span-6">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-9 shadow-lg">
                <h3 className="font-display text-2xl font-extrabold text-white mb-5">
                  Why Choose NKB Regovanta for Saudi Arabia?
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-blue-50/95">
                  {[
                    "Deep expertise in SFDA regulations & MDMA pathway",
                    "Strong local presence through our Authorized Representative",
                    "Proven track record for MD, IVD, SaMD & AI devices",
                    "End-to-end regulatory & compliance support",
                    "Practical, risk-based & business-focused approach",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#d4b06a] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-6">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-white p-7 sm:p-9 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-4 max-w-sm">
                  <h3 className="font-display text-2xl font-extrabold text-[#0e2448]">
                    Ready to Enter the Saudi Market?
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                    Partner with NKB Regovanta for seamless SFDA registration, compliance and market success.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-[#f3dca6] hover:bg-[#16386e] transition-colors shadow-sm"
                  >
                    Contact Our Saudi Experts Today! <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="w-40 sm:w-44 shrink-0 overflow-hidden rounded-xl border border-[#dce4f0]">
                  <img
                    src={saudiCleanImg}
                    alt="Saudi Arabia SFDA Market Access"
                    loading="lazy"
                    className="w-full h-32 object-cover"
                  />
                </div>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 4. CORE SFDA & MDMA SERVICES (Spacious 4x2 Quick-Nav Grid) */}
      <section className="bg-white border-b border-[#d6e0ee] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0a5c3d]">
              Quick Access
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Our Core SFDA &amp; MDMA Regulatory Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {quickNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center gap-4 rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f6f9fd] to-[#ebf2fa] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0a5c3d] text-[#f3dca6] shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-extrabold text-[#0e2448] leading-snug group-hover:text-[#0a5c3d] transition-colors">
                      {item.title}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#8c641e]">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ALL 13 SFDA REGULATORY SERVICES */}
      <section id="sfda-services" className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Full Service Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Complete SFDA Regulatory Services Suite
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services13.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="group flex flex-col justify-between rounded-2xl border border-[#c2d2e6] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-lg font-black text-[#c2d2e6] group-hover:text-[#d4b06a] transition-colors">
                        {card.num}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold leading-snug text-[#0e2448] mb-3">
                      {card.title}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#16263d]">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#e6edf6]">
                    <Link
                      to={card.to}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0e2448] group-hover:text-[#a67c2e] transition-colors"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 6-STAGE WORKFLOW & RISK CLASSES */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <InteractiveComplianceFlowchart
            eyebrow="End-to-End Methodology"
            heading="Our End-to-End SFDA Regulatory Process"
            subheading="Select any stage below to review accountability, key deliverables, and connected Saudi Arabia service pages."
            stages={sfdaWorkflowStages}
          />

          <div className="space-y-6">
            <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
                SFDA Risk Tiers
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
                Medical Device &amp; IVD Risk Classification (Classes A - D)
              </h2>
            </CosmeticReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {riskClasses.map((rc) => (
                <div
                  key={rc.cls}
                  className={`rounded-2xl border border-[#c2d2e6] border-t-4 ${rc.accent} bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 shadow-xs space-y-3`}
                >
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider ${rc.badge}`}
                  >
                    {rc.cls}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#0e2448]">
                    {rc.risk}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#16263d]">{rc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ORIGINAL DEEP-DIVE MODULES 01 & 02 */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              In-Depth Methodologies
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Comprehensive SFDA Regulatory &amp; MDMA Access
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Explore our in-depth methodologies, strategic frameworks, and regulatory decision pathways for the Kingdom of Saudi Arabia.
            </p>
          </CosmeticReveal>

          {/* Module 01 */}
          <div id="sec-1" className="rounded-3xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e] mb-3">
              Module 01
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-3">
              1. SFDA Regulatory Strategy &amp; Product Classification
            </h3>
            <p className="text-sm sm:text-[15px] text-[#16263d] leading-relaxed mb-6">
              Saudi Arabia uses a risk-based classification framework for medical devices. Devices other than IVDs are classified as Class A, B, C or D, with additional distinctions for certain Class A sterile, measuring and reusable surgical instruments. IVDs are also classified from Class A through Class D based on individual and public-health risk.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                  Classification Drivers
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  {[
                    "Product qualification and regulatory-status assessment",
                    "Intended purpose, indication and claims review",
                    "Class A, B, C and D classification assessment for medical devices",
                    "IVD Class A-D classification assessment",
                    "Accessory, system and combination considerations",
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                  Our Support Scope
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  {[
                    "Software and SaMD classification strategy",
                    "Classification-rule justification",
                    "Regulatory evidence roadmap from classification through MDMA",
                    "Assessment of whether a change in intended purpose or technology affects classification",
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e2448] mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6] mb-1">
                  Regulatory Principle:
                </p>
                <p className="text-sm text-blue-100/95 leading-relaxed">
                  We do not stop at assigning a class. We trace the classification into the technical documentation, level of evidence, QMS expectations, local regulatory structure and post-market controls that must follow.
                </p>
              </div>
              <Link
                to="/services/saudi-arabia/sfda-regulatory-strategy-and-product-classification"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0"
              >
                Define Your SFDA Regulatory Pathway <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Module 02 */}
          <div id="sec-2" className="rounded-3xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e] mb-3">
              Module 02
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-3">
              2. MDMA Application &amp; Technical File Strategy
            </h3>
            <p className="text-sm sm:text-[15px] text-[#16263d] leading-relaxed mb-6">
              The Medical Devices Marketing Authorization is the principal SFDA market-authorization route for medical devices intended to be supplied in Saudi Arabia. The application is supported by a technical file demonstrating conformity with SFDA requirements and the essential principles of safety and performance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                  MDMA Preparation
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  {[
                    "MDMA route assessment and application readiness",
                    "Technical-file assessment strategy under MDS-REQ 1",
                    "Device family / grouping assessment",
                    "Manufacturer and Authorized Representative data alignment",
                    "Declaration of conformity and QMS evidence review",
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                  Submission &amp; Follow-up
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  {[
                    "Essential Principles evidence mapping",
                    "Risk-management and clinical evidence review",
                    "Labeling and Arabic IFU alignment",
                    "Response to SFDA technical questions and requests for additional information",
                    "Authorization-record review following approval",
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e2448] mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6] mb-1">
                  MDMA Strategy Principle:
                </p>
                <p className="text-sm text-blue-100/95 leading-relaxed">
                  We do not begin with the submission portal. We begin with the regulatory basis that makes the MDMA application defensible.
                </p>
              </div>
              <Link
                to="/services/saudi-arabia/mdma-application-and-technical-file-strategy"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0"
              >
                Prepare Your MDMA Submission <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          eyebrow: "Advisory Perspective",
          quote:
            "SFDA MDMA approvals depend on precision across every GHAD portal attachment. Separating commercial distribution from an independent Authorized Representative, matching Technical File evidence to MDS-REQ 1, and localizing Arabic labelling early keeps reviews structured and post-market vigilance compliant.",
          author: "NKB Regovanta",
          role: "SFDA & GCC Regulatory Advisory Practice",
          company: "Saudi Arabia",
          sourceLine: "NKB Regovanta · SFDA & GCC Regulatory Advisory Practice",
          tag: "SFDA MDMA & GHAD",
        }}
      />

      {/* 8. ALL 12 ORIGINAL FAQs */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              SFDA Guide
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Frequently Asked Questions (SFDA &amp; Saudi Arabia)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d]">
              Key questions manufacturers ask when registering medical devices, IVDs and SaMD in the Kingdom of Saudi Arabia.
            </p>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#c2d2e6] bg-[#f8fafd] overflow-hidden"
                >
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
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#16263d] border-t border-[#e6edf6] bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLOSING PARTNER CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Your Regulatory Partner for Saudi Market Access
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Whether you are classifying a new device, appointing a Saudi Authorized Representative, preparing an MDMA technical file, coordinating testing, responding to SFDA questions or maintaining post-market compliance, NKB Regovanta supports the regulatory lifecycle from strategy through ongoing market maintenance.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule Saudi Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
