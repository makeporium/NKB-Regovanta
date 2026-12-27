import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  FileText,
  FlaskConical,
  Globe2,
  Handshake,
  Layers,
  Loader2,
  Lock,
  MapPin,
  Scale,
  ShieldCheck,
  TrendingUp,
  Upload,
  Users,
  X,
} from "lucide-react";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { FormConsent } from "@/components/site/FormConsent";
import { trackEvent } from "@/lib/analytics";
import { syncWhatsAppLeadFromFormData } from "@/lib/whatsappLeadSync";

import imgHeroMedical from "@/assets/services/global-hero-medical.optimized.webp";
import imgAdvisory from "@/assets/services/strategic-advisory.optimized.webp";
import imgDocs from "@/assets/services/technical-docs.optimized.webp";
import imgScience from "@/assets/services/scientific-toxicology.optimized.webp";
import imgTesting from "@/assets/services/testing-lab.optimized.webp";
import imgIvd from "@/assets/industry-ivd.optimized.webp";
import imgDigital from "@/assets/services/digital-samd.optimized.webp";
import imgAesthetic from "@/assets/services/aesthetic-devices.optimized.webp";
import imgIso from "@/assets/services/qms-iso.optimized.webp";
import imgAllied from "@/assets/services/allied-india.optimized.webp";
import imgWhyPartner from "@/assets/services/why-partner.optimized.webp";

export const Route = createFileRoute(
  "/services/global-medical-device-ivd-regulatory-affairs-consulting",
)({
  head: () => ({
    meta: [
      { title: "Global Medical Device & IVD Regulatory Consultants | NKB Regovanta" },
      {
        name: "description",
        content:
          "Global medical device and IVD registration consulting for US FDA, EU MDR, CDSCO, MHRA, TGA and SFDA. Regulatory strategy, testing and submission support.",
      },
      {
        property: "og:title",
        content: "Global Medical Device & IVD Regulatory Consultants | NKB Regovanta",
      },
      {
        property: "og:description",
        content:
          "Global medical device and IVD registration consulting for US FDA, EU MDR, CDSCO, MHRA, TGA and SFDA. Regulatory strategy, testing and submission support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/global-medical-device-ivd-regulatory-affairs-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Global Medical Device & IVD Regulatory Consultants | NKB Regovanta",
      },
      {
        name: "twitter:description",
        content:
          "Global medical device and IVD registration consulting for US FDA, EU MDR, CDSCO, MHRA, TGA and SFDA. Regulatory strategy, testing and submission support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/global-medical-device-ivd-regulatory-affairs-consulting",
      },
    ],
  }),
  component: GlobalRegulatoryAffairsPage,
});

const WEB3FORMS_ACCESS_KEY = "52b40877-c175-4aca-852e-bb2a7e62a86a";

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-[#0e2448] via-[#c29b57] to-[#e6c57a] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function ParallaxMedia({
  src,
  alt,
  className = "h-56 sm:h-64 w-full",
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
      />
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<"ssr" | "hidden" | "visible">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPhase("visible");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setPhase("visible");
      return;
    }
    setPhase("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 100px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animClass = phase === "hidden" ? "reveal-hidden" : phase === "visible" ? "reveal-visible" : "";

  return (
    <div
      ref={ref}
      style={phase === "visible" && delay > 0 ? { animationDelay: `${Math.min(delay, 200)}ms` } : undefined}
      className={`${animClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

function CountUpStat({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(target);
  const startedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const duration = 850;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={spanRef}>
      {count}
      {suffix}
    </span>
  );
}

const statsStrip = [
  { icon: Users, value: "Since 2018", label: "Regulatory & Quality Expertise" },
  { icon: Layers, countTarget: 550, countSuffix: "+", label: "Regulatory & Quality Projects" },
  { icon: Globe2, countTarget: 15, countSuffix: "+", label: "Countries Supported" },
  { icon: MapPin, value: "International & Domestic Reach", label: "Regulatory Support & Liaison" },
  { icon: Handshake, value: "End-to-End", label: "From Strategy to Market Access" },
  { icon: Briefcase, value: "Dedicated", label: "Dedicated Resources" },
];

const targetMarkets = [
  {
    code: "in",
    country: "India",
    authority: "CDSCO",
    summary:
      "Import & manufacturing licences under MDR 2017 (Class A-D), clinical investigations, Authorised Agent and post-approvals.",
    fullDesc:
      "We support domestic and international manufacturers of Class A, B, C and D medical devices and IVDs under the Medical Devices Rules, 2017, including conventional, implantable, aesthetic and innovative technologies.",
    items: [
      "Import licence MD-14/15",
      "Manufacturing licence MD-3/5 and MD-7/9",
      "Loan licence MD-4/6 and MD-8/10",
      "Manufacturing test licence MD-12/13; import test licence MD-16/17",
      "New medical device MD-26/27; new IVD MD-28/29",
      "Clinical investigation MD-22/23; clinical performance evaluation MD-24/25",
      "Wholesale registration MD-41/42",
      "Indian Authorised Agent support",
      "Classification and predicate assessment",
      "CDSCO queries, liaison, post-approval changes and retention",
    ],
    to: "/services/cdsco-medical-device-registration-india",
    cta: "Explore India CDSCO Regulatory Services",
  },
  {
    code: "us",
    country: "United States",
    authority: "US FDA",
    summary:
      "510(k) (Traditional & Special), eSTAR, De Novo, Q-Submission, establishment registration, device listing, QMSR and UDI.",
    fullDesc:
      "Accessing the US market requires careful assessment of intended use, product codes, predicate availability, performance testing and submission pathways. We develop scientifically justified strategies and support submission-ready documentation.",
    items: [
      "Classification and product codes",
      "Traditional and Special 510(k); eSTAR",
      "Predicate identification and substantial equivalence",
      "De Novo strategy; Pre-Submission and Q-Submission",
      "Performance testing gap assessment",
      "Additional information and deficiency responses",
      "Post-clearance change assessment and Letter-to-File",
      "Establishment registration and device listing",
      "US Agent coordination",
      "QMSR, UDI and labelling",
    ],
    to: "/services/us-fda-medical-device-regulatory-consulting",
    cta: "Explore US FDA Regulatory Consulting",
  },
  {
    code: "eu",
    country: "European Union",
    authority: "MDR & IVDR",
    summary:
      "CE marking, conformity assessment, technical documentation, GSPR, CER/PER, EUDAMED, UDI, PMS and Annex XVI.",
    fullDesc:
      "We support conformity assessment under Regulations (EU) 2017/745 and 2017/746, with technical documentation, clinical evidence and notified body readiness.",
    items: [
      "Classification and CE marking strategy",
      "Conformity assessment and technical documentation",
      "GSPR checklists",
      "Clinical and performance evaluation plans and reports",
      "Biological evaluation and risk management",
      "PMS, PMCF, PMPF and PSUR",
      "Notified body queries",
      "EU Authorised Representative coordination",
      "EUDAMED and UDI",
      "Legacy device transition and Annex XVI assessment",
    ],
    to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
    cta: "Explore EU MDR & IVDR Consulting",
  },
  {
    code: "gb",
    country: "United Kingdom",
    authority: "MHRA",
    summary:
      "MHRA registration, UK Responsible Person, UKCA strategy, CE recognition, technical documentation and post-market support.",
    fullDesc:
      "We assess UK registration, local representation and conformity assessment obligations for international manufacturers.",
    items: [
      "Classification and MHRA registration",
      "UK Responsible Person",
      "UKCA strategy and applicable CE recognition",
      "Technical documentation and labelling",
      "Post-market support",
    ],
    to: "/services/uk-mhra-medical-device-registration-ukca",
    cta: "Explore UK MHRA Regulatory Services",
  },
  {
    code: "ca",
    country: "Canada",
    authority: "Health Canada",
    summary:
      "Classification, Medical Device Licence (MDL), MDEL, MDSAP readiness, amendments and Health Canada queries.",
    fullDesc:
      "We help manufacturers assess Canadian classification, licensing and quality management requirements.",
    items: [
      "Classification",
      "MDL and MDEL",
      "MDSAP readiness",
      "Licence amendments",
      "Technical documentation, labelling and query responses",
    ],
    to: "/services/health-canada-medical-device-licensing-consulting",
    cta: "Explore Health Canada Regulatory Services",
  },
  {
    code: "au",
    country: "Australia",
    authority: "TGA",
    summary:
      "ARTG inclusion, classification, Australian Sponsor coordination, Essential Principles and conformity assessment.",
    fullDesc:
      "We assess Australian regulatory requirements and conformity evidence for ARTG inclusion.",
    items: [
      "Classification and ARTG inclusion",
      "Australian Sponsor coordination",
      "Conformity assessment and manufacturer evidence",
      "Essential Principles",
      "Technical documentation and post-market compliance",
    ],
    to: "/services/australia-tga-medical-device-registration-consulting",
    cta: "Explore Australia TGA Regulatory Services",
  },
  {
    code: "sa",
    country: "Saudi Arabia",
    authority: "SFDA",
    summary:
      "Medical Device Marketing Authorization (MDMA), technical documentation, local representation and post-market support.",
    fullDesc:
      "We support market access through regulatory assessment, technical documentation and applicable representation.",
    items: [
      "Classification",
      "Medical Device Marketing Authorization (MDMA)",
      "Technical documentation",
      "Local Authorised Representative coordination",
      "Labelling, queries and post-market support",
    ],
    to: "/services/saudi-arabia-sfda-medical-device-registration-consulting",
    cta: "Explore Saudi Arabia SFDA Regulatory Services",
  },
  {
    code: "ae",
    country: "United Arab Emirates",
    authority: "UAE",
    summary:
      "Applicable EDE and authority registration pathways, local representation, technical documentation and lifecycle support.",
    fullDesc: "We identify applicable UAE registration pathways and local representation obligations.",
    items: [
      "Classification",
      "Applicable EDE and other authority requirements",
      "Registration support",
      "Local representative coordination",
      "Technical documentation, labelling and lifecycle support",
    ],
    to: "/services/uae-mohap-medical-device-registration-consulting",
    cta: "Explore UAE Medical Device Registration",
  },
  {
    code: "br",
    country: "Brazil",
    authority: "ANVISA",
    summary:
      "Classification, notification & registration, Brazilian Registration Holder, GMP/INMETRO and post-registration compliance.",
    fullDesc:
      "We assess Brazilian notification and registration pathways and applicable certification requirements.",
    items: [
      "Classification",
      "Notification and registration",
      "Brazilian Registration Holder coordination",
      "Technical dossier",
      "Applicable GMP and INMETRO requirements",
      "Labelling and post-registration compliance",
    ],
    to: "/services/brazil-anvisa-medical-device-registration-consulting",
    cta: "Explore Brazil ANVISA Regulatory Services",
  },
  {
    code: "nz",
    country: "New Zealand",
    authority: "Medsafe",
    summary:
      "WAND notification, regulatory assessment, Sponsor coordination, labelling and ongoing compliance.",
    fullDesc:
      "We assist manufacturers in understanding notification, sponsor and ongoing compliance requirements.",
    items: [
      "Regulatory assessment",
      "WAND notification",
      "Sponsor coordination",
      "Product documentation",
      "Labelling, safety and post-market compliance",
    ],
    to: "/services/new-zealand-medsafe-medical-device-registration-consulting",
    cta: "Explore New Zealand Regulatory Services",
  },
];

const comprehensiveTiles = [
  {
    title: "Global Regulatory Strategy & Multi-Country Registration",
    image: imgAdvisory,
    alt: "Global regulatory strategy and multi-country registration",
    icon: Globe2,
    href: "#comprehensive-services",
  },
  {
    title: "Technical Documentation & Regulatory Writing",
    image: imgDocs,
    alt: "Technical documentation and regulatory writing",
    icon: FileText,
    to: "/services/medical-device-technical-documentation-consulting",
  },
  {
    title: "Scientific & Toxicological Expertise (ISO 10993)",
    image: imgScience,
    alt: "Scientific and toxicological expertise",
    icon: FlaskConical,
    href: "#scientific-safety",
  },
  {
    title: "Testing Coordination & Standards Compliance",
    image: imgTesting,
    alt: "Testing coordination and international standards compliance",
    icon: Activity,
    href: "#testing-standards",
  },
  {
    title: "Dedicated IVD Regulatory Services",
    image: imgIvd,
    alt: "Dedicated IVD regulatory services",
    icon: Award,
    href: "#ivd-services",
  },
  {
    title: "SaMD & AI Medical Devices",
    image: imgDigital,
    alt: "SaMD, AI/ML and digital health medical devices",
    icon: ShieldCheck,
    href: "#emerging-tech",
  },
];

const globalLifecyclePillars = [
  {
    title: "Global Regulatory Strategy and Market Entry Planning",
    text: "Assess classification, intended purpose, existing approvals, predicates, market priorities, evidence gaps, testing, costs, timelines and local representation.",
  },
  {
    title: "Multi-Country Registration",
    text: "Establish a common documentation foundation, adapt dossiers to country-specific requirements, sequence submissions, manage applications and resolve queries.",
  },
  {
    title: "Technical Documentation",
    text: "DMF, PMF, STED, eSTAR, design documentation, Essential Principles, GSPR, CER, PER, BEP, BER, risk management, software documentation, PMS, PMCF, PMPF, labelling and scientific justifications.",
  },
  {
    title: "Submission Remediation",
    text: "Identify underlying evidence and documentation gaps, prepare technically justified responses and support pending applications subject to authorisation.",
  },
  {
    title: "Lifecycle Management",
    text: "Design, site, material, sterilisation and labelling changes; model additions, renewals, retention, vigilance and regulatory intelligence.",
  },
];

const scientificItems = [
  {
    title: "Biological Evaluation Planning (ISO 10993 BEP & BER)",
    desc: "Assesses device materials and patient contact to determine which biological safety studies are needed.",
  },
  {
    title: "Toxicological Risk Assessment (ISO 10993-17)",
    desc: "Evaluates whether chemical substances released from device materials stay within safe daily exposure limits.",
  },
  {
    title: "Chemical Characterisation (ISO 10993-18)",
    desc: "Identifies chemicals and additives in device materials to support safety evaluations and avoid unnecessary animal testing.",
  },
  {
    title: "Extractables, Leachables & Exposure Modelling",
    desc: "Measures substances that could migrate from containers or device parts into patients during clinical use.",
  },
  {
    title: "Safety Margin & Endpoint Justification",
    desc: "Calculates Margin of Safety (MoS) and No Observed Adverse Effect Levels (NOAEL) to defend material safety.",
  },
  {
    title: "Clinical Literature & Benefit-Risk Appraisal",
    desc: "Reviews published clinical data to close evidence gaps and justify overall device safety versus clinical benefit.",
  },
  {
    title: "Scientific Waivers & Testing Gap Strategy",
    desc: "Identifies where existing material history or predicate equivalence can replace redundant lab tests.",
  },
];

const testingItems = [
  {
    title: "Biocompatibility Testing (ISO 10993)",
    desc: "Verifies that device materials do not cause skin irritation, sensitisation, toxicity, or tissue reactions.",
  },
  {
    title: "Electrical Safety & EMC (IEC 60601 / 60601-1-2)",
    desc: "Tests powered medical devices for shock protection, thermal safety, and electromagnetic interference immunity.",
  },
  {
    title: "Risk Management & Software Lifecycle (ISO 14971 & IEC 62304)",
    desc: "Pairs hazard identification and mitigation files with controlled medical software design and verification records.",
  },
  {
    title: "Usability & Human Factors (IEC 62366-1)",
    desc: "Evaluates user interfaces, screens, and labels to prevent risky operator or patient use errors.",
  },
  {
    title: "Sterile Packaging & Transit Validation (ISO 11607)",
    desc: "Confirms sterile barriers hold up through sealing, distribution shock, vibration, and storage conditions.",
  },
  {
    title: "Sterilisation Validation & Chemical Residuals",
    desc: "Validates EO, radiation, or steam sterilisation cycles and ensures post-sterilisation residues remain safe.",
  },
  {
    title: "Ageing, Stability & Shelf-Life Studies",
    desc: "Uses accelerated and real-time ageing tests to establish how long performance and sterility remain reliable.",
  },
  {
    title: "Performance, Cybersecurity & IVD Accuracy Testing",
    desc: "Coordinates bench functionality, connected-device cybersecurity checks, and IVD analytical or clinical trials.",
  },
];

const emergingTechPillars = [
  {
    title: "Software as a Medical Device (SaMD)",
    text: "Software qualification, risk classification, IEC 62304 coding lifecycle, cybersecurity, clinical evaluation and submission strategy.",
  },
  {
    title: "AI & Machine Learning Medical Devices",
    text: "Algorithm validation, training dataset quality, bias mitigation, human factors and controlled post-clearance model update plans.",
  },
  {
    title: "Digital Health & Connected Devices",
    text: "Remote patient monitoring, wearables, contactless sensors, clinical decision support and mobile diagnostic tools.",
  },
  {
    title: "Novel & Breakthrough Medical Devices",
    text: "Predicate feasibility checks, new-device India (MD-26/27) or US FDA De Novo pathways, clinical planning and scientific justification.",
  },
];

const aestheticItems = [
  {
    title: "Dermal Fillers & Aesthetic Implants",
    desc: "Regulatory classification, biocompatibility, and clinical dossier planning for hyaluronic acid injectables and soft-tissue implants.",
  },
  {
    title: "Energy-Based Aesthetics (Lasers, IPL, RF, HIFU & Microneedling)",
    desc: "Electrical safety, EMC, optical/thermal performance evidence, and device registration across India, US, and Europe.",
  },
  {
    title: "Skin Rejuvenation & Body Contouring Systems",
    desc: "Substantiation for fat-reduction, toning, and resurfacing systems with clinical safety documentation.",
  },
  {
    title: "Device vs Cosmetic Classification Boundary",
    desc: "Determines whether claims, depth of action, and ingredients place a product under cosmetic law or medical device rules.",
  },
  {
    title: "India CDSCO, US FDA & EU MDR Annex XVI Pathways",
    desc: "Covers non-medical aesthetic products regulated under EU MDR Annex XVI alongside US FDA and Indian licensing routes.",
  },
  {
    title: "Aesthetic Lab & Biocompatibility Evidence",
    desc: "Coordinates ISO 10993 safety, electrical/EMC testing, and clinical evidence matched to aesthetic indications.",
  },
  {
    title: "Dossier Writing & Deficiency Resolution",
    desc: "Prepares full technical files, labels, and scientifically backed replies to regulatory authority queries.",
  },
];

const ivdItems = [
  {
    title: "IVD Risk Classification & Pathway Scoping",
    desc: "Maps Class A-D risk levels and regulatory approval routes across CDSCO India, EU IVDR, and US FDA.",
  },
  {
    title: "CDSCO IVD Import, Manufacturing & Novel Kit Approvals",
    desc: "Handles MD-14/15 import licences, MD-3 to MD-10 manufacturing permits, and MD-28/29 approvals for novel diagnostic kits.",
  },
  {
    title: "US FDA & EU IVDR Global Submissions",
    desc: "Prepares 510(k)/CLIA strategies for the US and Annex II/III technical files plus Notified Body readiness for EU IVDR.",
  },
  {
    title: "Scientific Validity, Analytical & Clinical Performance",
    desc: "Documents sensitivity, specificity, precision, interference, and real patient sample performance evidence.",
  },
  {
    title: "Performance Evaluation Plans & Reports (PEP / PER)",
    desc: "Compiles structured EU IVDR and Indian performance evaluation reports tying literature and study data together.",
  },
  {
    title: "Reagent Stability, Risk Files & Post-Market Follow-Up (PMPF)",
    desc: "Establishes shelf-life/in-use stability protocols, ISO 14971 risk files, and post-market diagnostic monitoring.",
  },
];

const qmsItems = [
  {
    title: "ISO 13485 Setup & Certification Readiness",
    desc: "Builds the international quality management system required by medical device regulators and Notified Bodies.",
  },
  {
    title: "US FDA QMSR & MDSAP Multi-Country Audits",
    desc: "Aligns procedures with US FDA quality rules (QMSR) and prepares for single-audit MDSAP coverage across five countries.",
  },
  {
    title: "Gap Audits, Quality Manuals & SOP Writing",
    desc: "Identifies missing quality controls and writes practical Standard Operating Procedures tailored to daily factory workflows.",
  },
  {
    title: "Design Controls & Risk Management (ISO 14971)",
    desc: "Integrates engineering design history tracking (DHF) and patient hazard reviews from early R&D onward.",
  },
  {
    title: "Supplier Audits, Internal Audits & CAPA Management",
    desc: "Establishes vendor qualification, routine self-inspections, and Corrective and Preventive Action tracking.",
  },
  {
    title: "Inspection Readiness & Nonconformity Remediation",
    desc: "Prepares teams through mock audits and drafts evidence-based responses to resolve audit observations quickly.",
  },
];

const representationRegions = [
  { market: "India", role: "Indian Authorised Agent", to: "/services/india/authorized-agent-in-india" },
  { market: "US", role: "US Agent where applicable", to: "/services/us-fda-medical-device-regulatory-consulting" },
  { market: "EU", role: "Authorised Representative", to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
  { market: "UK", role: "UK Responsible Person", to: "/services/uk-mhra-medical-device-registration-ukca" },
  { market: "Australia and New Zealand", role: "Sponsor", to: "/services/australia-tga-medical-device-registration-consulting" },
  { market: "Saudi Arabia", role: "Local Authorised Representative", to: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
  { market: "Brazil", role: "Registration Holder", to: "/services/brazil-anvisa-medical-device-registration-consulting" },
];

const oneProductFlow = [
  "One product",
  "Common technical documentation",
  "Market-specific adaptation",
  "Country submissions",
  "Global market access",
];

const whyPartnerPoints = [
  { title: "20+ Years of Senior Regulatory Expertise", icon: Users },
  { title: "Professionals with Prior CDSCO Experience", icon: Award },
  { title: "Integrated Regulatory, Scientific and Technical Expertise", icon: FlaskConical },
  { title: "Dedicated Project Resources and Clear Ownership", icon: Briefcase },
  { title: "Multi-Country Regulatory Planning", icon: Globe2 },
  { title: "Evidence-Based Cost Optimisation Where Permitted", icon: Scale },
  { title: "Proactive Regulatory Management and Query Resolution", icon: Activity },
  { title: "Weekly Progress Updates", icon: TrendingUp },
  { title: "Flexible Project-Based and Long-Term Outsourcing Models", icon: Handshake },
];

const engagementProcess = [
  { num: "01", title: "Product and Market Assessment", detail: "Review intended purpose, existing approvals, and target launch countries.", icon: FileText },
  { num: "02", title: "Regulatory Pathway and Gap Assessment", detail: "Identify classification rules, missing studies, and technical risks.", icon: Activity },
  { num: "03", title: "Global Roadmap", detail: "Set clear market priorities, deliverables, ownership, and timelines.", icon: Globe2 },
  { num: "04", title: "Documentation and Scientific Evaluation", detail: "Compile technical files, toxicology assessments, and lab test plans.", icon: BookOpen },
  { num: "05", title: "Submission and Regulatory Communication", detail: "Lodge compliant portal applications across target health authorities.", icon: Layers },
  { num: "06", title: "Query Management and Approval Support", detail: "Draft evidence-backed replies to authority deficiency letters.", icon: CheckCircle2 },
  { num: "07", title: "Post-Approval and Lifecycle Compliance", detail: "Manage renewals, design changes, vigilance, and licence retention.", icon: ShieldCheck },
];

const verifiedCaseStudies = [
  {
    title: "Converting a Legacy Technical File to EU MDR Without Rebuilding Everything from Zero",
    summary:
      "Multi-market gap assessment and technical file remediation aligning existing legacy evidence with EU MDR Annex II/III requirements.",
    to: "/case-studies/converting-a-legacy-technical-file-to-mdr-without-rebuilding-everything-from-zero",
  },
  {
    title: "Using Predicate and Material Equivalence to Avoid Repeating Biocompatibility Testing Without Regulatory Need",
    summary:
      "Scientific justification and toxicological evaluation demonstrating equivalence without unnecessary duplicate biological testing.",
    to: "/case-studies/using-predicate-and-material-equivalence-to-avoid-repeating-biocompatibility-testing-without-regulatory-need",
  },
  {
    title: "Medical Device Testing Strategy: Test Smarter, Cover More",
    summary:
      "Coordinated international standards selection and multi-market testing reuse to reduce avoidable test duplication.",
    to: "/case-studies/medical-device-testing-strategy-test-smarter-cover-more",
  },
  {
    title: "Australia TGA ARTG Inclusion Case Study",
    summary:
      "Structured classification, conformity evidence alignment and Sponsor coordination for Australian ARTG registration.",
    to: "/case-studies/australia-tga-artg-inclusion-case-study",
  },
  {
    title: "AI and Algorithm Intended-Use Boundary and Labelling Alignment",
    summary:
      "Addressing regulatory scope, algorithm claim alignment and clinical evidence expectations for intelligent medical software.",
    to: "/case-studies/the-algorithm-can-do-more-should-the-label",
  },
  {
    title: "Avoiding Duplicate Simulated-Use Work by Leveraging an Already-Marketed Safety Feature",
    summary:
      "Structured human factors and design verification argument using existing marketed clinical and usability data.",
    to: "/case-studies/avoiding-duplicate-simulated-use-work-by-leveraging-an-already-marketed-safety-feature",
  },
];

const knowledgeCentreGuides = [
  "Global Market Access Guide",
  "CDSCO Import Licence Checklist",
  "FDA 510(k) Readiness Checklist",
  "EU MDR Technical Documentation Checklist",
  "IVDR Performance Evaluation Checklist",
  "Biocompatibility Testing Guide",
  "SaMD Readiness Checklist",
  "Global Registration Comparison Guide",
  "Regulatory Change Assessment Guide",
];

const faqs = [
  {
    q: "What is global medical device regulatory consulting?",
    a: "It involves country-specific classification, strategy, documentation, testing, submissions and lifecycle compliance.",
  },
  {
    q: "Can one approval be used in multiple countries?",
    a: "FDA clearance or CE marking may support applications, but each market has its own requirements.",
  },
  {
    q: "Which country should I register in first?",
    a: "Prioritisation depends on commercial objectives, classification, existing approvals, evidence and available pathways.",
  },
  {
    q: "Can multiple registrations be managed simultaneously?",
    a: "Yes, subject to applicable requirements and available arrangements, using a common documentation foundation where appropriate.",
  },
  {
    q: "What documents are required?",
    a: "Typically product descriptions, intended purpose, manufacturing information, risk management, testing, clinical evidence, labelling and QMS documentation.",
  },
  {
    q: "Can you support devices without predicates?",
    a: "We assess novel device pathways, De Novo and other applicable routes based on technology and evidence.",
  },
  {
    q: "Is biocompatibility testing mandatory for every device?",
    a: "Requirements depend on patient contact, materials, intended use and existing evidence.",
  },
  {
    q: "Can existing test reports be reused?",
    a: "Yes, when relevant to the product, standards and jurisdiction; additional testing may be required.",
  },
  {
    q: "Do you provide testing?",
    a: "We provide testing strategy, external laboratory coordination and regulatory report review.",
  },
  {
    q: "Do you support SaMD and AI?",
    a: "Yes, including classification, software documentation, cybersecurity and clinical validation strategy.",
  },
  {
    q: "Do you support aesthetic medical devices?",
    a: "Yes, including dermal fillers, implants, lasers, IPL, RF, HIFU and microneedling.",
  },
  {
    q: "Can you resolve existing submission deficiencies?",
    a: "We provide gap assessment, scientific justification and query response support.",
  },
  {
    q: "Do you provide local representatives?",
    a: "We assess and coordinate eligible arrangements depending on the jurisdiction.",
  },
  {
    q: "How much does registration cost?",
    a: "Costs depend on classification, market, pathway, testing, authority fees and representation.",
  },
  {
    q: "How long does registration take?",
    a: "Timelines depend on jurisdiction, evidence readiness, queries and authority review.",
  },
  {
    q: "Can you guarantee approval?",
    a: "No. Decisions remain with the relevant regulatory authorities.",
  },
];

const MARKET_CHECK_OPTIONS = [
  "India (CDSCO)",
  "United States (US FDA)",
  "European Union (MDR / IVDR)",
  "United Kingdom (MHRA)",
  "Canada (Health Canada)",
  "Australia (TGA)",
  "Saudi Arabia (SFDA)",
  "UAE",
  "Brazil (ANVISA)",
  "New Zealand (Medsafe)",
  "Other APAC / LATAM / MENA",
] as const;

const EXISTING_APPROVAL_OPTIONS = [
  "US FDA 510(k) / De Novo / PMA",
  "EU CE (MDR / IVDR / MDD / IVDD)",
  "India CDSCO",
  "UKCA / MHRA",
  "Health Canada / TGA",
  "None / Pre-Market",
] as const;

const GLOBAL_PRODUCT_CATEGORIES = [
  "Medical device",
  "IVD",
  "SaMD",
  "AI",
  "Aesthetic",
  "Novel",
  "Other",
] as const;

const DEVELOPMENT_STAGES = [
  "Concept / R&D",
  "Design Freeze / Pre-Testing",
  "Submission Ready",
  "Pending Application / Deficiency",
  "Approved in Other Markets",
] as const;

const SERVICE_REQUIRED_OPTIONS = [
  "Global regulatory strategy and market entry",
  "Multi-country product registration",
  "Country-specific submission (CDSCO / FDA / EU MDR / UK / TGA / etc.)",
  "Technical documentation / CER / PER / BEP-BER",
  "Testing strategy & standards coordination",
  "QMS (ISO 13485 / FDA QMSR / MDSAP)",
  "Local regulatory representation",
  "Submission remediation / deficiency response",
  "SaMD / AI / Aesthetic medical device consulting",
] as const;

const GLOBAL_TIMELINES = [
  "Immediate (Within 30 days)",
  "1 - 3 Months",
  "3 - 6 Months",
  "6+ Months",
] as const;

function GlobalRegulatoryAffairsPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeMarketIdx, setActiveMarketIdx] = useState<number>(0);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(["United States (US FDA)"]);
  const [selectedApprovals, setSelectedApprovals] = useState<string[]>([]);
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [resourceModalTitle, setResourceModalTitle] = useState<string | null>(null);
  const [resourceSubmitting, setResourceSubmitting] = useState(false);
  const [resourceSuccess, setResourceSuccess] = useState<string | null>(null);

  const heroBgRef = useRef<HTMLImageElement | null>(null);

  function toggleMulti(list: string[], value: string, setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function handleGlobalAssessmentSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const formData = new FormData(e.currentTarget);
      formData.set("target_market", selectedMarkets.join(", ") || "Not specified");
      formData.set("existing_approvals", selectedApprovals.join(", ") || "None / Not specified");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success !== false) {
        trackEvent("form_submit", {
          form_name: "global_regulatory_assessment",
          service: String(formData.get("service") || ""),
          target_market: String(formData.get("target_market") || ""),
        });
        syncWhatsAppLeadFromFormData(formData, { source: "global_regulatory_assessment" });
        navigate({ to: "/thank-you" });
      } else {
        setErrorMessage(
          data?.message ||
            "There was a problem submitting your assessment request. Please try again or email contact@nkbregovanta.com.",
        );
      }
    } catch {
      setErrorMessage(
        "We could not send your request. Please check your connection and try again, or email contact@nkbregovanta.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResourceRequestSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResourceSubmitting(true);
    setResourceSuccess(null);

    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success !== false) {
        trackEvent("form_submit", {
          form_name: "global_knowledge_resource_request",
          service: resourceModalTitle || "Resource Checklist",
          target_market: String(formData.get("target_market") || ""),
        });
        syncWhatsAppLeadFromFormData(formData, { source: "global_knowledge_centre" });
        setResourceSuccess(
          "Your request has been received. Our regulatory team will share this guide directly with your business email once cleared for distribution.",
        );
      } else {
        setResourceSuccess(
          "Unable to send right now. Please email contact@nkbregovanta.com with your requested checklist.",
        );
      }
    } catch {
      setResourceSuccess(
        "Connection error. Please email contact@nkbregovanta.com with your requested checklist.",
      );
    } finally {
      setResourceSubmitting(false);
    }
  }

  return (
    <div className="bg-white text-[#10203a]">
      <ScrollProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NKB Regovanta Solutions Pvt. Ltd.",
              url: "https://www.nkbregovanta.com",
              logo: "https://www.nkbregovanta.com/og-image.png",
              email: "contact@nkbregovanta.com",
              telephone: "+91-9180351425",
            },
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Global Medical Device & IVD Regulatory Affairs Consulting",
              provider: {
                "@type": "Organization",
                name: "NKB Regovanta Solutions Pvt. Ltd.",
                url: "https://www.nkbregovanta.com",
              },
              serviceType:
                "Global medical device and IVD regulatory affairs consulting across CDSCO, US FDA, EU MDR/IVDR, UK MHRA, Health Canada, TGA, SFDA, UAE, ANVISA and Medsafe",
              description:
                "Global medical device and IVD registration consulting for US FDA, EU MDR, CDSCO, MHRA, TGA and SFDA. Regulatory strategy, testing and submission support.",
              areaServed: [
                "India",
                "United States",
                "European Union",
                "United Kingdom",
                "Canada",
                "Australia",
                "Saudi Arabia",
                "United Arab Emirates",
                "Brazil",
                "New Zealand",
              ],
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
                  name: "Global Medical Device & IVD Regulatory Affairs Consulting",
                  item: "https://www.nkbregovanta.com/services/global-medical-device-ivd-regulatory-affairs-consulting",
                },
              ],
            },
          ]),
        }}
      />

      {/* 1. Reference-Aligned Hero Banner (Compact Above-the-Fold Proportion + Vertical Gold Line) */}
      <section className="relative overflow-hidden border-b border-[#dde5f1] bg-[#f8fafd] lg:min-h-[400px] flex items-center">
        {/* Right-half vivid medical monitor & IVD visual anchored flush right, shifted closer left beside the text */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] xl:w-[49%] lg:block overflow-hidden">
          <img
            ref={heroBgRef}
            src={imgHeroMedical}
            alt="Global Medical Device and IVD Regulatory Affairs Consulting clinical monitor and laboratory testing"
            width={1200}
            height={970}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[center_28%] will-change-transform"
            style={{
              transform: "scale(1.03)",
              maskImage: "linear-gradient(to right, transparent 0%, black 18%, black 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 18%, black 100%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-7 lg:px-8 lg:py-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-3 lg:pr-10">
              <div className="space-y-1">
                <h1
                  data-lock-h1="true"
                  className="font-display text-2xl font-extrabold leading-[1.1] tracking-tight text-[#0e2448] sm:text-3xl lg:text-[35px] xl:text-[39px]"
                >
                  Global Medical Device &amp; IVD
                  <br className="hidden sm:inline" /> Regulatory Affairs Consulting
                </h1>
                <p className="text-xs sm:text-sm lg:text-[15px] font-extrabold text-[#b48c46]">
                  Your Innovation. Our Regulatory Expertise. Global Market Access.
                </p>
              </div>

              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0e2448]/75">
                One Regulatory Partner. Multiple Markets. Comprehensive Solutions.
              </p>

              <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#253a56] font-medium max-w-[590px]">
                NKB Regovanta Solutions Pvt. Ltd. provides comprehensive global medical device and in-vitro diagnostic regulatory consulting services to manufacturers, importers, exporters, healthcare innovators and multinational organisations seeking access to international healthcare markets.
              </p>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-1">
                <a
                  href="#global-assessment"
                  data-track="cta"
                  className="group inline-flex whitespace-nowrap items-center gap-2 rounded-md bg-[#0e2448] px-4 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-sm transition-all duration-500 ease-out hover:bg-[#0a192f] hover:shadow-md"
                >
                  <span>Discuss Your Global Regulatory Requirements</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d4b06a] transition-transform duration-500 group-hover:translate-x-1" />
                </a>
                <Link
                  to="/contact"
                  data-track="cta"
                  className="group inline-flex whitespace-nowrap items-center gap-2 rounded-md border border-[#0e2448]/35 bg-white px-4 py-2.5 text-xs sm:text-[13px] font-bold text-[#0e2448] transition-all duration-500 ease-out hover:border-[#c29b57] hover:bg-white hover:shadow-sm"
                >
                  <span>Request a Customised Proposal</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#b48c46] transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Mobile/Tablet Hero Preview Image */}
            <div className="lg:hidden">
              <img
                src={imgHeroMedical}
                alt="Global Medical Device and IVD Regulatory Affairs Consulting clinical monitor and laboratory testing"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full rounded-xl border border-[#dce4f0] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Global Expertise at a Glance (Highlighted Navy-Cobalt-Gold Strip) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30 py-6 sm:py-8">
        <div className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[#3b82f6]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#c29b57]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5">
            {statsStrip.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Reveal
                  key={stat.label}
                  delay={idx * 65}
                  className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] px-3 py-4.5 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
                >
                  <Icon className="mb-2 h-5 w-5 text-[#d4b06a] transition-transform duration-300 hover:scale-110" strokeWidth={1.75} />
                  <div className="font-display text-2xl sm:text-[26px] font-black tracking-tight text-white leading-tight">
                    {stat.countTarget ? (
                      <CountUpStat target={stat.countTarget} suffix={stat.countSuffix} />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="mt-1.5 text-[11.5px] font-semibold leading-snug text-blue-100/85">{stat.label}</div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Context Band below Stats Strip */}
      <section className="bg-white border-b border-[#e2e8f2] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs sm:text-[13.5px] leading-relaxed text-[#475b75]">
            <p>
              Navigating international medical device regulations requires a comprehensive understanding of country-specific regulatory frameworks, product classification, technical documentation, clinical evidence, product safety, quality management systems and post-market obligations.
            </p>
            <p>
              Backed by over 20 years of senior regulatory expertise, including professionals with prior working experience at CDSCO, we integrate regulatory intelligence, scientific evaluation, toxicological expertise, technical documentation and structured regulatory project management from initial product classification through international submissions and lifecycle compliance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Explore Your Target Regulatory Market (Reference 5x2 Compact Cards + Full Crawlable Details Explorer) */}
      <section id="target-markets" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Explore Your Target Regulatory Market
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#4f617a]">
                Every healthcare market presents unique regulatory requirements and commercial opportunities. Explore our country-specific medical device and IVD regulatory consulting services to understand registration pathways, technical documentation, testing obligations, local representation and post-market compliance.
              </p>
            </div>
          </Reveal>

          {/* Compact 5x2 Symmetrical Grid Matching Reference Mockup */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {targetMarkets.map((m, idx) => (
              <Reveal key={m.country} delay={(idx % 5) * 55} className="h-full">
                <Link
                  to={m.to}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e2448]/45 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#c29b57]"
                >
                  <div>
                    <div className="h-0.5 w-0 bg-gradient-to-r from-[#0e2448] to-[#c29b57] mb-3 transition-all duration-300 group-hover:w-full" />
                    <div className="flex items-start gap-3 mb-2.5">
                      <img
                        src={`/flags/w40/${m.code}.png`}
                        srcSet={`/flags/w80/${m.code}.png 2x`}
                        width={36}
                        height={24}
                        alt={`${m.country} flag`}
                        loading="lazy"
                        decoding="async"
                        className="mt-0.5 rounded-[2px] border border-black/10 shadow-2xs shrink-0"
                      />
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0e2448] leading-tight">
                          {m.country}
                        </h3>
                        <p className="text-xs font-bold text-[#b48c46]">{m.authority}</p>
                      </div>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[#4f617a]">{m.summary}</p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#ebf0f7]">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0e2448] group-hover:text-[#b48c46] transition-colors">
                      <span>Explore Services</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Interactive + Crawlable Detailed Country Scope Explorer & Additional Markets */}
          <Reveal delay={90}>
            <div className="rounded-2xl border border-[#dce4f0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebf0f7] pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b48c46]">
                    Jurisdiction Scope &amp; Deliverables
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#0e2448]">
                    Select a Market to View Detailed Scope or Explore Additional Countries
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {targetMarkets.map((m, idx) => (
                    <button
                      key={m.country}
                      type="button"
                      onClick={() => setActiveMarketIdx(idx)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-bold transition-colors ${
                        activeMarketIdx === idx
                          ? "border-[#0e2448] bg-[#0e2448] text-white"
                          : "border-[#dce4f0] bg-[#f8fafd] text-[#2f435d] hover:border-[#0e2448]"
                      }`}
                    >
                      {m.country}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                <div className="lg:col-span-8">
                  {targetMarkets.map((market, idx) => (
                    <div
                      key={market.country}
                      className={activeMarketIdx === idx ? "block space-y-3" : "hidden"}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`/flags/w40/${market.code}.png`}
                          width={30}
                          height={20}
                          alt={`${market.country} flag`}
                          className="rounded-[2px] border border-black/10"
                        />
                        <h4 className="font-display text-lg font-extrabold text-[#0e2448]">
                          {market.country} - {market.authority}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#4f617a]">{market.fullDesc}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#253a56]">
                        {market.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c29b57]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <Link
                          to={market.to}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:text-[#b48c46]"
                        >
                          <span>{market.cta}</span>
                          <ArrowRight className="h-4 w-4 text-[#c29b57]" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Additional international markets card */}
                <div className="lg:col-span-4 rounded-xl bg-gradient-to-br from-[#0e2448] to-[#0a192f] p-5 text-white space-y-3">
                  <h4 className="font-display text-base font-extrabold text-white">
                    Additional International Markets
                  </h4>
                  <p className="text-xs leading-relaxed text-white/85">
                    We assess regulatory feasibility for South Korea, Japan, Singapore, Malaysia, Thailand, Indonesia, Vietnam, Mexico, South Africa, Egypt and other markets. Registration execution and local representation depend on product requirements and available partnerships.
                  </p>
                  <a
                    href="#global-assessment"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#0e2448] hover:bg-[#f6f8fc]"
                  >
                    <span>Request a Multi-Country Regulatory Assessment</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#b48c46]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Comprehensive Regulatory Services + Reference One Product. Multiple Markets. Bar */}
      <section id="comprehensive-services" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1.5 max-w-3xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                End-to-End Global Medical Device &amp; IVD Services
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">
                Beyond registration. Complete regulatory lifecycle support.
              </p>
            </div>
            <a
              href="#global-assessment"
              data-track="cta"
              className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
            >
              <span>Request a Global Regulatory Strategy</span>
              <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>

          {/* 6 Visual Service Tiles matching Reference Mockup */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {comprehensiveTiles.map((tile, idx) => {
              const TileIcon = tile.icon;
              const inner = (
                <>
                  <div className="h-24 w-full overflow-hidden">
                    <img
                      src={tile.image}
                      alt={tile.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fdf7ec] text-[#b48c46] border border-[#c29b57]/40">
                        <TileIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-xs font-bold text-[#0e2448] leading-snug">{tile.title}</span>
                    </div>
                    <div className="flex justify-end">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#dce4f0] bg-white text-[#0e2448] transition-colors group-hover:border-[#0e2448] group-hover:bg-[#0e2448] group-hover:text-white">
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </>
              );
              return (
                <Reveal key={tile.title} delay={idx * 55} className="h-full">
                  {tile.to ? (
                    <Link
                      to={tile.to}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dce4f0] bg-[#f8fafd] transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-md"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={tile.href}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dce4f0] bg-[#f8fafd] transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-md"
                    >
                      {inner}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {globalLifecyclePillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 65} className="h-full">
                <div className="h-full rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/75 hover:bg-white hover:shadow-md">
                  <h3 className="text-sm font-bold text-[#0e2448] leading-snug">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4f617a]">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* One Product. Multiple Markets. Callout Bar directly below (matching Reference position) */}
          <Reveal>
            <div className="rounded-2xl bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] p-6 text-white shadow-md space-y-4">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                    One Product. Multiple Markets.
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d4b06a]">
                    One coordinated global regulatory strategy.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/85">
                    We evaluate opportunities to leverage common technical documentation, existing approvals, internationally recognised testing standards and scientific evidence, while addressing market-specific classification, testing, labelling and post-market requirements. This can reduce avoidable duplication and improve documentation consistency.
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <a
                    href="#global-assessment"
                    data-track="cta"
                    className="group inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-bold text-[#0e2448] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f6f8fc]"
                  >
                    <span>Get Your Customised Global Regulatory Roadmap</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#b48c46] transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white/95">
                {oneProductFlow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md bg-white/10 px-3 py-1">{step}</span>
                    {idx < oneProductFlow.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#d4b06a]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Scientific, Toxicological and Product Safety Expertise */}
      <section id="scientific-safety" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgScience}
                  alt="Scientific, toxicological and ISO 10993 biological evaluation expertise"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Product Safety, Toxicology &amp; Material Risk Evaluation
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">Regulatory decisions backed by science.</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                Scientific evidence is fundamental to establishing product safety and addressing regulatory deficiencies. We evaluate existing evidence based on product characteristics, patient contact and applicable requirements.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2f435d]">
                {scientificItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 rounded-lg border border-[#e0e6f0] bg-white p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c29b57]" />
                    <div>
                      <span className="block font-bold text-[#0e2448]">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4f617a]">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="#global-assessment"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Speak to a Scientific and Toxicological Expert</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Medical Device Testing and International Standards */}
      <section id="testing-standards" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Pre-Market Laboratory Testing Coordination
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">
                Choosing the right lab tests early avoids costly delays and repeat studies during global submissions.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                We identify applicable standards, review protocols, coordinate suitable external laboratories and assess reports for regulatory readiness.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2f435d]">
                {testingItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 rounded-lg border border-[#e0e6f0] bg-[#f8fafd] p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c29b57]" />
                    <div>
                      <span className="block font-bold text-[#0e2448]">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4f617a]">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="#global-assessment"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Request a Medical Device Testing Gap Assessment</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgTesting}
                  alt="Medical device testing and international standards coordination"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Specialised Expertise for Emerging Healthcare Technologies */}
      <section id="emerging-tech" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgDigital}
                  alt="Specialised expertise for SaMD, AI/ML and digital health"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Approvals for Software (SaMD), AI &amp; Connected Medical Devices
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">
                Empowering the next generation of healthcare innovation.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                We support technology companies, research institutions and manufacturers in integrating regulatory requirements into product development.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {emergingTechPillars.map((p) => (
                  <div key={p.title} className="rounded-xl border border-[#dce4f0] bg-white p-4">
                    <h3 className="text-sm font-bold text-[#0e2448]">{p.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4f617a]">{p.text}</p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/services/eu/eu-mdr-software-and-samd-regulatory-consulting"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Discuss Your Innovative Healthcare Technology</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Cosmetic and Aesthetic Medical Devices */}
      <section id="aesthetic-devices" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Regulatory Approvals for Aesthetic &amp; Cosmetic Medical Devices
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">
                Specialised regulatory expertise at the intersection of beauty and medical technology.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                Classification depends on intended purpose, mechanism of action, invasiveness, claims and jurisdiction.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2f435d]">
                {aestheticItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 rounded-lg border border-[#e0e6f0] bg-[#f8fafd] p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c29b57]" />
                    <div>
                      <span className="block font-bold text-[#0e2448]">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4f617a]">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="#global-assessment"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Speak to an Aesthetic Medical Device Regulatory Expert</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgAesthetic}
                  alt="Cosmetic and aesthetic medical device regulatory services"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Dedicated IVD Regulatory Services */}
      <section id="ivd-services" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgIvd}
                  alt="Dedicated in-vitro diagnostic regulatory services"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                In-Vitro Diagnostic (IVD) Kit &amp; Analyser Approvals
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">
                Specialised regulatory solutions for diagnostic innovation.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                We support diagnostic reagents, test kits, clinical chemistry, immunoassays, molecular diagnostics, point-of-care tests, instruments and companion diagnostics.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2f435d]">
                {ivdItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 rounded-lg border border-[#e0e6f0] bg-white p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c29b57]" />
                    <div>
                      <span className="block font-bold text-[#0e2448]">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4f617a]">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/industries/ivd-regulatory-market-access-support"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Speak to an IVD Regulatory Specialist</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Quality Management Systems and Global Compliance */}
      <section id="qms-global" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Quality Management Systems (ISO 13485, FDA QMSR &amp; MDSAP)
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">Build quality into your organisation.</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                We assist manufacturers in establishing practical systems aligned with applicable regulatory requirements.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2f435d]">
                {qmsItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 rounded-lg border border-[#e0e6f0] bg-[#f8fafd] p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c29b57]" />
                    <div>
                      <span className="block font-bold text-[#0e2448]">{item.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#4f617a]">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/services/iso-13485-implementation-certification-consulting"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Request a Global QMS Gap Assessment</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgIso}
                  alt="ISO 13485, FDA QMSR and MDSAP quality management system readiness"
                  className="h-64 sm:h-72 w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. International Local Regulatory Representation */}
      <section id="local-representation" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-7 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                In-Country Legal Representation (Authorised Agent &amp; RP)
              </h2>
              <p className="text-sm font-semibold text-[#b48c46]">Your regulatory connection across global markets.</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                We assess applicable local representation requirements and coordinate eligible arrangements, subject to jurisdiction and available partnerships.
              </p>
              <div className="pt-2">
                <Link
                  to="/services/india/authorized-agent-in-india"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Discuss Your Local Representation Requirements</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm overflow-hidden">
                <ParallaxMedia
                  src={imgAllied}
                  alt="International local regulatory representation network"
                  className="h-52 sm:h-60 w-full"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {representationRegions.map((r, idx) => (
              <Reveal key={r.market} delay={(idx % 4) * 60}>
                <Link
                  to={r.to}
                  className="group flex flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-md"
                >
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0e2448]">{r.market}</h3>
                    <p className="mt-1 text-xs font-medium text-[#4f617a]">{r.role}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0e2448]">
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Global Regulatory Engagement Process (01 - 07 Reference Horizontal Strip) */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Step-by-Step Global Approval Process
              </h2>
              <p className="mt-1 text-sm text-[#4f617a]">
                A structured approach to international market access.
              </p>
            </div>
            <a
              href="#global-assessment"
              data-track="cta"
              className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
            >
              <span>Start Your Global Regulatory Journey</span>
              <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-7">
            {engagementProcess.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.num} delay={idx * 60} className="h-full">
                  <div className="group relative h-full rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c29b57] hover:bg-white hover:shadow-md">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0e2448]/5 text-[#b48c46] border border-[#dce4f0]">
                        <StepIcon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#b48c46] transition-transform duration-300 group-hover:scale-110">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="text-xs sm:text-[13px] font-bold text-[#0e2448] leading-snug">
                      {step.title}
                    </h3>
                    {step.detail && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#4f617a]">{step.detail}</p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Regulatory Case Studies (Verified Live Examples Only) */}
      <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Regulatory Case Studies
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#b48c46]">
                Regulatory challenges. Scientific solutions. Practical outcomes.
              </p>
            </div>
            <Link
              to="/case-studies"
              className="group inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e2448] hover:text-[#b48c46]"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="h-4 w-4 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {verifiedCaseStudies.map((cs, idx) => (
              <Reveal key={cs.to} delay={(idx % 3) * 70} className="h-full">
                <Link
                  to={cs.to}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#e0e6f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57] hover:shadow-md"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0e2448] leading-snug group-hover:text-[#163a70]">
                      {cs.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4f617a]">{cs.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0e2448] pt-3 border-t border-[#e5ebf3]">
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Frequently Asked Questions */}
      <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={faq.q} delay={(idx % 6) * 35}>
                  <div className="rounded-xl border border-[#dce4f0] bg-[#f8fafd] overflow-hidden transition-shadow duration-200 hover:shadow-xs">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-xs sm:text-sm font-bold text-[#0e2448] hover:bg-white transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#b48c46] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#ebf0f7] bg-white px-5 py-3 text-xs sm:text-sm leading-relaxed text-[#4f617a] animate-in fade-in slide-in-from-top-1 duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15 & 16. Reference-Aligned Two-Column Band: Why Partner With NKB Regovanta? (Left) + Global Regulatory Assessment Form (Right) */}
      <section id="global-assessment" className="py-10 lg:py-14 bg-[#f7f9fc] border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Why Partner With NKB Regovanta? (2-Column Gold Icon Grid matching Reference Mockup) */}
            <div className="lg:col-span-6 space-y-6 pt-1">
              <Reveal>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                  Why Partner with NKB Regovanta?
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#b48c46]">
                  Beyond regulatory submissions. A strategic regulatory partnership.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyPartnerPoints.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} delay={idx * 45} className="h-full">
                      <div className="group flex h-full items-start gap-3 rounded-xl border border-[#dce4f0] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c29b57] hover:shadow-sm">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fdf7ec] text-[#b48c46] border border-[#c29b57]/30 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                        </div>
                        <h3 className="text-xs sm:text-[13px] font-bold text-[#0e2448] leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <div className="pt-1">
                <a
                  href="#comprehensive-services"
                  data-track="cta"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Discuss Your Regulatory Requirements</span>
                  <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Right: Get Your Preliminary Global Regulatory Assessment Form */}
            <Reveal direction="right" delay={80} className="lg:col-span-6">
              <div className="rounded-2xl border border-[#dce4f0] bg-white p-5 sm:p-7 shadow-lg">
                <div className="mb-4 border-b border-[#ebf0f7] pb-3">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448]">
                    Get Your Preliminary Global Regulatory Assessment
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4f617a]">
                    Ready to take your medical device global? Tell us about your product, existing approvals and target markets.
                  </p>
                </div>

                <form onSubmit={handleGlobalAssessmentSubmit} className="space-y-3.5">
                  <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                  <input type="hidden" name="from_name" value="NKB Regovanta Global Regulatory Roadmap" />
                  <input
                    type="hidden"
                    name="subject"
                    value="New Global Medical Device & IVD Assessment Request"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="glb-name" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="glb-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Full Name"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="glb-company" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Company <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="glb-company"
                        name="company"
                        type="text"
                        required
                        placeholder="Company Name"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="glb-email" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Business email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="glb-email"
                        name="email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="glb-phone" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Mobile / WhatsApp (optional)
                      </label>
                      <div className="flex gap-1.5">
                        <CountryCodeSelect name="countryCode" />
                        <input
                          id="glb-phone"
                          name="phone"
                          type="tel"
                          placeholder="Phone or WhatsApp"
                          className="w-full min-w-0 rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="glb-designation" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Designation
                      </label>
                      <input
                        id="glb-designation"
                        name="designation"
                        type="text"
                        placeholder="QA / RA Lead, Director"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="glb-mfg-country" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Country of manufacture
                      </label>
                      <input
                        id="glb-mfg-country"
                        name="country_of_manufacture"
                        type="text"
                        placeholder="e.g., India, USA, Germany"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="glb-product" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Product name
                      </label>
                      <input
                        id="glb-product"
                        name="product_name"
                        type="text"
                        placeholder="Device / IVD / Software"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      />
                    </div>
                    <div>
                      <label htmlFor="glb-category" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Product category
                      </label>
                      <select
                        id="glb-category"
                        name="product_type"
                        defaultValue="Medical device"
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                      >
                        {GLOBAL_PRODUCT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#1e3557] mb-1">
                      Target markets (multi-select)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {MARKET_CHECK_OPTIONS.map((opt) => {
                        const active = selectedMarkets.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleMulti(selectedMarkets, opt, setSelectedMarkets)}
                            className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                              active
                                ? "border-[#0e2448] bg-[#0e2448] text-white"
                                : "border-[#cfd8e6] bg-[#f8fafd] text-[#2f435d] hover:border-[#0e2448]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#1e3557] mb-1">
                      Existing approvals (multi-select)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {EXISTING_APPROVAL_OPTIONS.map((opt) => {
                        const active = selectedApprovals.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleMulti(selectedApprovals, opt, setSelectedApprovals)}
                            className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                              active
                                ? "border-[#b48c46] bg-[#c29b57] text-[#0a192f]"
                                : "border-[#cfd8e6] bg-[#f8fafd] text-[#2f435d] hover:border-[#c29b57]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label htmlFor="glb-stage" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Development stage
                      </label>
                      <select
                        id="glb-stage"
                        name="development_stage"
                        defaultValue=""
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-2.5 py-2 text-xs text-[#0e2448] outline-none focus:border-[#0e2448]"
                      >
                        <option value="">Select Stage</option>
                        {DEVELOPMENT_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="glb-service" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Service required
                      </label>
                      <select
                        id="glb-service"
                        name="service"
                        defaultValue={SERVICE_REQUIRED_OPTIONS[0]}
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-2.5 py-2 text-xs text-[#0e2448] outline-none focus:border-[#0e2448]"
                      >
                        {SERVICE_REQUIRED_OPTIONS.map((sv) => (
                          <option key={sv} value={sv}>
                            {sv}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="glb-timeline" className="block text-xs font-bold text-[#1e3557] mb-1">
                        Expected timeline
                      </label>
                      <select
                        id="glb-timeline"
                        name="timeline"
                        defaultValue=""
                        className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-2.5 py-2 text-xs text-[#0e2448] outline-none focus:border-[#0e2448]"
                      >
                        <option value="">Select Timeline</option>
                        {GLOBAL_TIMELINES.map((tl) => (
                          <option key={tl} value={tl}>
                            {tl}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="glb-message" className="block text-xs font-bold text-[#1e3557] mb-1">
                      Describe requirements <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="glb-message"
                      name="message"
                      required
                      rows={2}
                      placeholder="Share intended use, target markets, current regulatory status or testing needs..."
                      className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-xs sm:text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="glb-brochure"
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#b6c3d8] bg-[#f8fafd] px-4 py-2 text-xs font-semibold text-[#3e516b] hover:bg-white transition-colors"
                    >
                      <Upload className="h-4 w-4 text-[#b48c46]" />
                      <span>
                        {selectedFileName
                          ? `Selected: ${selectedFileName}`
                          : "Optional brochure upload (PDF, DOC, DOCX)"}
                      </span>
                      <input
                        id="glb-brochure"
                        name="brochure_file_name"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || "")}
                      />
                    </label>
                  </div>

                  <FormConsent id="glb-consent" />

                  {errorMessage && (
                    <div className="flex items-start gap-2 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 border border-red-200">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-md bg-[#0e2448] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#0a192f] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Get My Global Regulatory Roadmap</span>
                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#5c6f88]">
                    <Lock className="h-3.5 w-3.5 text-[#b48c46]" />
                    <span>Your product details are handled confidentially.</span>
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 17. Final Conversion Banner with Seamless Advisory Portrait */}
      <section className="bg-white py-10 lg:py-12 border-b border-[#e2e8f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#dce4f0]">
                <ParallaxMedia
                  src={imgWhyPartner}
                  alt="Partner with NKB Regovanta regulatory advisory team"
                  className="h-56 sm:h-64 w-full"
                  speed={16}
                />
              </div>
            </Reveal>
            <Reveal direction="right" delay={80} className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                Your Innovation Deserves the Right Regulatory Partner.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#4f617a]">
                From your first regulatory assessment to international market expansion, NKB Regovanta brings together regulatory expertise, scientific understanding and technical capabilities throughout the medical device lifecycle.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  data-track="cta"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                >
                  <span>Request a Proposal</span>
                </Link>
                <Link
                  to="/contact"
                  data-track="cta"
                  className="inline-flex items-center gap-2 rounded-md border border-[#c29b57] bg-[#c29b57] px-5 py-2.5 text-sm font-bold text-[#0a192f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4b06a]"
                >
                  <span>Schedule a Consultation</span>
                </Link>
                <a
                  href="#global-assessment"
                  data-track="cta"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white px-5 py-2.5 text-sm font-bold text-[#0e2448] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0e2448]"
                >
                  <span>Speak to an Expert</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 18. Dark Navy Regulatory Knowledge Centre Footer Bar (Matching Reference Bottom Band) */}
      <section className="bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                Regulatory Knowledge Centre
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#d4b06a]">
                Stay informed. Stay regulatory ready.
              </p>
            </div>
            <Link
              to="/insights"
              className="group inline-flex shrink-0 items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4 text-[#d4b06a]" />
              <span>View All Resources</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {knowledgeCentreGuides.map((guide) => (
              <button
                key={guide}
                type="button"
                onClick={() => {
                  setResourceSuccess(null);
                  setResourceModalTitle(guide);
                }}
                className="group flex w-full items-center justify-between rounded-lg bg-white px-4 py-2.5 text-left text-[#0e2448] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6f8fc]"
              >
                <span className="flex items-center gap-2.5 text-xs font-bold">
                  <FileText className="h-4 w-4 shrink-0 text-[#b48c46]" />
                  <span>{guide}</span>
                </span>
                <span className="text-[11px] font-bold text-[#b48c46] group-hover:underline">
                  Request
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lead-Gated Knowledge Resource Modal */}
      {resourceModalTitle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#dce4f0] bg-white p-6 text-[#0e2448] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b48c46]">
                  Regulatory Knowledge Centre
                </p>
                <h3 id="resource-modal-title" className="text-lg font-extrabold text-[#0e2448] mt-1">
                  {resourceModalTitle}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setResourceModalTitle(null)}
                className="rounded-md p-1 text-[#546883] hover:bg-[#f6f8fc]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {resourceSuccess ? (
              <div className="space-y-4">
                <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-900">
                  {resourceSuccess}
                </p>
                <button
                  type="button"
                  onClick={() => setResourceModalTitle(null)}
                  className="w-full rounded-md bg-[#0e2448] py-2.5 text-sm font-bold text-white hover:bg-[#0a192f]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleResourceRequestSubmit} className="space-y-3">
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="hidden" name="from_name" value="NKB Regovanta Resource Request" />
                <input type="hidden" name="subject" value={`Resource Request: ${resourceModalTitle}`} />
                <input type="hidden" name="service" value={`Checklist Request: ${resourceModalTitle}`} />

                <div>
                  <label htmlFor="res-name" className="block text-xs font-bold text-[#1e3557] mb-1">
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-sm text-[#0e2448] outline-none focus:border-[#0e2448]"
                  />
                </div>
                <div>
                  <label htmlFor="res-company" className="block text-xs font-bold text-[#1e3557] mb-1">
                    Company <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="res-company"
                    name="company"
                    type="text"
                    required
                    placeholder="Company Name"
                    className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-sm text-[#0e2448] outline-none focus:border-[#0e2448]"
                  />
                </div>
                <div>
                  <label htmlFor="res-email" className="block text-xs font-bold text-[#1e3557] mb-1">
                    Business Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-sm text-[#0e2448] outline-none focus:border-[#0e2448]"
                  />
                </div>
                <div>
                  <label htmlFor="res-market" className="block text-xs font-bold text-[#1e3557] mb-1">
                    Target Market <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="res-market"
                    name="target_market"
                    type="text"
                    required
                    placeholder="e.g., US FDA, EU MDR, India CDSCO"
                    className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2 text-sm text-[#0e2448] outline-none focus:border-[#0e2448]"
                  />
                </div>

                <FormConsent id="res-consent" />

                <button
                  type="submit"
                  disabled={resourceSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0e2448] py-2.5 text-sm font-bold text-white hover:bg-[#0a192f] disabled:opacity-60"
                >
                  {resourceSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Request Resource</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
