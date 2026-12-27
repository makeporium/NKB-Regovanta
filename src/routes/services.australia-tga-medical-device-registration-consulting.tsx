import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Database,
  ExternalLink,
  FileCheck2,
  FileText,
  FlaskConical,
  Globe2,
  Layers,
  Microscope,
  Monitor,
  Network,
  RefreshCw,
  Scale,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Truck,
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
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";
import australiaMapImg from "@/assets/australia-map-graphic.optimized.webp";
import australiaCleanImg from "@/assets/australia-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/australia-tga-medical-device-registration-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia TGA Medical Device Registration & ARTG | NKB Regovanta" },
      {
        name: "description",
        content:
          "Australia TGA medical device and IVD regulatory consulting: ARTG inclusion, Australian Sponsor services, Manufacturer Evidence, Essential Principles, AusUDID, and post-market vigilance.",
      },
      {
        property: "og:title",
        content: "Australia TGA Medical Device Registration & ARTG | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "End-to-end TGA ARTG inclusion, Australian Sponsor representation, conformity assessment, and post-market compliance for Australia.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/australia-tga-medical-device-registration-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Australia TGA Medical Device Registration & ARTG | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "End-to-end TGA ARTG inclusion, Australian Sponsor representation, conformity assessment, and post-market compliance for Australia.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia-tga-medical-device-registration-consulting",
      },
    ],
  }),
  component: AustraliaTgaHubPage,
});

const tgaServices = [
  {
    icon: Scale,
    num: "01",
    title: "Medical Device & IVD Classification",
    bullets: [
      "Risk classification under TG (MD) Regulations 2002",
      "Medical Devices (Class I - III / AIMD) & IVDs (Class 1 - 4)",
      "Kind of medical device grouping & GMDN codes",
    ],
    to: "/services/australia/tga-medical-device-and-ivd-classification",
  },
  {
    icon: FileCheck2,
    num: "02",
    title: "ARTG Inclusion & Application Prep",
    bullets: [
      "TGA Business Services (TBS) portal submissions",
      "Class I auto-inclusion & Class IIa - III applications",
      "Application fees, declarations & ARTG certificates",
    ],
    to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation",
  },
  {
    icon: UserCheck,
    num: "03",
    title: "Australian Sponsor Services",
    bullets: [
      "Independent legal Australian Sponsor governance",
      "TGA liaison, complaints & recall coordination",
      "Commercial freedom across multiple distributors",
    ],
    to: "/services/australia/tga-australian-sponsor-services-and-governance",
  },
  {
    icon: ShieldCheck,
    num: "04",
    title: "Manufacturer Evidence & Conformity",
    bullets: [
      "Leveraging EU MDR/IVDR, MDSAP, FDA & Health Canada",
      "TGA Business Services Manufacturer Evidence filings",
      "Comparable Overseas Regulator (COR) pathways",
    ],
    to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment",
  },
  {
    icon: Award,
    num: "05",
    title: "TGA Conformity Assessment Support",
    bullets: [
      "Direct TGA Conformity Assessment applications",
      "QMS & design examination dossiers for high-risk SKUs",
      "Audit preparation & deficiency remediation",
    ],
    to: "/services/australia/tga-conformity-assessment-support",
  },
  {
    icon: FileText,
    num: "06",
    title: "Technical Documentation & Essential Principles",
    bullets: [
      "Schedule 1 Essential Principles checklist mapping",
      "ISO 14971 risk management & technical summaries",
      "STED / IMDRF ToC dossier structuring",
    ],
    to: "/services/australia/tga-technical-documentation-and-essential-principles",
  },
  {
    icon: Microscope,
    num: "07",
    title: "IVD Regulatory Strategy & ARTG",
    bullets: [
      "Class 1 - 4 IVD classification & risk rules",
      "Analytical & clinical performance evidence",
      "Companion diagnostic & self-test compliance",
    ],
    to: "/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion",
  },
  {
    icon: FlaskConical,
    num: "08",
    title: "Testing Strategy & Lab Coordination",
    bullets: [
      "Biocompatibility, electrical safety & EMC alignment",
      "Leveraging existing international ISO 17025 reports",
      "Worst-case test grouping & rationale memos",
    ],
    to: "/services/australia/tga-testing-strategy-and-laboratory-coordination-australia",
  },
  {
    icon: ClipboardCheck,
    num: "09",
    title: "Clinical Evidence & Benefit-Risk",
    bullets: [
      "Clinical evaluation reports (CER) for Australia",
      "Equivalence & systematic literature appraisals",
      "Aligning claims with clinical safety outcomes",
    ],
    to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy",
  },
  {
    icon: Monitor,
    num: "10",
    title: "SaMD, AI & Cybersecurity Support",
    bullets: [
      "TGA software exclusion & exemption checks",
      "IEC 62304, cybersecurity & AI/ML compliance",
      "Essential Principle 12.1 digital health controls",
    ],
    to: "/services/australia/australia-tga-samd-ai-and-cybersecurity-support",
  },
  {
    icon: Tag,
    num: "11",
    title: "Labelling, IFU & AusUDID Compliance",
    bullets: [
      "Essential Principle 13 labelling & Sponsor details",
      "Australian Unique Device Identification (AusUDID)",
      "IFU in English & advertising compliance under TGA guidelines",
    ],
    to: "/services/australia/australian-labelling-ifu-and-ausudid-compliance",
  },
  {
    icon: ShieldAlert,
    num: "12",
    title: "Application Audit Defense & RFI",
    bullets: [
      "Mandatory & non-mandatory TGA audit defense",
      "Structured Section 41FH / RFI response packages",
      "Supplemental engineering & clinical justifications",
    ],
    to: "/services/australia/tga-application-audit-defense-and-rfi-support",
  },
  {
    icon: RefreshCw,
    num: "13",
    title: "ARTG Variations & Significant Changes",
    bullets: [
      "Manufacturer, site, GMDN & certificate variations",
      "Adding new variants vs new ARTG entries",
      "Impact screening for global device changes",
    ],
    to: "/services/australia/tga-artg-variations-and-significant-change-support",
  },
  {
    icon: Shield,
    num: "14",
    title: "Post-Market Surveillance (PMS) Plans",
    bullets: [
      "Australian-aligned PMS plans & trend reviews",
      "Linking complaints, signals & CAPA records",
      "Ongoing Essential Principles maintenance",
    ],
    to: "/services/australia/tga-post-market-surveillance-pms-plans",
  },
  {
    icon: Database,
    num: "15",
    title: "Vigilance, MDIR & Recall Management",
    bullets: [
      "Medical Device Incident Reporting (MDIR)",
      "Uniform Recall Procedure for Therapeutic Goods",
      "Customer safety notices & TGA closure logs",
    ],
    to: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management",
  },
  {
    icon: Truck,
    num: "16",
    title: "Importer & Supply Chain Compliance",
    bullets: [
      "Clarifying Sponsor vs importer/distributor duties",
      "Wholesale storage, labelling & traceability checks",
      "Quality agreements & recall readiness",
    ],
    to: "/services/australia/australia-importer-distributor-and-supply-chain-compliance",
  },
  {
    icon: Building2,
    num: "17",
    title: "Independent TGA Sponsor Representation",
    bullets: [
      "Unbiased regulatory-only Australian Sponsor",
      "Full confidentiality over technical documentation",
      "Seamless multi-distributor market expansion",
    ],
    to: "/services/australia/independent-tga-sponsor-representation",
  },
];

const tgaWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Classification & Scope",
    shortDesc: "Class I-III / AIMD / IVD 1-4",
    owner: "NKB Australia Strategy Team",
    typicalTiming: "",
    detail:
      "Confirm product qualification under the Therapeutic Goods Act 1989, determine risk class under TG (MD) Regulations 2002, map GMDN codes, and define logical 'kind of medical device' groupings.",
    deliverables: [
      "TGA risk classification memo",
      "GMDN & device-grouping strategy",
      "Essential Principles applicability check",
    ],
    learnMoreTo: "/services/australia/tga-medical-device-and-ivd-classification",
    learnMoreLabel: "Learn more about TGA Classification",
  },
  {
    step: "02",
    title: "Australian Sponsor Setup",
    shortDesc: "Appoint local TGA Sponsor",
    owner: "Sponsor Governance Lead",
    typicalTiming: "",
    detail:
      "Establish an independent Australian Sponsor holding legal accountability for ARTG entries, TBS portal submissions, Essential Principles access, and TGA communications.",
    deliverables: [
      "Executed Australian Sponsor agreement",
      "TGA Business Services (TBS) access",
      "Label Sponsor-details alignment",
    ],
    learnMoreTo: "/services/australia/tga-australian-sponsor-services-and-governance",
    learnMoreLabel: "Learn more about Australian Sponsor",
  },
  {
    step: "03",
    title: "Manufacturer Evidence",
    shortDesc: "Leverage EU / MDSAP / FDA",
    owner: "Conformity Evidence Team",
    typicalTiming: "",
    detail:
      "Compile and lodge Manufacturer Evidence using accepted Comparable Overseas Regulator approvals (EU MDR/IVDR, MDSAP, US FDA, Health Canada, Japan) or direct TGA Conformity Assessment.",
    deliverables: [
      "Comparable regulator eligibility audit",
      "TBS Manufacturer Evidence filing",
      "Conformity certificate verification",
    ],
    learnMoreTo: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment",
    learnMoreLabel: "Learn more about Manufacturer Evidence",
  },
  {
    step: "04",
    title: "ARTG Application Filing",
    shortDesc: "Submit via TGA TBS portal",
    owner: "ARTG Submission Specialist",
    typicalTiming: "",
    detail:
      "Prepare declarations of conformity, Essential Principles checklists, product summaries, and IFUs, then lodge the official ARTG inclusion application via TGA Business Services.",
    deliverables: [
      "Complete ARTG application package",
      "Signed Australian Declaration of Conformity",
      "Fee payment & filing receipt",
    ],
    learnMoreTo: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation",
    learnMoreLabel: "Learn more about ARTG Inclusion",
  },
  {
    step: "05",
    title: "Audit Defense & RFI",
    shortDesc: "Resolve TGA questions",
    owner: "Regulatory Response Team",
    typicalTiming: "",
    detail:
      "Respond thoroughly to mandatory or non-mandatory TGA application audits, Section 41FH requests, and clinical/technical clarifications with indexed, evidence-backed packages.",
    deliverables: [
      "Question-by-question response matrix",
      "Technical & clinical rationale memos",
      "ARTG approval verification",
    ],
    learnMoreTo: "/services/australia/tga-application-audit-defense-and-rfi-support",
    learnMoreLabel: "Learn more about Audit Defense",
  },
  {
    step: "06",
    title: "PMS, AusUDID & Vigilance",
    shortDesc: "MDIR, recalls & variations",
    owner: "Post-Market Compliance Team",
    typicalTiming: "",
    detail:
      "Maintain ongoing Essential Principles conformity, AusUDID readiness, Medical Device Incident Reporting (MDIR), recall coordination, and timely ARTG variation updates.",
    deliverables: [
      "MDIR vigilance & recall SOPs",
      "AusUDID & EP 13 labelling updates",
      "ARTG variation impact reviews",
    ],
    learnMoreTo: "/services/australia/tga-post-market-vigilance-mdir-and-recall-management",
    learnMoreLabel: "Learn more about TGA Vigilance",
  },
];

const whyChoosePoints = [
  "Deep and current knowledge of TGA requirements & processes across Class I - III, AIMD, SaMD, and Class 1 - 4 IVDs",
  "Smart leveraging of EU MDR/IVDR, US FDA, MDSAP, and Health Canada evidence to cut duplication",
  "Independent Australian Sponsor coordination keeping commercial flexibility across distributors",
  "Strong relationships with TGA-recognised CABs & NATA laboratories",
  "Practical audit defense and structured responses to TGA RFIs and Section 41FH requests",
  "Transparent lifecycle governance from initial classification through post-market vigilance",
];

const faqs = [
  {
    q: "01. Do all medical devices need ARTG inclusion before supply in Australia?",
    a: "Most medical devices and IVDs must be included in the ARTG before lawful supply unless a valid exemption, exclusion or other specific pathway applies. Regulatory status should be confirmed before commercial supply.",
  },
  {
    q: "02. Does a foreign manufacturer need an Australian Sponsor?",
    a: "Yes. The Sponsor applying for ARTG inclusion must be an Australian-based legal entity and must maintain the regulatory interface with the TGA and the manufacturer.",
  },
  {
    q: "03. What is Manufacturer Evidence?",
    a: "Manufacturer Evidence is accepted conformity assessment evidence linked to the manufacturer and used to support ARTG inclusion. For most medical device and IVD applications, the Sponsor needs an accepted Manufacturer Evidence identifier before the ARTG application can proceed.",
  },
  {
    q: "04. Can EU, UK, US or other overseas regulatory evidence be used in Australia?",
    a: "Australia recognises certain evidence from comparable overseas regulators and assessment bodies. Whether it can support the Australian application depends on the device, risk class, evidence source, scope, intended purpose and current TGA requirements.",
  },
  {
    q: "05. Can an ARTG application be audited by TGA?",
    a: "Yes. TGA may select medical device and IVD applications for audit. The Sponsor may need to provide technical, clinical, performance, risk, labelling and conformity evidence before inclusion.",
  },
  {
    q: "06. When does Australian UDI apply?",
    a: "UDI is being implemented in phases. Mandatory requirements began for Class III and Class IIb devices on 1 July 2026, with later dates for other classes. Each portfolio should be assessed against the current TGA implementation timetable and any transitional provisions.",
  },
  {
    q: "07. What are the sponsor adverse-event reporting timelines?",
    a: "For sponsors, serious threats to public health are generally reportable within 48 hours, events that led to death or serious deterioration within 10 days, and events whose recurrence might lead to death or serious deterioration within 30 days.",
  },
  {
    q: "08. Which devices require annual reports after ARTG inclusion?",
    a: "Certain higher-risk devices - including implantable Class IIb devices, Class III devices and Class 4 IVDs - have annual-reporting obligations for the first three years of inclusion, subject to the applicable regulatory conditions.",
  },
  {
    q: "09. Can NKB Regovanta coordinate testing laboratories?",
    a: "Yes. Where external testing is required, we can help define the regulatory testing strategy, coordinate with established laboratories, review protocols and assess final reports for use in the Australian regulatory evidence package.",
  },
  {
    q: "10. Does an existing CE certificate automatically mean the device can be sold in Australia?",
    a: "No. Overseas evidence may be useful and, where accepted, can support Australian market authorisation. The Sponsor must still confirm Australian classification, acceptable evidence, Manufacturer Evidence requirements, ARTG inclusion, labelling and ongoing Sponsor obligations.",
  },
  {
    q: "11. What happens if the device changes after ARTG inclusion?",
    a: "The change should be assessed for impact on conformity evidence, Manufacturer Evidence, ARTG representation, UDI, labelling and post-market obligations. Depending on the change, a variation, new inclusion, additional validation or other regulatory action may be needed.",
  },
  {
    q: "12. Is Australian UDI the same as US FDA UDI or EU MDR UDI?",
    a: "Australia recognises aspects of global UDI implementation, but Australian UDI requirements and AusUDID data obligations must still be assessed separately. Existing identifiers may be reusable in some circumstances, but Australian compliance should not be assumed automatically.",
  },
];

const homeStats = [
  { icon: CalendarDays, value: "2018", label: "Experience Since", sub: "Regulatory & Quality\nExperience" },
  { icon: CheckCircle, value: "550+", label: "Completed", sub: "Regulatory & Quality\nProjects" },
  { icon: Users, value: "31+", label: "Supported", sub: "Global\nClients" },
  { icon: Globe2, value: "15+", label: "Supported", sub: "International\nCountries" },
  { icon: Layers, value: "4", label: "Focus Areas", sub: "Core\nIndustries" },
  { icon: Network, value: "Global", label: "India Based", sub: "Connected Network\nof Experts" },
];

function AustraliaTgaHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Australia TGA Medical Device Registration & ARTG Inclusion",
              url: "https://www.nkbregovanta.com/services/australia-tga-medical-device-registration-consulting",
              description:
                "End-to-end Australia TGA consulting: ARTG inclusion, Australian Sponsor services, Manufacturer Evidence, Essential Principles, AusUDID, and post-market vigilance.",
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
                  name: "Australia TGA",
                  item: "https://www.nkbregovanta.com/services/australia-tga-medical-device-registration-consulting",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. DISTINCT AUSTRALIA OCEANIC DEEP-TEAL CENTERED SHOWCASE HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#051d30] via-[#09344c] to-[#0a5260] text-white">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[38rem] rounded-full bg-[#38bdf8]/12 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-0">
          <CosmeticReveal direction="up" className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3dca6]">
                Australia · TGA &amp; ARTG Market Access
              </span>
            </div>

            <h1
              data-lock-h1
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.2rem] leading-[1.06] tracking-tight text-white"
            >
              Australia TGA Medical Device Registration &amp; ARTG Consulting
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-cyan-50/90 max-w-3xl mx-auto">
              End-to-end Australian market access under the Therapeutic Goods Act 1989 and TG (Medical Devices) Regulations 2002 - covering risk classification, Australian Sponsor governance, Manufacturer Evidence leveraging, ARTG inclusion, Essential Principles, AusUDID, and post-market vigilance.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#051d30] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" /> Speak to Our TGA Experts
              </Link>
              <a
                href="#scope"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 hover:-translate-y-0.5"
              >
                Explore ARTG Pathways <ArrowRight className="h-4 w-4 text-[#f3dca6]" />
              </a>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="up" className="mt-10 max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-t-2xl border-x border-t border-[#d4b06a]/45 bg-white shadow-2xl">
              <img
                src={australiaHeroImg}
                alt="Australia TGA Medical Device Registration and ARTG Inclusion"
                className="w-full h-[220px] sm:h-[300px] lg:h-[340px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 2. HIGH-IMPACT AUSTRALIA CAPABILITY BAND */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#091529] via-[#13294d] to-[#091529] text-white border-y border-[#c29b57]/40 py-8 sm:py-10">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: "Class I-III", label: "Medical Devices", sub: "Including AIMD & SaMD" },
              { value: "IVD 1-4", label: "All IVD Classes", sub: "Risk-Based TGA Rules" },
              { value: "ARTG", label: "Mandatory Listing", sub: "Before Supply in Australia" },
              { value: "TGA Sponsor", label: "Local Entity", sub: "Independent Representation" },
            ].map((item) => (
              <div
                key={item.value}
                className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-white/[0.08] px-5 py-6 text-center backdrop-blur-xs shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e7c985] hover:bg-white/[0.14]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden">
                  <div className="cosmetic-beam-track h-full w-full bg-[#d4b06a]/65" />
                </div>
                <p className="font-display whitespace-nowrap text-2xl sm:text-3xl xl:text-[2rem] font-black tracking-tight leading-none text-[#f3dca6] group-hover:scale-105 transition-transform duration-300">
                  {item.value}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-blue-100/80">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialStatsBand
        heading="Experience Matters. Why Companies Trust NKB Regovanta."
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "17", label: "Dedicated Australia TGA & ARTG Service Pages" },
          { valueMain: "1", valueAccent: "-4", label: "All Medical Device & IVD Risk Classes" },
        ]}
      />

      {/* 2B. 6-ITEM TGA STRENGTHS GRID */}
      <section className="bg-white border-b border-[#d6e0ee] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: "Deep TGA Regulatory Expertise",
                desc: "Specialized team with extensive TGA experience",
              },
              {
                icon: FileCheck2,
                title: "High Approval Success Rate",
                desc: "Proven strategies for faster market access",
              },
              {
                icon: Users,
                title: "Australian Sponsor You Can Rely On",
                desc: "Full compliance with ongoing Sponsor obligations",
              },
              {
                icon: Globe2,
                title: "Global Perspective, Local Execution",
                desc: "International experience with local Australia focus",
              },
              {
                icon: FlaskConical,
                title: "Strong Lab Network",
                desc: "Access to NATA-accredited testing laboratories",
              },
              {
                icon: Shield,
                title: "End-to-End Support",
                desc: "From strategy to ongoing compliance",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a] hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] text-[#f3dca6] shadow-xs transition-colors duration-300 group-hover:bg-[#16386e]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold leading-snug text-[#0e2448]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#16263d]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2C. TGA REGULATORY OVERVIEW & OBLIGATIONS (HIGH-IMPACT, UP TOP) */}
      <section id="tga-overview" className="py-14 lg:py-16 bg-gradient-to-b from-[#eef4fc] via-[#f6f9fd] to-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Australia Regulatory Foundation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Australian Medical Device Regulatory Overview
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Essential Australian regulatory requirements you need to understand before starting ARTG inclusion, appointing a local Sponsor, or supplying medical devices in Australia.
            </p>
          </CosmeticReveal>

          {/* Row 1: About TGA (7 cols) + Key Timelines (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <CosmeticReveal direction="left" className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0a1d3d] via-[#0e2750] to-[#16386e] text-white p-7 sm:p-9 shadow-lg flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block border-b border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3dca6]">
                    Regulatory Authority
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    About TGA
                  </h3>
                  <p className="text-base sm:text-[17px] leading-relaxed text-blue-100/95">
                    The Therapeutic Goods Administration (TGA) regulates medical devices under the Therapeutic Goods Act 1989 and associated regulations. ARTG is the public register of medical devices included in Australia.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/15">
                  <a
                    href="https://www.tga.gov.au"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors"
                  >
                    Visit tga.gov.au <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-white p-7 sm:p-8 shadow-md flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                    Statutory IRIS Reporting
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mt-2">
                    Key Timelines
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl border border-[#b7cae2] bg-gradient-to-r from-[#eef4fc] to-[#f8fafd] p-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0b7261] font-display text-2xl font-black text-white shadow-sm">
                      10
                    </span>
                    <div>
                      <p className="text-sm sm:text-base font-extrabold text-[#0e2448]">
                        Serious Incident
                      </p>
                      <p className="text-sm text-[#16263d]">
                        Report to TGA within <strong>10 days</strong>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-xl border border-[#b7cae2] bg-gradient-to-r from-[#eef4fc] to-[#f8fafd] p-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] font-display text-2xl font-black text-[#f3dca6] shadow-sm">
                      30
                    </span>
                    <div>
                      <p className="text-sm sm:text-base font-extrabold text-[#0e2448]">
                        Other Incident
                      </p>
                      <p className="text-sm text-[#16263d]">
                        Report to TGA within <strong>30 days</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 2: Sponsor Obligations, Post-Market Obligations, Audit Notice */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm flex flex-col">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  Australian Sponsor Obligations
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                  {[
                    "Must be an Australian-based legal entity",
                    "Responsible for compliance with all sponsor obligations",
                    "Ensure devices comply with the Act and Regulations",
                    "Maintain records and make them available to TGA",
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
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm flex flex-col">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  Post-Market Obligations
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                  {[
                    "Maintain a PMS system",
                    "Report incidents in IRIS (10/30 days)",
                    "Annual Report (for higher risk devices)",
                    "Conduct trend analysis & CAPA",
                    "Support TGA recalls and FSCA",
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
                    TGA May Audit Your Application
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                    TGA may select applications for audit. Ensure your dossier is complete, accurate and audit-ready to avoid delays.
                  </p>
                </div>
                <Link
                  to="/services/australia/tga-application-audit-defense-and-rfi-support"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0e2448] hover:text-[#a67c2e] transition-colors"
                >
                  Audit Readiness Support <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>
          </div>
          {/* Row 3: Who We Work With & Device/IVD Classes Supported (merged cleanly, no duplicates) */}
          <div id="scope" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                    { icon: Shield, label: "Global Medical Device OEMs" },
                    { icon: FlaskConical, label: "IVD & Diagnostic Manufacturers" },
                    { icon: Monitor, label: "Digital Health & SaMD Brands" },
                    { icon: Truck, label: "Importers & Australian Distributors" },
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
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
                      Full Risk Spectrum
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
                      Device &amp; IVD Classes Supported
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0b3a96] mb-2">
                        Medical Devices
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Class I", "Is / Im", "Class IIa", "Class IIb", "Class III", "AIMD"].map((cls) => (
                          <span key={cls} className="rounded-lg border border-[#b7cae2] bg-[#eef4fc] px-3.5 py-1.5 text-sm font-extrabold text-[#0e2448]">
                            {cls}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#9c5205] mb-2">
                        In Vitro Diagnostics (IVD)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["Class 1", "Class 2", "Class 3", "Class 4"].map((cls) => (
                          <span key={cls} className="rounded-lg border border-[#ebd5a7] bg-[#fff9eb] px-3.5 py-1.5 text-sm font-extrabold text-[#7a3f03]">
                            {cls}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-[#e5ebf3] text-xs sm:text-sm font-semibold text-[#16263d]">
                  Leveraging EU MDR/IVDR, MDSAP, US FDA, Health Canada &amp; Japan Approvals
                </p>
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE NKB REGOVANTA FOR AUSTRALIA (PLACED UP TOP!) */}
      <section className="py-14 lg:py-16 bg-[#fffbf2] border-b border-[#ebd9b2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <CosmeticReveal direction="left" className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8f6a27]">
              Senior Australian Advisory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448]">
              Why Choose NKB Regovanta for Australia?
            </h2>
            <p className="text-sm sm:text-base text-[#16263d] leading-relaxed">
              Practical, evidence-driven TGA support leveraging existing global approvals while protecting your commercial freedom in Australia.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#081a36] transition-colors"
              >
                Request TGA Assessment <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
              </Link>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyChoosePoints.map((pt) => (
              <div
                key={pt}
                className="flex items-start gap-3 rounded-xl border border-[#e5d8bc] bg-white p-4 text-sm font-medium text-[#1b3152] shadow-2xs"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </CosmeticReveal>
        </div>
      </section>

      {/* 5. ALL 17 AUSTRALIA TGA REGULATORY SERVICES */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Complete TGA Service Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Our Australia TGA Regulatory Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d]">
              Every specialized TGA pathway linked below with detailed deliverables, checklists, and regulatory requirements.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tgaServices.map((svc) => (
              <Link
                key={svc.num}
                to={svc.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#b7cae2] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center transition-colors group-hover:bg-[#d4b06a] group-hover:text-[#07162e]">
                      <svc.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#a67c2e]">
                      {svc.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448] leading-snug">
                    {svc.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c29b57] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-5 pt-3 border-t border-[#d6e0ee] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96]">
                  Learn more{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 6-STAGE TGA ARTG WORKFLOW */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveComplianceFlowchart
            eyebrow="Step-by-Step TGA Roadmap"
            heading="Our End-to-End Australia ARTG Process"
            subheading="Select any stage to inspect responsibilities, deliverables, and direct links to dedicated TGA service guides."
            stages={tgaWorkflowStages}
          />
        </div>
      </section>

      {/* 7. COMPARABLE OVERSEAS REGULATOR LEVERAGE SPOTLIGHT */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13386f] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e7c985]">
                Comparable Overseas Regulators (COR)
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Leverage Existing Global Approvals in Australia
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                TGA permits manufacturers holding valid certificates from recognized jurisdictions - including EU MDR/IVDR Notified Bodies, MDSAP Auditing Organizations, US FDA, Health Canada, and Japan MHLW/PMDA - to streamline Manufacturer Evidence and reduce redundant assessments.
              </p>
              <div className="pt-2">
                <Link
                  to="/services/australia/tga-manufacturer-evidence-and-conformity-assessment"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors"
                >
                  Explore Manufacturer Evidence <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5 flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-xl bg-white p-3 shadow-md">
                <img
                  src={australiaMapImg}
                  alt="Australia TGA Market Access Map"
                  className="h-32 w-auto object-contain rounded-lg"
                />
              </div>
              <div className="rounded-xl bg-white p-2 shadow-md">
                <img
                  src={australiaCleanImg}
                  alt="Australia Medical Device Compliance"
                  className="h-32 w-auto object-cover rounded-lg"
                />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 7B. DEEP-DIVE REGULATORY MODULES (Original Full Modules 01-04) */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-t border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              In-Depth Methodologies
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Comprehensive Australia Regulatory &amp; TGA Compliance
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Explore our in-depth methodologies, strategic frameworks, and regulatory decision pathways for the Australian market.
            </p>
          </CosmeticReveal>

          {[
            {
              id: "sec-1",
              badge: "Module 01",
              title: "1. Australia Regulatory Strategy & Product Classification",
              desc: "Classification is not an administrative label. It drives the minimum conformity evidence, ARTG pathway, application-audit exposure, UDI timing and post-market obligations. NKB Regovanta reviews the intended purpose and the device characteristics that actually trigger the Australian classification rules before the market-access plan is fixed.",
              leftTitle: "When This Support Is Needed",
              leftItems: [
                "Launching a new device or IVD in Australia",
                "Changing intended purpose, indications, duration of use, anatomical site or user population",
                "Adding software functionality or converting a hardware feature into software",
                "Introducing sterile, measuring, implantable or active functionality",
                "Using an overseas classification as the starting point and needing to confirm whether Australian rules produce the same outcome",
                "Building a multi-market product family where Australian grouping and evidence must be aligned early",
              ],
              rightTitle: "Our Support Includes",
              rightItems: [
                "Product qualification as a medical device, IVD, software-based medical device or other therapeutic good",
                "Intended purpose and claims review",
                "Class I, Is, Im, IIa, IIb and III classification strategy for non-IVD medical devices",
                "IVD Class 1, 2, 3 and 4 classification strategy under the risk-based IVD rules",
                "Accessory, system and procedure pack considerations",
                "Software / SaMD classification and exemption / exclusion assessment",
                "GMDN term and 'kind of medical device' assessment",
                "Conformity assessment route determination & initial UDI timing",
              ],
              question: "If the intended purpose changes, does the classification still hold - and does the existing conformity evidence still cover the Australian kind of device?",
              ctaTo: "/services/australia/tga-medical-device-and-ivd-classification",
              ctaLabel: "Define Your TGA Regulatory Pathway",
            },
            {
              id: "sec-2",
              badge: "Module 02",
              title: "2. Manufacturer Evidence & Conformity Assessment Strategy",
              desc: "Manufacturer Evidence is a core gate in the Australian pathway. For most device and IVD applications, the Sponsor must hold an accepted Manufacturer Evidence identifier before the ARTG application can proceed. The evidence must be current, applicable to the manufacturer and appropriate for the risk class and product scope.",
              leftTitle: "When This Support Is Needed",
              leftItems: [
                "Preparing a first Australian ARTG application",
                "Using EU, UK, US, Canadian or other overseas regulatory evidence to support Australia",
                "Changing certification body, conformity assessment certificate, manufacturing site or legal manufacturer",
                "Transitioning from older EU certificates to MDR / IVDR certificates",
                "Extending a product family or adding models under existing evidence",
                "Responding to a TGA question about the adequacy or scope of manufacturer evidence",
              ],
              rightTitle: "Our Support Includes",
              rightItems: [
                "Review of TGA Conformity Assessment Certificates where applicable",
                "Review of acceptable comparable overseas regulator / assessment body evidence",
                "Manufacturer Evidence application and variation strategy",
                "QMS certificate and product-assessment evidence review",
                "Declaration of Conformity review",
                "Certificate scope, device family and classification alignment",
                "Manufacturer legal name and site consistency",
                "Strategy for certificate lapse, replacement or variation",
              ],
              question: "Can the Sponsor demonstrate, document by document, that the conformity assessment evidence applies to the same manufacturer, same device scope and same intended purpose being represented in Australia?",
              ctaTo: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment",
              ctaLabel: "Review Your Manufacturer Evidence",
            },
            {
              id: "sec-3",
              badge: "Module 03",
              title: "3. ARTG Inclusion Strategy & Application Preparation",
              desc: "ARTG inclusion is not a simple product-by-product registration. The application is built around the Australian concept of a 'kind of medical device', with classification, GMDN, manufacturer, conformity assessment evidence and grouping logic determining how devices are represented in the ARTG.",
              leftTitle: "Our Support Includes",
              leftItems: [
                "ARTG inclusion pathway assessment",
                "Kind-of-device and grouping strategy",
                "GMDN assessment",
                "Manufacturer and Sponsor data alignment",
                "Manufacturer Evidence linkage review",
                "Declaration of Conformity review",
                "Intended purpose and classification consistency review",
                "TGA Business Services application support & post-inclusion quality check",
              ],
              rightTitle: "What We Challenge Before Submission",
              rightItems: [
                "Grouping products that do not meet the same kind-of-device criteria",
                "GMDN term that does not accurately represent intended purpose or technology",
                "Mismatch between ARTG application and Declaration of Conformity",
                "Manufacturer Evidence identifier that does not cover the proposed class / scope",
                "Claims or model information in Australian labelling that exceed the ARTG regulatory basis",
              ],
              question: "If TGA asks for the Declaration of Conformity, conformity evidence and technical dossier today, will every document support the same device scope represented by the ARTG application?",
              ctaTo: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation",
              ctaLabel: "Prepare Your ARTG Inclusion",
            },
            {
              id: "sec-4",
              badge: "Module 04",
              title: "4. Australian Sponsor Services & Regulatory Governance",
              desc: "A foreign manufacturer needs an Australian-based Sponsor to interface with the TGA and hold the ARTG inclusion. The Sponsor role is regulatory and ongoing: it requires access to technical and safety information, control of regulatory communications, vigilance readiness and the ability to act when the manufacturer changes the device or a safety issue emerges.",
              leftTitle: "Our Support Includes",
              leftItems: [
                "Pre-market Sponsor readiness and ARTG coordination",
                "Manufacturer - Sponsor regulatory responsibilities",
                "Access to technical, clinical, performance and safety information",
                "Conditions of inclusion monitoring",
                "TGA information / sample request coordination",
                "Complaint and adverse-event escalation",
                "Medical Device Incident Reporting (MDIR) coordination",
                "Recall / product alert / product correction support under PRAC",
                "UDI / AusUDID responsibilities and data maintenance",
              ],
              rightTitle: "What We Challenge Before Submission",
              rightItems: [
                "Manufacturer informs the Sponsor only after a change has already been implemented",
                "Sponsor cannot access current technical or post-market records",
                "Complaints reach distributors but not the Sponsor",
                "Overseas recall or regulator action is not assessed for Australian impact",
                "UDI, ARTG, labelling and technical-file changes are managed in separate silos",
              ],
              question: "Could the Sponsor independently demonstrate to TGA why the device remains compliant, what changed, what incidents occurred and what corrective actions were taken?",
              ctaTo: "/services/australia/tga-australian-sponsor-services-and-governance",
              ctaLabel: "Discuss Australian Sponsor Support",
            },
          ].map((mod) => (
            <div key={mod.id} id={mod.id} className="rounded-3xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e] mb-3">
                {mod.badge}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-3">
                {mod.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#16263d] leading-relaxed mb-6">
                {mod.desc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                  <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                    {mod.leftTitle}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {mod.leftItems.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6">
                  <h4 className="text-xs font-extrabold text-[#0e2448] mb-3 uppercase tracking-wider">
                    {mod.rightTitle}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {mod.rightItems.map((it) => (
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
                    Senior Regulatory Question
                  </p>
                  <p className="text-sm text-blue-100/95 leading-relaxed">
                    {mod.question}
                  </p>
                </div>
                <Link
                  to={mod.ctaTo}
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0"
                >
                  {mod.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}

          {/* 4 Bottom Value Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {[
              { icon: UserCheck, title: "Regulatory Experts", sub: "with Local Experience" },
              { icon: ShieldCheck, title: "Trusted by Medical Device", sub: "IVD & SaMD Companies" },
              { icon: CheckCircle2, title: "High Quality. Reliable.", sub: "Every Engagement." },
              { icon: Award, title: "Committed to Your", sub: "Success in Australia" },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl border border-[#c2d2e6] bg-white p-5 text-center flex flex-col items-center shadow-xs">
                <b.icon className="h-6 w-6 text-[#a67c2e] mb-2" />
                <p className="text-sm font-extrabold text-[#0e2448]">{b.title}</p>
                <p className="text-xs text-[#3e516b] mt-0.5">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. STATS BAR */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {homeStats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-center text-center rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
              >
                <stat.icon className="h-7 w-7 stroke-[1.75] text-[#d4b06a] mb-3" />
                <p className="font-display text-3xl sm:text-[34px] font-black tracking-tight leading-none text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#e7c985] font-bold mb-1">
                  {stat.label}
                </p>
                <p className="text-[11.5px] text-blue-100/85 leading-snug whitespace-pre-line">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          quote:
            "What stands out about NKB Regovanta is their structured and solution-oriented approach to regulatory challenges. They bring clarity to complex requirements, maintain strong attention to compliance detail, and work with a high level of ownership and responsiveness throughout the engagement.",
          author: "N. Chandra Shekhar",
          role: "Executive Vice President",
          company: "Kusum Healthcare Pvt Ltd",
          tag: "Regulatory Strategy",
        }}
      />

      {/* 9. FAQs */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              TGA Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions (FAQs)
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-[#c2d2e6] bg-[#f8fafd] overflow-hidden">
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

      {/* 10. FINAL CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Enter the Australian Medical Device Market?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Speak with our senior TGA consultants to plan your ARTG inclusion, Australian Sponsor appointment, Manufacturer Evidence, and AusUDID readiness.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e1c07d] transition-colors shrink-0 shadow-md"
          >
            Schedule TGA Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
