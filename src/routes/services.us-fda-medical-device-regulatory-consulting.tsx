import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Database,
  FileCheck2,
  FileText,
  FlaskConical,
  GitBranch,
  Globe2,
  Languages,
  Layers,
  LayoutList,
  MessageSquare,
  Network,
  Scale,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Tag,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import usaHeroImg from "@/assets/usa-fda-hero-statue.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";

/* -- Route -- */

export const Route = createFileRoute(
  "/services/us-fda-medical-device-regulatory-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        title: "US FDA Medical Device Registration & US Agent Services | NKB Regovanta",
      },
      {
        name: "description",
        content:
          "US FDA medical device registration, US Agent representation, 510(k) clearance, De Novo, PMA, eSTAR, Q-Submission, QMSR (21 CFR 820), UDI, and lifecycle compliance.",
      },
      {
        property: "og:title",
        content: "US FDA Medical Device Registration & US Agent Services | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "US FDA medical device registration, US Agent representation, 510(k) clearance, De Novo, PMA, eSTAR, Q-Submission, QMSR (21 CFR 820), UDI, and lifecycle compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "US FDA Medical Device Registration & US Agent Services | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "US FDA medical device registration, US Agent representation, 510(k) clearance, De Novo, PMA, eSTAR, Q-Submission, QMSR (21 CFR 820), UDI, and lifecycle compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
      },
    ],
  }),
  component: USAMarket,
});

/* -- Static Data (1:1 Structured with Reference, Rewritten for NKB Regovanta) -- */

const overviewFacts = [
  { icon: Building2, label: "Regulatory Authority", value: "Food and Drug Administration (FDA)" },
  {
    icon: Scale,
    label: "Regulation",
    value: "Title 21 Code of Federal Regulations (21 CFR) Parts 800-1299",
  },
  {
    icon: GitBranch,
    label: "Regulatory Pathway",
    value: "Pre-Market Notification, Pre-Market Approval, or De-Novo Classification",
  },
  {
    icon: UserCheck,
    label: "Authorized Representative",
    value: "U.S. Agent (Required for manufacturers outside the USA)",
  },
  {
    icon: ShieldCheck,
    label: "QMS Requirement",
    value: "Quality Management System Regulation (QMSR) - 21 CFR Part 820",
  },
  {
    icon: Database,
    label: "Assessment of Technical Data",
    value: "Center for Devices and Radiological Health (CDRH)",
  },
  { icon: FileCheck2, label: "Validity of License", value: "No fixed expiry (annual registration renewal)" },
  { icon: Tag, label: "Labeling Requirements", value: "21 CFR Part 801 (and Part 809 for IVDs)" },
  {
    icon: ClipboardList,
    label: "Submission Format",
    value: "Electronic submission (eSTAR or eCopy) through CDRH Portal",
  },
  { icon: Languages, label: "Language", value: "English" },
];

const quickJumpLinks = [
  { label: "Medical Device Classification USA", href: "#classification" },
  { label: "U.S. FDA Agent", href: "#us-agent" },
  { label: "Interactive Meetings (Q-Sub)", href: "#q-sub" },
  { label: "Medical Device Registration USA", href: "#registration" },
  { label: "Non-CDRH Registrations", href: "#non-cdrh" },
  { label: "Post-Approval Compliance", href: "#post-approval" },
  { label: "Lifecycle Management", href: "#lifecycle" },
];

const classificationRows = [
  {
    deviceClass: "Class I",
    risk: "Low Risk",
    pathway: "Mostly 510(k) exempt; some require 510(k)",
    to: "/services/usa/fda-medical-device-classification-and-pathway-assessment",
    linkText: "Check Class I Controls",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    deviceClass: "Class II",
    risk: "Moderate Risk, with predicate device",
    pathway: "510(k) Premarket Notification (occasionally exempt)",
    to: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
    linkText: "510(k) Guidance",
    tone: "bg-blue-50 text-blue-900 border-blue-200",
  },
  {
    deviceClass: "Class II",
    risk: "Moderate Risk, without predicate device",
    pathway: "De-Novo Classification Request",
    to: "/services/usa/us-fda-de-novo-classification-pathway",
    linkText: "De-Novo Application",
    tone: "bg-amber-50 text-amber-900 border-amber-200",
  },
  {
    deviceClass: "Class III",
    risk: "High Risk",
    pathway: "Premarket Approval (PMA)",
    to: "/services/usa/us-fda-premarket-approval-pma-support",
    linkText: "PMA Approval Support",
    tone: "bg-rose-50 text-rose-900 border-rose-200",
  },
];

const classTabs = [
  {
    id: "class-1",
    badge: "Class I",
    title: "Class I Medical Devices (Low Risk)",
    summary:
      "Class I devices generally fall under 510(k)-exempt rules and do not require prior FDA clearance before US marketing. However, manufacturers must still fulfill General Controls including Establishment Registration, Device Listing, UDI, QMSR, and post-market surveillance.",
    bullets: [
      "Mostly 510(k) exempt from premarket notification",
      "Mandatory FURLS Establishment Registration & Device Listing",
      "Subject to 21 CFR Part 801 labeling and UDI requirements",
      "General Controls including complaint handling and MDR reporting",
    ],
    ctaLabel: "Explore Classification & Pathway Assessment",
    ctaTo: "/services/usa/fda-medical-device-classification-and-pathway-assessment",
  },
  {
    id: "class-2",
    badge: "Class II",
    title: "Class II Medical Devices (Moderate Risk)",
    summary:
      "Medium-risk devices with a legally marketed predicate device follow the 510(k) Premarket Notification (PMN) pathway, proving Substantial Equivalence (SE) to the predicate. Novel medium-risk devices without a predicate can request classification through a De-Novo application.",
    bullets: [
      "510(k) is the most widely used US FDA registration pathway",
      "Predicate analysis and Substantial Equivalence (SE) testing",
      "De-Novo Classification Request when no predicate exists",
      "Special Controls and electronic eSTAR dossier submission",
    ],
    ctaLabel: "Explore 510(k) & De-Novo Pathways",
    ctaTo: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
  },
  {
    id: "class-3",
    badge: "Class III",
    title: "Class III Medical Devices (High Risk)",
    summary:
      "High-risk Class III devices require a Premarket Approval (PMA) application submitted to the US FDA. Manufacturers must provide comprehensive clinical evaluation, safety, and effectiveness evidence from clinical studies. FDA conducts a pre-approval QMSR inspection before granting approval.",
    bullets: [
      "Highest level of FDA scientific and regulatory scrutiny",
      "Detailed clinical study data demonstrating safety and effectiveness",
      "Mandatory pre-approval QMSR quality system inspection",
      "Comprehensive premarket review of safety and clinical data",
    ],
    ctaLabel: "Explore Premarket Approval (PMA)",
    ctaTo: "/services/usa/us-fda-premarket-approval-pma-support",
  },
];

const postApprovalItems = [
  {
    icon: Building2,
    title: "Registration & Listing Requirement",
    desc: "Establishments across all device classes must register in the FDA FURLS database, and devices must be listed after clearance/approval and before US marketing. Certain products such as radiation-emitting devices also require annual reporting.",
    to: "/services/usa/fda-establishment-registration-and-device-listing",
    linkLabel: "Registration & Listing",
  },
  {
    icon: Tag,
    title: "Unique Device Identification (UDI)",
    desc: "All classes of medical devices marketed in the United States must comply with UDI regulations, including human-readable/AIDC barcodes and Global Unique Device Identification Database (GUDID) data submissions.",
    to: "/services/usa/fda-udi-and-gudid-compliance-solutions",
    linkLabel: "UDI & GUDID Solutions",
  },
  {
    icon: Scale,
    title: "Establishment Fees & Small Business",
    desc: "Manufacturers must pay annual FDA user establishment fees to keep registrations active and continue commercial distribution. Smaller eligible firms can apply for reduced fees using an active Small Business Certificate.",
    to: "/services/usa/fda-establishment-registration-and-device-listing",
    linkLabel: "Fee & Renewal Support",
  },
  {
    icon: ShieldCheck,
    title: "Quality Audits (QMSR 21 CFR 820)",
    desc: "For devices that are not GMP-exempt, the US FDA may inspect the manufacturing facility at any time to verify conformity with the Quality Management System Regulation (QMSR) under 21 CFR Part 820.",
    to: "/services/usa/fda-qmsr-and-inspection-preparation",
    linkLabel: "21 CFR 820 / QMSR",
  },
];

const summaryMatrix = [
  {
    risk: "Low Risk",
    deviceClass: "Class I",
    qmsAudit: "Yes, post approval",
    predicate: "N/A",
    pathway: "Exempted",
    timeline: "Not Applicable",
    to: "/services/usa/fda-medical-device-classification-and-pathway-assessment",
  },
  {
    risk: "Medium Risk",
    deviceClass: "Class II",
    qmsAudit: "Yes, post approval",
    predicate: "Yes",
    pathway: "510(k)",
    timeline: "90 days",
    to: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
  },
  {
    risk: "Medium Risk",
    deviceClass: "Class II",
    qmsAudit: "Yes, post approval",
    predicate: "No",
    pathway: "De-Novo Classification Request",
    timeline: "150 days",
    to: "/services/usa/us-fda-de-novo-classification-pathway",
  },
  {
    risk: "High Risk",
    deviceClass: "Class III",
    qmsAudit: "Yes, pre approval",
    predicate: "N/A",
    pathway: "PMA",
    timeline: "180 days",
    to: "/services/usa/us-fda-premarket-approval-pma-support",
  },
];

const menuBlockServices = [
  {
    icon: ClipboardList,
    title: "eSTAR Dossier",
    desc: "Interactive electronic submission templates for 510(k) and De-Novo.",
    to: "/services/usa/fda-estar-dossier-preparation-and-submission",
  },
  {
    icon: Search,
    title: "513(g) Request",
    desc: "Formal FDA request for information on device classification & rules.",
    to: "/services/usa/fda-513g-requests-for-information",
  },
  {
    icon: FileText,
    title: "510(k) Clearance",
    desc: "Substantial equivalence strategy, drafting, and clearance management.",
    to: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
  },
  {
    icon: MessageSquare,
    title: "Q-Submission",
    desc: "Pre-Sub interactive FDA meetings to de-risk testing and strategy.",
    to: "/services/usa/fda-q-submission-and-pre-submission-consulting",
  },
  {
    icon: Shield,
    title: "Pre-Market Approval (PMA)",
    desc: "Full clinical, safety, and effectiveness support for Class III devices.",
    to: "/services/usa/us-fda-premarket-approval-pma-support",
  },
  {
    icon: Layers,
    title: "RFD & Pre-RFD",
    desc: "Formal Request for Designation for borderline and combination products.",
    to: "/services/usa/fda-rfd-and-pre-rfd-designations",
  },
  {
    icon: BadgeCheck,
    title: "UDI & GUDID Solutions",
    desc: "Compliant barcode, Direct Marking, and GUDID submission workflows.",
    to: "/services/usa/fda-udi-and-gudid-compliance-solutions",
  },
];

const workflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Assess & Classify",
    shortDesc: "Class I/II/III & product code",
    owner: "NKB US FDA Strategy Team",
    typicalTiming: "Week 1",
    detail:
      "Evaluate intended use, indications, predicate availability, exemption status, product code, regulation number, and whether non-CDRH agencies (CBER, CDER, EPA, NIOSH, CDC) are involved.",
    deliverables: [
      "Device classification & pathway memo",
      "Predicate eligibility & gap check",
      "513(g) or RFD need determination",
    ],
    learnMoreTo: "/services/usa/fda-medical-device-classification-and-pathway-assessment",
    learnMoreLabel: "Learn more about Classification",
  },
  {
    step: "02",
    title: "Strategize & Q-Sub",
    shortDesc: "Predicate logic & FDA feedback",
    owner: "Senior Regulatory Lead",
    typicalTiming: "2 - 4 Weeks",
    detail:
      "Build the substantial equivalence matrix and decide if a Q-Submission / Pre-Submission meeting with FDA CDRH will clarify novel endpoints, biocompatibility, or clinical study expectations.",
    deliverables: [
      "Substantial Equivalence (SE) roadmap",
      "Focused Q-Sub briefing package",
      "Risk-mitigated testing strategy",
    ],
    learnMoreTo: "/services/usa/fda-q-submission-and-pre-submission-consulting",
    learnMoreLabel: "Learn more about Q-Submissions",
  },
  {
    step: "03",
    title: "Testing & Evidence",
    shortDesc: "Lab coordination & standards",
    owner: "Testing Coordination Team",
    typicalTiming: "4 - 16 Weeks",
    detail:
      "Coordinate accredited bench, electrical safety, EMC, software cybersecurity, biocompatibility, sterilization, and usability testing aligned with FDA-recognized consensus standards.",
    deliverables: [
      "Worst-case test configuration rationale",
      "Accredited laboratory coordination",
      "Standards conformity verification",
    ],
    learnMoreTo: "/services/usa/us-fda-medical-device-testing-strategy-and-standards-compliance",
    learnMoreLabel: "Learn more about FDA Testing",
  },
  {
    step: "04",
    title: "eSTAR Compilation",
    shortDesc: "Electronic dossier assembly",
    owner: "Technical Writing Team",
    typicalTiming: "2 - 4 Weeks",
    detail:
      "Compile a submission-ready electronic eSTAR or eCopy package with consistent labeling, test summaries, clinical evidence, risk management files, and administrative forms.",
    deliverables: [
      "Verified eSTAR PDF / eCopy package",
      "21 CFR Part 801 labeling check",
      "Pre-submission RTA quality audit",
    ],
    learnMoreTo: "/services/usa/fda-estar-dossier-preparation-and-submission",
    learnMoreLabel: "Learn more about eSTAR",
  },
  {
    step: "05",
    title: "CDRH Submission",
    shortDesc: "Portal filing & fee tracking",
    owner: "US Submission Lead",
    typicalTiming: "Days 1 - 5",
    detail:
      "Submit electronically via the CDRH Customer Collaboration Portal (CCP), verify MDUFA user fee payment (including Small Business Certificate checks), and track Refuse to Accept (RTA) milestones.",
    deliverables: [
      "Official CDRH Portal submission receipt",
      "RTA / technical screening tracking",
      "FDA Lead Reviewer communication log",
    ],
    learnMoreTo: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
    learnMoreLabel: "Learn more about 510(k) Filing",
  },
  {
    step: "06",
    title: "AI / Deficiency Replies",
    shortDesc: "Resolve FDA questions swiftly",
    owner: "NKB Response Taskforce",
    typicalTiming: "As Needed",
    detail:
      "Deconstruct every FDA Additional Information (AI) or deficiency request, trace the underlying scientific concern, execute targeted justification or supplemental tests, and file structured responses.",
    deliverables: [
      "Question-by-question response matrix",
      "Supplemental engineering/clinical rationale",
      "Interactive review coordination",
    ],
    learnMoreTo: "/services/usa/fda-additional-information-and-deficiency-response",
    learnMoreLabel: "Learn more about AI Responses",
  },
  {
    step: "07",
    title: "Register & Maintain",
    shortDesc: "FURLS, UDI, QMSR & changes",
    owner: "US Agent & Lifecycle Team",
    typicalTiming: "Continuous",
    detail:
      "Complete FURLS establishment registration, device listing, GUDID uploads, annual MDUFA renewal, QMSR inspection readiness, and post-clearance change control (Letter-to-File vs Special 510(k)).",
    deliverables: [
      "Active FURLS & US Agent governance",
      "UDI / GUDID lifecycle records",
      "Post-approval change impact reviews",
    ],
    learnMoreTo: "/services/usa/fda-post-clearance-and-device-lifecycle-support",
    learnMoreLabel: "Learn more about Lifecycle",
  },
];

const expertiseList: { label: string; to: string; badge?: string }[] = [
  {
    label: "Regulatory Due-Diligence",
    to: "/services/medical-device-ivd-regulatory-due-diligence",
  },
  {
    label: "Device Documentation",
    to: "/services/medical-device-technical-documentation-consulting",
  },
  {
    label: "513(g) Support",
    to: "/services/usa/fda-513g-requests-for-information",
  },
  {
    label: "510(k) Registration",
    to: "/services/usa/fda-510k-premarket-notification-and-clearance-consulting",
  },
  {
    label: "De-Novo Request for Classification",
    to: "/services/usa/us-fda-de-novo-classification-pathway",
  },
  {
    label: "PMA Registration",
    to: "/services/usa/us-fda-premarket-approval-pma-support",
  },
  {
    label: "21 CFR 820 / QMSR Compliance",
    to: "/services/usa/fda-qmsr-and-inspection-preparation",
  },
  {
    label: "BIMO Audit Support",
    to: "/services/usa/fda-bimo-audit-and-clinical-inspection-readiness",
    badge: "New",
  },
  {
    label: "MDSAP Compliance",
    to: "/services/mdsap-audit-readiness-consulting",
  },
  {
    label: "Labeling Support (21 CFR 801)",
    to: "/services/usa/fda-medical-device-labeling-and-21-cfr-801-compliance",
    badge: "New",
  },
  {
    label: "Publishing & Submission Support",
    to: "/services/usa/fda-estar-dossier-preparation-and-submission",
  },
  {
    label: "U.S. Agent Representation",
    to: "/services/usa/us-agent-services-for-foreign-establishments",
  },
  {
    label: "Q-Submission Meetings",
    to: "/services/usa/fda-q-submission-and-pre-submission-consulting",
  },
  {
    label: "RFD & Pre-RFD Meetings",
    to: "/services/usa/fda-rfd-and-pre-rfd-designations",
  },
  {
    label: "Small Business Certification",
    to: "/services/usa/fda-establishment-registration-and-device-listing",
  },
  {
    label: "Establishment Registration & Device Listing",
    to: "/services/usa/fda-establishment-registration-and-device-listing",
  },
  {
    label: "Regulatory Compliance for Radiation Medical Devices",
    to: "/services/usa/fda-medical-device-classification-and-pathway-assessment",
  },
  {
    label: "Post-Approval Change Management",
    to: "/services/usa/fda-post-clearance-and-device-lifecycle-support",
  },
  {
    label: "Post-Market Surveillance",
    to: "/services/usa/fda-post-clearance-and-device-lifecycle-support",
  },
  {
    label: "UDI Compliance",
    to: "/services/usa/fda-udi-and-gudid-compliance-solutions",
  },
  {
    label: "Deficiency & AI Response Consultancy",
    to: "/services/usa/fda-additional-information-and-deficiency-response",
  },
];

const faqs = [
  {
    q: "01. What is FDA medical device registration and listing?",
    a: "FDA medical device registration covers two closely related administrative obligations: establishment registration and device listing. Establishment registration identifies the facilities that manufacture, process, package, or distribute medical devices, while device listing identifies the specific products linked to each establishment. Registration and listing do not constitute FDA clearance, approval, certification, or endorsement of a device.",
  },
  {
    q: "02. Who must register a medical device establishment with the FDA?",
    a: "Most domestic and foreign establishments involved in manufacturing, processing, packaging, labeling, sterilizing, importing, or distributing medical devices for commercial distribution in the United States must register annually with the FDA. Exact obligations depend on the establishment's supply-chain activities, with narrow exemptions applying to specific roles and operations.",
  },
  {
    q: "03. Is FDA establishment registration the same as FDA approval or 510(k) clearance?",
    a: "No. Establishment registration is an administrative filing and does not authorize commercial marketing of a device. Depending on device classification and risk, manufacturers may also need a 510(k) clearance, De-Novo classification request, Premarket Approval (PMA), or another applicable marketing authorization before placing the device on the US market.",
  },
  {
    q: "04. Do foreign medical device manufacturers need a U.S. Agent?",
    a: "Yes. Foreign establishments registering medical devices with the FDA must generally designate a U.S. Agent who resides in or maintains a place of business in the United States. The U.S. Agent serves as a communication liaison between the FDA and the foreign manufacturer for regulatory correspondence and inspection scheduling, though legal compliance responsibility stays with the manufacturer.",
  },
  {
    q: "05. Do 510(k)-exempt medical devices still require FDA registration and listing?",
    a: "Yes. Being exempt from 510(k) premarket notification does not automatically exempt a device from other FDA obligations. Manufacturers of most 510(k)-exempt devices must still complete establishment registration and device listing and meet applicable Quality Management System Regulation (QMSR), labeling, UDI, Medical Device Reporting, and post-market obligations.",
  },
  {
    q: "06. Why partner with NKB Regovanta for US FDA medical device registration services?",
    a: "NKB Regovanta supports medical device and IVD manufacturers across the entire US regulatory lifecycle - from classification, predicate strategy, and testing coordination to eSTAR submissions, US Agent representation, establishment registration, device listing, QMSR (21 CFR 820) compliance, labeling, UDI, BIMO inspection readiness, and post-clearance change management.",
  },
];

const homeStats = [
  {
    icon: CalendarDays,
    value: "2018",
    label: "Experience Since",
    sub: "Regulatory & Quality\nExperience",
  },
  {
    icon: CheckCircle,
    value: "550+",
    label: "Completed",
    sub: "Regulatory & Quality\nProjects",
  },
  { icon: Users, value: "31+", label: "Supported", sub: "Global\nClients" },
  {
    icon: Globe2,
    value: "15+",
    label: "Supported",
    sub: "International\nCountries",
  },
  { icon: Layers, value: "4", label: "Focus Areas", sub: "Core\nIndustries" },
  {
    icon: Network,
    value: "Global",
    label: "India Based",
    sub: "Connected Network\nof Experts",
  },
];

/* -- Component -- */

function USAMarket() {
  const [activeClassTab, setActiveClassTab] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentClass = classTabs[activeClassTab] ?? classTabs[0]!;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "US FDA Medical Device Registration & US Agent Services",
              alternateName: [
                "USFDA Consultant",
                "510(k) Clearance Consultancy",
                "US FDA 510(k) Consultant",
              ],
              url: "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
              description:
                "End-to-end US FDA medical device registration, US Agent representation, 510(k), De Novo, PMA, eSTAR, Q-Submission, QMSR, UDI, BIMO, and labeling consulting.",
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
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.nkbregovanta.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services",
                  item: "https://www.nkbregovanta.com/services",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "US FDA Medical Device Registration",
                  item: "https://www.nkbregovanta.com/services/us-fda-medical-device-regulatory-consulting",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. DISTINCT EXECUTIVE DARK NAVY HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061326] via-[#0d254c] to-[#13386f] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#3b82f6]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#c29b57]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c985]">
                  US FDA Regulatory Affairs
                </span>
              </div>

              <h1 data-lock-h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.06] tracking-tight text-white">
                US FDA Medical Device Registration &amp; US Agent Services
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-xl">
                End-to-end US FDA market access for domestic and foreign medical device manufacturers - covering device classification, 510(k) clearance, De-Novo requests, PMA approvals, eSTAR dossiers, Q-Submission meetings, QMSR (21 CFR 820) compliance, UDI/GUDID, BIMO audits, and dedicated US Agent representation.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#061326] shadow-md transition-all hover:bg-[#e1c07d] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" /> Book a Meeting With Experts
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15 hover:-translate-y-0.5"
                >
                  Explore Regulatory Overview <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#d4b06a]/30 shadow-2xl">
                <img
                  width={1015}
                  height={781}
                  src={usaHeroImg}
                  alt="US FDA Medical Device Registration, 510(k) Clearance, Establishment Listing & QMSR Compliance"
                  className="w-full h-[320px] sm:h-[390px] lg:h-[440px] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061326]/60 via-transparent to-transparent" />
              </div>
            </CosmeticReveal>
          </div>
        </div>
      </section>

      {/* 1B. HIGH-IMPACT US FDA CAPABILITY BAND */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0a1d3d] via-[#102e5e] to-[#0a1d3d] border-y border-[#c29b57]/40 py-8 sm:py-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,176,106,0.16),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: "Class I-III", label: "All Risk Classes", sub: "510(k), De-Novo & PMA" },
              { value: "21 CFR 820", label: "QMSR Compliance", sub: "ISO 13485 Aligned" },
              { value: "US Agent", label: "Local Liaison", sub: "For Foreign Establishments" },
              { value: "eSTAR", label: "CDRH CCP Portal", sub: "100% Electronic Filing" },
            ].map((item, idx) => (
              <div
                key={item.value}
                style={{ animationDelay: `${idx * 120}ms` }}
                className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#d4b06a]/35 bg-white/[0.08] px-5 py-6 text-center backdrop-blur-xs shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e7c985] hover:bg-white/[0.14]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden">
                  <div className="cosmetic-beam-track h-full w-full bg-[#d4b06a]/60" />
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
          { valueMain: "19", label: "Dedicated US FDA Regulatory Service Pages" },
          { valueMain: "I", valueAccent: "-III", label: "Full Risk-Class Coverage: 510(k), De Novo & PMA" },
        ]}
      />

      {/* 2. QUICK JUMP NAV STRIP */}
      <nav className="border-b border-[#d6e0ee] bg-[#f4f7fc]" aria-label="US FDA Sections">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#a67c2e] mr-2">
              Jump To:
            </span>
            {quickJumpLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#cdd8e7] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0e2448] transition-colors hover:border-[#c29b57] hover:bg-[#0e2448] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 3. US FDA MEDICAL DEVICE REGISTRATION OVERVIEW (Icon Card Grid matching reference) */}
      <section id="overview" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a67c2e]">
              Regulatory Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] leading-tight">
              US FDA Medical Device Registration Overview
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
              The United States of America (USA) is recognized as one of the world&apos;s most rigorously regulated markets for medical devices, with clearly defined registration pathways and statutory requirements. Initial federal medical device regulations date back to 1976 and are overseen by the Center for Devices and Radiological Health (CDRH) under the US Food and Drug Administration (FDA).
            </p>
            <div className="pt-1">
              <a
                href="https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#cbd6e6] bg-[#f7faff] px-4 py-2 text-xs sm:text-sm font-bold text-[#0b3a96] hover:border-[#0b3a96] transition-colors"
              >
                <span>Official FDA QMSR Reference (Effective 2 Feb 2026)</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {overviewFacts.map((fact, idx) => (
              <CosmeticReveal
                key={fact.label}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={(idx % 3) * 70}
                className={idx === overviewFacts.length - 1 ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : ""}
              >
                <div className="group h-full flex flex-col items-center text-center rounded-2xl border border-[#d6e0ee] bg-white px-6 py-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-lg">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eef4fc] to-[#e2ecfa] border border-[#cddaf0] text-[#0b3a96] transition-all duration-300 group-hover:bg-[#0e2448] group-hover:from-[#0e2448] group-hover:to-[#13386f] group-hover:text-[#e7c985] group-hover:border-[#0e2448]">
                    <fact.icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2b3f5c]">
                    <span className="font-extrabold text-[#0e2448]">{fact.label}:</span>{" "}
                    <span className="font-medium">{fact.value}</span>
                  </p>
                </div>
              </CosmeticReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEDICAL DEVICE CLASSIFICATION USA (Soft Slate Band + Table + Interactive Tabs) */}
      <section id="classification" className="py-14 lg:py-16 bg-[#f1f5fb] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Risk-Based Classification
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Medical Device Classification USA
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3e516b]">
              The FDA classifies medical devices into three risk-based categories - Class I (low risk), Class II (moderate risk), and Class III (high risk). Regulatory controls, testing expectations, and registration pathways depend directly on device class and predicate availability.
            </p>
          </CosmeticReveal>

          {/* Classification Table */}
          <CosmeticReveal direction="left">
            <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#0e2448] text-white">
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Device Class
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Risk Profile
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Registration Pathway for Approval
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-right">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6edf6]">
                  {classificationRows.map((row, idx) => (
                    <tr
                      key={`${row.deviceClass}-${row.risk}`}
                      className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}
                    >
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-md border px-3 py-1 text-xs font-extrabold ${row.tone}`}
                        >
                          {row.deviceClass}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-[#1e3352]">
                        {row.risk}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-[#3b4f69]">
                        {row.pathway}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={row.to}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0b3a96] hover:underline whitespace-nowrap"
                        >
                          {row.linkText} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CosmeticReveal>

          {/* Interactive Class I / II / III Deep-Dive */}
          <div id="registration" className="pt-2">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-4">
              Medical Device Registration USA Pathways
            </h3>
            <div className="flex flex-wrap gap-2.5 mb-5">
              {classTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveClassTab(idx)}
                  className={`rounded-lg border px-5 py-2.5 text-sm font-extrabold transition-all ${
                    activeClassTab === idx
                      ? "border-[#0e2448] bg-[#0e2448] text-[#e7c985] shadow-md"
                      : "border-[#cbd6e6] bg-white text-[#0e2448] hover:border-[#c29b57]"
                  }`}
                >
                  {tab.badge}
                </button>
              ))}
            </div>

            <div
              key={currentClass.id}
              className="cosmetic-panel-enter rounded-2xl border border-[#1d355e] bg-[#0e2448] p-6 sm:p-8 text-white shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex rounded-md bg-[#d4b06a] px-3 py-1 text-xs font-extrabold text-[#061326]">
                    {currentClass.badge} Pathway
                  </span>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold">
                    {currentClass.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-blue-100/90">
                    {currentClass.summary}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={currentClass.ctaTo}
                      className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                    >
                      {currentClass.ctaLabel} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <ul className="lg:col-span-5 space-y-3">
                  {currentClass.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-lg border border-white/15 bg-white/10 p-3.5 text-sm font-medium text-white"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#d4b06a] mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. US FDA AGENT & INTERACTIVE MEETINGS (Dual Contrast Cards) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CosmeticReveal direction="left">
            <div
              id="us-agent"
              className="h-full rounded-2xl bg-gradient-to-br from-[#07162e] to-[#123366] p-7 sm:p-9 text-white flex flex-col justify-between shadow-md"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d4b06a]/40 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#f3dca6]">
                  <Globe2 className="h-3.5 w-3.5" /> Mandatory for Foreign Firms
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                  U.S. FDA Agent Representation
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-blue-100/90">
                  Companies without a local office in the United States must designate a U.S. FDA Agent to represent the foreign establishment. The agent must reside in the US or maintain a US place of business and fulfill specific CFR responsibilities - including FDA communications, regulatory correspondence, and inspection scheduling.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/services/usa/us-agent-services-for-foreign-establishments"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors"
                >
                  Learn more about U.S. Agent <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div
              id="q-sub"
              className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-[#fffbf2] p-7 sm:p-9 text-[#0e2448] flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#c29b57]/50 bg-[#c29b57]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#8f6a27]">
                  <MessageSquare className="h-3.5 w-3.5" /> Pre-Submission Strategy
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                  Interactive Meetings with the US FDA
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
                  The US FDA supports manufacturers through Q-Submission (Pre-Sub) meetings tailored to distinct objectives. Engaging the agency before or during device development helps align study design, predicate expectations, and testing scope - optimizing commercialization timelines and reducing avoidable cost.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/services/usa/fda-q-submission-and-pre-submission-consulting"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0a192f] transition-colors"
                >
                  Learn more about Q-Submissions{" "}
                  <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </Link>
              </div>
            </div>
          </CosmeticReveal>
        </div>

        {/* Non-CDRH Callout */}
        <div
          id="non-cdrh"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6"
        >
          <CosmeticReveal direction="up">
            <div className="rounded-2xl border border-[#d6e0ee] bg-[#f4f7fc] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-4xl">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a67c2e]">
                  Cross-Agency &amp; Borderline Products
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                  Non-CDRH Medical Device Registrations
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
                  Depending on indications for use, certain borderline products classified as medical devices elsewhere - such as surgical respirators, disinfectants, or combination products - may involve other US agencies including CDC, NIOSH, EPA, CBER, and CDER.
                </p>
              </div>
              <Link
                to="/services/usa/fda-rfd-and-pre-rfd-designations"
                className="inline-flex items-center gap-2 rounded-md border border-[#0e2448] bg-white px-5 py-2.5 text-sm font-extrabold text-[#0e2448] hover:bg-[#0e2448] hover:text-white transition-colors shrink-0"
              >
                RFD &amp; Pre-RFD Support <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 6. POST-APPROVAL COMPLIANCE REQUIREMENTS (Light Blue-Tint Band) */}
      <section
        id="post-approval"
        className="py-14 lg:py-16 bg-[#eef4fc] border-y border-[#d4deec]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Ongoing Statutory Obligations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Post-Approval Compliance Requirements for Medical Devices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3e516b]">
              All device manufacturers marketing in the United States must satisfy these post-approval obligations continuously:
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {postApprovalItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#cdd8e7] bg-white p-6 flex flex-col justify-between shadow-2xs hover:border-[#c29b57] hover:-translate-y-0.5 transition-all"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#42556f] leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  to={item.to}
                  className="mt-5 pt-3 border-t border-[#e8eef6] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96] hover:underline"
                >
                  {item.linkLabel} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. POST-APPROVAL LIFECYCLE + INTERACTIVE 7-STAGE WORKFLOW */}
      <section id="lifecycle" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <CosmeticReveal direction="left">
            <div className="rounded-2xl border border-[#cbd6e6] bg-[#f8fafd] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                  Continuous Compliance
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Post-Approval Device Life Cycle Management
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3e516b]">
                  NKB Regovanta supports foreign and domestic manufacturers with end-to-end medical device lifecycle management so approvals stay active, current, and inspection-ready across changing FDA rules.
                </p>
              </div>
              <div className="lg:col-span-6 space-y-3">
                {[
                  "Post-approval change management - new variants, accessories, labeling revisions, and new indications for use",
                  "Maintenance of approvals and active registrations through timely annual MDUFA fee payments",
                  "Direct regulatory liaison between the US FDA and the manufacturer for correspondence and audits",
                ].map((txt) => (
                  <div
                    key={txt}
                    className="flex items-start gap-3 rounded-xl border border-[#d6e0ee] bg-white p-4 text-sm font-medium text-[#1b3152]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#c29b57] mt-0.5" />
                    <span>{txt}</span>
                  </div>
                ))}
              </div>
            </div>
          </CosmeticReveal>

          <InteractiveComplianceFlowchart
            eyebrow="End-to-End Submission Blueprint"
            heading="7-Stage US FDA Submission & Lifecycle Workflow"
            subheading="Click any milestone to inspect responsibilities, deliverables, and direct links to dedicated service guides."
            stages={workflowStages}
          />
        </div>
      </section>

      {/* 8. SUMMARY COMPARISON TABLE */}
      <section className="py-14 bg-[#f1f5fb] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <CosmeticReveal direction="up">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Quick Comparison
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-1">
              US FDA Regulatory Pathway Summary
            </h2>
          </CosmeticReveal>

          <CosmeticReveal direction="right">
            <div className="overflow-x-auto rounded-2xl border border-[#cbd6e6] bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#0e2448] text-white">
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider">Risk</th>
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Device Class
                    </th>
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider">
                      QMS Audit
                    </th>
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Predicate
                    </th>
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider">
                      Regulatory Pathway
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6edf6]">
                  {summaryMatrix.map((row, idx) => (
                    <tr
                      key={`${row.deviceClass}-${row.pathway}`}
                      className={idx % 2 === 1 ? "bg-[#f8fafd]" : "bg-white"}
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-[#1e3352]">
                        {row.risk}
                      </td>
                      <td className="px-5 py-4 text-sm font-extrabold text-[#0e2448]">
                        {row.deviceClass}
                      </td>
                      <td className="px-5 py-4 text-sm text-[#3b4f69]">{row.qmsAudit}</td>
                      <td className="px-5 py-4 text-sm text-[#3b4f69]">{row.predicate}</td>
                      <td className="px-5 py-4">
                        <Link
                          to={row.to}
                          className="text-sm font-extrabold text-[#0b3a96] hover:underline"
                        >
                          {row.pathway}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CosmeticReveal>
        </div>
      </section>

      {/* 9. CORE US FDA SUBMISSION SERVICES (7 MENU BLOCK ITEMS) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Submission Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              US FDA Medical Device Registration Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#42556f]">
              Dedicated consulting across every major US FDA premarket, classification, and compliance submission program.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {menuBlockServices.map((svc) => (
              <Link
                key={svc.title}
                to={svc.to}
                className="group rounded-2xl border border-[#d6e0ee] bg-[#f8fafd] p-6 flex flex-col justify-between transition-all hover:border-[#c29b57] hover:bg-white hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0e2448] text-[#d4b06a] flex items-center justify-center group-hover:bg-[#d4b06a] group-hover:text-[#061326] transition-colors">
                    <svc.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#4a5d78] leading-relaxed">{svc.desc}</p>
                </div>
                <span className="mt-4 pt-3 border-t border-[#e5ebf3] inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b3a96]">
                  Learn more <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. COMPLETE 21-CAPABILITY US FDA EXPERTISE DIRECTORY */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-y border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Full Capability Matrix
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Our US FDA Regulatory Expertise
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3e516b]">
              Explore every linked service across premarket submissions, quality audits, BIMO inspections, labeling, and post-approval governance.
            </p>
          </CosmeticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {expertiseList.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#cdd8e7] bg-white px-5 py-4 text-sm font-bold text-[#0e2448] shadow-2xs transition-all hover:border-[#c29b57] hover:bg-[#0e2448] hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#c29b57]" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded bg-[#d4b06a]/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8f6a27] group-hover:bg-[#d4b06a] group-hover:text-[#061326]">
                      {item.badge}
                    </span>
                  )}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0b3a96] group-hover:text-[#d4b06a] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. STATS BAR */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30">
        <div className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[#3b82f6]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#c29b57]/15 blur-3xl" />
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
            "NKB Regovanta has a good understanding of the regulatory requirements applicable to medical devices and IVD products. I have appreciated their practical approach, attention to detail, and the way they keep the process clear and well coordinated. They are a dependable team for regulatory and compliance support.",
          author: "Prashant Singh",
          role: "Lead Consultant",
          company: "TCS",
          tag: "Medical Devices & IVD Compliance",
        }}
      />

      {/* 12. FREQUENTLY ASKED QUESTIONS (6 FAQs) */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
              Common Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-1">
              Frequently Asked Questions (FAQs)
            </h2>
          </CosmeticReveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#d6e0ee] bg-[#f8fafd] overflow-hidden"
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
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#3e516b] border-t border-[#e6edf6] bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. FINAL CONSULTATION CTA */}
      <section className="bg-gradient-to-r from-[#061326] via-[#0e264d] to-[#13386f] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Ready to Enter the US Medical Device Market?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Speak directly with our senior US FDA regulatory consultants to map your classification, testing roadmap, 510(k) / De-Novo / PMA submission, or US Agent representation.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2 text-xs sm:text-sm text-blue-100/80">
              <span>
                Email:{" "}
                <a href="mailto:info@nkbregovanta.com" className="text-[#f3dca6] hover:underline">
                  info@nkbregovanta.com
                </a>
              </span>
              <span>
                Phone:{" "}
                <a href="tel:+919180351425" className="text-[#f3dca6] hover:underline">
                  +91 91803 51425
                </a>{" "}
                /{" "}
                <a href="tel:+919513699000" className="text-[#f3dca6] hover:underline">
                  +91 95136 99000
                </a>
              </span>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#061326] hover:bg-[#e1c07d] transition-colors shrink-0 shadow-md"
          >
            Send Us a Request <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
