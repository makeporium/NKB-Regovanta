import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  FlaskConical,
  Languages,
  Layers,
  Monitor,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Syringe,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import {
  CosmeticReveal,
  InteractiveComplianceFlowchart,
  type FlowStage,
} from "@/components/site/CosmeticsRichElements";
import brazilHeroImg from "@/assets/brazil-hero-rio.optimized.webp";
import brazilMapGraphic from "@/assets/brazil-map-graphic.optimized.webp";
import {
  ClientFeedbackSpotlightBand,
  EditorialStatsBand,
} from "@/components/site/EditorialCredibilityBand";

export const Route = createFileRoute(
  "/services/brazil-anvisa-medical-device-registration-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Brazil Medical Device Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "Expert ANVISA Brazil regulatory consulting: Notificação, Registro, BGMP RDC 665/2022, Brazil Registration Holder (BRH), and CBPF certification.",
      },
      {
        property: "og:title",
        content: "ANVISA Brazil Medical Device Consultant | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Expert ANVISA Brazil regulatory consulting: Notificação, Registro, BGMP RDC 665/2022, Brazil Registration Holder (BRH), and CBPF certification.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/brazil-anvisa-medical-device-registration-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "ANVISA Brazil Medical Device Consultant | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Expert ANVISA Brazil regulatory consulting: Notificação, Registro, BGMP RDC 665/2022, Brazil Registration Holder (BRH), and CBPF certification.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil-anvisa-medical-device-registration-consulting",
      },
    ],
  }),
  component: BrazilHubPage,
});

const heroChecklist = [
  "ANVISA Regulatory Strategy & Classification",
  "Testing Strategy & ANVISA-Recognized Labs",
  "Product Registration (Cadastro) & Notificação",
  "IVD Registration & Performance Evidence",
  "BGMP Compliance & ANVISA Inspections",
  "Post-Market, Vigilance & Tecnovigilância",
  "Technical Documentation & RDC Compliance",
  "End-to-End Market Access Support",
];

const trustBarItems = [
  {
    icon: Target,
    title: "Deep ANVISA Regulatory Expertise",
    desc: "Experienced team with successful ANVISA approvals",
  },
  {
    icon: FileCheck2,
    title: "High Approval Success Rate",
    desc: "Proven strategies for faster market access",
  },
  {
    icon: Users,
    title: "BGMP Specialists You Can Rely On",
    desc: "End-to-end BGMP implementation & certification support",
  },
  {
    icon: FlaskConical,
    title: "Strong Lab Network in Brazil",
    desc: "Access to ANVISA-recognized testing laboratories",
  },
  {
    icon: Shield,
    title: "End-to-End Support",
    desc: "From strategy to registration, compliance & post-market",
  },
];

const services12 = [
  {
    num: "01",
    to: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil",
    icon: Target,
    title: "1. ANVISA Regulatory Strategy & Classification",
    bullets: [
      "Determine correct risk class (Classes I, II, III, IV)",
      "GMDN term validation & technical name",
      "Regulatory pathway assessment (Cadastro or Notificação)",
      "Gap assessment against RDC 751/2022 & RDC 665/2022",
    ],
  },
  {
    num: "02",
    to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro",
    icon: FileText,
    title: "2. Product Registration (Cadastro) & Notificação",
    bullets: [
      "Dossier preparation & submission via Solicita",
      "Cadastro (for Classes II, III, IV) & Notificação (Class I)",
      "Response to exigências (ANVISA queries)",
      "Follow-up until final deferimento (approval)",
    ],
  },
  {
    num: "03",
    to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022",
    icon: ShieldCheck,
    title: "3. BGMP Compliance & Certification",
    bullets: [
      "BGMP implementation (RDC 665/2022)",
      "Internal audits & gap assessments",
      "Documentation & SOP development",
      "Pre-inspection readiness & ANVISA inspection support",
    ],
  },
  {
    num: "04",
    to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence",
    icon: BookOpen,
    title: "4. Technical Documentation & Brazilian Compliance",
    bullets: [
      "Technical file preparation as per RDC 751/2022 & 848/2024",
      "Essential Principles checklist mapping",
      "Risk Management (ISO 14971)",
      "Usability, IFU, labeling & package compliance",
    ],
  },
  {
    num: "05",
    to: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination",
    icon: FlaskConical,
    title: "5. Testing Strategy & Laboratory Coordination",
    bullets: [
      "Define testing plan based on risk & intended use",
      "Coordination with ANVISA-recognized labs in Brazil",
      "STED, MET, EMC, Biocompatibility, Sterilization, Packaging",
      "Test report review & compliance assessment",
    ],
  },
  {
    num: "06",
    to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy",
    icon: Search,
    title: "6. ANVISA Application Audit & Support",
    bullets: [
      "Application dossier review before submission",
      "Mock audit & gap remediation",
      "Response strategy for ANVISA technical exigências",
      "Dossier optimization for faster approval",
    ],
  },
  {
    num: "07",
    to: "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023",
    icon: Syringe,
    title: "7. IVD Registration & Performance Evidence",
    bullets: [
      "IVD classification (Classes I to IV under RDC 830/2023)",
      "Analytical performance studies",
      "Clinical performance evaluation",
      "Performance report as per RDC 830/2023",
    ],
  },
  {
    num: "08",
    to: "/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting",
    icon: Monitor,
    title: "8. SaMD / Software / AI & Cybersecurity",
    bullets: [
      "Software classification (RDC 657/2022)",
      "IEC 62304 & ISO 14971 compliance",
      "Cybersecurity risk management",
      "AI/ML algorithm validation & transparency",
    ],
  },
  {
    num: "09",
    to: "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance",
    icon: Languages,
    title: "9. Labelling, IFU & Advertising Compliance",
    bullets: [
      "Portuguese labelling as per RDC 751/2022",
      "IFU in Portuguese & e-labelling",
      "Symbols & UDI requirements (RDC 591/2021 & SIUD)",
      "Advertising & promotional material review",
    ],
  },
  {
    num: "10",
    to: "/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance",
    icon: RefreshCw,
    title: "10. Post-Market Surveillance, Vigilance & Tecnovigilância",
    bullets: [
      "TECNOVIGILÂNCIA system registration & reporting",
      "Incident reporting (Formulário de Tecnovigilância)",
      "Trend analysis & CAPA",
      "Recall, field safety corrective actions (FSCA)",
    ],
  },
  {
    num: "11",
    to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support",
    icon: Layers,
    title: "11. Change Management & Variations",
    bullets: [
      "Assess impact of changes on registration",
      "Prepare & submit change notifications",
      "Update technical file, labelling & IFU",
      "Lifecycle management support & revalidation",
    ],
  },
  {
    num: "12",
    to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface",
    icon: Building2,
    title: "12. Importer & Legal Representative Services",
    bullets: [
      "Appointing Importer in Brazil (BRH)",
      "Local legal representative coordination",
      "ANVISA product registration ownership support",
      "Supply chain compliance & AFE alignment",
    ],
  },
];

const brazilWorkflowStages: FlowStage[] = [
  {
    step: "01",
    title: "Strategy & Qualification",
    shortDesc: "Confirm status & risk class",
    owner: "ANVISA Strategy Team",
    typicalTiming: "",
    detail: "Confirm product status, intended purpose, classification and Brazilian route.",
    deliverables: [
      "Risk class & technical name assessment",
      "Notificação vs Registro route determination",
    ],
    learnMoreTo: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil",
    learnMoreLabel: "Learn more about ANVISA Classification",
  },
  {
    step: "02",
    title: "Documentation Prep",
    shortDesc: "Dossier & Portuguese files",
    owner: "Technical Dossier Team",
    typicalTiming: "",
    detail: "Compile technical file, Essential Principles mapping, and Portuguese translations.",
    deliverables: [
      "RDC 751/2022 & 848/2024 dossier mapping",
      "Portuguese IFU & labeling review",
    ],
    learnMoreTo: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence",
    learnMoreLabel: "Learn more about Technical Dossier",
  },
  {
    step: "03",
    title: "Testing & Evidence",
    shortDesc: "Safety, BGMP & lab gaps",
    owner: "Testing Coordination Team",
    typicalTiming: "",
    detail: "Review safety/performance evidence, BGMP needs, and laboratory gaps.",
    deliverables: [
      "ANVISA-recognized lab test plan",
      "Test report compliance assessment",
    ],
    learnMoreTo: "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination",
    learnMoreLabel: "Learn more about Testing Strategy",
  },
  {
    step: "04",
    title: "Dossier & Submission",
    shortDesc: "Submit via Solicita portal",
    owner: "Submission Specialists",
    typicalTiming: "",
    detail: "Compile notification/registration content and submit via Solicita.",
    deliverables: [
      "Solicita petition compilation",
      "BRH & legal manufacturer alignment",
    ],
    learnMoreTo: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro",
    learnMoreLabel: "Learn more about Notification & Registration",
  },
  {
    step: "05",
    title: "ANVISA Review",
    shortDesc: "Technical query tracking",
    owner: "Regulatory Liaison Team",
    typicalTiming: "",
    detail: "Manage technical questions, exigências, and preliminary queries.",
    deliverables: [
      "Query & exigência tracking",
      "Regulatory deficiency review",
    ],
    learnMoreTo: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy",
    learnMoreLabel: "Learn more about Exigência Responses",
  },
  {
    step: "06",
    title: "Response & Approval",
    shortDesc: "Technical reply to deferimento",
    owner: "Senior Response Leads",
    typicalTiming: "",
    detail: "Formulate rigorous technical responses leading to deferimento.",
    deliverables: [
      "Structured technical justification package",
      "Follow-up until final deferimento",
    ],
    learnMoreTo: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy",
    learnMoreLabel: "Learn more about Inspection & Query Strategy",
  },
  {
    step: "07",
    title: "BGMP Certification",
    shortDesc: "CBPF & inspection readiness",
    owner: "BGMP Quality Specialists",
    typicalTiming: "",
    detail: "Manage CBPF certification and inspection readiness where applicable.",
    deliverables: [
      "RDC 665/2022 gap assessment",
      "CBPF & MDSAP leverage review",
    ],
    learnMoreTo: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022",
    learnMoreLabel: "Learn more about BGMP & CBPF",
  },
  {
    step: "08",
    title: "Post-Market & PMS",
    shortDesc: "SIUD, vigilance & changes",
    owner: "Post-Market Compliance Team",
    typicalTiming: "",
    detail: "Maintain labeling, SIUD UDI, tecnovigilância, and change control.",
    deliverables: [
      "Tecnovigilância & FSCA workflows",
      "SIUD UDI & change notifications",
    ],
    learnMoreTo: "/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance",
    learnMoreLabel: "Learn more about Tecnovigilância",
  },
];

const riskPathways = [
  {
    cls: "Class I",
    risk: "(Low Risk)",
    pathway: "Notificação (Simplified)",
    accent: "border-t-[#0b7261]",
    badge: "bg-[#e6f4f1] text-[#0b7261]",
    bullets: [
      "No pre-market technical review of full dossier",
      "Technical evidence maintained & available",
      "Exempt from pre-market audit",
    ],
  },
  {
    cls: "Class II",
    risk: "(Moderate Risk)",
    pathway: "Cadastro (Full Review)",
    accent: "border-t-[#1d4f91]",
    badge: "bg-[#e8f0fb] text-[#1d4f91]",
    bullets: [
      "Notification / Cadastro pathway",
      "Dossier maintenance & post-market oversight",
      "May be subject to pre-market audit",
    ],
  },
  {
    cls: "Class III",
    risk: "(High Risk)",
    pathway: "Cadastro (Full Review + Audit Likely)",
    accent: "border-t-[#b4832c]",
    badge: "bg-[#fcf3e1] text-[#8c641e]",
    bullets: [
      "ANVISA technical review of dossier",
      "BGMP / CBPF applies to manufacturing sites",
      "Subject to pre-market audit (on-site)",
    ],
  },
  {
    cls: "Class IV",
    risk: "(Highest Risk)",
    pathway: "Cadastro (Full Review + Audit Mandatory)",
    accent: "border-t-[#0e2448]",
    badge: "bg-[#e6ebf4] text-[#0e2448]",
    bullets: [
      "Highest scrutiny on technical file & clinical data",
      "BGMP / CBPF mandatory for manufacturing sites",
      "Subject to pre-market audit (on-site)",
    ],
  },
];

const modules = [
  {
    id: "sec-1",
    badge: "Module 01",
    title: "1. ANVISA Regulatory Strategy & Product Classification",
    desc: "Correct classification is the foundation of the Brazilian submission. Under RDC 751/2022, medical devices are classified from Class I to IV according to risk. The classification determines whether the product follows notification or registration, the level of evidence expected, BGMP implications and the way changes will be controlled after market entry.",
    leftTitle: "When This Is Needed",
    leftItems: [
      "A new device or IVD is being introduced in Brazil",
      "The intended use or claims differ from an existing global registration",
      "The manufacturer is uncertain whether the product is a medical device, accessory, SaMD or IVD",
      "A product family needs to be grouped appropriately for Brazilian regularization",
      "An existing classification may be affected by a design, software or intended-use change",
    ],
    rightTitle: "Our Support Includes",
    rightItems: [
      "Product qualification and regulatory status assessment",
      "Intended purpose, indications and claims review",
      "Class I-IV classification under RDC 751/2022",
      "IVD classification under RDC 830/2023",
      "Accessory and system/family considerations",
      "Brazilian technical-name and grouping strategy",
      "Notification versus registration pathway assessment",
      "Initial BGMP/CBPF applicability assessment",
    ],
    calloutTitle: "What We Challenge Before Submission:",
    calloutText:
      "Does the intended use support the proposed risk class, and does the Brazilian technical name align with the device actually being marketed?",
    ctaTo: "/services/brazil/anvisa-medical-device-and-ivd-classification-brazil",
    ctaLabel: "Define Your ANVISA Regulatory Pathway",
  },
  {
    id: "sec-2",
    badge: "Module 02",
    title: "2. ANVISA Notification & Registration",
    desc: "ANVISA uses different pre-market routes according to risk. Class I and II devices generally follow notification, while Class III and IV devices require registration and technical review. The submission must be consistent across the application form, legal manufacturer, Brazilian holder, intended use, models, technical name, classification, labeling and supporting evidence.",
    leftTitle: "When This Is Needed",
    leftItems: [
      "Launching a Class I-IV medical device in Brazil",
      "Transferring or restructuring a product portfolio under a Brazilian registration holder",
      "Adding models, configurations or family members",
      "Moving from an older Brazilian authorization structure to the current regulatory framework",
    ],
    rightTitle: "Our Support Includes",
    rightItems: [
      "Notification strategy for Class I and II devices",
      "Registration strategy for Class III and IV devices",
      "Application and petition planning in Solicita",
      "Technical dossier compilation (RDC 751/2022)",
      "Legal manufacturer and Brazilian holder data alignment",
      "Declarations and authorization documentation",
      "Labeling/IFU package review & translation strategy",
      "ANVISA technical query and exigência response support",
    ],
    calloutTitle: "What We Challenge Before Submission:",
    calloutText:
      "Is the selected petition code correct, and do the model list and commercial configurations match the technical dossier?",
    ctaTo: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro",
    ctaLabel: "Prepare Your ANVISA Submission",
  },
  {
    id: "sec-3",
    badge: "Module 03",
    title: "3. Brazil Registration Holder & Local Regulatory Interface",
    desc: "Foreign manufacturers require a legally established Brazilian entity to hold the ANVISA notification or registration and interface with the Agency. The local holder is more than an address: it is central to submissions, changes, importation coordination, post-market reporting, field actions and access to the technical documentation that supports the product.",
    leftTitle: "Our Support Includes",
    leftItems: [
      "Brazilian holder readiness assessment",
      "Manufacturer-holder quality and regulatory interface",
      "Authorization documentation and power-of-attorney coordination",
      "AFE and activity-scope alignment checks",
      "Technical documentation access expectations",
      "Complaint and adverse-event escalation process",
      "Field-action and recall communication pathway",
      "Change-notification governance & import support",
    ],
    rightTitle: "What We Challenge Before Submission",
    rightItems: [
      "Who owns the master regulatory data and approved Brazilian labeling?",
      "How quickly must the manufacturer notify the holder of design, supplier, site or software changes?",
      "Can the holder access investigation and safety information when ANVISA requests it?",
      "Are complaint, vigilance and field-action responsibilities contractually clear?",
      "Does the holder identity match the labeling and ANVISA records?",
    ],
    calloutTitle: "Senior Regulatory Question:",
    calloutText:
      "Can the holder access the information and decisions needed to meet ANVISA obligations throughout the complete product lifecycle?",
    ctaTo: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface",
    ctaLabel: "Discuss Brazil Registration Holder Support",
  },
  {
    id: "sec-4",
    badge: "Module 04",
    title: "4. BGMP / CBPF Compliance & ANVISA Inspection Readiness",
    desc: "Brazilian Good Manufacturing Practice expectations for medical devices and IVDs are consolidated in RDC 665/2022. For manufacturers of Class III and IV devices, ANVISA CBPF certification is governed by RDC 687/2022 and related administrative requirements. The regulatory issue is not simply whether the manufacturer holds ISO 13485 certification; ANVISA expects evidence that the applicable Brazilian GMP requirements are effectively implemented.",
    leftTitle: "Our Support Includes",
    leftItems: [
      "RDC 665/2022 gap assessment",
      "ISO 13485-to-Brazil GMP mapping",
      "Design control and design history review",
      "Risk-management integration & supplier controls",
      "CAPA, complaint and nonconformity systems",
      "Process validation and special-process controls",
      "Mock inspection and evidence-room preparation",
      "MDSAP certificate/audit scope leverage for ANVISA",
    ],
    rightTitle: "What We Challenge Before Submission",
    rightItems: [
      "Can the company demonstrate implementation through records, not only SOPs?",
      "Are design changes linked to risk management and verification/validation?",
      "Are supplier controls commensurate with component/process risk?",
      "Are complaints feeding CAPA and risk evaluation?",
      "Can manufacturing sites explain outsourced processes and critical suppliers consistently?",
    ],
    calloutTitle: "MDSAP Consideration:",
    calloutText:
      "Where MDSAP evidence is relevant to ANVISA certification strategy, we assess how the available audit/certificate scope can be leveraged and whether any Brazil-specific gaps remain.",
    ctaTo: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022",
    ctaLabel: "Prepare for BGMP / CBPF Review",
  },
];

const faqs = [
  {
    q: "Which medical devices require ANVISA notification or registration?",
    a: "Under RDC 751/2022, Class I and II medical devices generally follow notification, while Class III and IV devices require registration. IVDs follow RDC 830/2023 and also use risk-based notification/registration pathways.",
  },
  {
    q: "Does a foreign manufacturer need a Brazilian company?",
    a: "A foreign manufacturer needs a legally established Brazilian entity with the appropriate regulatory authorization (AFE) to hold the ANVISA notification or registration and act as the local regulatory interface (Brazil Registration Holder).",
  },
  {
    q: "Is ISO 13485 enough for BGMP?",
    a: "No. ISO 13485 is highly relevant, but Brazilian GMP requirements are set out in RDC 665/2022. For Class III and IV manufacturing sites, CBPF certification requirements under RDC 687/2022 must also be assessed.",
  },
  {
    q: "Do Class I and II devices still need a technical dossier?",
    a: "Yes. The notification pathway does not eliminate technical-documentation obligations. The supporting technical information must be maintained and available to the health authority, and ANVISA can perform subsequent compliance audits.",
  },
  {
    q: "Can existing EU or FDA testing be used for Brazil?",
    a: "Often yes, if the evidence applies to the same device, intended use, configuration and claims and satisfies Brazilian requirements. We assess the evidence gap before recommending new testing.",
  },
  {
    q: "What is different for IVDs in Brazil?",
    a: "IVDs are regulated under RDC 830/2023. The submission must connect the intended use and risk class with analytical and clinical performance evidence, labeling and post-market requirements.",
  },
  {
    q: "Does Brazil regulate SaMD separately?",
    a: "Yes. RDC 657/2022 addresses regularization of Software as a Medical Device. Regulatory status, classification, software evidence, cybersecurity and lifecycle changes must be evaluated.",
  },
  {
    q: "What is SIUD?",
    a: "SIUD is ANVISA's Unique Device Identification database. It became operational in 2026 under IN 426/2026, and manufacturers/holders should establish controls so UDI data remain consistent with the regulated product.",
  },
  {
    q: "How should ANVISA technical questions (exigências) be handled?",
    a: "The best response identifies the regulatory concern behind the question, determines the evidence gap and answers with a structured technical justification supported by revised documentation or new evidence only where necessary.",
  },
  {
    q: "Does NKB coordinate testing laboratories?",
    a: "Yes. We can help define the regulatory testing strategy, coordinate with established laboratories, review protocols and assess final reports for suitability in the Brazilian dossier.",
  },
];

function BrazilHubPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "ANVISA Brazil Medical Device Regulatory Consulting",
            provider: {
              "@type": "Organization",
              name: "NKB Regovanta",
              url: "https://www.nkbregovanta.com",
            },
            serviceType: "ANVISA Medical Device Registration & BGMP Consulting",
            description:
              "Comprehensive ANVISA consulting for Medical Devices and IVDs: Notificação, Registro, BGMP, and Brazil Registration Holder services.",
            areaServed: "Brazil",
          }),
        }}
      />

      {/* 1. DISTINCT BRAZIL FOREST-EMERALD & GOLD EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04241d] via-[#08382e] to-[#0f5143] text-white">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[#d4b06a]/8 -skew-x-12 translate-x-12" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#d4b06a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <CosmeticReveal direction="left" className="lg:col-span-7 space-y-5 border-l-4 border-[#d4b06a] pl-6">
              <div className="inline-block border-b-2 border-[#d4b06a] pb-1.5">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3dca6]">
                  Brazil - ANVISA &amp; BGMP Market Access
                </span>
              </div>
              <h1
                data-lock-h1
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.08] tracking-tight text-white"
              >
                ANVISA Brazil Medical Device Registration &amp; BGMP Services
              </h1>
              <p className="text-base sm:text-lg font-bold text-[#f3dca6]">
                Your Partner for Compliance, Registration and Sustainable Market Access in Brazil
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-emerald-50/90 max-w-2xl">
                End-to-end regulatory, technical and compliance support for Medical Devices, IVDs, Software and Accessories to achieve ANVISA registration, BGMP certification and long-term compliance in Brazil.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {heroChecklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-emerald-50/95"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-6 py-3.5 text-sm font-extrabold text-[#04241d] shadow-md transition-all hover:bg-[#e7c985] hover:-translate-y-0.5"
                >
                  Discuss Your Brazil Strategy <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#brazil-services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/20"
                >
                  Our Brazil Services <ArrowRight className="h-4 w-4 text-[#d4b06a]" />
                </a>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-[#d4b06a]/45 bg-[#d4b06a]/10" />
                <div className="relative overflow-hidden rounded-2xl border border-[#d4b06a]/45 bg-white shadow-2xl">
                  <img
                    src={brazilHeroImg}
                    alt="ANVISA Brazil Medical Device Registration Rio de Janeiro"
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
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#04241d] text-[#f3dca6] shadow-xs transition-colors group-hover:bg-[#0e2448]">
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
        variant="tinted"
        stats={[
          { valueMain: "20", valueAccent: "+", label: "Years of Cumulative Senior Regulatory Team Experience" },
          { valueMain: "100", valueAccent: "%", label: "Medical Device, IVD & Compliance Focused" },
          { valueMain: "15", label: "Dedicated Brazil ANVISA & BGMP Service Pages" },
          { valueMain: "I", valueAccent: "-IV", label: "Notificação, Registro & BGMP Readiness" },
        ]}
      />

      {/* 2B. ANVISA OVERVIEW, OBLIGATIONS, WHY CHOOSE & READY CTA (UP TOP) */}
      <section id="anvisa-overview" className="py-14 lg:py-16 bg-gradient-to-b from-[#eef4fc] via-[#f6f9fd] to-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="max-w-3xl">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Brazil Regulatory Reference
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Key Frameworks, Obligations &amp; Timelines
            </h2>
          </CosmeticReveal>

          {/* Row 1: About ANVISA + Key Timelines */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <CosmeticReveal direction="left" className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-gradient-to-br from-[#0a1d3d] via-[#0e2750] to-[#16386e] text-white p-7 sm:p-9 shadow-lg flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block border-b border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#f3dca6]">
                    Brazilian Health Authority
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    About ANVISA
                  </h3>
                  <p className="text-base sm:text-[17px] leading-relaxed text-blue-100/95">
                    ANVISA (Agência Nacional de Vigilância Sanitária) is the Brazilian Health Regulatory Authority responsible for regulating medical devices, IVDs and related products to ensure safety, efficacy and quality.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/15">
                  <a
                    href="https://www.gov.br/anvisa/pt-br"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d4b06a] px-5 py-2.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors"
                  >
                    gov.br/anvisa <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </CosmeticReveal>

            <CosmeticReveal direction="right" className="lg:col-span-5">
              <div className="h-full rounded-2xl border-2 border-[#c29b57]/55 bg-white p-7 sm:p-8 shadow-md flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-block border-b-2 border-[#d4b06a] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#a67c2e]">
                    Indicative Windows
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#0e2448] mt-2">
                    Key Timelines (Indicative)
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl border border-[#b7cae2] bg-gradient-to-r from-[#eef4fc] to-[#f8fafd] p-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0b7261] font-display text-2xl font-black text-white shadow-sm">
                      10
                    </span>
                    <p className="text-sm text-[#16263d]">
                      <strong className="text-[#0e2448]">Respond to Exigências:</strong> Up to 10-30 working days
                    </p>
                  </div>
                  <div className="flex items-center gap-4 rounded-xl border border-[#b7cae2] bg-gradient-to-r from-[#eef4fc] to-[#f8fafd] p-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0e2448] font-display text-2xl font-black text-[#f3dca6] shadow-sm">
                      60
                    </span>
                    <p className="text-sm text-[#16263d]">
                      <strong className="text-[#0e2448]">ANVISA Review:</strong> Up to 60-90 working days
                    </p>
                  </div>
                </div>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 2: BGMP Legal Framework, Post-Market Obligations, ANVISA Audits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CosmeticReveal direction="left">
              <div className="h-full rounded-2xl border border-[#c2d2e6] bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-7 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e2448] text-[#d4b06a]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  BGMP Legal Framework
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#16263d]">
                  {[
                    "RDC 665/2022 - Medical Device GMP",
                    "RDC 751/2022 - Medical Device Framework",
                    "RDC 687/2022 - CBPF Certification",
                    "RDC 848/2024 - Safety & Performance",
                    "RDC 830/2023 - IVD Framework",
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
                  <RefreshCw className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#0e2448] mb-4">
                  Post-Market Obligations
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#16263d]">
                  {[
                    "Maintain TECNOVIGILÂNCIA system",
                    "Serious incidents: Immediate reporting",
                    "Other incidents: Up to 10 working days",
                    "Annual reports & trend analysis",
                    "Recall & FSCA execution support",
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
                    ANVISA Audits
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                    For Classes III &amp; IV, ANVISA conducts pre-market audits. BGMP audit is required for Class III &amp; IV and for foreign manufacturers without BGMP/MDSAP certification.
                  </p>
                </div>
                <Link
                  to="/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0e2448] hover:text-[#a67c2e] transition-colors"
                >
                  BGMP &amp; Audit Readiness <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CosmeticReveal>
          </div>

          {/* Row 3: Why Choose NKB Regovanta for Brazil? + Ready to Bring Your Device to Brazil? */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <CosmeticReveal direction="left" className="lg:col-span-6">
              <div className="h-full rounded-2xl border border-[#1d355e] bg-[#0e2448] text-white p-7 sm:p-9 shadow-lg">
                <h3 className="font-display text-2xl font-extrabold text-white mb-5">
                  Why Choose NKB Regovanta for Brazil?
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-blue-50/95">
                  {[
                    "Deep and current knowledge of ANVISA regulations & processes",
                    "Proven track record of successful ANVISA approvals & BGMP certifications",
                    "Strong network of ANVISA-recognized labs & local partners in Brazil",
                    "Practical, risk-based and business-focused approach",
                    "End-to-end support from strategy to post-market compliance",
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
                    Ready to Bring Your Device to Brazil?
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#16263d]">
                    Partner with our Brazil regulatory experts to achieve ANVISA registration, BGMP certification and sustainable market access.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-extrabold text-[#f3dca6] hover:bg-[#16386e] transition-colors shadow-sm"
                  >
                    Talk to Our Brazil Experts <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="w-40 sm:w-48 shrink-0">
                  <img
                    src={brazilMapGraphic}
                    alt="Brazil ANVISA Medical Device Registration and Brazilian Registration Holder Support - NKB Regovanta"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </CosmeticReveal>
          </div>

          {/* 4 Bottom Value Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {[
              { icon: UserCheck, title: "Regulatory Experts", sub: "20+ Years of Experience" },
              { icon: ShieldCheck, title: "Trusted by Medical Device", sub: "IVD & SaaS Companies" },
              { icon: Clock, title: "High Quality. On Time.", sub: "Every Time." },
              { icon: Award, title: "Committed to Your", sub: "Success in Brazil" },
            ].map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#c2d2e6] bg-white p-5 text-center flex flex-col items-center shadow-xs"
              >
                <b.icon className="h-6 w-6 text-[#a67c2e] mb-2" />
                <p className="text-sm font-extrabold text-[#0e2448]">{b.title}</p>
                <p className="text-xs text-[#3e516b] mt-0.5">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ALL 12 BRAZIL REGULATORY SERVICES */}
      <section id="brazil-services" className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              Complete Service Portfolio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Our Brazil Regulatory Services
            </h2>
          </CosmeticReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services12.map((card) => {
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

      {/* 4. INTERACTIVE 8-STAGE PROCESS */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <InteractiveComplianceFlowchart
            eyebrow="End-to-End Methodology"
            heading="Our End-to-End Brazil Regulatory Process"
            subheading="Select any stage below to review the step scope, deliverables, and linked ANVISA service page."
            stages={brazilWorkflowStages}
          />

          {/* ANVISA Registration Pathways by Risk Class */}
          <div className="space-y-6">
            <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
              <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
                RDC 751/2022 Risk Tiers
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448] mt-3">
                ANVISA Registration Pathways by Risk Class
              </h2>
            </CosmeticReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {riskPathways.map((rp) => (
                <div
                  key={rp.cls}
                  className={`rounded-2xl border border-[#c2d2e6] border-t-4 ${rp.accent} bg-gradient-to-br from-[#f3f7fd] to-[#e6eef9] p-6 shadow-xs flex flex-col`}
                >
                  <span
                    className={`inline-flex self-start rounded-md px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider ${rp.badge}`}
                  >
                    {rp.cls}
                  </span>
                  <p className="mt-2 text-xs font-bold text-[#3e516b]">{rp.risk}</p>
                  <h3 className="mt-2 font-display text-base font-extrabold text-[#0e2448] mb-3">
                    {rp.pathway}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#16263d]">
                    {rp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0b7261] mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEEP-DIVE REGULATORY MODULES (Original Full Modules 01-04) */}
      <section className="py-14 lg:py-16 bg-[#f4f7fc] border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <CosmeticReveal direction="up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              In-Depth Methodologies
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Comprehensive ANVISA Regulatory &amp; BGMP Compliance
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#16263d] leading-relaxed">
              Explore our in-depth methodologies, strategic frameworks, and regulatory decision pathways for the Brazilian market.
            </p>
          </CosmeticReveal>

          {modules.map((mod) => (
            <div
              key={mod.id}
              id={mod.id}
              className="rounded-3xl border border-[#c2d2e6] bg-white p-7 sm:p-9 shadow-sm"
            >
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
                    {mod.calloutTitle}
                  </p>
                  <p className="text-sm text-blue-100/95 leading-relaxed">
                    {mod.calloutText}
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
        </div>
      </section>

      <ClientFeedbackSpotlightBand
        data={{
          eyebrow: "Advisory Perspective",
          quote:
            "Successful ANVISA market entry begins long before petition filing. Aligning RDC 751/2022 or RDC 830/2023 risk classification, Portuguese IFU controls, INMETRO certification scope, BGMP inspection readiness, and an independent Brazil Registration Holder early eliminates costly Exigências and protects commercial flexibility across Latin America.",
          author: "NKB Regovanta",
          role: "Brazil Regulatory Advisory Practice",
          company: "ANVISA & BGMP",
          sourceLine: "NKB Regovanta · Brazil Regulatory Advisory Practice",
          tag: "ANVISA & BGMP Readiness",
        }}
      />

      {/* 6. FAQs (All 10 Original FAQs Verbatim) */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#d6e0ee]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <CosmeticReveal direction="up" className="text-center">
            <span className="inline-block border-b-2 border-[#d4b06a] pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0e2448]">
              ANVISA Guide
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] mt-3">
              Frequently Asked Questions (ANVISA &amp; Brazil)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#16263d]">
              Key questions manufacturers ask when registering medical devices, IVDs and SaMD in Brazil.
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

      {/* 8. CLOSING PARTNER CTA */}
      <section className="bg-gradient-to-r from-[#07162e] via-[#0f2954] to-[#1a3e73] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Your Regulatory Partner for Brazil Market Access
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Whether you are classifying a new device, appointing a Brazilian registration holder, preparing an ANVISA notification or registration, closing BGMP gaps, coordinating testing, responding to an ANVISA question or managing post-market changes, NKB Regovanta supports the complete Brazilian regulatory lifecycle.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#d4b06a] px-7 py-3.5 text-sm font-extrabold text-[#07162e] hover:bg-[#e7c985] transition-colors shrink-0 shadow-md"
          >
            Schedule Brazil Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
