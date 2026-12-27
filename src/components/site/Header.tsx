import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Mail,
  Phone,
  Linkedin,
} from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import navSubpages from "@/generated/nav-subpages.json";

import imgGlobal from "@/assets/services/international-global.optimized.webp";
import imgCosmetics from "@/assets/services/cosmetics.optimized.webp";
import imgIndustryPharma from "@/assets/industry-pharma.optimized.webp";
import imgAdvisory from "@/assets/services/strategic-advisory.optimized.webp";
import imgCdsco from "@/assets/services/cdsco-india.optimized.webp";
import imgMarkets from "@/assets/Futuristic Globe Cityscape at Dawn.optimized.webp";
import imgMfgEquipment from "@/assets/mfg-pharma-equipment.optimized.webp";
import imgIso from "@/assets/services/qms-iso.optimized.webp";
import imgMdsap from "@/assets/mdsap.optimized.webp";
import imgDocs from "@/assets/mfg-compliance-support.optimized.webp";
import imgDocInspect from "@/assets/industry-medical.optimized.webp";
import imgAllied from "@/assets/services/allied-india.optimized.webp";
import imgEuMdrDevice from "@/assets/eu-mdr-device.optimized.webp";
import imgIndiaWorld from "@/assets/Global Network Map with Golden Connections.optimized.webp";
import imgUsaFda from "@/assets/usa-fda.optimized.webp";

const supportedCountriesNav = [
  { name: "India", code: "in", auth: "CDSCO Registration", to: "/services/cdsco-medical-device-registration-india" },
  { name: "USA", code: "us", auth: "FDA 510(k) & US Agent", to: "/services/us-fda-medical-device-regulatory-consulting" },
  { name: "EU", code: "eu", auth: "CE Marking MDR/IVDR", to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
  { name: "UK", code: "gb", auth: "MHRA & UKRP Services", to: "/services/uk-mhra-medical-device-registration-ukca" },
  { name: "Canada", code: "ca", auth: "Health Canada MDL", to: "/services/health-canada-medical-device-licensing-consulting" },
  { name: "Australia", code: "au", auth: "TGA ARTG Inclusion", to: "/services/australia-tga-medical-device-registration-consulting" },
  { name: "Brazil", code: "br", auth: "ANVISA Registration", to: "/services/brazil-anvisa-medical-device-registration-consulting" },
  { name: "Saudi Arabia", code: "sa", auth: "SFDA Medical Devices", to: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
  { name: "UAE", code: "ae", auth: "MOHAP Medical Approval", to: "/services/uae-mohap-medical-device-registration-consulting" },
  { name: "New Zealand", code: "nz", auth: "Medsafe WAND & Agent", to: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
];

/** One entry in the cascading Services menu. `children` open in a flyout beside the item. */
type NavNode = {
  to: string;
  label: string;
  note?: string;
  flag?: string;
  menuOnly?: boolean;
  isOverview?: boolean;
  children?: NavNode[];
  desc?: string;
  previewImage?: string;
  previewSummary?: string;
};

// Sub-pages are generated at build time from the route files (scripts/generate_nav.cjs).
const subpages = (prefix: string): NavNode[] | undefined => {
  const list = (navSubpages as Record<string, { to: string; label: string }[]>)[prefix];
  return list && list.length > 0 ? list : undefined;
};

const COUNTRY_SECTION: Record<string, string> = {
  in: "/services/india/",
  us: "/services/usa/",
  eu: "/services/eu/",
  gb: "/services/uk/",
  ca: "/services/canada/",
  au: "/services/australia/",
  br: "/services/brazil/",
  sa: "/services/saudi-arabia/",
  ae: "/services/uae/",
  nz: "/services/new-zealand/",
};

const INDIA_IMPORTER_MD_ROUTES = [
  "/services/india/class-a-import-registration-as-per-gsr-777e",
  "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
  "/services/india/investigational-devices-in-govt-hospitals-forms-md-18-md-19",
  "/services/india/patient-personal-use-device-import-forms-md-20-md-21",
  "/services/india/md-42-medical-device-registration-certificate",
];

const INDIA_IMPORTER_IVD_ROUTES = [
  "/services/india/test-license-for-ivd-devices-forms-md-16-md-17",
  "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25",
  "/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
];

const INDIA_MANUFACTURER_MD_ROUTES = [
  "/services/india/class-a-manufacturing-registration-gsr-777e",
  "/services/india/class-a-and-b-manufacturing-forms-md-3-and-md-5",
  "/services/india/class-c-and-d-manufacturing-forms-md-7-and-md-9",
  "/services/india/loan-licenses-for-class-a-and-b-forms-md-4-and-md-6",
  "/services/india/loan-licenses-for-class-c-and-d-forms-md-8-and-md-10",
  "/services/india/free-sale-certificate-fsc",
  "/services/india/market-standing-certificate-msc",
  "/services/india/neutral-code-certificate-special-code",
  "/services/india/non-conviction-certificate-ncc",
  "/services/india/medical-device-licensing-and-regulatory-approvals-in-india",
];

const INDIA_MANUFACTURER_IVD_ROUTES = [
  "/services/india/ivd-clinical-performance-evaluations-forms-md-24-md-25",
  "/services/india/import-authorization-for-novel-ivds-md-26-and-md-27",
];

function buildIndiaCategoryNodes(): NavNode[] {
  const indiaAll = subpages("/services/india/") ?? [];
  const byRoute = new Map(indiaAll.map((item) => [item.to, item]));
  const pick = (routes: string[]) => routes.map((r) => byRoute.get(r)).filter((x): x is NavNode => Boolean(x));

  const assigned = new Set([
    ...INDIA_IMPORTER_MD_ROUTES,
    ...INDIA_IMPORTER_IVD_ROUTES,
    ...INDIA_MANUFACTURER_MD_ROUTES,
    "/services/india/authorized-agent-in-india",
  ]);
  const extraImporterMd: NavNode[] = [];
  const extraImporterIvd: NavNode[] = [];
  const extraManufacturer: NavNode[] = [];
  for (const item of indiaAll) {
    if (assigned.has(item.to)) continue;
    if (/manufactur|loan|fsc|msc|neutral|non-conviction/i.test(item.to)) extraManufacturer.push(item);
    else if (/ivd|diagnostic/i.test(item.to)) extraImporterIvd.push(item);
    else extraImporterMd.push(item);
  }

  return [
    {
      to: "#india-for-importer",
      label: "For Importer",
      note: "Medical Devices & IVD Import Pathways",
      menuOnly: true,
      children: [
        {
          to: "/india-regulatory-services/medical-device-for-importer",
          label: "Medical Device Regulatory Services",
          note: "MD-14/15, GSR 777(E) & Import Clearances",
          children: [
            ...pick(INDIA_IMPORTER_MD_ROUTES),
            ...extraImporterMd,
            { to: "/services/drug-licenses-importers-india-form-10-form-41", label: "Drug Licenses for Importers (Form 41/10)" },
          ],
        },
        {
          to: "/india-regulatory-services/diagnostic-kit",
          label: "In-Vitro Diagnostic Regulatory Services",
          note: "MD-14/15, MD-16/17, MD-24/25 & MD-26/27",
          children: [...pick(INDIA_IMPORTER_IVD_ROUTES), ...extraImporterIvd],
        },
      ],
    },
    {
      to: "#india-for-manufacturer",
      label: "For Manufacturer",
      note: "Medical Devices & IVD Mfg Pathways",
      menuOnly: true,
      children: [
        {
          to: "/india-regulatory-services/medical-device-for-manufacturer",
          label: "Medical Device Regulatory Services",
          note: "MD-3/5/7/9, Loan Licences & Certificates",
          children: [...pick(INDIA_MANUFACTURER_MD_ROUTES), ...extraManufacturer],
        },
        {
          to: "/india-regulatory-services/in-vitro-diagnostic-ivd-for-manufacturer",
          label: "In-Vitro Diagnostic Regulatory Services",
          note: "IVD Mfg MD-5/9, Loan MD-6/10 & MD-24/25",
          children: [
            ...pick(INDIA_MANUFACTURER_IVD_ROUTES),
            { to: "/services/iso-13485-implementation-certification-consulting", label: "ISO 13485 & QMS Certification" },
            { to: "/services/cdsco-medical-device-registration-india", label: "SUGAM & CDSCO Registration" },
          ],
        },
      ],
    },
    {
      to: "/services/india/authorized-agent-in-india",
      label: "Authorized Agent in India",
      note: "AIR Representation, SUGAM & Approvals",
      children: [
        {
          to: "/services/india/authorized-agent-in-india",
          label: "Independent Authorized Agent Overview",
        },
        {
          to: "/india-regulatory-services/medical-device-for-importer",
          label: "Independent AIR & Importer Strategy",
        },
        {
          to: "/services/india/medical-device-licensing-and-regulatory-approvals-in-india",
          label: "CDSCO Licensing & AIR Services",
        },
        ...pick([
          "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
          "/services/india/class-a-import-registration-as-per-gsr-777e",
          "/services/india/md-42-medical-device-registration-certificate",
        ]),
        { to: "/india-regulatory-services/diagnostic-kit", label: "In-Vitro Diagnostic Regulatory Services" },
        { to: "/services/wpc-approval-wireless-medical-devices-india", label: "WPC Wireless Device Approval" },
        { to: "/services/iec-ad-code-registration-india", label: "IEC & AD Code Registration" },
      ],
    },
  ];
}

const COUNTRY_OVERVIEW_NOTE: Record<string, string> = {
  in: "Main CDSCO India Hub",
  us: "Main US FDA Hub",
  eu: "Main EU MDR/IVDR Hub",
  gb: "Main UK MHRA Hub",
  ca: "Main Health Canada Hub",
  au: "Main TGA ARTG Hub",
  br: "Main ANVISA Brazil Hub",
  sa: "Main SFDA Saudi Hub",
  ae: "Main MOHAP / EDE Hub",
  nz: "Main Medsafe NZ Hub",
};

const countryNodes: NavNode[] = supportedCountriesNav.map((c) => {
  const baseChildren = c.code === "in" ? buildIndiaCategoryNodes() : subpages(COUNTRY_SECTION[c.code] ?? "");
  const overviewItem: NavNode = {
    to: c.to,
    label: "Overview & Core Services",
    note: COUNTRY_OVERVIEW_NOTE[c.code] ?? `Main ${c.name} Hub`,
    flag: c.code,
    isOverview: true,
  };
  const children = baseChildren && baseChildren.length > 0 ? [overviewItem, ...baseChildren] : undefined;
  return { to: c.to, label: c.name, note: c.auth, flag: c.code, ...(children ? { children } : {}) };
});

const cosmeticsIndia = subpages("/industries/cosmetics/india/");
const cosmeticsNodes: NavNode[] = [
  {
    to: "#cosmetics-europe",
    label: "Europe",
    note: "EU 1223/2009 & UK OPSS",
    menuOnly: true,
    children: [
      { to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance", label: "European Union", note: "EC 1223/2009, CPNP & EU RP", flag: "eu" },
      { to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance", label: "United Kingdom", note: "UK OPSS SCPN & UK RP", flag: "gb" },
    ],
  },
  {
    to: "#cosmetics-north-america",
    label: "North America",
    note: "US FDA MoCRA, California & Canada",
    menuOnly: true,
    children: [
      { to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance", label: "United States", note: "FD&C Act & Federal Labelling", flag: "us" },
      { to: "/industries/cosmetics/mocra-compliance-usa-cosmetics", label: "MoCRA Compliance (US)", note: "FEI, Product Listing & AE Records", previewImage: imgUsaFda },
      { to: "/industries/cosmetics/california-cosmetics-regulatory-compliance", label: "California (US)", note: "Prop 65, CSCP & Toxic-Free Act", flag: "us-ca" },
      { to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance", label: "Canada", note: "Health Canada CNF & Hotlist", flag: "ca" },
    ],
  },
  {
    to: "#cosmetics-asia-pacific",
    label: "Asia-Pacific",
    note: "India, China, Japan, Korea, Taiwan, ASEAN & AU",
    menuOnly: true,
    children: [
      {
        to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
        label: "India (CDSCO COS-1/2 & Mfg)",
        note: "COS-1/COS-2, COS-8 & BIS",
        flag: "in",
        ...(cosmeticsIndia ? { children: cosmeticsIndia } : {}),
      },
      { to: "/industries/cosmetics/china-cosmetics-regulatory-compliance", label: "China", note: "CSAR, NMPA & IECIC Screening", flag: "cn" },
      { to: "/industries/cosmetics/japan-cosmetics-regulatory-compliance", label: "Japan", note: "PMD Act, MAH & Quasi-Drugs", flag: "jp" },
      { to: "/industries/cosmetics/south-korea-cosmetics-regulatory-compliance", label: "South Korea", note: "MFDS Functional & KPTA EDI", flag: "kr" },
      { to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance", label: "Taiwan", note: "TFDA Portal & Phased PIF", flag: "tw" },
      { to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance", label: "ASEAN", note: "ACD PIF, BPOM/Halal, HSA & NPRA", flag: "asean" },
      { to: "/industries/cosmetics/australia-cosmetics-regulatory-compliance", label: "Australia", note: "AICIS, SUSMP & ACCC Labels", flag: "au" },
    ],
  },
  {
    to: "#cosmetics-other-regions",
    label: "Other Regions",
    note: "GCC, South Africa, Brazil & Andean (CAN)",
    menuOnly: true,
    children: [
      { to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance", label: "GCC / Middle East", note: "GSO 1943, SFDA GHAD & UAE Montaji", flag: "gcc" },
      { to: "/industries/cosmetics/south-africa-cosmetics-regulatory-compliance", label: "South Africa", note: "SANS 289/1585, CTFA & SAHPRA", flag: "za" },
      { to: "/industries/cosmetics/brazil-mercosur-cosmetics-regulatory-compliance", label: "Brazil & Mercosur", note: "ANVISA RDC 907 & Grau 1/2", flag: "br" },
      { to: "/industries/cosmetics/andean-community-can-cosmetics-regulatory-compliance", label: "Andean Community (CAN)", note: "Decision 833 & NSO (CO/PE/EC/BO)", flag: "can" },
    ],
  },
  {
    to: "/industries/cosmetics/all-international-cosmetic-markets",
    label: "All International Markets",
    note: "Compare All 17+ Global Cosmetics Regimes",
  },
];

const mdsapNodes = subpages("/services/mdsap/");

const serviceCategories: { category: string; items: NavNode[] }[] = [
  {
    category: "Regulatory & Market Access",
    items: [
      {
        to: "/services/global-medical-device-ivd-regulatory-affairs-consulting",
        label: "Global Medical Device & IVD Registration",
        desc: "CDSCO India, US FDA, EU MDR/IVDR, UK MHRA & TGA",
        previewImage: imgGlobal,
        previewSummary:
          "Country-specific classification, testing strategies, multi-market dossiers, local representation, and global submissions.",
        children: countryNodes,
      },
      {
        to: "/industries/cosmetics-regulatory-compliance-support",
        label: "Cosmetics Regulatory & Market Access",
        desc: "EU CPNP, UK SCPN, US MoCRA, India COS-1/2 & APAC",
        previewImage: imgCosmetics,
        previewSummary:
          "Full INCI formula audits, CPSR/PIF safety files, Responsible Person services, and compliant label reviews across 17+ markets.",
        children: cosmeticsNodes,
      },
      {
        to: "/services/drug-device-combination-product-consulting",
        label: "Drug-Device Combination Product Consulting",
        desc: "US FDA 21 CFR Part 4, EU MDR Art. 117 & DHF",
        previewImage: imgIndustryPharma,
        previewSummary:
          "Primary mode of action assessment, Notified Body opinions, ISO 14971 risk files, and coordinated bridging studies.",
      },
      {
        to: "/services/medical-device-ivd-regulatory-due-diligence",
        label: "Regulatory Due Diligence for Devices & IVDs",
        desc: "M&A dossier audits, QMS maturity & gap checks",
        previewImage: imgAdvisory,
        previewSummary:
          "Decision-grade technical file gap assessments, regulatory risk evaluation, and compliance roadmaps for acquisitions.",
      },
      {
        to: "/services/drug-licenses-importers-india-form-10-form-41",
        label: "Drug Licenses for Importers (Form 41/10)",
        desc: "CDSCO Registration Certificate, Form 10 & PMF/DMF",
        previewImage: imgCdsco,
        previewSummary:
          "End-to-end Indian drug import site registration, Form 10/10-A import licences, and CDSCO query defense.",
      },
      {
        to: "/services/global-market-access-consulting-medical-devices",
        label: "Market Access Strategy",
        desc: "Multi-country sequencing, budgets & launch plans",
        previewImage: imgMarkets,
        previewSummary:
          "Structured market prioritisation, dossier reuse planning, and evidence mapping for faster global commercial rollout.",
      },
      {
        to: "/services/pharmaceutical-cleanroom-manufacturing-equipment",
        label: "Manufacturing & Facilities",
        desc: "cGMP pharma machinery & SS 304/316 cleanroom units",
        previewImage: imgMfgEquipment,
        previewSummary:
          "GMP-aligned stainless steel cleanroom furniture, blenders, conveyors, and regulated healthcare facility systems.",
      },
    ],
  },
  {
    category: "Quality, Technical & Special Approvals",
    items: [
      {
        to: "/services/iso-13485-implementation-certification-consulting",
        label: "ISO 13485 & QMS",
        desc: "ISO 13485, FDA QMSR, SOPs & audit readiness",
        previewImage: imgIso,
        previewSummary:
          "Practical quality manual creation, SOP rollout, internal audits, and certification readiness aligned with FDA QMSR.",
      },
      {
        to: "/services/mdsap-audit-readiness-consulting",
        label: "MDSAP Audit Readiness",
        desc: "Single-audit compliance across US, CA, BR, AU & JP",
        previewImage: imgMdsap,
        previewSummary:
          "Audit preparation uniting FDA, Health Canada, ANVISA, TGA, and PMDA quality system rules into one audit cycle.",
        ...(mdsapNodes ? { children: mdsapNodes } : {}),
      },
      {
        to: "/services/medical-device-technical-documentation-consulting",
        label: "Design History File (DHF) & Design Documentation Services for Medical Devices",
        desc: "DMF, PMF, STED, eSTAR, GSPR, CER, PER & BEP",
        previewImage: imgDocs,
        previewSummary:
          "Expert regulatory writing for technical files, clinical evaluations, performance reports, and ISO 14971 risk files.",
      },
      {
        to: "/services/medical-device-audit-compliance-support",
        label: "Audit & Compliance Support",
        desc: "Mock inspections, CAPA & nonconformity defense",
        previewImage: imgDocInspect,
        previewSummary:
          "Hands-on mock inspections, root-cause CAPA remediation, and audit defense for CDSCO, FDA, and Notified Bodies.",
      },
      {
        to: "/services/wpc-approval-wireless-medical-devices-india",
        label: "WPC Wireless Device Approval",
        desc: "Equipment Type Approval (ETA) & RF compliance",
        previewImage: imgAllied,
        previewSummary:
          "Spectrum applicability checks, RF test coordination, and WPC ETA licensing for Bluetooth/Wi-Fi connected devices.",
      },
      {
        to: "/services/pc-pndt-registration-consultant-certificate-india",
        label: "PC-PNDT Certificate",
        desc: "Statutory Form A/B imaging device registration",
        previewImage: imgEuMdrDevice,
        previewSummary:
          "Dedicated compliance support under the PC-PNDT Act, 1994 for ultrasound, imaging systems, and diagnostic centres.",
      },
      {
        to: "/services/iec-ad-code-registration-india",
        label: "IEC & AD Code Registration",
        desc: "DGFT IEC & ICEGATE port customs registration",
        previewImage: imgIndiaWorld,
        previewSummary:
          "Fast-track DGFT Import Export Code and ICEGATE Authorised Dealer code registrations across Indian ports.",
      },
    ],
  },
];

const allServiceItems: NavNode[] = serviceCategories.flatMap((category) => category.items);

function NavFlag({ code, small = false }: { code: string; small?: boolean }) {
  const sizeClass = small ? "h-3 w-[18px]" : "h-3.5 w-[22px]";
  const svgProps = {
    viewBox: "0 0 22 14",
    width: small ? 18 : 22,
    height: small ? 12 : 14,
    "aria-hidden": true as const,
    className: `${sizeClass} shrink-0 rounded-xs border border-gray-200`,
  };

  if (code === "cn") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#DE2910" />
        <polygon points="4.2,2.1 4.8,3.9 6.6,3.9 5.1,5.0 5.7,6.8 4.2,5.7 2.7,6.8 3.3,5.0 1.8,3.9 3.6,3.9" fill="#FFDE00" />
        <circle cx="8.1" cy="2.0" r="0.65" fill="#FFDE00" />
        <circle cx="9.2" cy="3.5" r="0.65" fill="#FFDE00" />
        <circle cx="9.2" cy="5.3" r="0.65" fill="#FFDE00" />
        <circle cx="8.1" cy="6.8" r="0.65" fill="#FFDE00" />
      </svg>
    );
  }
  if (code === "tw") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#FE0000" />
        <rect width="11" height="7.5" fill="#000095" />
        <circle cx="5.5" cy="3.75" r="2.2" fill="#FFFFFF" />
        <circle cx="5.5" cy="3.75" r="1.35" fill="#000095" />
        <circle cx="5.5" cy="3.75" r="1.05" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === "za") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="5.2" fill="#E03C31" />
        <rect y="8.8" width="22" height="5.2" fill="#001489" />
        <polygon points="0,0 9.5,7 0,14" fill="#000000" />
        <polygon points="0,0 2.6,0 10.6,5.3 22,5.3 22,8.7 10.6,8.7 2.6,14 0,14 8.2,7" fill="#FFFFFF" />
        <polygon points="0,0.8 1.9,0.8 10.2,6.1 22,6.1 22,7.9 10.2,7.9 1.9,13.2 0,13.2 7.5,7" fill="#007749" />
        <polygon points="0,2.4 5.7,7 0,11.6" fill="#FFB81C" />
        <polygon points="0,3.2 4.6,7 0,10.8" fill="#000000" />
      </svg>
    );
  }
  if (code === "asean") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#0033A0" />
        <circle cx="11" cy="7" r="4.6" fill="#FFFFFF" />
        <circle cx="11" cy="7" r="4.0" fill="#ED1C24" />
        <path d="M9.4,4.2 L12.6,4.2 L12.0,9.8 L10.0,9.8 Z" fill="#FCD116" />
        <rect x="9.6" y="6.6" width="2.8" height="0.8" fill="#ED1C24" />
      </svg>
    );
  }
  if (code === "gcc") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#006C35" />
        <polygon points="11,2.2 15.2,4.6 15.2,9.4 11,11.8 6.8,9.4 6.8,4.6" fill="none" stroke="#F2C94C" strokeWidth="1.2" />
        <circle cx="11" cy="7" r="1.9" fill="#F2C94C" />
      </svg>
    );
  }
  if (code === "can") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#007A3D" />
        <circle cx="11" cy="7" r="3.6" fill="none" stroke="#F2A900" strokeWidth="1.15" />
        <polygon points="11,4.2 13.6,8.8 8.4,8.8" fill="#F2A900" />
      </svg>
    );
  }
  if (code === "us-ca") {
    return (
      <svg {...svgProps}>
        <rect width="22" height="14" fill="#FFFFFF" />
        <rect y="11.2" width="22" height="2.8" fill="#B71234" />
        <polygon points="3.3,2.0 3.7,3.1 4.9,3.1 3.9,3.8 4.3,4.9 3.3,4.2 2.3,4.9 2.7,3.8 1.7,3.1 2.9,3.1" fill="#B71234" />
        <rect x="7" y="9.2" width="8.5" height="1.4" rx="0.7" fill="#3B873E" />
        <ellipse cx="11.3" cy="7.2" rx="3.4" ry="1.8" fill="#7A4928" />
        <circle cx="8.1" cy="6.6" r="1.1" fill="#7A4928" />
        <rect x="8.6" y="7.8" width="1.1" height="1.7" fill="#7A4928" />
        <rect x="12.7" y="7.8" width="1.1" height="1.7" fill="#7A4928" />
      </svg>
    );
  }

  return (
    <img
      loading="lazy"
      decoding="async"
      src={`/flags/w40/${code}.png`}
      srcSet={`/flags/w80/${code}.png 2x`}
      alt=""
      width={small ? 18 : 22}
      height={small ? 12 : 14}
      className={`${sizeClass} shrink-0 rounded-xs border border-gray-200 object-cover`}
    />
  );
}

/**
 * Cascading flyout: the list of a hovered item's sub-pages, shown right beside it. A row with its own sub-pages
 * opens the next level beside this panel (aligned to the panel's top so it never runs off the bottom).
 * `path` holds the hovered item at each depth.
 */
function FlyoutPanel({
  items,
  depth,
  path,
  onHover,
  onSelectGroup,
}: {
  items: NavNode[];
  depth: number;
  path: string[];
  onHover: (depth: number, to: string) => void;
  onSelectGroup: (depth: number, to: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [flipLeft, setFlipLeft] = useState(false);
  const open = items.find((item) => item.children && path[depth] === item.to);
  const widthClass = depth === 1 ? "w-[265px]" : depth === 2 ? "w-[255px]" : "w-[295px]";

  useEffect(() => {
    if (!open?.children || !panelRef.current) {
      setFlipLeft(false);
      return;
    }
    const rect = panelRef.current.getBoundingClientRect();
    setFlipLeft(rect.right + 295 > window.innerWidth - 12);
  }, [open?.to, open?.children]);

  return (
    <div ref={panelRef} className="relative">
      <div
        className={`max-h-[calc(100vh-14rem)] ${widthClass} overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-white p-2 shadow-2xl`}
      >
        {items.map((item) => {
          const active = path[depth] === item.to && Boolean(item.children);
          const rowClass = item.isOverview
            ? "flex w-full items-center gap-2.5 rounded-lg border border-blue-100 bg-[#f0f5fc] px-2.5 py-2 text-left text-[12.5px] font-bold text-[#0b3a96] transition-colors hover:border-[#0b3a96]/30 hover:bg-[#e4edf9]"
            : `flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors hover:bg-blue-50/80 hover:text-navy ${
                active ? "bg-blue-50 text-navy" : "text-navy/85"
              }`;
          const rowContent = (
            <>
              {item.flag ? (
                <NavFlag code={item.flag} />
              ) : (
                item.previewImage && (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.previewImage}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 shrink-0 rounded-md border border-[#dce4f0] object-cover"
                  />
                )
              )}
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="leading-snug">{item.label}</span>
                {item.note && (
                  <span
                    className={`truncate text-[10px] leading-tight ${
                      item.isOverview ? "font-semibold text-[#0b3a96]/75" : "text-navy/55"
                    }`}
                  >
                    {item.note}
                  </span>
                )}
              </span>
              {item.isOverview ? (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0b3a96]" />
              ) : (
                item.children && <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${active ? "text-[#0b3a96]" : "text-gray-400"}`} />
              )}
            </>
          );
          if (item.menuOnly) {
            return (
              <button
                key={item.to}
                type="button"
                aria-expanded={active}
                onClick={() => onSelectGroup(depth, item.to)}
                onMouseEnter={() => onHover(depth, item.to)}
                onFocus={() => onHover(depth, item.to)}
                className={rowClass}
              >
                {rowContent}
              </button>
            );
          }
          return (
            <div key={item.to} className={item.isOverview ? "mb-1.5 border-b border-gray-100 pb-1.5" : undefined}>
              <Link
                to={item.to}
                onMouseEnter={() => onHover(depth, item.to)}
                onFocus={() => onHover(depth, item.to)}
                className={rowClass}
              >
                {rowContent}
              </Link>
            </div>
          );
        })}
      </div>
      {open?.children && (
        <div className={`absolute top-0 ${flipLeft ? "right-full pr-1.5" : "left-full pl-1.5"}`}>
          <FlyoutPanel items={open.children} depth={depth + 1} path={path} onHover={onHover} onSelectGroup={onSelectGroup} />
        </div>
      )}
    </div>
  );
}

function MobileNavTree({
  items,
  openKeys,
  toggle,
  onNavigate,
  level = 0,
}: {
  items: NavNode[];
  openKeys: string[];
  toggle: (key: string) => void;
  onNavigate: () => void;
  level?: number;
}) {
  return (
    <div className={level === 0 ? "flex flex-col space-y-3" : "ml-2 mt-2 flex flex-col space-y-2 border-l-2 border-blue-100 pl-3"}>
      {items.map((item) => {
        const isOpen = openKeys.includes(item.to);
        const leadingMedia = item.flag ? (
          <NavFlag code={item.flag} small />
        ) : (
          item.previewImage && (
            <img
              loading="lazy"
              decoding="async"
              src={item.previewImage}
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 shrink-0 rounded-sm border border-[#dce4f0] object-cover"
            />
          )
        );
        return (
          <div key={item.to} className="flex flex-col">
            <div className="flex items-center justify-between gap-2">
              {item.menuOnly ? (
                <button
                  type="button"
                  onClick={() => toggle(item.to)}
                  className={`flex flex-1 items-center gap-2 text-left font-medium text-foreground/75 hover:text-navy ${level === 0 ? "text-sm" : "text-[13px]"}`}
                >
                  {leadingMedia}
                  <span>{item.label}</span>
                </button>
              ) : (
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className={`flex items-center gap-2 hover:text-navy ${
                    item.isOverview
                      ? "rounded-md bg-[#f0f5fc] px-2 py-1 text-[13px] font-bold text-[#0b3a96]"
                      : `font-medium text-foreground/75 ${level === 0 ? "text-sm" : "text-[13px]"}`
                  }`}
                  activeProps={{ className: "text-navy font-bold" }}
                >
                  {leadingMedia}
                  <span>{item.label}</span>
                  {item.isOverview && <ArrowRight className="h-3 w-3 shrink-0 text-[#0b3a96]" />}
                </Link>
              )}
              {item.children && (
                <button
                  type="button"
                  aria-label={`Show pages under ${item.label}`}
                  aria-expanded={isOpen}
                  onClick={() => toggle(item.to)}
                  className="shrink-0 rounded-md p-1.5 text-navy/70 hover:bg-blue-50"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              )}
            </div>
            {item.children && isOpen && (
              <MobileNavTree items={item.children} openKeys={openKeys} toggle={toggle} onNavigate={onNavigate} level={level + 1} />
            )}
          </div>
        );
      })}
    </div>
  );
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/industries", label: "Industries" },
  { to: "/about", label: "About Us" },
  { to: "/insights", label: "Global Regulatory Insights" },
  { to: "/case-studies", label: "Case Studies" },
];

const linkClass =
  "whitespace-nowrap text-[13px] xl:text-[13.5px] 2xl:text-sm font-medium text-foreground/80 transition-colors hover:text-navy";

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMarketsOpen, setMobileMarketsOpen] = useState(false);
  const [mobileOpenKeys, setMobileOpenKeys] = useState<string[]>([]);
  const toggleMobileKey = (key: string) =>
    setMobileOpenKeys((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));
  // Hovered item at each depth of the Services menu (depth 0 = the two main columns).
  const [menuPath, setMenuPath] = useState<string[]>([]);
  // Hover intent: switching to another item waits ~120 ms, so sliding the mouse into an open flyout
  // does not accidentally open a neighbouring item's flyout on the way.
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverMenu = (depth: number, to: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMenuPath((p) => [...p.slice(0, depth), to]), 120);
  };
  const openMenuImmediate = (depth: number, to: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setMenuPath((p) => [...p.slice(0, depth), to]);
  };
  const closeMenu = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setMenuPath([]);
  };


  return (
    <>
      <div className="bg-navy-deep text-white text-xs py-2 border-b border-white/10 hidden md:block">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4 lg:gap-6">
            <a href="mailto:contact@nkbregovanta.com" className="flex items-center gap-1.5 hover:text-white/80 transition-colors">
              <Mail className="h-3.5 w-3.5" />
              <span>contact@nkbregovanta.com</span>
            </a>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-white/70" />
              <a href="tel:+919180351425" className="hover:text-white/80 transition-colors">
                +91 91803 51425
              </a>
              <span className="text-white/30">|</span>
              <a href="tel:+919513699000" className="hover:text-white/80 transition-colors">
                +91 95136 99000
              </a>
              <span className="text-white/30">|</span>
              <a href="tel:+918400039062" className="hover:text-white/80 transition-colors">
                +91 84000 39062
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60">India Based. Globally Connected.</span>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/company/nkb-regovanta-solutions-private-limited/?viewAsMember=true" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white/80 transition-colors">
                <Linkedin className="h-3.5 w-3.5 fill-current" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="NKB Regovanta home" className="shrink-0 mr-3.5 xl:mr-7 flex items-center">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-3 lg:gap-3.5 xl:gap-5 2xl:gap-6 lg:flex shrink-0">
            <Link to="/" className={linkClass} activeProps={{ className: "text-navy font-semibold" }}>
              Home
            </Link>

            {/* Services: two columns with thumbnail pics and original cascading flyouts */}
            <div className="group relative" onMouseLeave={closeMenu}>
              <Link
                to="/services"
                className={`${linkClass} inline-flex items-center gap-1`}
                activeProps={{ className: "text-navy font-semibold" }}
                activeOptions={{ exact: false }}
              >
                Services <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>

              <div className="invisible absolute -left-24 top-full z-50 w-[680px] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 items-start">
                    {serviceCategories.map((cat, i) => (
                      <div key={i} className="flex flex-col">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b3a96] pb-2 mb-2 border-b border-gray-100 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0b3a96]" />
                          {cat.category}
                        </div>
                        <div className="space-y-1">
                          {cat.items.map((item) => {
                            const isActive = menuPath[0] === item.to;
                            const hasOpenFlyout = Boolean(item.children) && isActive;
                            return (
                              <div key={item.to} className="relative">
                                <Link
                                  to={item.to}
                                  onMouseEnter={() => hoverMenu(0, item.to)}
                                  onFocus={() => hoverMenu(0, item.to)}
                                  className={`flex items-center justify-between gap-2.5 rounded-lg px-2 py-1.5 text-[12.5px] font-medium transition-colors ${
                                    isActive
                                      ? "bg-blue-50/75 text-[#0b3a96] font-semibold"
                                      : "text-foreground/85 hover:bg-blue-50/50 hover:text-navy"
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                    {item.previewImage && (
                                      <img
                                        src={item.previewImage}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        className="h-7 w-7 shrink-0 rounded-md border border-[#dce4f0] object-cover"
                                      />
                                    )}
                                    <span className="leading-snug">{item.label}</span>
                                  </div>
                                  {item.children && (
                                    <ChevronRight
                                      className={`ml-1 h-3.5 w-3.5 shrink-0 ${
                                        isActive ? "text-[#0b3a96]" : "text-gray-400"
                                      }`}
                                    />
                                  )}
                                </Link>

                                {hasOpenFlyout && item.children && (
                                  <div className="absolute left-full top-0 z-20 pl-1.5">
                                    <FlyoutPanel
                                      items={item.children}
                                      depth={1}
                                      path={menuPath}
                                      onHover={hoverMenu}
                                      onSelectGroup={openMenuImmediate}
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between bg-slate-50 -mx-5 -mb-5 p-3 px-5 rounded-b-2xl">
                    <span className="text-[11px] text-navy/70 font-medium">Full regulatory and market access suite</span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3a96] hover:text-[#082b70] transition-colors"
                    >
                      View All Services Directory <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Markets Dropdown with Flags (Original clean compact grid) */}
            <div className="group relative">
              <Link
                to="/markets"
                className={`${linkClass} inline-flex items-center gap-1`}
                activeProps={{ className: "text-navy font-semibold" }}
                activeOptions={{ exact: false }}
              >
                Markets <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              <div className="invisible absolute -left-16 top-full w-[490px] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 z-50">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b3a96] pb-2 mb-3 border-b border-gray-100 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0b3a96]" />
                      Countries We Support (10 Markets)
                    </span>
                    <span className="text-[10px] text-navy/60 font-semibold normal-case">Full Regulatory Clearance</span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {supportedCountriesNav.map((c) => (
                      <Link
                        key={c.code}
                        to={c.to}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-navy/85 hover:bg-blue-50/70 hover:text-navy transition-all"
                      >
                        <img loading="lazy" decoding="async"
                          src={`/flags/w40/${c.code}.png`}
                          srcSet={`/flags/w80/${c.code}.png 2x`}
                          alt={c.name}
                          className="w-5.5 h-3.5 object-cover rounded-xs border border-gray-200 shrink-0 shadow-2xs"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-[12.5px] leading-tight truncate text-navy">{c.name}</span>
                          <span className="text-[10px] text-navy/60 leading-tight truncate">{c.auth}</span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between bg-slate-50 -mx-5 -mb-5 p-3 px-5 rounded-b-2xl">
                    <span className="text-[11px] text-navy/70 font-medium">Global regulatory intelligence &amp; licensing</span>
                    <Link
                      to="/markets"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3a96] hover:text-[#082b70] transition-colors"
                    >
                      View All Markets Overview <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {nav.slice(1).map((n) => {
              if (n.to === "/insights") {
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className="insights-blinking-tab relative inline-flex items-center gap-1.5 px-2.5 py-1 xl:px-3 rounded-full border border-blue-400 font-bold text-[11.5px] xl:text-xs text-[#0b3a96] transition-transform hover:scale-105 whitespace-nowrap shrink-0"
                    activeProps={{ className: "ring-2 ring-[#0b3a96]" }}
                  >
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0b3a96] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0b3a96]" />
                    </span>
                    <span>{n.label}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={linkClass}
                  activeProps={{ className: "text-navy font-semibold" }}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 xl:gap-3 shrink-0 ml-auto lg:ml-3 xl:ml-6">
            <LanguageSwitcher variant="header" />
            <Link
              to="/contact"
              className="hidden rounded-md bg-navy px-3.5 py-2 text-xs xl:px-4.5 xl:py-2.5 xl:text-sm font-semibold text-white transition-colors hover:bg-navy-deep sm:inline-flex items-center gap-1.5 whitespace-nowrap shadow-xs"
            >
              Book Consultation
            </Link>
            <button
              className="lg:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-border bg-background lg:hidden shadow-lg absolute w-full max-h-[calc(100vh-112px)] overflow-y-auto">
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-sm font-medium text-foreground/80"
                activeProps={{ className: "text-navy font-bold" }}
              >
                Home
              </Link>

              <div className="border-b border-border flex flex-col">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between py-3 text-sm font-medium text-foreground/80 w-full text-left"
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="flex flex-col pb-3 pl-4 border-l-2 border-border ml-2 space-y-3 mt-1">
                    <MobileNavTree
                      items={allServiceItems}
                      openKeys={mobileOpenKeys}
                      toggle={toggleMobileKey}
                      onNavigate={() => setOpen(false)}
                    />
                    <Link
                      to="/services"
                      onClick={() => setOpen(false)}
                      className="text-sm font-bold text-[#0b3a96]"
                    >
                      All Services Directory →
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Markets Accordion */}
              <div className="border-b border-border flex flex-col">
                <button
                  onClick={() => setMobileMarketsOpen(!mobileMarketsOpen)}
                  className="flex items-center justify-between py-3 text-sm font-medium text-foreground/80 w-full text-left"
                >
                  Markets &amp; Supported Countries
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileMarketsOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileMarketsOpen && (
                  <div className="flex flex-col pb-3 pl-4 border-l-2 border-border ml-2 space-y-2 mt-1">
                    <Link
                      to="/markets"
                      onClick={() => setOpen(false)}
                      className="text-xs font-bold text-[#0b3a96] hover:underline mb-1"
                    >
                      All Supported Markets Overview →
                    </Link>
                    {supportedCountriesNav.map((c) => (
                      <Link
                        key={c.code}
                        to={c.to}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-navy"
                        activeProps={{ className: "text-navy font-bold" }}
                      >
                        <img loading="lazy" decoding="async"
                          src={`/flags/w40/${c.code}.png`}
                          alt={c.name}
                          className="w-4.5 h-3 object-cover rounded-xs border border-gray-200 shrink-0"
                        />
                        <span>{c.name} — <span className="text-xs text-navy/60">{c.auth}</span></span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {nav.slice(1).map((n) => {
                if (n.to === "/insights") {
                  return (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="insights-blinking-tab border-b border-border py-2.5 px-3 my-1 rounded-lg border border-blue-400 text-sm font-bold text-[#0b3a96] flex items-center justify-between"
                      activeProps={{ className: "text-navy font-extrabold" }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0b3a96] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0b3a96]" />
                        </span>
                        {n.label}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-[#0b3a96] text-white px-2 py-0.5 rounded-full">
                        Updates
                      </span>
                    </Link>
                  );
                }
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-3 text-sm font-medium text-foreground/80"
                    activeProps={{ className: "text-navy font-bold" }}
                  >
                    {n.label}
                  </Link>
                );
              })}

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium mt-1 text-foreground/80 border-b border-border"
                activeProps={{ className: "text-navy font-bold" }}
              >
                Book a Consultation / Contact
              </Link>

              <LanguageSwitcher variant="mobile" />

              <div className="pt-4 pb-2 space-y-2">
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Direct Call</div>
                <div className="flex flex-col gap-2 text-xs font-semibold text-navy">
                  <a href="tel:+919180351425" className="flex items-center gap-2 hover:text-[#0b3a96]">
                    <Phone className="h-3.5 w-3.5 text-[#0b3a96]" /> +91 91803 51425
                  </a>
                  <a href="tel:+919513699000" className="flex items-center gap-2 hover:text-[#0b3a96]">
                    <Phone className="h-3.5 w-3.5 text-[#0b3a96]" /> +91 95136 99000
                  </a>
                  <a href="tel:+918400039062" className="flex items-center gap-2 hover:text-[#0b3a96]">
                    <Phone className="h-3.5 w-3.5 text-[#0b3a96]" /> +91 84000 39062
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
