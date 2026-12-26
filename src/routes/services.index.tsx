import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
    Activity,
    AlertCircle,
    ArrowRight,
    Award,
    BadgeCheck,
    Briefcase,
    CheckCircle2,
    ChevronDown,
    Cpu,
    FileCheck2,
    FlaskConical,
    Globe2,
    Handshake,
    Layers,
    Loader2,
    Lock,
    MapPin,
    Microscope,
    Monitor,
    Scale,
    ShieldCheck,
    Sparkles,
    TrendingUp,
    Upload,
    Users,
    Watch,
    Wifi,
} from "lucide-react";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { FormConsent } from "@/components/site/FormConsent";
import { trackEvent } from "@/lib/analytics";
import { PRODUCT_TYPE_OPTIONS, TARGET_MARKET_OPTIONS } from "@/lib/enquiryOptions";
import { syncWhatsAppLeadFromFormData } from "@/lib/whatsappLeadSync";

import imgHero from "@/assets/services/hero-banner.optimized.webp";
import imgCdsco from "@/assets/services/cdsco-india.optimized.webp";
import imgGlobal from "@/assets/services/international-global.optimized.webp";
import imgCosmetics from "@/assets/services/cosmetics.optimized.webp";
import imgAesthetic from "@/assets/services/aesthetic-devices.optimized.webp";
import imgFood from "@/assets/services/food-nutraceuticals.optimized.webp";
import imgScience from "@/assets/services/scientific-toxicology.optimized.webp";
import imgTesting from "@/assets/services/testing-lab.optimized.webp";
import imgIso from "@/assets/services/qms-iso.optimized.webp";
import imgDocs from "@/assets/services/technical-docs.optimized.webp";
import imgAllied from "@/assets/services/allied-india.optimized.webp";
import imgDigital from "@/assets/services/digital-samd.optimized.webp";
import imgAdvisory from "@/assets/services/strategic-advisory.optimized.webp";
import imgWhyPartner from "@/assets/services/why-partner.optimized.webp";
import imgIndustryPharma from "@/assets/industry-pharma.optimized.webp";
import imgMarkets from "@/assets/markets.optimized.webp";
import imgMfgEquipment from "@/assets/mfg-pharma-equipment.optimized.webp";
import imgMdsap from "@/assets/mdsap.optimized.webp";
import imgDocInspect from "@/assets/Document Inspection Icon Banner.optimized.webp";
import imgEuMdrDevice from "@/assets/eu-mdr-device.optimized.webp";
import imgIndiaWorld from "@/assets/India on World Map Accesing.optimized.webp";

export const Route = createFileRoute("/services/")({
    head: () => ({
        meta: [
            { title: "CDSCO & Global Regulatory Consultants | NKB Regovanta" },
            {
                name: "description",
                content:
                    "CDSCO, US FDA, EU MDR, cosmetics, FSSAI, AERB, PCPNDT, BIS, WPC and EPR consulting, technical documentation and testing support.",
            },
            { property: "og:title", content: "CDSCO & Global Regulatory Consultants | NKB Regovanta" },
            {
                property: "og:description",
                content:
                    "CDSCO, US FDA, EU MDR, cosmetics, FSSAI, AERB, PCPNDT, BIS, WPC and EPR consulting, technical documentation and testing support.",
            },
            { property: "og:url", content: "https://www.nkbregovanta.com/services" },
            { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: "CDSCO & Global Regulatory Consultants | NKB Regovanta" },
            {
                name: "twitter:description",
                content:
                    "CDSCO, US FDA, EU MDR, cosmetics, FSSAI, AERB, PCPNDT, BIS, WPC and EPR consulting, technical documentation and testing support.",
            },
            { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
        ],
        links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services" }],
    }),
    component: ServicesOverview,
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
    speed = 24,
}: {
    src: string;
    alt: string;
    className?: string;
    speed?: number;
}) {
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const imgRef = useRef<HTMLImageElement | null>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const img = imgRef.current;
        if (!wrap || !img) return;
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if (reduced) return;

        let raf = 0;
        const update = () => {
            raf = 0;
            const rect = wrap.getBoundingClientRect();
            const vh = window.innerHeight || 800;
            if (rect.bottom < -60 || rect.top > vh + 60) return;
            const centerFrac = (rect.top + rect.height / 2 - vh / 2) / vh;
            const shift = Math.max(-speed, Math.min(speed, centerFrac * -speed));
            img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.1)`;
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [speed]);

    return (
        <div ref={wrapRef} className={`overflow-hidden ${className}`}>
            <img
                ref={imgRef}
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover will-change-transform transition-transform duration-300 ease-out"
                style={{ transform: "scale(1.1)" }}
            />
        </div>
    );
}

function Reveal({
    children,
    className = "",
    delay = 0,
    direction = "up",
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
        if (rect.top < window.innerHeight * 0.92) {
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
            { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const hiddenClass =
        direction === "left"
            ? "reveal-hidden-left"
            : direction === "right"
                ? "reveal-hidden-right"
                : "reveal-hidden";
    const visibleClass =
        direction === "left"
            ? "reveal-visible-left"
            : direction === "right"
                ? "reveal-visible-right"
                : "reveal-visible";

    const animClass = phase === "hidden" ? hiddenClass : phase === "visible" ? visibleClass : "";

    return (
        <div
            ref={ref}
            style={phase === "visible" && delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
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

const heroPillars = [
    { label: "CDSCO Approvals", icon: ShieldCheck, href: "#cdsco-india" },
    { label: "Global Regulatory Support", icon: Globe2, href: "#international-approvals" },
    { label: "Scientific & Toxicological Expertise", icon: FlaskConical, href: "#scientific-toxicology" },
    { label: "Quality & Compliance", icon: BadgeCheck, href: "#qms" },
    { label: "Testing Coordination", icon: Microscope, href: "#testing" },
];

const verifiedStats = [
    { icon: Users, value: "Since 2018", label: "Regulatory & Quality Expertise" },
    { icon: Layers, value: "350+", countTarget: 350, countSuffix: "+", label: "Regulatory & Quality Projects" },
    { icon: Globe2, value: "15+", countTarget: 15, countSuffix: "+", label: "Countries Supported" },
    { icon: MapPin, value: "Global & Pan-India", label: "Regulatory Support & Liaison" },
    { icon: Handshake, value: "End-to-End", label: "From Strategy to Market Access" },
];

const emergingTechHighlights = [
    { label: "SaMD & Digital Health", icon: Monitor },
    { label: "AI / ML Medical Devices", icon: Cpu },
    { label: "Wearables & Remote Monitoring", icon: Watch },
    { label: "Connected Medical Devices", icon: Wifi },
    { label: "Novel & Innovative Devices", icon: FileCheck2 },
];

const cdscoSubServices = [
    {
        title: "Medical device import licence (MD-14 / MD-15)",
        text: "For overseas manufacturers entering India, we support classification, Indian authorised agent arrangements, Device Master File (DMF), Plant Master File (PMF), essential principles documentation, application preparation and responses to CDSCO deficiencies. We also assess whether exemptions or alternative registration requirements apply.",
        to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
    },
    {
        title: "Manufacturing and loan licences",
        text: "Establish or expand Indian manufacturing operations with support for MD-3/MD-5, MD-7/MD-9 and applicable loan licence pathways MD-4/MD-6 and MD-8/MD-10. We review facility documentation, product scope, quality systems and inspection readiness.",
        to: "/india-regulatory-services/medical-device-for-manufacturer",
    },
    {
        title: "Import and manufacturing test licences",
        text: "We support MD-16/MD-17 and MD-12/MD-13 applications for applicable testing, evaluation, demonstration and investigation activities, including quantity justification and supporting documentation.",
        to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
    },
    {
        title: "New medical devices and IVDs",
        text: "For products without an established predicate or requiring a new-device pathway, we evaluate regulatory options, clinical evidence and scientific justification. Support includes MD-26/MD-27 for new medical devices and MD-28/MD-29 for new IVDs, where applicable.",
        to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27",
    },
    {
        title: "Clinical investigation and performance evaluation",
        text: "We support MD-22/MD-23 clinical investigation and MD-24/MD-25 clinical performance evaluation applications, protocol documentation and assessment of available evidence and applicable requirements.",
        to: "/services/india/clinical-investigation-license-india-forms-md-22-md-23",
    },
    {
        title: "Indian authorised agent and post-approval compliance",
        text: "We support overseas manufacturers with authorised agent arrangements, licence retention, changes to products or manufacturing sites, labelling changes, and applicable post-market obligations. We also assist with MD-41/MD-42 wholesale registration.",
        to: "/services/india/authorized-agent-in-india",
    },
    {
        title: "CDSCO query resolution and regulatory liaison",
        text: "If your application is pending or has received a deficiency, we review the regulatory observations, identify gaps and prepare structured responses backed by technical evidence. Our team coordinates appropriate follow-ups through official channels. Approval decisions remain with the authority.",
        to: "/services/india/post-approval-changes-medical-devices-and-ivd",
    },
];

const internationalServices = [
    {
        title: "US FDA regulatory consulting",
        text: "Support for Traditional and Special 510(k), eSTAR preparation, predicate selection, substantial equivalence assessment, De Novo strategy, FDA query responses, QMSR compliance, establishment registration and device listing. We identify evidence gaps before submission and help align labelling and performance claims with the proposed intended use.",
        to: "/services/us-fda-medical-device-regulatory-consulting",
    },
    {
        title: "EU MDR and IVDR compliance",
        text: "Support for classification, conformity assessment strategy, CE marking technical documentation, GSPR, clinical evaluation reports (CER), performance evaluation reports (PER), risk management, PMS, PMCF and PMPF, and notified body responses.",
        to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
    },
    {
        title: "UK and other international markets",
        text: "MHRA registration and UK Responsible Person coordination; Canada MDL/MDEL, Australia TGA/ARTG, South Korea MFDS, Saudi Arabia SFDA, UAE and Brazil ANVISA regulatory pathway assessment and registration support, subject to local requirements and partner availability.",
        to: "/markets",
    },
];

const cosmeticsServices = [
    {
        title: "India cosmetics registration and manufacturing",
        text: "COS-1/COS-2 import registration support, manufacturing licence documentation, ingredient and label review, and applicable testing requirements under Indian cosmetics regulations.",
        to: "/industries/cosmetics/india/cosmetics-registration-for-importers-in-india",
    },
    {
        title: "EU and UK cosmetics compliance",
        text: "CPSR Part A and Part B preparation with qualified safety assessor coordination, Product Information File (PIF), EU CPNP and UK SCPN notifications, Responsible Person arrangements, IFRA and fragrance allergen assessment, and label and claims review.",
        to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
    },
    {
        title: "US MoCRA and product safety",
        text: "Facility registration and product listing support where applicable, safety substantiation documentation, ingredient assessment, exposure evaluation and coordination of stability, microbiological, preservative efficacy and SPF/UVA testing.",
        to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance",
    },
];

const foodNutraceuticalServices = [
    {
        title: "FSSAI registration and licensing",
        text: "Basic registration, state and central licensing, manufacturing and import licensing, renewal, modification, product category additions and applicable annual returns.",
    },
    {
        title: "Product and ingredient assessment",
        text: "Standardised and proprietary foods, non-specified food and ingredient approval, additive permissibility, formulation review and applicable foreign food manufacturing facility registration.",
    },
    {
        title: "Nutraceuticals and health supplements",
        text: "Functional foods, health supplements, foods for special dietary use (FSDU), foods for special medical purposes (FSMP), RDA assessment, ingredient limits and scientific safety evidence.",
    },
    {
        title: "Labelling, claims and import compliance",
        text: "Nutrition and ingredient declarations, allergens, mandatory warnings, health and nutritional claims, scientific substantiation, Legal Metrology, import clearance documentation and international dietary supplement strategy.",
    },
    {
        title: "Food testing and quality support",
        text: "Coordination of nutritional analysis, microbiology, contaminants and heavy metals, shelf-life studies and food safety management system readiness.",
    },
];

const testingSubServices = [
    {
        title: "Biocompatibility",
        text: "ISO 10993 series; endpoint selection and biological safety evidence.",
        to: "/insights/biological-evaluation-testing-medical-devices-iso-10993",
    },
    {
        title: "Electrical safety and EMC",
        text: "IEC 60601 series, including applicable collateral and particular standards; EMC assessment.",
        to: "/services/usa/us-fda-medical-device-testing-strategy-and-standards-compliance",
    },
    {
        title: "Stability and shelf life",
        text: "Accelerated and real-time ageing strategies, packaging integrity and shelf-life evidence.",
        to: "/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination",
    },
    {
        title: "Sterilisation and packaging",
        text: "Applicable EO or radiation validation, residuals, sterile barrier and ISO 11607 documentation.",
        to: "/services/medical-device-technical-documentation-consulting",
    },
    {
        title: "Performance and software",
        text: "Product-specific bench testing, IEC 62304 software lifecycle evidence, usability and cybersecurity assessment.",
        to: "/insights/iec-62304-medical-device-software-lifecycle",
    },
    {
        title: "Cosmetics testing",
        text: "Stability, microbiology, preservative efficacy, SPF and UVA testing coordination.",
        to: "/industries/cosmetics-regulatory-compliance-support",
    },
];

const alliedServices = [
    {
        title: "AERB approvals",
        text: "Radiation-emitting equipment and diagnostic imaging regulatory requirements, applicable licensing and radiation safety documentation.",
        to: null,
    },
    {
        title: "PCPNDT registration",
        text: "Registration and compliance support for applicable ultrasound, imaging and genetic facilities, including state-specific documentation.",
        to: "/services/pc-pndt-registration-consultant-certificate-india",
    },
    {
        title: "BIS certification",
        text: "Applicable Indian Standards and mandatory certification assessment, documentation and laboratory coordination.",
        to: null,
    },
    {
        title: "WPC / ETA approval",
        text: "Wireless equipment applicability assessment, RF documentation and Equipment Type Approval support.",
        to: "/services/wpc-approval-wireless-medical-devices-india",
    },
    {
        title: "EPR registration",
        text: "Extended Producer Responsibility assessment and registration support for applicable plastic packaging, e-waste and battery categories.",
        to: null,
    },
    {
        title: "Legal Metrology",
        text: "Packaged commodity declarations, applicable registrations and labelling compliance.",
        to: null,
    },
    {
        title: "Food regulatory services: see dedicated section above",
        text: "Explore our dedicated food and nutraceutical regulatory services for detailed support.",
        to: null,
        href: "#food-nutraceuticals",
    },
];

const navbarServiceColumns: {
    category: string;
    items: {
        title: string;
        desc: string;
        to: string;
        image: string;
        alt: string;
        fit?: "cover" | "contain";
    }[];
}[] = [
        {
            category: "Regulatory & Market Access",
            items: [
                {
                    title: "Global Medical Device & IVD Registration",
                    desc: "Regulatory strategy, multi-country registration and submission support across CDSCO India, US FDA, EU MDR/IVDR, UK MHRA, Health Canada and TGA.",
                    to: "/services/global-medical-device-ivd-regulatory-affairs-consulting",
                    image: imgGlobal,
                    alt: "Global medical device and IVD registration across major healthcare markets",
                },
                {
                    title: "Cosmetics Regulatory & Market Access",
                    desc: "India COS-1/COS-2 registration, US FDA MoCRA compliance, EU and UK Responsible Person, CPSR Part A/B and PIF documentation.",
                    to: "/industries/cosmetics-regulatory-compliance-support",
                    image: imgCosmetics,
                    alt: "Cosmetics and personal care global regulatory compliance",
                },
                {
                    title: "Drug-Device Combination Product Consulting",
                    desc: "Global regulatory pathways, US FDA 21 CFR Part 4, EU MDR Article 117 Notified Body Opinions, DHF and ISO 14971 compliance.",
                    to: "/services/drug-device-combination-product-consulting",
                    image: imgIndustryPharma,
                    alt: "Drug-device combination product regulatory and testing laboratory support",
                },
                {
                    title: "Regulatory Due Diligence for Devices & IVDs",
                    desc: "Decision-grade regulatory audits for M&A, QMS maturity, technical file gap reviews and valuation risk evaluation.",
                    to: "/services/medical-device-ivd-regulatory-due-diligence",
                    image: imgAdvisory,
                    alt: "Strategic regulatory due diligence for medical devices and IVDs",
                },
                {
                    title: "Drug Licenses for Importers (Form 41/10)",
                    desc: "CDSCO Registration Certificate (Form 41), Import Licence (Form 10/10-A), Form 40, Plant Master Files and Drug Master Files.",
                    to: "/services/drug-licenses-importers-india-form-10-form-41",
                    image: imgCdsco,
                    alt: "CDSCO pharmaceutical import licences Form 41 and Form 10 in India",
                },
                {
                    title: "Market Access Strategy",
                    desc: "Global market entry planning, multi-market submission sequencing and country-specific pathway strategy across target regions.",
                    to: "/services/global-market-access-consulting-medical-devices",
                    image: imgMarkets,
                    alt: "Global medical device market access strategy map",
                    fit: "contain",
                },
                {
                    title: "Manufacturing & Facilities",
                    desc: "cGMP-compliant pharmaceutical machinery, SS 304/316 cleanroom furniture, blenders, conveyors and healthcare manufacturing systems.",
                    to: "/services/pharmaceutical-cleanroom-manufacturing-equipment",
                    image: imgMfgEquipment,
                    alt: "Pharmaceutical cleanroom manufacturing machinery and stainless equipment",
                },
            ],
        },
        {
            category: "Quality, Technical & Special Approvals",
            items: [
                {
                    title: "ISO 13485 & QMS",
                    desc: "ISO 13485 implementation, US FDA QMSR alignment, quality manuals, SOP development, internal audits and certification readiness.",
                    to: "/services/iso-13485-implementation-certification-consulting",
                    image: imgIso,
                    alt: "ISO 13485 quality management system certification consulting",
                },
                {
                    title: "MDSAP Audit Readiness",
                    desc: "Preparing Quality Management Systems for single-audit MDSAP conformity across the US, Canada, Brazil, Australia and Japan.",
                    to: "/services/mdsap-audit-readiness-consulting",
                    image: imgMdsap,
                    alt: "MDSAP single audit readiness across five regulatory authorities",
                    fit: "contain",
                },
                {
                    title: "Technical Documentation & DHF",
                    desc: "End-to-end technical documentation (DMF, PMF, STED, eSTAR, GSPR, CER, PER, BEP/BER) and ISO 14971 risk management files.",
                    to: "/services/medical-device-technical-documentation-consulting",
                    image: imgDocs,
                    alt: "Medical device technical documentation and design history file writing",
                },
                {
                    title: "Audit & Compliance Support",
                    desc: "Pre-audit gap assessments, mock audits, CAPA remediation and inspection readiness across MDSAP, ISO 13485, FDA QMSR and EU MDR.",
                    to: "/services/medical-device-audit-compliance-support",
                    image: imgDocInspect,
                    alt: "Regulatory audit inspection and compliance readiness support",
                    fit: "contain",
                },
                {
                    title: "WPC Wireless Device Approval",
                    desc: "Equipment Type Approval (ETA), Dealer Possession Licences and RF test compliance for wireless and connected medical devices in India.",
                    to: "/services/wpc-approval-wireless-medical-devices-india",
                    image: imgAllied,
                    alt: "WPC ETA wireless medical device approval in India",
                },
                {
                    title: "PC-PNDT Certificate",
                    desc: "Statutory Form A and Form B registration under the PC-PNDT Act, 1994 for ultrasound, imaging machines and diagnostic facilities.",
                    to: "/services/pc-pndt-registration-consultant-certificate-india",
                    image: imgEuMdrDevice,
                    alt: "Diagnostic ultrasound imaging system for PC-PNDT registration",
                    fit: "contain",
                },
                {
                    title: "IEC & AD Code Registration",
                    desc: "DGFT Import Export Code (IEC) and ICEGATE Authorised Dealer (AD) Code customs registration across Indian ports.",
                    to: "/services/iec-ad-code-registration-india",
                    image: imgIndiaWorld,
                    alt: "India global trade customs IEC and AD Code port registration",
                },
            ],
        },
    ];

const whyPartnerItems = [
    { title: "Senior regulatory expertise including prior CDSCO experience", icon: Users },
    { title: "Integrated scientific and technical capabilities", icon: FlaskConical },
    { title: "Dedicated project ownership", icon: Award },
    { title: "Structured progress updates", icon: TrendingUp },
    { title: "Pan-India coordination", icon: MapPin },
    { title: "Evidence-based cost optimisation", icon: Scale },
    { title: "Flexible engagement models", icon: Briefcase },
    { title: "Support across the regulatory lifecycle", icon: Activity },
];

const processSteps = [
    { num: "01", title: "Understand your product and target markets." },
    { num: "02", title: "Assess regulatory pathways and evidence gaps." },
    { num: "03", title: "Agree scope, deliverables and timelines." },
    { num: "04", title: "Prepare documentation and coordinate testing." },
    { num: "05", title: "Support submission and query resolution." },
    { num: "06", title: "Plan post-approval compliance." },
];

const faqs = [
    {
        q: "How long does CDSCO approval take?",
        a: "Timelines depend on classification, pathway, dossier completeness and authority review. We provide a project-specific estimate after assessment.",
    },
    {
        q: "Can you help with a pending CDSCO application?",
        a: "Yes. We review the application and deficiencies, develop a response strategy and coordinate appropriate follow-up.",
    },
    {
        q: "Can a foreign manufacturer apply directly?",
        a: "The applicable import pathway generally requires an eligible Indian authorised agent. We assess the specific arrangement and documentation.",
    },
    {
        q: "What if my device has no predicate?",
        a: "We assess whether a new-device pathway applies and evaluate clinical and scientific evidence requirements.",
    },
    {
        q: "Is biocompatibility testing always required?",
        a: "The evaluation depends on contact type, duration, materials and existing evidence. Testing needs are determined through a risk-based assessment.",
    },
    {
        q: "What is the difference between CPSR and PIF?",
        a: "The CPSR documents cosmetic safety assessment; the PIF is the broader product information file that includes the CPSR and other required documentation.",
    },
    {
        q: "Can you support multiple markets?",
        a: "Yes. We assess each target market and identify documentation that can be reused or adapted.",
    },
    {
        q: "When is WPC ETA required?",
        a: "Applicability depends on the wireless technology, frequency bands and equipment category. We review the product specifications before recommending a pathway.",
    },
    {
        q: "Can you support aesthetic medical devices?",
        a: "Yes. We assess the intended purpose and applicable jurisdiction-specific classification, then develop a regulatory and evidence strategy for aesthetic technologies.",
    },
    {
        q: "Can you support food and nutraceutical products?",
        a: "Yes. Our proposed scope includes FSSAI licensing, ingredient and formulation assessment, labelling, claims, and applicable product approvals.",
    },
    {
        q: "Do you guarantee approval?",
        a: "No. Approval decisions remain with the relevant authority. We support robust documentation, risk identification and structured regulatory project management.",
    },
];

const REQUIREMENT_OPTIONS = [
    "CDSCO regulatory consulting services in India",
    "International medical device regulatory approvals",
    "Cosmetics and personal care regulatory services",
    "Cosmetic and aesthetic medical device regulatory services",
    "Food, nutraceuticals and dietary supplement regulatory services",
    "Scientific, toxicological and product safety services",
    "Medical device and cosmetics testing coordination",
    "Allied regulatory approvals across India",
    "Digital health, AI and SaMD",
    "Quality management systems and audit readiness",
    "Technical documentation and regulatory writing",
    "Strategic regulatory advisory and outsourcing",
] as const;

const STATUS_OPTIONS = [
    "Concept / Early Development",
    "Ready for Documentation / Testing",
    "Pending Application / Deficiency Query",
    "Marketed Elsewhere / Seeking Expansion",
    "Post-Approval / Change Management",
] as const;

const TIMELINE_OPTIONS = [
    "Immediate (Within 30 days)",
    "1 - 3 Months",
    "3 - 6 Months",
    "6+ Months",
] as const;

function ServicesOverview() {
    const navigate = useNavigate();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [selectedFileName, setSelectedFileName] = useState<string>("");

    const heroBgRef = useRef<HTMLImageElement | null>(null);
    const heroTilesRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Strip any incoming #hash from the URL cleanly so Back returns to /services without hash fragments
        if (window.location.hash) {
            const target = document.getElementById(window.location.hash.slice(1));
            if (target) {
                target.scrollIntoView({ block: "start" });
            }
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }

        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if (reduced) return;

        let raf = 0;
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const y = window.scrollY;
                if (heroBgRef.current) {
                    const offset = Math.min(90, y * 0.18);
                    heroBgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.05)`;
                }
                if (heroTilesRef.current && y < 650) {
                    const lift = Math.min(28, y * 0.06);
                    heroTilesRef.current.style.transform = `translate3d(0, -${lift.toFixed(1)}px, 0)`;
                }
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
        if (!href.startsWith("#")) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.location.hash) {
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
    }

    async function handleAssessmentSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const formData = new FormData(e.currentTarget);
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });
            const data = await res.json().catch(() => null);
            if (res.ok && data?.success !== false) {
                trackEvent("form_submit", {
                    form_name: "services_preliminary_assessment",
                    service: String(formData.get("service") || ""),
                    target_market: String(formData.get("target_market") || ""),
                });
                syncWhatsAppLeadFromFormData(formData, { source: "services_assessment" });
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
                            name: "Regulatory, scientific & technical consulting services for India and global markets",
                            provider: {
                                "@type": "Organization",
                                name: "NKB Regovanta Solutions Pvt. Ltd.",
                                url: "https://www.nkbregovanta.com",
                            },
                            serviceType:
                                "CDSCO, US FDA, EU MDR, cosmetics, FSSAI, AERB, PCPNDT, BIS, WPC and EPR consulting, technical documentation and testing support",
                            description:
                                "CDSCO, US FDA, EU MDR, cosmetics, FSSAI, AERB, PCPNDT, BIS, WPC and EPR consulting, technical documentation and testing support.",
                            areaServed: [
                                "India",
                                "United States",
                                "European Union",
                                "United Kingdom",
                                "Canada",
                                "Australia",
                                "South Korea",
                                "Saudi Arabia",
                                "UAE",
                                "Brazil",
                            ],
                        },
                        {
                            "@context": "https://schema.org",
                            "@type": "BreadcrumbList",
                            itemListElement: [
                                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com" },
                                { "@type": "ListItem", position: 2, name: "Services", item: "https://www.nkbregovanta.com/services" },
                            ],
                        },
                    ]),
                }}
            />

            {/* Hero Section (Blue, Gold & White with Scroll Parallax + Floating Translucent Tiles) */}
            <section className="relative overflow-hidden border-b border-[#dde5f1] bg-[#f8fafd]">
                <div className="pointer-events-none absolute inset-0 hidden lg:block">
                    <img
                        ref={heroBgRef}
                        src={imgHero}
                        alt="Regulatory, scientific and technical consulting services for India and global markets"
                        className="h-full w-full object-cover object-right will-change-transform"
                        style={{ transform: "scale(1.05)" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafd] from-[41%] via-[#f8fafd]/75 via-[54%] to-transparent" />
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-4 pt-7 pb-9 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:pt-9 lg:pb-12">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        {/* Left Copy */}
                        <div className="lg:col-span-6 space-y-3.5 pb-1">
                            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#b48c46] animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c29b57]" />
                                <span>Regulatory, scientific &amp; technical consulting services for India and global markets</span>
                            </p>

                            <h1
                                data-lock-h1="true"
                                className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0e2448] sm:text-4xl lg:text-[42px] animate-in fade-in slide-in-from-bottom-3 duration-700"
                            >
                                Your innovation. Our regulatory expertise. Global market access.
                            </h1>

                            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#253a56] font-medium animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100">
                                NKB Regovanta Solutions Pvt. Ltd. supports manufacturers, importers, distributors and healthcare innovators across medical devices, in-vitro diagnostics (IVDs), software as a medical device (SaMD), cosmetics, food and nutraceuticals. Our integrated approach brings regulatory strategy, scientific evaluation, technical documentation, quality systems and testing coordination together to support compliant market entry.
                            </p>

                            <p className="text-[13px] sm:text-sm leading-relaxed text-[#475b75] animate-in fade-in slide-in-from-bottom-3 duration-700 delay-150">
                                With over 20 years of senior regulatory expertise, including professionals with prior working experience at CDSCO, our team helps you navigate complex requirements from initial classification through submission, query resolution and post-market compliance. Whether you are launching a new product, expanding internationally or resolving a pending application, we develop a pathway aligned with your product and business objectives.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1 animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Discuss your regulatory requirements</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                                <Link
                                    to="/contact"
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md border border-[#0e2448]/30 bg-white/95 px-5 py-2.5 text-sm font-bold text-[#0e2448] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c29b57] hover:bg-white hover:shadow-sm"
                                >
                                    <span>Request a proposal</span>
                                    <ArrowRight className="h-4 w-4 text-[#b48c46] transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>

                        {/* Right 5 Frosted Navy-Glass Tiles centered vertically over globe */}
                        <div ref={heroTilesRef} className="lg:col-span-6 will-change-transform">
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                                {heroPillars.map((pillar, idx) => {
                                    const Icon = pillar.icon;
                                    return (
                                        <a
                                            key={pillar.label}
                                            href={pillar.href}
                                            onClick={(e) => scrollToSection(e, pillar.href)}
                                            style={{ animationDelay: `${idx * 180}ms` }}
                                            className={`group animate-hero-float flex flex-col items-center justify-center rounded-xl border border-white/25 bg-[#0e2448]/70 px-2.5 py-3.5 text-center text-white backdrop-blur-md shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c29b57]/80 hover:bg-[#0e2448]/90 hover:shadow-xl ${idx === 4 ? "col-span-2 sm:col-span-1" : ""
                                                }`}
                                        >
                                            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#c29b57]/60 bg-[#081730]/80 text-[#e1c07d] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            <span className="text-[11px] font-bold leading-tight">{pillar.label}</span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Navy-Blue Trust & Stats Strip */}
            <section className="bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] text-white border-b border-[#071222]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/15">
                        {verifiedStats.map((stat, idx) => {
                            const Icon = stat.icon;
                            return (
                                <Reveal key={stat.value} delay={idx * 70} className="flex flex-col items-center justify-center px-4 py-6 text-center">
                                    <Icon className="mb-2.5 h-6 w-6 text-[#d4b06a] transition-transform duration-300 hover:scale-110" strokeWidth={1.75} />
                                    <div className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                                        {stat.countTarget ? (
                                            <CountUpStat target={stat.countTarget} suffix={stat.countSuffix} />
                                        ) : (
                                            stat.value
                                        )}
                                    </div>
                                    <div className="mt-1 text-xs font-medium text-white/80">{stat.label}</div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Regulatory Services Overview (Reference Photo-Card Grid with the 14 Navbar Services) */}
            <section className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <Reveal className="mx-auto max-w-3xl text-center space-y-2">
                        <div className="flex items-center justify-center gap-4">
                            <span className="hidden h-px flex-1 max-w-[130px] bg-[#c29b57]/80 sm:block" />
                            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e2448] tracking-tight">
                                Regulatory Services Overview
                            </h2>
                            <span className="hidden h-px flex-1 max-w-[130px] bg-[#c29b57]/80 sm:block" />
                        </div>
                    </Reveal>

                    <div className="space-y-9">
                        {navbarServiceColumns.map((col) => (
                            <div key={col.category} className="space-y-4">
                                <div className="flex items-center gap-3 border-b border-[#dce4f0] pb-2.5">
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#c29b57]" />
                                    <h3 className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#0e2448]">
                                        {col.category}
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                    {col.items.map((svc, idx) => (
                                        <Reveal key={svc.to} delay={(idx % 4) * 55} className="h-full">
                                            <Link
                                                to={svc.to}
                                                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#dce4f0] bg-white shadow-[0_2px_10px_rgba(14,36,72,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e2448]/45 hover:shadow-[0_12px_28px_rgba(14,36,72,0.12)]"
                                            >
                                                <div className="h-28 w-full overflow-hidden border-b border-[#ebf0f7] bg-[#f8fafd]">
                                                    <img
                                                        src={svc.image}
                                                        alt={svc.alt}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${svc.fit === "contain"
                                                                ? "object-contain p-1.5"
                                                                : "object-cover"
                                                            }`}
                                                    />
                                                </div>
                                                <div className="h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0e2448] to-[#c29b57] transition-transform duration-300 group-hover:scale-x-100" />
                                                <div className="flex flex-1 flex-col p-4">
                                                    <h4 className="text-[14.5px] font-extrabold leading-snug text-[#0e2448] transition-colors group-hover:text-[#163a70]">
                                                        {svc.title}
                                                    </h4>
                                                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4f617a]">
                                                        {svc.desc}
                                                    </p>
                                                    <div className="mt-4 pt-2.5 border-t border-[#ebf0f7]">
                                                        <span className="inline-flex whitespace-nowrap items-center gap-1.5 text-xs font-bold text-[#0e2448] transition-colors group-hover:text-[#b48c46]">
                                                            <span>Learn More</span>
                                                            <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        </Reveal>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 1. CDSCO Regulatory Consulting Services in India */}
            <section id="cdsco-india" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" className="lg:col-span-7 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                CDSCO regulatory consulting services in India
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                Our core strength is supporting medical device and IVD manufacturers under the Medical Devices Rules, 2017. We assess the intended use, classification, existing approvals and technical evidence to identify the appropriate regulatory pathway for Class A, B, C and D products, including novel technologies. Our support extends from dossier development to regulatory follow-up and lifecycle compliance.
                            </p>
                            <div className="pt-2">
                                <Link
                                    to="/services/cdsco-medical-device-registration-india"
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Speak to a CDSCO regulatory expert</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </Reveal>
                        <Reveal direction="right" delay={100} className="lg:col-span-5">
                            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgCdsco} alt="CDSCO regulatory consulting services in India" />
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {cdscoSubServices.map((item, idx) => (
                            <Reveal key={item.title} delay={(idx % 4) * 65} className="h-full">
                                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:bg-white hover:shadow-md">
                                    <div>
                                        <h3 className="text-base font-bold text-[#0e2448]">
                                            <Link to={item.to} className="hover:text-[#163a70] hover:underline">
                                                {item.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                            {item.text}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-[#e5ebf3]">
                                        <Link
                                            to={item.to}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e2448] hover:text-[#b48c46]"
                                        >
                                            <span>Read More</span>
                                            <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2. International Medical Device Regulatory Approvals */}
            <section id="international-approvals" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" delay={100} className="lg:col-span-5 lg:order-1 order-2">
                            <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgGlobal} alt="International medical device regulatory approvals" />
                            </div>
                        </Reveal>
                        <Reveal direction="right" className="lg:col-span-7 lg:order-2 order-1 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                International medical device regulatory approvals
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                Expand into global markets with a coordinated regulatory strategy. We assess country-specific requirements and opportunities to leverage existing evidence, reducing avoidable duplication while maintaining compliance.
                            </p>
                            <div className="pt-2">
                                <Link
                                    to="/services/global-medical-device-ivd-regulatory-affairs-consulting"
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Develop your global market access strategy</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {internationalServices.map((item, idx) => (
                            <Reveal key={item.title} delay={idx * 80} className="h-full">
                                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                    <div>
                                        <h3 className="text-base font-bold text-[#0e2448]">
                                            <Link to={item.to} className="hover:text-[#163a70] hover:underline">
                                                {item.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                            {item.text}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-[#ebf0f7]">
                                        <Link
                                            to={item.to}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e2448] hover:text-[#b48c46]"
                                        >
                                            <span>Read More</span>
                                            <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Cosmetics and Personal Care Regulatory Services */}
            <section id="cosmetics" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" className="lg:col-span-7 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Cosmetics and personal care regulatory services
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                From formulation review to market launch, we support skincare, haircare, perfumes, fragrances, sunscreens and personal care brands with regulatory documentation and safety assessment. Our approach integrates ingredient compliance, toxicology, labelling and market-specific obligations.
                            </p>
                            <div className="pt-2">
                                <Link
                                    to="/industries/cosmetics-regulatory-compliance-support"
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Request a cosmetics compliance assessment</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </Reveal>
                        <Reveal direction="right" delay={100} className="lg:col-span-5">
                            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgCosmetics} alt="Cosmetics and personal care regulatory services" />
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {cosmeticsServices.map((item, idx) => (
                            <Reveal key={item.title} delay={idx * 80} className="h-full">
                                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:bg-white hover:shadow-md">
                                    <div>
                                        <h3 className="text-base font-bold text-[#0e2448]">
                                            <Link to={item.to} className="hover:text-[#163a70] hover:underline">
                                                {item.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                            {item.text}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-[#e5ebf3]">
                                        <Link
                                            to={item.to}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e2448] hover:text-[#b48c46]"
                                        >
                                            <span>Read More</span>
                                            <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Cosmetic and Aesthetic Medical Device Regulatory Services */}
            <section id="aesthetic-devices" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" delay={100} className="lg:col-span-5 lg:order-1 order-2">
                            <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgAesthetic} alt="Cosmetic and aesthetic medical device regulatory services" />
                            </div>
                        </Reveal>
                        <Reveal direction="right" className="lg:col-span-7 lg:order-2 order-1 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Cosmetic and aesthetic medical device regulatory services
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                Aesthetic technologies sit at the intersection of beauty and healthcare. Classification depends on intended purpose, claims, mechanism of action, invasiveness and target jurisdiction. We help manufacturers establish the appropriate pathway before committing to testing or commercial launch.
                            </p>
                            <div className="pt-2">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Discuss your aesthetic medical device regulatory strategy</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <Reveal delay={60}>
                            <div className="h-full rounded-xl border border-[#dce4f0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                <h3 className="text-base font-bold text-[#0e2448]">Products we support</h3>
                                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                    Dermal fillers, hyaluronic acid injectables, microneedling devices, aesthetic implants, lasers, IPL, radiofrequency, HIFU, skin rejuvenation, body contouring and hair removal technologies.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={140}>
                            <div className="h-full rounded-xl border border-[#dce4f0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                <h3 className="text-base font-bold text-[#0e2448]">Regulatory and scientific support</h3>
                                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                    Medical device versus cosmetic classification; CDSCO import and manufacturing pathways; predicate assessment; EU MDR Annex XVI applicability; US FDA pathway assessment; clinical evidence, biocompatibility, electrical safety and EMC strategy; labelling, technical documentation and query management.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* 5. Food, Nutraceuticals and Dietary Supplement Regulatory Services */}
            <section id="food-nutraceuticals" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" className="lg:col-span-7 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Food, nutraceuticals and dietary supplement regulatory services
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                We support food manufacturers, nutrition brands, importers and exporters in navigating FSSAI requirements from formulation and classification to licensing, labelling, scientific substantiation and ongoing compliance.
                            </p>
                            <div className="pt-2">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Request an FSSAI and nutraceutical compliance assessment</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                        <Reveal direction="right" delay={100} className="lg:col-span-5">
                            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgFood} alt="Food, nutraceuticals and dietary supplement regulatory services" />
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                        {foodNutraceuticalServices.map((item, idx) => (
                            <Reveal key={item.title} delay={idx * 65} className="h-full">
                                <div className="h-full rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:bg-white hover:shadow-md">
                                    <h3 className="text-sm sm:text-base font-bold text-[#0e2448] leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-[#4f617a]">{item.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Scientific, Toxicological and Product Safety Services */}
            <section id="scientific-toxicology" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" delay={100} className="lg:col-span-5 lg:order-1 order-2">
                            <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgScience} alt="Scientific, toxicological and product safety services" className="h-60 sm:h-72 w-full" />
                            </div>
                        </Reveal>
                        <Reveal direction="right" className="lg:col-span-7 lg:order-2 order-1 space-y-5">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Scientific, toxicological and product safety services
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                Scientific evidence is central to a defensible regulatory strategy. We evaluate materials, exposure routes, contact duration and available safety data to identify relevant biological endpoints and support risk-based decisions.
                            </p>

                            <div className="rounded-xl border border-[#dce4f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                <h3 className="text-base font-bold text-[#0e2448]">
                                    <Link
                                        to="/case-studies/using-predicate-and-material-equivalence-to-avoid-repeating-biocompatibility-testing-without-regulatory-need"
                                        className="hover:text-[#163a70] hover:underline"
                                    >
                                        Biological evaluation and toxicological risk assessment
                                    </Link>
                                </h3>
                                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">
                                    ISO 10993-based biological evaluation plans and reports (BEP/BER), chemical characterisation strategy, toxicological risk assessment, extractables and leachables evaluation, literature review, and exposure calculations including SED, MoS and NOAEL where appropriate. We assess whether existing evidence can support a scientifically justified approach to testing.
                                </p>
                            </div>

                            <div className="pt-1">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Discuss your product safety requirements</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* 7. Medical Device and Cosmetics Testing Coordination */}
            <section id="testing" className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" className="lg:col-span-7 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Medical device and cosmetics testing coordination
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                We help identify applicable standards, develop test plans, coordinate with suitable laboratories and review reports for submission readiness. Testing is performed by selected laboratories, not represented as an in-house accredited service.
                            </p>
                            <div className="pt-2">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Request a testing gap assessment</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                        <Reveal direction="right" delay={100} className="lg:col-span-5">
                            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fc] shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgTesting} alt="Medical device and cosmetics testing coordination" />
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {testingSubServices.map((t, idx) => (
                            <Reveal key={t.title} delay={(idx % 3) * 70} className="h-full">
                                <div className="h-full rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:bg-white hover:shadow-md">
                                    <h3 className="text-base font-bold text-[#0e2448]">
                                        <Link to={t.to} className="hover:text-[#163a70] hover:underline">
                                            {t.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4f617a]">{t.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Allied Regulatory Approvals Across India */}
            <section id="allied-india" className="py-10 lg:py-14 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <Reveal direction="left" delay={100} className="lg:col-span-5 lg:order-1 order-2">
                            <div className="rounded-2xl border border-[#dce4f0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md overflow-hidden">
                                <ParallaxMedia src={imgAllied} alt="Allied regulatory approvals across India" />
                            </div>
                        </Reveal>
                        <Reveal direction="right" className="lg:col-span-7 lg:order-2 order-1 space-y-4">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                Allied regulatory approvals across India
                            </h2>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3e516b]">
                                A single coordinated approach to complementary statutory approvals can help businesses plan product launches and facility operations more effectively. We assess applicability before recommending a pathway.
                            </p>
                            <div className="pt-2">
                                <a
                                    href="#preliminary-assessment"
                                    onClick={(e) => scrollToSection(e, "#preliminary-assessment")}
                                    data-track="cta"
                                    className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f] hover:shadow-md"
                                >
                                    <span>Discuss your allied regulatory requirements</span>
                                    <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {alliedServices.map((item, idx) => (
                            <Reveal key={item.title} delay={(idx % 4) * 65} className="h-full">
                                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                    <div>
                                        <h3 className="text-base font-bold text-[#0e2448]">
                                            {item.to ? (
                                                <Link to={item.to} className="hover:text-[#163a70] hover:underline">
                                                    {item.title}
                                                </Link>
                                            ) : item.href ? (
                                                <a
                                                    href={item.href}
                                                    onClick={(e) => scrollToSection(e, item.href!)}
                                                    className="hover:text-[#163a70] hover:underline"
                                                >
                                                    {item.title}
                                                </a>
                                            ) : (
                                                item.title
                                            )}
                                        </h3>
                                        <p className="mt-2 text-xs leading-relaxed text-[#4f617a]">{item.text}</p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-[#ebf0f7]">
                                        {item.to ? (
                                            <Link
                                                to={item.to}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#0e2448] hover:text-[#b48c46]"
                                            >
                                                <span>Read More</span>
                                                <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                            </Link>
                                        ) : (
                                            <a
                                                href={item.href || "#preliminary-assessment"}
                                                onClick={(e) => scrollToSection(e, item.href || "#preliminary-assessment")}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#0e2448] hover:text-[#b48c46]"
                                            >
                                                <span>{item.href ? "Go to section" : "Discuss requirement"}</span>
                                                <ArrowRight className="h-3.5 w-3.5 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9, 10, 11, 12. Digital Health, QMS, Technical Writing & Strategic Advisory */}
            <section className="py-10 lg:py-14 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    {/* 9. Digital Health, AI & SaMD */}
                    <Reveal>
                        <div id="digital-health" className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#dce4f0] bg-[#f8fafd] p-6 sm:p-8 lg:grid-cols-12 transition-all duration-300 hover:shadow-md">
                            <div className="lg:col-span-7 space-y-3">
                                <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                                    Specialised expertise for emerging healthcare technologies: digital health, AI and SaMD
                                </h2>
                                <p className="text-sm leading-relaxed text-[#3e516b]">
                                    We help healthcare technology developers, startups and research institutions translate innovative product concepts into a regulatory strategy. Support includes intended use and classification, AI/ML evidence planning, software lifecycle documentation, clinical validation strategy, cybersecurity and risk management, and applicable CDSCO and international submissions.
                                </p>
                                <div className="rounded-xl border border-[#dce4f0] bg-white p-4">
                                    <h3 className="text-sm font-bold text-[#0e2448]">Technologies and deliverables</h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-[#4f617a]">
                                        Clinical decision support, AI-enabled imaging and diagnostics, remote patient monitoring, wearables, contactless monitoring, connected devices and novel healthcare technologies. Support includes software safety classification, IEC 62304 lifecycle documentation, verification and validation, algorithm performance evidence, human factors, cybersecurity, clinical evidence and AI/ML change management strategy.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-4 pt-2">
                                    <Link
                                        to="/services/eu/eu-mdr-software-and-samd-regulatory-consulting"
                                        data-track="cta"
                                        className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                                    >
                                        <span>Get a digital health regulatory strategy</span>
                                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                            <div className="lg:col-span-5">
                                <div className="rounded-xl border border-[#dce4f0] bg-white overflow-hidden">
                                    <ParallaxMedia src={imgDigital} alt="Specialised expertise for digital health, AI and SaMD" className="h-56 w-full" />
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* 10. QMS & Audit Readiness */}
                    <Reveal delay={60}>
                        <div id="qms" className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#dce4f0] bg-white p-6 sm:p-8 shadow-2xs lg:grid-cols-12 transition-all duration-300 hover:shadow-md">
                            <div className="lg:col-span-5 lg:order-1 order-2">
                                <div className="rounded-xl border border-[#dce4f0] overflow-hidden">
                                    <ParallaxMedia src={imgIso} alt="Quality management systems and audit readiness" className="h-52 w-full" />
                                </div>
                            </div>
                            <div className="lg:col-span-7 lg:order-2 order-1 space-y-3">
                                <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                                    Quality management systems and audit readiness
                                </h2>
                                <p className="text-sm leading-relaxed text-[#3e516b]">
                                    Build quality systems that support both regulatory compliance and operational effectiveness. We assist with ISO 13485 implementation, FDA QMSR, MDSAP readiness, ISO 22716 cosmetic GMP, supplier and internal audits, CAPA, SOP development, design controls and inspection readiness. Our gap assessments help prioritise remediation and prepare teams for external audits.
                                </p>
                                <div className="flex flex-wrap items-center gap-4 pt-2">
                                    <Link
                                        to="/services/iso-13485-implementation-certification-consulting"
                                        data-track="cta"
                                        className="group inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a192f]"
                                    >
                                        <span>Request a QMS gap assessment</span>
                                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* 11 & 12. Technical Writing & Strategic Advisory */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <Reveal direction="left" delay={60} className="h-full">
                            <div id="technical-writing" className="group flex h-full flex-col justify-between rounded-2xl border border-[#e0e6f0] bg-[#f8fafd] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                <div className="space-y-4">
                                    <div className="overflow-hidden rounded-xl border border-[#dce4f0] bg-white">
                                        <ParallaxMedia src={imgDocs} alt="Technical documentation and regulatory writing" className="h-44 w-full" speed={16} />
                                    </div>
                                    <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                                        Technical documentation and regulatory writing
                                    </h2>
                                    <p className="text-sm leading-relaxed text-[#3e516b]">
                                        Access specialised regulatory writing support for individual deliverables or complete dossiers. Our scope includes DMF, PMF, CER, PER, GSPR, risk management files, BEP/BER, PMS/PMCF/PMPF documentation, CPSR, PIF and scientific responses. We review consistency across intended use, labelling, risk documentation and supporting evidence.
                                    </p>
                                </div>
                                <div className="pt-5">
                                    <Link
                                        to="/services/medical-device-technical-documentation-consulting"
                                        data-track="cta"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:bg-[#0a192f]"
                                    >
                                        <span>Discuss your documentation requirements</span>
                                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal direction="right" delay={140} className="h-full">
                            <div id="strategic-advisory" className="group flex h-full flex-col justify-between rounded-2xl border border-[#e0e6f0] bg-[#f8fafd] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/70 hover:shadow-md">
                                <div className="space-y-4">
                                    <div className="overflow-hidden rounded-xl border border-[#dce4f0] bg-white">
                                        <ParallaxMedia src={imgAdvisory} alt="Strategic regulatory advisory and outsourcing" className="h-44 w-full" speed={16} />
                                    </div>
                                    <h2 className="font-display text-2xl font-extrabold text-[#0e2448]">
                                        Strategic regulatory advisory and outsourcing
                                    </h2>
                                    <p className="text-sm leading-relaxed text-[#3e516b]">
                                        We act as an extension of your regulatory affairs function through project-based consulting, dedicated resources and long-term outsourcing. Our services include regulatory due diligence, market entry planning, portfolio gap assessment, regulatory intelligence and lifecycle management. Engagements are structured around agreed deliverables, ownership and reporting.
                                    </p>
                                </div>
                                <div className="pt-5">
                                    <Link
                                        to="/services/medical-device-ivd-regulatory-due-diligence"
                                        data-track="cta"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#0e2448] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-300 hover:bg-[#0a192f]"
                                    >
                                        <span>Explore a regulatory partnership</span>
                                        <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Specialised Expertise Banner + Why Partner (Pic 2 Seamless Consultation Strip) */}
            <section className="py-10 lg:py-14 bg-[#f7f9fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                    <Reveal>
                        <div className="rounded-2xl bg-gradient-to-r from-[#0a192f] via-[#0e2448] to-[#0a192f] px-6 py-5 text-white shadow-md sm:px-8 transition-shadow duration-300 hover:shadow-lg">
                            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                                <div className="lg:col-span-4 space-y-2.5">
                                    <p className="font-display text-lg sm:text-xl font-extrabold leading-snug text-white">
                                        Specialised Expertise for Emerging Healthcare Technologies
                                    </p>
                                    <div className="h-0.5 w-14 bg-[#c29b57]" />
                                </div>

                                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                                    {emergingTechHighlights.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <a
                                                key={item.label}
                                                href="#digital-health"
                                                onClick={(e) => scrollToSection(e, "#digital-health")}
                                                className="group flex flex-col items-center justify-center px-3 py-3 text-center transition-colors hover:bg-white/5"
                                            >
                                                <Icon
                                                    className="mb-2 h-6 w-6 text-[#d4b06a] transition-transform duration-300 group-hover:scale-110"
                                                    strokeWidth={1.75}
                                                />
                                                <span className="text-xs font-bold leading-snug text-white/95">
                                                    {item.label}
                                                </span>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Pic 2-Matched Flush Left Photo Blending Seamlessly into 2-Column Icon List */}
                    <div className="overflow-hidden rounded-2xl bg-[#f7f9fc]">
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                            <Reveal direction="left" className="lg:col-span-5">
                                <div className="relative overflow-hidden rounded-l-2xl">
                                    <ParallaxMedia
                                        src={imgWhyPartner}
                                        alt="Why partner with NKB Regovanta"
                                        className="h-64 sm:h-80 w-full"
                                        speed={18}
                                    />
                                </div>
                            </Reveal>

                            <div className="lg:col-span-7 py-2 lg:pr-4 space-y-6">
                                <Reveal>
                                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                                        Why partner with NKB Regovanta?
                                    </h2>
                                </Reveal>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 sm:divide-x sm:divide-[#d8e1ee]">
                                    <div className="space-y-4 sm:pr-6">
                                        {whyPartnerItems.slice(0, 4).map((item, idx) => {
                                            const Icon = item.icon;
                                            return (
                                                <Reveal key={item.title} delay={idx * 60}>
                                                    <div className="group flex items-start gap-3">
                                                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#b48c46] transition-transform duration-300 group-hover:scale-110">
                                                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                                                        </div>
                                                        <h3 className="text-sm font-bold text-[#0e2448] leading-snug">{item.title}</h3>
                                                    </div>
                                                </Reveal>
                                            );
                                        })}
                                    </div>
                                    <div className="space-y-4 sm:pl-6">
                                        {whyPartnerItems.slice(4).map((item, idx) => {
                                            const Icon = item.icon;
                                            return (
                                                <Reveal key={item.title} delay={(idx + 4) * 60}>
                                                    <div className="group flex items-start gap-3">
                                                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#b48c46] transition-transform duration-300 group-hover:scale-110">
                                                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                                                        </div>
                                                        <h3 className="text-sm font-bold text-[#0e2448] leading-snug">{item.title}</h3>
                                                    </div>
                                                </Reveal>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How We Work */}
            <section className="py-10 lg:py-12 bg-white border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="text-center max-w-2xl mx-auto mb-8">
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                            How we work
                        </h2>
                    </Reveal>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
                        {processSteps.map((step, idx) => (
                            <Reveal key={step.num} delay={idx * 70} className="h-full">
                                <div className="group h-full rounded-xl border border-[#e0e6f0] bg-[#f8fafd] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c29b57]/80 hover:bg-white hover:shadow-md">
                                    <span className="inline-block font-display text-lg font-extrabold text-[#b48c46] transition-transform duration-300 group-hover:scale-110">
                                        {step.num}
                                    </span>
                                    <h3 className="mt-2 text-sm font-bold text-[#0e2448] leading-snug">{step.title}</h3>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Frequently Asked Questions */}
            <section className="py-10 lg:py-12 bg-[#f6f8fc] border-b border-[#e2e8f2]">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="text-center mb-8">
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e2448]">
                            Frequently asked questions
                        </h2>
                    </Reveal>

                    <div className="space-y-3">
                        {faqs.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <Reveal key={faq.q} delay={(idx % 6) * 40}>
                                    <div className="rounded-xl border border-[#dce4f0] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-xs">
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => {
                                                setOpenFaq(isOpen ? null : idx);
                                            }}
                                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0e2448] hover:bg-[#f8fafd] transition-colors"
                                        >
                                            <span>{faq.q}</span>
                                            <ChevronDown
                                                className={`h-4 w-4 shrink-0 text-[#b48c46] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>
                                        {isOpen && (
                                            <div className="border-t border-[#ebf0f7] px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-[#4f617a] animate-in fade-in slide-in-from-top-1 duration-200">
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

            {/* Bottom Assessment Band: Facing a Regulatory Challenge? (Navy Blue, Gold & White) */}
            <section
                id="preliminary-assessment"
                className="bg-gradient-to-br from-[#081427] via-[#0e2448] to-[#0a192f] py-10 lg:py-14 text-white"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                        {/* Left Heading & Description */}
                        <Reveal direction="left" className="lg:col-span-5 space-y-5 pt-2">
                            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                                Facing a regulatory challenge?
                            </h2>
                            <p className="text-sm sm:text-base leading-relaxed text-white/85">
                                Tell us about your product, target market and current regulatory status. Our team will help identify the next steps and discuss a suitable scope of support.
                            </p>
                            <div className="rounded-xl border border-white/15 bg-white/5 p-5 space-y-2.5 text-xs sm:text-sm text-white/85">
                                <p className="font-bold text-[#e6c57a]">Direct Contact</p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                                    <span>Email: contact@nkbregovanta.com</span>
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d4b06a]" />
                                    <span>Phone: +91 91803 51425</span>
                                </p>
                            </div>
                        </Reveal>

                        {/* Right Assessment Form */}
                        <Reveal direction="right" delay={100} className="lg:col-span-7">
                            <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 sm:p-8 text-[#0e2448] shadow-2xl">
                                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e2448] mb-5">
                                    Request your preliminary regulatory assessment
                                </h3>

                                <form onSubmit={handleAssessmentSubmit} className="space-y-4">
                                    <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                                    <input type="hidden" name="from_name" value="NKB Regovanta Services Assessment" />
                                    <input
                                        type="hidden"
                                        name="subject"
                                        value="New Preliminary Regulatory Assessment (/services)"
                                    />

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="svc-name" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Name <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                id="svc-name"
                                                name="name"
                                                type="text"
                                                required
                                                placeholder="Your Name"
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="svc-company" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Company <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                id="svc-company"
                                                name="company"
                                                type="text"
                                                required
                                                placeholder="Company Name"
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="svc-email" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Business Email <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                id="svc-email"
                                                name="email"
                                                type="email"
                                                required
                                                placeholder="name@company.com"
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="svc-phone" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Phone / WhatsApp (Optional)
                                            </label>
                                            <div className="flex gap-2">
                                                <CountryCodeSelect name="countryCode" />
                                                <input
                                                    id="svc-phone"
                                                    name="phone"
                                                    type="tel"
                                                    placeholder="Phone or WhatsApp number"
                                                    className="w-full min-w-0 rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="svc-category" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Product Category <span className="text-red-600">*</span>
                                            </label>
                                            <select
                                                id="svc-category"
                                                name="product_type"
                                                required
                                                defaultValue=""
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            >
                                                <option value="" disabled>
                                                    Select Product Category
                                                </option>
                                                {PRODUCT_TYPE_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="svc-market" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Target Market <span className="text-red-600">*</span>
                                            </label>
                                            <select
                                                id="svc-market"
                                                name="target_market"
                                                required
                                                defaultValue=""
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            >
                                                <option value="" disabled>
                                                    Select Target Market
                                                </option>
                                                {TARGET_MARKET_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="svc-requirement" className="block text-xs font-bold text-[#1e3557] mb-1">
                                            Regulatory Requirement <span className="text-red-600">*</span>
                                        </label>
                                        <select
                                            id="svc-requirement"
                                            name="service"
                                            required
                                            defaultValue=""
                                            className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                        >
                                            <option value="" disabled>
                                                Select Regulatory Requirement
                                            </option>
                                            {REQUIREMENT_OPTIONS.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="svc-status" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Current Status
                                            </label>
                                            <select
                                                id="svc-status"
                                                name="current_status"
                                                defaultValue=""
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            >
                                                <option value="">Select Current Status</option>
                                                {STATUS_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="svc-timeline" className="block text-xs font-bold text-[#1e3557] mb-1">
                                                Project Timeline
                                            </label>
                                            <select
                                                id="svc-timeline"
                                                name="timeline"
                                                defaultValue=""
                                                className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                            >
                                                <option value="">Select Timeline</option>
                                                {TIMELINE_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="svc-message" className="block text-xs font-bold text-[#1e3557] mb-1">
                                            Challenge Description <span className="text-red-600">*</span>
                                        </label>
                                        <textarea
                                            id="svc-message"
                                            name="message"
                                            required
                                            rows={3}
                                            placeholder="Briefly describe your product, intended use, or regulatory challenge..."
                                            className="w-full rounded-md border border-[#cfd8e6] bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0e2448] outline-none focus:border-[#0e2448] focus:bg-white focus:ring-1 focus:ring-[#0e2448]"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="svc-brochure"
                                            className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#b6c3d8] bg-[#f8fafd] px-4 py-2.5 text-xs font-semibold text-[#3e516b] hover:bg-white transition-colors"
                                        >
                                            <Upload className="h-4 w-4 text-[#b48c46]" />
                                            <span>
                                                {selectedFileName
                                                    ? `Selected: ${selectedFileName}`
                                                    : "Optional Brochure Upload (PDF, DOC, DOCX)"}
                                            </span>
                                            <input
                                                id="svc-brochure"
                                                name="brochure_file_name"
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                className="sr-only"
                                                onChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || "")}
                                            />
                                        </label>
                                    </div>

                                    <FormConsent id="svc-consent" />

                                    {errorMessage && (
                                        <div className="flex items-start gap-2 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 border border-red-200">
                                            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group flex w-full items-center justify-center gap-2 rounded-md bg-[#0e2448] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#0a192f] disabled:opacity-60"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                <span>Submitting Assessment Request...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Request my preliminary regulatory assessment</span>
                                                <ArrowRight className="h-4 w-4 text-[#d4b06a] transition-transform duration-300 group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </button>

                                    <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#5c6f88] pt-1">
                                        <Lock className="h-3.5 w-3.5 text-[#b48c46]" />
                                        <span>Your product information will be treated confidentially.</span>
                                    </p>
                                </form>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
