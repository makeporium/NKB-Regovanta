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
  Globe2,
  Languages,
  Monitor,
  RefreshCw,
  Scale,
  Search,
  Send,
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
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";
import nzHeroImg from "@/assets/nz-hero-auckland.optimized.webp";

export const Route = createFileRoute(
  "/services/new-zealand-medsafe-medical-device-registration-consulting",
)({
  head: () => ({
    meta: [
      { title: "New Zealand Medsafe Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert New Zealand Medsafe regulatory consulting: WAND notifications, NZ Sponsor representation, Schedule 2 classification, and post-market compliance.",
      },
      { property: "og:title", content: "New Zealand Medsafe Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert New Zealand Medsafe regulatory consulting: WAND notifications, NZ Sponsor representation, Schedule 2 classification, and post-market compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/new-zealand-medsafe-medical-device-registration-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "New Zealand Medsafe Consultant | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Expert New Zealand Medsafe regulatory consulting: WAND notifications, NZ Sponsor representation, Schedule 2 classification, and post-market compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/new-zealand-medsafe-medical-device-registration-consulting",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "New Zealand Medsafe Medical Device Regulatory Consulting",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          serviceType: "Medsafe Registration & WAND Notification Consulting",
          description:
            "Comprehensive New Zealand Medsafe consulting for Medical Devices and IVDs including WAND notification and NZ Sponsor representation.",
          areaServed: "New Zealand",
        }),
      },
    ],
  }),
  component: NZHubPage,
});

const heroChecklist = [
  "New Zealand Regulatory Strategy & Classification",
  "Testing Strategy & Laboratory Coordination",
  "WAND Notification & Sponsor Readiness",
  "IVD Regulatory & Performance Evidence",
  "New Zealand Sponsor Services",
  "Post-Market Surveillance, Vigilance & Recalls",
  "Local Supply Chain & Importer Compliance",
  "End-to-End Market Access Support",
];

const trustBarItems = [
  {
    icon: Target,
    title: "End-to-End Support",
    desc: "From qualification to WAND & post-market vigilance",
  },
  {
    icon: FileCheck2,
    title: "WAND Notification Experts",
    desc: "Specialized in Medsafe database records & GMDN descriptors",
  },
  {
    icon: UserCheck,
    title: "NZ Sponsor Support",
    desc: "Legally responsible in-country representation & oversight",
  },
  {
    icon: TrendingUp,
    title: "Structured Market Entry",
    desc: "Clear 30-day statutory WAND notification compliance",
  },
  {
    icon: Award,
    title: "Compliance You Can Trust",
    desc: "Strict adherence to Medicines Act 1981 & 2003 Regulations",
  },
];

const quickNavItems = [
  {
    title: "Regulatory Strategy",
    to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    icon: Target,
  },
  {
    title: "WAND Notification",
    to: "/services/new-zealand/wand-notification",
    icon: FileText,
  },
  {
    title: "NZ Sponsor Services",
    to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    icon: Users,
  },
  {
    title: "Technical Files",
    to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    icon: BookOpen,
  },
  {
    title: "Testing & Labs",
    to: "/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
    icon: FlaskConical,
  },
  {
    title: "Post-Market Vigilance",
    to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    icon: ShieldCheck,
  },
  {
    title: "Change & Lifecycle",
    to: "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
    icon: RefreshCw,
  },
  {
    title: "Supply Chain & Importer",
    to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    icon: Building2,
  },
];

const services13 = [
  {
    num: "01",
    to: "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    icon: Target,
    title: "Regulatory Strategy & Product Classification",
    bullets: [
      "Define the right pathway for your device in New Zealand",
      "Product classification as per Schedule 2 risk framework",
      "Class I, Is, Im, IIa, IIb, III & AIMD assessment",
      "GMDN code selection & WAND grouping strategy",
    ],
  },
  {
    num: "02",
    to: "/services/new-zealand/wand-notification",
    icon: FileText,
    title: "WAND Notification & Sponsor Readiness",
    bullets: [
      "End-to-end WAND notification submission support",
      "Prepare and review notification details & GMDN descriptors",
      "Manufacturer and sponsor data alignment & verification",
      "Post-notification updates & 30-day statutory filings",
    ],
  },
  {
    num: "03",
    to: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    icon: Users,
    title: "New Zealand Sponsor Services",
    bullets: [
      "Act as or coordinate your local Sponsor in NZ",
      "Legal sponsor responsibilities & Medsafe liaison",
      "Distribution records, complaint intake & recall readiness",
      "Lifecycle maintenance & record governance",
    ],
  },
  {
    num: "04",
    to: "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    icon: BookOpen,
    title: "Technical Documentation & Review",
    bullets: [
      "Device description, intended use & specifications",
      "Risk management (ISO 14971) & verification evidence",
      "Essential safety/performance substantiation file",
      "Clinical evaluation, labeling & PMS plan summary",
    ],
  },
  {
    num: "05",
    to: "/services/new-zealand/testing-strategy-and-laboratory-coordination-new-zealand",
    icon: FlaskConical,
    title: "Testing Strategy & Laboratory Coordination",
    bullets: [
      "Test plan based on risk & device classification",
      "Coordination with accredited/recognized laboratories",
      "Electrical safety, EMC, performance & biocompatibility",
      "Test report review & evidence gap closure",
    ],
  },
  {
    num: "06",
    to: "/services/new-zealand/ivd-regulatory-and-performance-evidence-support-new-zealand",
    icon: Syringe,
    title: "IVD Regulatory & Performance Evidence",
    bullets: [
      "IVD regulatory status & voluntary WAND strategy",
      "Analytical & clinical performance evidence review",
      "Stability, calibrator traceability & shelf-life studies",
      "Labeling & IFU compliance for New Zealand",
    ],
  },
  {
    num: "07",
    to: "/services/new-zealand/samd-software-ai-and-cybersecurity-new-zealand",
    icon: Monitor,
    title: "SaMD, Software, AI & Cybersecurity",
    bullets: [
      "SaMD classification & WAND notification strategy",
      "Software lifecycle documentation (IEC 62304)",
      "Cybersecurity risk management & data protection",
      "AI/ML algorithmic transparency & clinical validation",
    ],
  },
  {
    num: "08",
    to: "/services/new-zealand/labelling-ifu-and-advertising-compliance-new-zealand",
    icon: Languages,
    title: "Labeling, IFU & Advertising Compliance",
    bullets: [
      "Labeling & IFU review as per NZ requirements",
      "Manufacturer and sponsor identification on packaging",
      "Packaging compliance & standard symbol verification",
      "Advertising & promotion compliance (Medsafe rules)",
    ],
  },
  {
    num: "09",
    to: "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    icon: ShieldCheck,
    title: "Post-Market Surveillance, Vigilance & Recalls",
    bullets: [
      "PMS plan development & complaint triage",
      "Adverse event reporting to Medsafe (10-day rule)",
      "Field Safety Corrective Actions (FSCA) & recall execution",
      "Trend analysis & ongoing PMS reporting",
    ],
  },
  {
    num: "10",
    to: "/services/new-zealand/qms-compliance",
    icon: Search,
    title: "QMS & Compliance Readiness",
    bullets: [
      "Quality system gap assessment (ISO 13485)",
      "Technical documentation & record retention controls",
      "Internal audit & management review support",
      "Distribution records & Medsafe audit readiness",
    ],
  },
  {
    num: "11",
    to: "/services/new-zealand/change-notification-and-lifecycle-support-new-zealand",
    icon: RefreshCw,
    title: "Change, Notification & Lifecycle Support",
    bullets: [
      "Change classification & regulatory impact assessment",
      "WAND notification update & correction submission",
      "Technical file update & sponsor record maintenance",
      "End-to-end lifecycle governance",
    ],
  },
  {
    num: "12",
    to: "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
    icon: AlertTriangle,
    title: "Medsafe Queries, Deficiency & Response",
    bullets: [
      "Handling Medsafe inquiries & safety review requests",
      "Deficiency response & scientific rebuttal drafting",
      "Technical review meetings & liaison support",
      "Document re-submission & structured closure",
    ],
  },
  {
    num: "13",
    to: "/services/new-zealand/importer-distributor-and-supply-chain-compliance-new-zealand",
    icon: Building2,
    title: "Importer, Distributor & Supply Chain",
    bullets: [
      "Importer requirements & multi-importer WAND mapping",
      "Distribution & storage traceability controls",
      "Complaint escalation pathways & recall readiness",
      "Local supply chain compliance & Medsafe audit support",
    ],
  },
];

const nzFlowStages: FlowStage[] = [
  {
    step: "01",
    title: "Strategy & Qualification",
    shortDesc: "Schedule 2 Risk Class",
    typicalTiming: "Stage 01",
    owner: "Regulatory Strategy Lead",
    detail:
      "Confirm Section 3A medical device status, Schedule 2 risk class (I, Is/Im, IIa, IIb, III, AIMD), IVD exemption status, and WAND applicability.",
    deliverables: [
      "Medicines Act qualification memo",
      "Schedule 2 risk-class determination",
      "WAND vs exemption mapping",
    ],
    learnMoreTo:
      "/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand",
    learnMoreLabel: "Explore Classification",
  },
  {
    step: "02",
    title: "Information Collection",
    shortDesc: "GMDN & Evidence Check",
    typicalTiming: "Stage 02",
    owner: "Technical Evidence Team",
    detail:
      "Gather legal manufacturer records, GMDN code descriptors, product identifiers for higher-risk classes, and supporting safety evidence.",
    deliverables: [
      "Verified GMDN preferred terms",
      "Model & identifier dataset",
      "Technical file access check",
    ],
    learnMoreTo:
      "/services/new-zealand/medsafe-technical-documentation-and-evidence-new-zealand",
    learnMoreLabel: "Explore Evidence",
  },
  {
    step: "03",
    title: "WAND Submission",
    shortDesc: "30-Day Statutory Filing",
    typicalTiming: "Within 30 Days",
    owner: "NZ Sponsor",
    detail:
      "Submit prescribed electronic notification to Medsafe's Web Assisted Notification of Devices (WAND) database within 30 calendar days of becoming sponsor.",
    deliverables: [
      "Completed WAND database filing",
      "Sponsor & manufacturer alignment",
      "Multi-importer check",
    ],
    learnMoreTo: "/services/new-zealand/wand-notification",
    learnMoreLabel: "Explore WAND Filing",
  },
  {
    step: "04",
    title: "Medsafe Validation",
    shortDesc: "Data & Query Check",
    typicalTiming: "Stage 04",
    owner: "Regulatory Affairs Lead",
    detail:
      "Address any Medsafe database validation questions, GMDN descriptor mismatches, or safety review inquiries cleanly and consistently.",
    deliverables: [
      "Validated database fields",
      "Technical inquiry responses",
      "Reconciled sponsor statements",
    ],
    learnMoreTo:
      "/services/new-zealand/medsafe-queries-safety-review-and-technical-response",
    learnMoreLabel: "Explore Inquiries",
  },
  {
    step: "05",
    title: "Record Confirmation",
    shortDesc: "Sponsor Controls Live",
    typicalTiming: "Stage 05",
    owner: "NZ Sponsor & Importers",
    detail:
      "Archive confirmed WAND listing record and activate distribution traceability, approved artwork controls, and importer quality agreements.",
    deliverables: [
      "Confirmed WAND notification record",
      "Distribution traceability logs",
      "Approved NZ labels & claims",
    ],
    learnMoreTo: "/services/new-zealand/new-zealand-sponsor-services-medsafe",
    learnMoreLabel: "Explore Sponsor Role",
  },
  {
    step: "06",
    title: "Post-Market Compliance",
    shortDesc: "10-Day Vigilance & Recalls",
    typicalTiming: "Continuous",
    owner: "PMS & QA Governance",
    detail:
      "Maintain ongoing adverse event reporting (10-day rule for serious injury/death), Recall Code readiness, and prompt WAND updates whenever data changes.",
    deliverables: [
      "Adverse event escalation SOPs",
      "Recall Code mock readiness",
      "WAND change & update logs",
    ],
    learnMoreTo:
      "/services/new-zealand/post-market-surveillance-adverse-events-and-recall-support-new-zealand",
    learnMoreLabel: "Explore Vigilance",
  },
];

const faqs = [
  {
    q: "What happened to the Therapeutic Products Act 2023 in New Zealand?",
    a: "The Therapeutic Products Act Repeal Act 2024 received royal assent on December 17, 2024 (in force December 18, 2024), repealing the TPA 2023 before commencement. As a result, Medsafe continues regulating medical devices under the Medicines Act 1981 and the Medicines (Database of Medical Devices) Regulations 2003, with WAND remaining fully active.",
  },
  {
    q: "Does WAND notification mean Medsafe has approved my medical device?",
    a: "No. WAND is a notification database. Notification does not indicate approval or endorsement by Medsafe. The sponsor remains responsible for meeting the applicable legal requirements and for the safety of the device supplied.",
  },
  {
    q: "Who can be the New Zealand Sponsor?",
    a: "The sponsor is a New Zealand entity that imports, exports, manufactures, or arranges manufacture of the device for supply as defined in the Medicines (Database of Medical Devices) Regulations 2003.",
  },
  {
    q: "When must a device be notified to WAND?",
    a: "For devices subject to mandatory notification, the sponsor is required to notify the device within 30 calendar days of becoming the sponsor. Medsafe guidance interprets this period for imports as commencing when the device first arrives in New Zealand.",
  },
  {
    q: "Are IVDs required to be notified to WAND?",
    a: "No. IVDs are currently exempt from mandatory WAND notification, although voluntary notification is available. They remain subject to other requirements of the Medicines Act and associated Regulations.",
  },
  {
    q: "What are the New Zealand device risk classes?",
    a: "The WAND framework includes Class I, Class I sterile and/or measuring, Class IIa, Class IIb, Class III, and AIMD. IVD is available as an optional WAND classification for voluntary notification.",
  },
  {
    q: "Can I use my EU or Australian classification directly in New Zealand?",
    a: "Not automatically. New Zealand uses its own Schedule 2 classification rules. Differences can exist between New Zealand and overseas classification systems, so the local class should be independently assessed.",
  },
  {
    q: "Do multiple New Zealand importers need separate WAND notifications?",
    a: "Potentially yes. Medsafe states that WAND notification is specific to the sponsor-device combination, so multiple importers of the same device can each have notification obligations.",
  },
  {
    q: "What information is needed for WAND?",
    a: "The WAND data set includes sponsor and manufacturer details, risk classification, GMDN information, and additional device information required by the Regulations, with product identifiers for specified higher-risk categories.",
  },
  {
    q: "Can NKB Regovanta coordinate testing laboratories for New Zealand?",
    a: "Yes. We can help define the regulatory testing strategy, coordinate with established external laboratories, and assess protocols and reports against the intended purpose, risk controls, and evidence needs of the New Zealand product.",
  },
  {
    q: "What happens if WAND information changes?",
    a: "The sponsor must keep notified information accurate. Medsafe guidance states that information that becomes inaccurate or incorrect should be corrected within the applicable regulatory timeframe.",
  },
  {
    q: "What are the sponsor's post-market responsibilities?",
    a: "Sponsors should maintain distribution records, complaint and investigation controls, report relevant adverse events, and be capable of conducting recall or corrective actions in consultation with Medsafe.",
  },
  {
    q: "How quickly should serious medical-device incidents be reported?",
    a: "Medsafe recommends that death and serious-injury events be reported as soon as possible and within 10 calendar days, with a final report after the investigation is completed.",
  },
  {
    q: "Does a WAND notification require a full technical dossier submission?",
    a: "WAND itself is not a technical-dossier approval process. However, the sponsor should have access to sufficient technical and safety evidence to substantiate the device and respond to Medsafe safety or compliance questions.",
  },
  {
    q: "Can software be notified to WAND?",
    a: "Software that meets the New Zealand definition of a medical device should be assessed for classification and WAND applicability in the same regulatory framework as other medical devices.",
  },
  {
    q: "Can NKB support recalls or field corrective actions in New Zealand?",
    a: "Yes. We can support risk assessment, sponsor-manufacturer coordination, Medsafe communication, customer identification, corrective-action documentation, and lifecycle updates in line with the New Zealand Medicines and Medical Devices Recall Code.",
  },
];

function NZHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white min-h-screen text-[#16263d]">
      {/* ══════════════════════════════════════════════════════════════════
          1. DISTINCT NEW ZEALAND CHARCOAL-PINE & SILVER-TEAL HERO
             (Unique flipped visual layout distinct from USA through UAE!)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1d21] via-[#103036] to-[#17464e] text-white">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#2dd4bf] via-[#d4b06a] to-[#0e2448]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#2dd4bf]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -top-3 -right-3 h-full w-full rounded-2xl border-2 border-[#2dd4bf]/35 bg-[#2dd4bf]/5" />
                <div className="relative overflow-hidden rounded-2xl border border-[#d4b06a]/45 bg-white shadow-2xl">
                  <img
                    src={nzHeroImg}
                    alt="New Zealand Medsafe WAND Notification Auckland Skyline"
                    className="w-full h-[290px] sm:h-[360px] lg:h-[400px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                  />
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                  New Zealand · Medsafe &amp; WAND Database
                </span>
              </div>

              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.05rem] leading-[1.06] tracking-tight text-white"
              >
                New Zealand WAND Notification &amp; Medsafe Compliance
              </h1>

              <p className="text-base sm:text-lg font-bold text-[#5eead4]">
                Your Partner for Successful Market Access in New Zealand
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-teal-50/90 max-w-2xl">
                We help medical device, IVD, and software manufacturers navigate Medsafe compliance and WAND notifications under the Medicines Act 1981 and 2003 Regulations with defensible strategy, sponsor governance, and practical documentation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1 max-w-2xl">
                {heroChecklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-teal-50/95"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5eead4]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0a1d21] shadow-lg transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Discuss Your NZ Regulatory Strategy
                </Link>
                <a
                  href="#nz-services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20"
                >
                  Explore 13 NZ Services <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
                </a>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          2. 5-ITEM STRENGTHS STRIP (Balanced Spacious 3+2 Grid)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0e2448] via-[#13355c] to-[#0b4f4a] border-y border-[#d4b06a]/35 py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {trustBarItems.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } flex items-start gap-5 rounded-2xl border border-white/20 bg-white/[0.08] p-6 sm:p-7 backdrop-blur-xs shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a]/70 hover:bg-white/[0.13]`}
              >
                <div className="w-14 h-14 rounded-2xl border border-[#d4b06a]/50 bg-[#071923]/60 flex items-center justify-center shrink-0 text-[#f3dca6] shadow-xs">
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
        stats={[
          {
            valueMain: "20",
            valueAccent: "+",
            label: "Years of Cumulative Senior Regulatory Team Experience",
          },
          {
            valueMain: "100",
            valueAccent: "%",
            label: "Medical Device, IVD & Compliance Focused",
          },
          {
            valueMain: "13",
            label: "Dedicated New Zealand Medsafe Service Pages",
          },
          {
            valueMain: "30",
            valueAccent: "d",
            label: "Statutory WAND Notification Window Management",
          },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════
          3. ABOUT MEDSAFE, WAND FRAMEWORK, OBLIGATIONS & WHY CHOOSE
             (Up top right after strengths strip - zero duplicates!)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              New Zealand Regulatory Foundation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              New Zealand Medical Device Regulatory Framework
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#16263d]">
              Essential statutory facts every manufacturer and importer should understand before notifying a device to WAND, appointing a New Zealand Sponsor, or relying on IVD exemptions.
            </p>
          </CosmeticReveal>

          {/* Row 1: About Medsafe + TPA 2023 Repeal Update */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <CosmeticReveal direction="left" className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0a1d21] via-[#103238] to-[#0e2448] text-white p-7 sm:p-8 shadow-lg space-y-4">
                <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                  Regulatory Authority
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  About Medsafe &amp; WAND
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-teal-50/95">
                  <strong>Medsafe</strong> (the New Zealand Medicines and Medical Devices Safety Authority, a business unit of the Ministry of Health) oversees medical devices and IVDs under the <strong>Medicines Act 1981</strong> and the <strong>Medicines (Database of Medical Devices) Regulations 2003</strong>.
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-teal-50/90">
                  Following royal assent of the <strong>Therapeutic Products Act Repeal Act 2024</strong> (effective December 18, 2024), the TPA 2023 was repealed before commencement. As a result, Medsafe and the <strong>Web Assisted Notification of Devices (WAND)</strong> database remain fully active as New Zealand&apos;s medical device framework.
                </p>
                <a
                  href="https://www.medsafe.govt.nz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f3dca6] hover:text-white transition-colors pt-1"
                >
                  medsafe.govt.nz <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-8 shadow-sm space-y-4">
                <span className="inline-block border-b-2 border-[#0b4f4a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
                  WAND vs. Exemption
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448]">
                  Key Notification Rules
                </h3>
                <div className="space-y-3">
                  <div className="rounded-xl border-2 border-[#0b4f4a]/40 bg-[#f1f8f7] p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0b4f4a]">
                      WAND Notification (Devices &amp; SaMD)
                    </p>
                    <p className="text-sm text-[#16263d] mt-1 leading-relaxed">
                      Mandatory within <strong>30 calendar days</strong> of becoming sponsor (first import). Not an approval or endorsement.
                    </p>
                  </div>
                  <div className="rounded-xl border-2 border-[#d4b06a]/55 bg-[#fffaf0] p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#8c641e]">
                      IVDs Currently Exempt
                    </p>
                    <p className="text-sm text-[#16263d] mt-1 leading-relaxed">
                      Exempt from mandatory WAND notification (voluntary option available), but Medicines Act safety, sponsor, and recall duties still apply.
                    </p>
                  </div>
                </div>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 2: Legal Framework, Sponsor Duties & Statutory Timelines */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 sm:p-7 shadow-xs space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#0e2448]">
                <Scale className="h-4 w-4 text-[#0b4f4a]" /> Legal Framework
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Core NZ Legislation
              </h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Medicines Act 1981 (incl. Section 3A &amp; 58)</li>
                <li>• Medicines (Database of Medical Devices) Regulations 2003</li>
                <li>• Schedule 2 Risk Classification Rules</li>
                <li>• Therapeutic Products Act Repeal Act 2024</li>
                <li>• NZ Medicines &amp; Medical Devices Recall Code</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#c2d2e6] bg-white p-6 sm:p-7 shadow-xs space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#0b4f4a]">
                <ShieldCheck className="h-4 w-4" /> Sponsor Obligations
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                Mandatory Local Duties
              </h3>
              <ul className="space-y-2 text-sm text-[#16263d]">
                <li>• Must be a resident New Zealand legal entity</li>
                <li>• Maintain accurate WAND records &amp; GMDN data</li>
                <li>• Keep complete batch/customer distribution logs</li>
                <li>• Investigate complaints &amp; coordinate recalls</li>
                <li>• Substantiate safety when questioned by Medsafe</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-6 sm:p-7 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#f3dca6]">
                <Globe2 className="h-4 w-4 text-[#d4b06a]" /> Statutory Timelines
              </div>
              <h3 className="font-display text-lg font-extrabold">
                Key Medsafe Deadlines
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/[0.08] p-3">
                  <span className="font-display text-2xl font-black text-[#f3dca6] w-11 text-center shrink-0">
                    30
                  </span>
                  <span className="text-xs sm:text-sm text-blue-50 leading-snug">
                    <strong>Calendar days:</strong> Mandatory WAND notification from first NZ arrival
                  </span>
                </div>
                <div className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/[0.08] p-3">
                  <span className="font-display text-2xl font-black text-[#5eead4] w-11 text-center shrink-0">
                    10
                  </span>
                  <span className="text-xs sm:text-sm text-blue-50 leading-snug">
                    <strong>Calendar days:</strong> Recommended serious injury / death event reporting
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Why Choose + Ready CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-[#c2d2e6] bg-white p-7 sm:p-8 shadow-sm space-y-5">
              <span className="inline-block border-b-2 border-[#0b4f4a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
                Senior NZ Advisory
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e2448]">
                Why Choose NKB Regovanta for New Zealand?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Deep expertise in NZ regulatory pathway & Medsafe requirements",
                  "Strong local presence through our Sponsor network",
                  "Proven track record for MD, IVD, SaMD & AI devices",
                  "End-to-end regulatory & compliance support",
                  "Practical, risk-based & business-focused approach",
                  "Multi-importer WAND synchronization across distributors",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#cbd6e6] bg-[#f8fafd] p-3.5 text-sm font-medium text-[#16263d]"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0b4f4a] mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0a1d21] via-[#10343a] to-[#0e2448] text-white p-7 sm:p-8 shadow-lg flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3dca6]">
                  Start Your Entry
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  Ready to Enter the New Zealand Market?
                </h3>
                <p className="text-sm text-teal-50/90 leading-relaxed">
                  Partner with NKB Regovanta for seamless WAND notification, independent NZ Sponsor coordination, Schedule 2 classification, and sustainable Medsafe compliance.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#0a1d21] hover:bg-[#e7c985] transition-colors shadow-md"
              >
                Talk to Our NZ Experts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. CORE NEW ZEALAND SERVICES (Spacious 4x2 Quick-Nav Grid)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-[#d6e0ee] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b4f4a]">
              Quick Access
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Our Core New Zealand Regulatory Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {quickNavItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center gap-4 rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f6f9fd] to-[#ebf2fa] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:bg-white hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0b4f4a] text-[#f3dca6] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-extrabold text-[#0e2448] leading-snug group-hover:text-[#0b4f4a] transition-colors">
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
          5. COMPLETE 13 NEW ZEALAND SERVICES SUITE
      ══════════════════════════════════════════════════════════════════ */}
      <section id="nz-services" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Complete Service Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Complete New Zealand Regulatory Services Suite
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services13.map((card) => (
              <div
                key={card.num}
                className="group flex flex-col justify-between rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f5f8fd] to-[#eaf1fa] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b06a] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0b4f4a] text-[#f3dca6] flex items-center justify-center shadow-xs">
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
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b4f4a] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={card.to}
                  className="inline-flex items-center justify-between border-t border-[#cbd6e6] pt-3.5 text-sm font-extrabold text-[#0e2448] group-hover:text-[#0b4f4a] transition-colors"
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
          6. INTERACTIVE 6-STAGE WAND PROCESS FLOW
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Interactive Process"
            heading="Our End-to-End WAND Notification Process"
            subheading="Click any stage below to inspect statutory obligations, sponsor actions, and deliverables."
            stages={nzFlowStages}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7. DEEP-DIVE MODULES 01 & 02
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Technical Deep Dives
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Strategic Medsafe Regulatory Modules
            </h2>
          </CosmeticReveal>

          <div className="rounded-2xl border border-[#c2d2e6] bg-[#f8fafd] p-7 sm:p-9 shadow-sm space-y-6">
            <div>
              <span className="inline-block border-b-2 border-[#0b4f4a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b4f4a] mb-2">
                Module 01
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mb-2">
                1. Regulatory Strategy &amp; Product Classification
              </h3>
              <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
                Classification Drives the New Zealand Sponsor and WAND Strategy. New Zealand uses a GHTF-based medical-device classification framework with Class I, Class I sterile/measuring, Class IIa, Class IIb, Class III, and AIMD categories. Classification is determined using the rules in Schedule 2 and must be assigned by the New Zealand Sponsor when notifying a device to WAND.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#cbd6e6] bg-white p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Classification Elements
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• Product qualification and regulatory-status assessment</li>
                  <li>• Intended purpose and clinical claims review</li>
                  <li>• Schedule 2 risk-class determination</li>
                  <li>• Class I, Is/Im, IIa, IIb, III and AIMD assessment</li>
                  <li>• Accessory, procedure pack and system considerations</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#cbd6e6] bg-white p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Our Support Scope
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• SaMD / software regulatory-status and classification assessment</li>
                  <li>• GMDN code and descriptor selection strategy</li>
                  <li>• Assessment of WAND notification vs statutory exemption</li>
                  <li>• Regulatory roadmap from sponsor appointment through post-market</li>
                  <li>• Cross-market equivalence review (EU MDR, TGA, US FDA)</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-[#1d355e] bg-[#0b4f4a] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                  Classification Approach
                </p>
                <p className="text-sm text-teal-50/95 mt-1">
                  We do not simply map a foreign-market class into New Zealand. We apply the New Zealand rules and trace that classification into the WAND data set, grouping strategy, sponsor declaration, technical-evidence expectations, and post-market controls.
                </p>
              </div>
              <Link
                to="/services/new-zealand/regulatory-strategy-and-product-classification-new-zealand"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0b1f24] shrink-0 hover:bg-[#e7c985] transition-colors"
              >
                Define NZ Pathway <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c2d2e6] bg-[#f8fafd] p-7 sm:p-9 shadow-sm space-y-6">
            <div>
              <span className="inline-block border-b-2 border-[#0b4f4a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b4f4a] mb-2">
                Module 02
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mb-2">
                2. WAND Notification &amp; Sponsor Readiness
              </h3>
              <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
                WAND Notification Is a Legal Notification - Not a Product Approval. For most medical devices, the New Zealand Sponsor must notify prescribed information to the Web Assisted Notification of Devices (WAND) database within 30 calendar days of becoming the sponsor. The sponsor is also responsible for ensuring that notified information remains accurate and is corrected when it changes.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#cbd6e6] bg-white p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  WAND Submission Data
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• WAND sponsor account setup and readiness</li>
                  <li>• Manufacturer detail verification and validation</li>
                  <li>• Risk-class and GMDN code review</li>
                  <li>• Product identifier review for higher-risk devices</li>
                  <li>• Grouping assessment for eligible device models</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#cbd6e6] bg-white p-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0e2448] mb-3">
                  Lifecycle Database Controls
                </h4>
                <ul className="space-y-2 text-sm text-[#16263d]">
                  <li>• Notification submission &amp; confirmation verification</li>
                  <li>• Review of WAND record post-notification</li>
                  <li>• Correction and update support when device details change</li>
                  <li>• Sponsor-detail and administrator change filings</li>
                  <li>• Multi-importer notification synchronization</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-[#1d355e] bg-[#0b4f4a] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#f3dca6]">
                  WAND Quality Rule
                </p>
                <p className="text-sm text-teal-50/95 mt-1">
                  We quality-check the regulatory basis behind each WAND field so the sponsor can stand behind the classification, GMDN, manufacturer details, intended purpose, and device information declared in WAND.
                </p>
              </div>
              <Link
                to="/services/new-zealand/wand-notification"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#0b1f24] shrink-0 hover:bg-[#e7c985] transition-colors"
              >
                Prepare WAND Entry <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          eyebrow: "Advisory Perspective",
          quote:
            "New Zealand rewards disciplined sponsor accountability rather than heavy pre-market dossier queues. Verifying device versus IVD exemption status, locking accurate GMDN and risk descriptors before the 30-day statutory WAND deadline, and keeping safety evidence audit-ready ensures durable Medsafe compliance.",
          author: "NKB Regovanta",
          role: "APAC & Medsafe Regulatory Advisory Practice",
          company: "New Zealand",
          sourceLine: "NKB Regovanta · APAC & Medsafe Regulatory Advisory Practice",
          tag: "Medsafe & WAND Compliance",
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════
          8. INTERACTIVE FAQ ACCORDION (16 Comprehensive FAQs)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-t border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Common Questions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
              Frequently Asked Questions (Medsafe &amp; New Zealand)
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#c2d2e6] bg-white overflow-hidden shadow-xs"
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
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#16263d] border-t border-[#e6edf6] bg-[#f8fafd]">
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
          9. CLOSING PARTNER CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-[#0a1d21] via-[#10363c] to-[#0e2448] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Your Regulatory Partner for New Zealand Market Access
            </h2>
            <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed">
              Whether you are appointing your first New Zealand Sponsor, determining WAND applicability, notifying a medical device, assessing an IVD exemption, reviewing technical evidence, coordinating testing, preparing for Medsafe questions, or strengthening post-market controls, NKB Regovanta supports the complete New Zealand regulatory lifecycle.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#0a1d21] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule NZ Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
