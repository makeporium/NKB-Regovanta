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
  FileCheck2,
  FileText,
  FlaskConical,
  Languages,
  Monitor,
  RefreshCw,
  Scale,
  Search,
  Send,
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
import uaeSkylineImg from "@/assets/uae-hero-dubai.optimized.webp";
import uaeCleanImg from "@/assets/uae-hero-clean.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";

export const Route = createFileRoute("/services/uae-mohap-medical-device-registration-consulting")({
  head: () => ({
    meta: [
      {
        title: "UAE MOHAP Medical Device Consultant | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "Expert UAE MOHAP & Emirates Drug Establishment (EDE) medical device consulting: classification, MAH interface, technical file compilation, and post-market vigilance.",
      },
      { property: "og:title", content: "UAE MOHAP Medical Device Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert UAE MOHAP & Emirates Drug Establishment (EDE) medical device consulting: classification, MAH interface, technical file compilation, and post-market vigilance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae-mohap-medical-device-registration-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UAE MOHAP Medical Device Consultant | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Expert UAE MOHAP & Emirates Drug Establishment (EDE) medical device consulting: classification, MAH interface, technical file compilation, and post-market vigilance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae-mohap-medical-device-registration-consulting",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "UAE MOHAP & EDE Medical Device Regulatory Consulting",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          serviceType: "MOHAP & EDE Medical Device Registration & Market Access Consulting",
          description:
            "Comprehensive UAE MOHAP and Emirates Drug Establishment (EDE) regulatory consulting for Medical Devices and IVDs including classification, technical files, and local representation.",
          areaServed: "United Arab Emirates",
        }),
      },
    ],
  }),
  component: UAEHubPage,
});

const heroChecklist = [
  "MOHAP / EDE Regulatory Strategy & Classification",
  "Testing Strategy & Laboratory Coordination",
  "Medical Device Registration & Dossier Strategy",
  "IVD Registration & Performance Evidence",
  "UAE Local Applicant & MAH Coordination",
  "Post-Market Monitoring, Vigilance & Field Actions",
  "Medical Warehouse & Establishment Readiness",
  "End-to-End UAE Market Access Support",
];

const trustBarItems = [
  {
    icon: Target,
    title: "End-to-End Support",
    desc: "From classification to registration and post-market vigilance",
  },
  {
    icon: FileCheck2,
    title: "MOHAP & EDE Portal Expertise",
    desc: "Specialized in UAE electronic services and dossier filings",
  },
  {
    icon: UserCheck,
    title: "Local Presence in UAE",
    desc: "Licensed medical warehouse and marketing office interface",
  },
  {
    icon: TrendingUp,
    title: "Structured Market Access",
    desc: "Proven submission pathways for seamless UAE market entry",
  },
  {
    icon: Award,
    title: "Compliance You Can Trust",
    desc: "Strict adherence to Federal Decree-Law No. 38 of 2024",
  },
];

const quickNavItems = [
  {
    title: "Regulatory Strategy",
    to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    icon: Target,
  },
  {
    title: "Registration & Dossier",
    to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    icon: FileText,
  },
  {
    title: "Local MAH & AR",
    to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    icon: Users,
  },
  {
    title: "Technical Files",
    to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    icon: BookOpen,
  },
  {
    title: "Testing & Labs",
    to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    icon: FlaskConical,
  },
  {
    title: "Post-Market Vigilance",
    to: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    icon: ShieldCheck,
  },
  {
    title: "Changes & Renewals",
    to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    icon: RefreshCw,
  },
  {
    title: "MOIAT / ECAS",
    to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    icon: Award,
  },
];

const services14 = [
  {
    num: "01",
    to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    icon: Target,
    title: "Regulatory Strategy & Classification",
    bullets: [
      "Product classification (Class I, II, III, IV) based on risk",
      "Identification of applicable guidance and technical requirements",
      "Regulatory roadmap with deliverables and evidence mapping",
      "Gap assessment & official classification letter application",
    ],
  },
  {
    num: "02",
    to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    icon: FileText,
    title: "MOHAP / EDE Registration & Dossier Strategy",
    bullets: [
      "Portal account setup & product profile creation",
      "Online application data entry & administrative filing",
      "Dossier compilation, Free Sale Certificate & CE review",
      "Technical committee tracking, queries & approval handover",
    ],
  },
  {
    num: "03",
    to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    icon: Users,
    title: "Local Applicant (MAH) & Representation",
    bullets: [
      "Licensed medical warehouse / marketing office interface",
      "Submission, follow-up & tracking with federal authorities",
      "Receipt of official communications & technical queries",
      "Liaison during technical review, renewals & transfers",
    ],
  },
  {
    num: "04",
    to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    icon: BookOpen,
    title: "Technical Documentation & Review",
    bullets: [
      "Device description, intended use & specifications",
      "Design & manufacturing information review",
      "Risk management (ISO 14971) & Essential Principles",
      "Clinical evaluation, labeling & PMS summary",
    ],
  },
  {
    num: "05",
    to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    icon: FlaskConical,
    title: "Testing Strategy & Laboratory Coordination",
    bullets: [
      "Test plan based on risk & device classification",
      "Electrical safety, EMC, performance & reliability",
      "Biocompatibility & sterilization validation review",
      "Sample & Certificate of Analysis readiness where requested",
    ],
  },
  {
    num: "06",
    to: "/services/uae/ivd-registration-and-performance-evidence-uae",
    icon: Syringe,
    title: "IVD Registration & Performance Evidence",
    bullets: [
      "IVD classification (Class I, II, III, IV) by risk rules",
      "Analytical & clinical performance evidence review",
      "Stability, calibrator traceability & shelf-life studies",
      "Bilingual English/Arabic labeling & IFU review",
    ],
  },
  {
    num: "07",
    to: "/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
    icon: Monitor,
    title: "SaMD, Software, AI & Cybersecurity",
    bullets: [
      "SaMD classification & federal submission strategy",
      "Software lifecycle documentation (IEC 62304)",
      "Cybersecurity risk management & data protection",
      "AI/ML algorithmic transparency & clinical validation",
    ],
  },
  {
    num: "08",
    to: "/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
    icon: Languages,
    title: "Labeling, IFU, UDI & Market Claims",
    bullets: [
      "Arabic & English labeling and IFU preparation",
      "UDI barcode verification & database readiness",
      "Packaging compliance & symbol standardization",
      "Advertising & promotional brochure review",
    ],
  },
  {
    num: "09",
    to: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    icon: ShieldCheck,
    title: "Post-Market Surveillance, Vigilance & FSCA",
    bullets: [
      "PMS plan development & complaint triage",
      "Adverse event reporting to UAE vigilance channels",
      "Field Safety Corrective Actions (FSCA) & recall support",
      "Trend analysis & periodic PMS reporting",
    ],
  },
  {
    num: "10",
    to: "/services/uae/qms-inspection",
    icon: Search,
    title: "QMS & Establishment Inspection Readiness",
    bullets: [
      "Pre-audit gap assessment & mock inspections",
      "QMS readiness (ISO 13485 & UAE GDP guidelines)",
      "Internal audit & medical warehouse review support",
      "Supplier & CAPA audit readiness and close-out",
    ],
  },
  {
    num: "11",
    to: "/services/uae/changes-variations-renewal-and-lifecycle-support-uae",
    icon: RefreshCw,
    title: "Changes, Variations & Renewal Support",
    bullets: [
      "Change classification & regulatory impact assessment",
      "Variation submission in UAE electronic system",
      "5-year product registration renewal planning",
      "Technical file update & lifecycle maintenance",
    ],
  },
  {
    num: "12",
    to: "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
    icon: AlertTriangle,
    title: "Queries, Deficiency Response & Review Support",
    bullets: [
      "Handling federal inquiries & deficiency requests",
      "Technical rebuttal & scientific evidence drafting",
      "Technical review committee liaison support",
      "Document re-submission & structured closure",
    ],
  },
  {
    num: "13",
    to: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    icon: Building2,
    title: "Medical Warehouse & Local Supply Chain",
    bullets: [
      "Licensed medical warehouse & marketing office review",
      "Local site registration & federal operating scope",
      "Storage, distribution & traceability governance",
      "Commercial launch readiness & handover",
    ],
  },
  {
    num: "14",
    to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    icon: Award,
    title: "ECAS / MOIAT Conformity Assessment",
    bullets: [
      "Separate MOIAT applicability screening for electronics",
      "Low Voltage, RoHS & wireless standard review",
      "ISO/IEC 17025 & CB Scheme test-report readiness",
      "Certificate of Conformity (CoC) customs alignment",
    ],
  },
];

const uaeFlowStages: FlowStage[] = [
  {
    step: "01",
    title: "Strategy & Classification",
    shortDesc: "Status & Risk Class",
    typicalTiming: "Stage 01",
    owner: "Regulatory Strategy Lead",
    detail:
      "Confirm medical device qualification, intended purpose, risk class (I-IV), and whether separate MOIAT/ECAS screening is needed before filing.",
    deliverables: [
      "Product qualification memo",
      "Risk class & grouping matrix",
      "Official classification letter submission",
    ],
    learnMoreTo: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    learnMoreLabel: "Explore Classification",
  },
  {
    step: "02",
    title: "Local Applicant Setup",
    shortDesc: "MAH & Site Licensing",
    typicalTiming: "Stage 02",
    owner: "UAE Local Interface",
    detail:
      "Verify the Marketing Authorization Holder (MAH), manufacturing site registration, and licensed medical warehouse or marketing office permissions.",
    deliverables: [
      "MAH company & site registration",
      "Authorized agreement alignment",
      "Warehouse operating-scope check",
    ],
    learnMoreTo: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    learnMoreLabel: "Explore MAH Setup",
  },
  {
    step: "03",
    title: "Dossier Prep & Filing",
    shortDesc: "Electronic Submission",
    typicalTiming: "Stage 03",
    owner: "Technical Documentation Team",
    detail:
      "Compile technical files, authenticated Free Sale Certificates, CE/FDA reference approvals, ISO 13485 certificates, and bilingual artwork for electronic submission.",
    deliverables: [
      "Cross-checked registration dossier",
      "FSC & QMS certificate package",
      "Arabic / English labels & brochures",
    ],
    learnMoreTo: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    learnMoreLabel: "Explore Dossier Strategy",
  },
  {
    step: "04",
    title: "Review & Queries",
    shortDesc: "Committee Response",
    typicalTiming: "Stage 04",
    owner: "Regulatory Affairs Lead",
    detail:
      "Address federal technical evaluation committee inquiries, sample or CoA requests, and supplementary safety/efficacy clarifications cleanly.",
    deliverables: [
      "Root-cause query response dossier",
      "Sample & CoA coordination",
      "Reconciled redline attachments",
    ],
    learnMoreTo: "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
    learnMoreLabel: "Explore Query Response",
  },
  {
    step: "05",
    title: "Registration Issuance",
    shortDesc: "Market Authorization",
    typicalTiming: "Stage 05",
    owner: "Federal Authority",
    detail:
      "Receive official UAE Medical Equipment Registration Certificate enabling legal customs clearance, importation, and commercial supply across all Emirates.",
    deliverables: [
      "Active Registration Certificate",
      "Verified model & catalogue listing",
      "Customs clearance readiness pack",
    ],
    learnMoreTo: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    learnMoreLabel: "Explore Supply Chain",
  },
  {
    step: "06",
    title: "Post-Market & Lifecycle",
    shortDesc: "Vigilance & Renewals",
    typicalTiming: "Stage 06",
    owner: "PMS & QA Governance",
    detail:
      "Maintain ongoing complaint triage, adverse event reporting, FSCA readiness, pre-change variation checks, and 5-year registration renewals.",
    deliverables: [
      "PMS & vigilance escalation SOPs",
      "Variation impact assessments",
      "5-year renewal dossier control",
    ],
    learnMoreTo: "/services/uae/post-market-monitoring-vigilance-and-field-actions-uae",
    learnMoreLabel: "Explore Vigilance",
  },
];

const riskTiers = [
  {
    cls: "Class I",
    level: "Low Risk",
    desc: "Non-invasive general medical devices and basic lab consumables; still requires federal qualification, listing/registration verification, and clean labeling.",
  },
  {
    cls: "Class II",
    level: "Low-Moderate Risk",
    desc: "Invasive short-term, measuring, sterile, or active devices requiring ISO 13485 QMS, conformity declarations, and verified test/performance evidence.",
  },
  {
    cls: "Class III",
    level: "Moderate-High Risk",
    desc: "Long-term invasive, active therapeutic, or high-impact diagnostic devices requiring robust clinical evaluation, risk controls, and technical review.",
  },
  {
    cls: "Class IV",
    level: "Highest Risk",
    desc: "Critical implantable, life-sustaining, or high-public-health-risk products facing comprehensive safety, clinical efficacy, and post-market scrutiny.",
  },
];

const faqs = [
  {
    q: "What is the role of the Emirates Drug Establishment (EDE) versus MOHAP for medical devices?",
    a: "Under Federal Decree-Law No. (38) of 2024 (effective January 2, 2025), federal regulatory authority for medical products, medical devices, and IVDs transitioned from the Ministry of Health and Prevention (MOHAP) to the Emirates Drug Establishment (EDE). Existing legacy MOHAP registrations continue transitioning into the unified federal framework while local health authorities (DHA and DoH) regulate healthcare facilities and clinicians rather than issuing device marketing approvals.",
  },
  {
    q: "Is ECAS the system used to register medical devices with MOHAP / EDE?",
    a: "No. Federal medical-equipment registration is a separate health-regulatory service. ECAS is a MOIAT conformity-assessment scheme for products subject to UAE technical regulations. ECAS may be separately relevant to some products or electrical components, but it is not the federal medical-device registration portal.",
  },
  {
    q: "Do medical devices need a formal classification before registration?",
    a: "The federal product-classification service determines whether a product requires medical-device registration and identifies the applicable classification/category. It is particularly useful where regulatory status, claims, accessories, or borderline characteristics need formal clarification.",
  },
  {
    q: "Who can submit a medical-equipment registration application in the UAE?",
    a: "The Marketing Authorization Holder company and manufacturing site must be registered before product registration, and the applicant for medical-equipment registration must be an appropriately licensed medical warehouse or marketing office in the UAE.",
  },
  {
    q: "What evidence is typically important for UAE medical-device registration?",
    a: "The file includes manufacturer and factory registration information, free-sale or registration evidence from the country of origin, CE Declaration of Conformity or marketing authorization, product catalogue/model details, bilingual labels and brochures, technical/test evidence, and safety/efficacy data for higher-risk devices.",
  },
  {
    q: "Can existing CE or FDA evidence be used for UAE registration?",
    a: "Yes. Existing international certification and technical evidence are highly valuable and UAE regulatory documentation specifically references evidence such as CE (EU MDR/IVDR), US FDA 510(k), and PMA depending on classification. The evidence must cover the exact device, manufacturer, and models submitted.",
  },
  {
    q: "Can the UAE authority request samples or laboratory analysis?",
    a: "Yes. Service documentation indicates that physical product samples, Certificate of Analysis (CoA), and laboratory analysis may be requested depending on the medical equipment type and risk class.",
  },
  {
    q: "Can NKB Regovanta coordinate laboratory testing for the UAE?",
    a: "Yes. We define the regulatory testing gap, coordinate with established accredited external laboratories where testing is required, review protocols, and ensure the resulting reports support the UAE technical dossier.",
  },
  {
    q: "How should software or AI-based devices (SaMD) be approached in the UAE?",
    a: "Start with the intended medical purpose and claims, then determine whether the software is itself a medical device or part of hardware equipment. The file must connect software requirements, risk management (ISO 14971), verification (IEC 62304), cybersecurity, and clinical evidence to the registered function.",
  },
  {
    q: "What happens when a device changes after UAE registration?",
    a: "The change should be assessed before implementation. Design, software, manufacturing, supplier, labeling, intended-purpose, and certificate changes may require technical file updates, variation submissions, or registration amendments.",
  },
  {
    q: "Does registration end the compliance obligation?",
    a: "No. Registered devices remain subject to post-marketing monitoring, customer complaint triage, adverse incident reporting, maintenance of local establishment licenses, and 5-year registration renewals.",
  },
];

function UAEHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white min-h-screen text-[#16263d]">
      {/* ══════════════════════════════════════════════════════════════════
          1. DRAMATIC FULL-BLEED OBSIDIAN-SAPPHIRE DUBAI SKYLINE HERO
             (Unique layout distinct from USA, EU, UK, Canada, Aus, Brazil, KSA)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#040d1b] text-white">
        <div className="absolute inset-0">
          <img
            src={uaeSkylineImg}
            alt="UAE Dubai Skyline MOHAP and Emirates Drug Establishment Medical Device Registration"
            className="h-full w-full object-cover object-right opacity-45"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040d1b] via-[#061830]/92 to-[#062b3d]/55" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040d1b] to-transparent" />
        </div>
        <div className="pointer-events-none absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#d4b06a] via-[#f3dca6] to-[#0b7261]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <CosmeticReveal direction="left" className="lg:col-span-8 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                  United Arab Emirates · MOHAP &amp; Emirates Drug Establishment (EDE)
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.15rem] leading-[1.06] tracking-tight text-white"
              >
                UAE MOHAP Medical Device Registration &amp; Market Access
              </h1>

              <p className="text-base sm:text-lg font-bold text-[#6ee7b7]">
                Your Partner for Successful Market Access in the Emirates
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl">
                We help medical device, IVD, and software manufacturers navigate federal registration under Federal Decree-Law No. 38 of 2024 (MOHAP transitioning to the Emirates Drug Establishment) with defensible strategy, robust technical documentation, and licensed local representation across the UAE.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1 max-w-2xl">
                {heroChecklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-blue-50/95"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5 pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#040d1b] shadow-lg transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Discuss Your UAE Strategy
                </Link>
                <a
                  href="#uae-services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20"
                >
                  Explore 14 UAE Services <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-4">
              <div className="rounded-2xl border border-[#d4b06a]/45 bg-[#07182d]/80 p-6 backdrop-blur-md shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                    Federal Law Update
                  </span>
                  <Scale className="h-4.5 w-4.5 text-[#d4b06a]" />
                </div>
                <p className="font-display text-lg font-extrabold text-white leading-snug">
                  Federal Decree-Law No. 38 of 2024
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-blue-100/90">
                  Effective January 2, 2025, medical device and IVD regulatory oversight shifted from MOHAP to the{" "}
                  <strong className="text-white">Emirates Drug Establishment (EDE)</strong> across all Emirates, including Free Zones.
                </p>
                <a
                  href="https://www.ede.gov.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6ee7b7] hover:text-white transition-colors"
                >
                  ede.gov.ae <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          2. 5-ITEM STRENGTHS STRIP (Balanced Spacious 3+2 Grid)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#071b2d] via-[#0b2a40] to-[#0a4a42] border-y border-[#d4b06a]/35 py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {trustBarItems.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } flex items-start gap-5 rounded-2xl border border-white/20 bg-white/[0.08] p-6 sm:p-7 backdrop-blur-xs shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a]/70 hover:bg-white/[0.13]`}
              >
                <div className="w-14 h-14 rounded-2xl border border-[#d4b06a]/50 bg-[#051526]/65 flex items-center justify-center shrink-0 text-[#f3dca6] shadow-xs">
                  <item.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-lg sm:text-[1.25rem] font-extrabold text-white leading-snug">
                    {item.title}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-blue-100/90 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialStatsBand
        heading="Experience Matters. Why Companies Trust NKB Regovanta."
        variant="tinted"
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "14", label: "Dedicated UAE MOHAP / EDE Service Pages" },
          { valueMain: "I", valueAccent: "-IV", label: "Device, IVD, SaMD & MOIAT/ECAS Scope" },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════
          3. ABOUT MOHAP & EDE, LEGAL FRAMEWORK, OBLIGATIONS & WHY CHOOSE
             (Placed UP TOP right after strengths strip - zero duplicates!)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              UAE Regulatory Foundation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              United Arab Emirates Medical Device Regulatory Framework
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#16263d]">
              Essential federal requirements every manufacturer should understand before appointing a local Marketing Authorization Holder, compiling an electronic dossier, or distributing devices in the UAE.
            </p>
          </CosmeticReveal>

          {/* Row 1: About MOHAP & EDE + Mandatory Entry Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <CosmeticReveal direction="left" className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13386b] text-white p-7 sm:p-8 shadow-lg space-y-4">
                <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                  Regulatory Authority
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  About MOHAP &amp; Emirates Drug Establishment (EDE)
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-blue-100/95">
                  Under <strong>Federal Decree-Law No. (38) of 2024</strong> Governing Medical Products, Pharmacists and Pharmaceutical Establishments (effective January 2, 2025), federal oversight of medical devices, equipment, and In Vitro Diagnostics (IVDs) transitioned from the <strong>Ministry of Health and Prevention (MOHAP)</strong> to the newly empowered <strong>Emirates Drug Establishment (EDE)</strong>.
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-blue-100/90">
                  The EDE operates as the single federal authority evaluating, classifying, and registering medical devices nationwide, including all Free Zones. Emirate-level authorities such as the <strong>Department of Health (DoH Abu Dhabi)</strong> and <strong>Dubai Health Authority (DHA)</strong> regulate healthcare facilities and clinicians, but do not issue federal device marketing approvals.
                </p>
                <div className="flex flex-wrap gap-5 pt-2">
                  <a
                    href="https://www.ede.gov.ae"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f3dca6] hover:text-white transition-colors"
                  >
                    ede.gov.ae <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="https://mohap.gov.ae"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-200 hover:text-white transition-colors"
                  >
                    mohap.gov.ae <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-8 shadow-sm space-y-4">
                <span className="inline-block border-b-2 border-[#0b7261] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b7261]">
                  Market Entry Prerequisites
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                  Core Access Pillars
                </h3>
                <ul className="space-y-3 text-sm text-[#16263d]">
                  {[
                    "Mandatory federal classification and medical device registration before import or sale.",
                    "Registered Marketing Authorization Holder (MAH) and manufacturing site records.",
                    "Licensed UAE medical warehouse or marketing office acting as local applicant.",
                    "Reference-market approvals (CE MDR/IVDR, US FDA 510(k)/PMA) and ISO 13485 QMS.",
                    "Anti-monopoly flexibility supporting multiple authorized importers under Decree-Law No. 38/2024.",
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

          {/* Row 2: Legal Framework, Post-Market Obligations & MOHAP vs ECAS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 sm:p-7 shadow-xs space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#0e2448]">
                <Scale className="h-4 w-4 text-[#b48c46]" /> Legal Framework
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Key UAE Medical Device Laws
              </h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Federal Decree-Law No. 38 of 2024 (EDE Transition)</li>
                <li>• Medical Product &amp; Device Registration Rules</li>
                <li>• Expanded SaMD, AI &amp; Wearable Definitions</li>
                <li>• UAE Good Distribution Practice (GDP) Controls</li>
                <li>• 5-Year Registration Renewal &amp; Variation Rules</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#c2d2e6] bg-white p-6 sm:p-7 shadow-xs space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#0b7261]">
                <ShieldCheck className="h-4 w-4" /> Lifecycle Duties
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Post-Market &amp; Warehouse Obligations
              </h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Active Post-Market Surveillance (PMS) &amp; complaints</li>
                <li>• Adverse incident &amp; vigilance reporting</li>
                <li>• Bilingual Arabic/English Field Safety Notices (FSN)</li>
                <li>• Temperature-mapped licensed warehouse traceability</li>
                <li>• Timely notifications for design or site changes</li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#d4b06a]/55 bg-gradient-to-br from-[#fffaf0] to-[#f8edd4] p-6 sm:p-7 shadow-xs space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#8c641e]">
                <ShieldAlert className="h-4 w-4" /> Separate Authority
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                MOHAP / EDE vs. MOIAT / ECAS
              </h3>
              <p className="text-sm leading-relaxed text-[#16263d]">
                <strong>MOHAP / EDE</strong> governs federal medical device safety and market authorization. <strong>MOIAT / ECAS</strong> is a separate industrial conformity program for regulated electrical, RoHS, or wireless modules - assessed only where separately applicable.
              </p>
              <Link
                to="/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8c641e] hover:text-[#0e2448] transition-colors"
              >
                Assess ECAS Applicability <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Row 3: Why Choose NKB Regovanta + Ready to Enter UAE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-[#1d355e] bg-[#07162e] text-white p-7 sm:p-8 shadow-lg space-y-5">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                Senior UAE Advisory
              </span>
              <h3 className="font-display text-2xl font-extrabold">
                Why Choose NKB Regovanta for UAE?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Deep expertise in MOHAP & EDE regulations and classification",
                  "Clear distinction between federal device rules and MOIAT/ECAS",
                  "Strong local presence through licensed UAE partners",
                  "Proven support across MD, IVD, SaMD & AI devices",
                  "End-to-end regulatory & post-market compliance support",
                  "Multi-distributor ready governance under Decree-Law No. 38/2024",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/[0.06] p-3.5 text-sm text-blue-50"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#cbd6e6] bg-white shadow-lg flex flex-col">
              <div className="h-44 overflow-hidden">
                <img
                  src={uaeCleanImg}
                  alt="UAE MOHAP EDE Medical Device Registration Advisory"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between bg-gradient-to-br from-[#0b5c4e] to-[#083c34] text-white">
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-extrabold">
                    Ready to Enter the UAE Market?
                  </h3>
                  <p className="text-sm text-emerald-50/90 leading-relaxed">
                    Partner with NKB Regovanta for structured MOHAP / EDE registration, local applicant coordination, and sustainable Emirates market access.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#061121] hover:bg-[#e7c985] transition-colors shadow-md"
                >
                  Talk to Our UAE Experts <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. CORE UAE MOHAP & EDE SERVICES (Spacious 4x2 Quick-Nav Grid)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-[#d6e0ee] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0e2448]">
              Quick Access
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Our Core UAE MOHAP &amp; EDE Regulatory Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {quickNavItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center gap-4 rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f6f9fd] to-[#ebf2fa] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:bg-white hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#f3dca6] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-extrabold text-[#0e2448] leading-snug group-hover:text-[#0b7261] transition-colors">
                    {item.title}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#8c641e]">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. COMPLETE 14 UAE REGULATORY SERVICES SUITE (Spacious 3-Col Grid)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="uae-services" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Complete Service Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Complete UAE MOHAP &amp; EDE Regulatory Services Suite
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d]">
              Explore dedicated landing pages for every stage of UAE device registration, representation, testing, conformity, and lifecycle compliance.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services14.map((card) => (
              <div
                key={card.num}
                className="group flex flex-col justify-between rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f5f8fd] to-[#eaf1fa] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#f3dca6] flex items-center justify-center shadow-xs">
                      <card.icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-widest text-[#8c641e]">
                      {card.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448] mb-3 leading-snug">
                    {card.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#16263d] mb-5">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={card.to}
                  className="inline-flex items-center justify-between border-t border-[#cbd6e6] pt-3.5 text-sm font-extrabold text-[#0e2448] group-hover:text-[#0b7261] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          6. INTERACTIVE 6-STAGE UAE REGISTRATION WORKFLOW
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Interactive Process"
            heading="End-to-End UAE Device Registration Workflow"
            subheading="Click any stage below to inspect responsibilities, authority milestones, and key documentation deliverables."
            stages={uaeFlowStages}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7. RISK CLASSIFICATION CARDS (Class I - IV)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Risk-Based Framework
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-2">
              UAE Medical Device Risk Classes (I - IV)
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {riskTiers.map((tier) => (
              <div
                key={tier.cls}
                className="rounded-2xl border border-[#c2d2e6] bg-[#f8fafd] p-6 space-y-2.5 shadow-xs hover:border-[#d4b06a] transition-colors"
              >
                <span className="inline-block rounded-md bg-[#0e2448] px-3 py-1 text-xs font-extrabold text-[#f3dca6]">
                  {tier.level}
                </span>
                <h3 className="font-display text-2xl font-black text-[#0e2448]">{tier.cls}</h3>
                <p className="text-sm text-[#16263d] leading-relaxed">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          8. DEEP-DIVE REGULATORY MODULES (Preserving Modules 01 & 02)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Technical Deep Dives
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Strategic Regulatory Modules for the UAE
            </h2>
          </CosmeticReveal>

          <div className="rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm space-y-6">
            <div>
              <span className="inline-block border-b-2 border-[#0b7261] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b7261] mb-2">
                Module 01
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mb-2">
                1. Regulatory Strategy &amp; Product Classification
              </h3>
              <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
                Classification Should Establish the Entire UAE Regulatory Route. The UAE pathway should begin with product qualification, intended purpose, and the regulatory status of the product - not with a registration form. Formal classification determines whether registration is required and establishes the applicable category outcome.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Classification Elements
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• Product qualification and regulatory-status assessment</li>
                  <li>• Intended purpose, indication, claims and user-population review</li>
                  <li>• Class I, II, III and IV classification assessment for medical equipment</li>
                  <li>• Assessment of accessories, kits, systems and model families</li>
                  <li>• Software / SaMD regulatory-status assessment</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Our Support Scope
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• Review of country-of-origin and reference-country regulatory status</li>
                  <li>• Product catalogue, labels, leaflet and product-information readiness</li>
                  <li>• Assessment of whether MOHAP / EDE registration is required</li>
                  <li>• Assessment of whether another UAE authority may be relevant</li>
                  <li>• Regulatory roadmap from classification through market entry</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-[#1d355e] bg-[#0e2448] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                  Classification Principle
                </p>
                <p className="text-sm text-blue-100/95 mt-1">
                  We do not treat classification as a label. We use it to determine evidence depth, registration route, local applicant requirements, technical documentation, testing, labeling, and post-market obligations.
                </p>
              </div>
              <Link
                to="/services/uae/uae-mohap-regulatory-strategy-and-product-classification"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] shrink-0 hover:bg-[#e7c985] transition-colors"
              >
                Define UAE Pathway <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm space-y-6">
            <div>
              <span className="inline-block border-b-2 border-[#0b7261] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b7261] mb-2">
                Module 02
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mb-2">
                2. MOHAP / EDE Medical Device Registration &amp; Dossier Strategy
              </h3>
              <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
                Registration Must Be Built Around a Consistent Regulatory Evidence Package. A strong application depends on consistency between the local applicant, manufacturing site, product family, intended purpose, classification, country-of-origin evidence, conformity documentation, technical evidence, and labeling.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Dossier Compilation
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• Registration-readiness and route assessment</li>
                  <li>• Application-form and administrative-data preparation</li>
                  <li>• Manufacturer and manufacturing-site information review</li>
                  <li>• Valid free-sale / registration certificate strategy</li>
                  <li>• Country-of-origin and reference-market evidence review</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Submission &amp; Defense
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• CE Declaration of Conformity and QMS certificate review</li>
                  <li>• Product description, models, sizes, accessories and catalogue preparation</li>
                  <li>• Safety and efficacy evidence strategy for higher-risk devices</li>
                  <li>• Sample / certificate-of-analysis readiness where requested</li>
                  <li>• Technical query and resubmission support</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-[#1d355e] bg-[#0e2448] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                  Data Consistency Rule
                </p>
                <p className="text-sm text-blue-100/95 mt-1">
                  We cross-check every major data point before submission: manufacturer name, product name, model list, intended purpose, classification, certificate scope, labels, and technical evidence.
                </p>
              </div>
              <Link
                to="/services/uae/mohap-medical-device-registration-and-dossier-strategy"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] shrink-0 hover:bg-[#e7c985] transition-colors"
              >
                Prepare UAE Dossier <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          eyebrow: "Advisory Perspective",
          quote:
            "With Federal Decree-Law No. 38 of 2024 transitioning medical device oversight toward the Emirates Drug Establishment (EDE), manufacturers benefit from disciplined classification separating health-authority registration from MOIAT/ECAS scope, clean Arabic-English labelling, and flexible multi-distributor import governance.",
          author: "NKB Regovanta",
          role: "UAE & Middle East Regulatory Advisory Practice",
          company: "MOHAP & EDE",
          sourceLine: "NKB Regovanta · UAE & Middle East Regulatory Advisory Practice",
          tag: "UAE EDE Transition",
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════
          9. INTERACTIVE FAQ ACCORDION (11 Comprehensive FAQs)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Common Questions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Frequently Asked Questions (MOHAP, EDE &amp; UAE)
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#c2d2e6] bg-[#f8fafd] overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left bg-white"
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
                    <div className="px-6 pb-5 pt-2 text-sm sm:text-[15px] leading-relaxed text-[#16263d] border-t border-[#e6edf6]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          10. CLOSING PARTNER CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-[#040d1b] via-[#0c2544] to-[#0b5c4e] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Your Regulatory Partner for UAE Market Access
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Whether you are classifying a new device, registering under Federal Decree-Law No. 38 of 2024 (MOHAP / EDE), coordinating testing, entering through a licensed UAE applicant, resolving committee queries, or maintaining an existing portfolio, NKB Regovanta supports the complete UAE regulatory lifecycle.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#040d1b] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule UAE Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
