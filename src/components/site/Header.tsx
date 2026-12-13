import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Menu, X, ChevronDown, ChevronRight, ArrowRight, Mail, Phone, Linkedin, Twitter } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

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

type NavChild = { to: string; label: string; note?: string; flag?: string };
type NavItem = {
  to: string;
  label: string;
  /** Pages reached through this service. Shown in the detail panel when the item is hovered. */
  children?: NavChild[];
  childrenTitle?: string;
};

const countryChildren: NavChild[] = supportedCountriesNav.map((c) => ({
  to: c.to,
  label: c.name,
  note: c.auth,
  flag: c.code,
}));

const mdsapChildren: NavChild[] = [
  { to: "/services/mdsap/strategy-scope", label: "MDSAP Strategy & Scope" },
  { to: "/services/mdsap/gap-assessment", label: "Gap Assessment" },
  { to: "/services/mdsap/qms-alignment", label: "QMS Alignment" },
  { to: "/services/mdsap/process-readiness", label: "Process Readiness" },
  { to: "/services/mdsap/design-controls", label: "Design Controls" },
  { to: "/services/mdsap/production-supplier-validation", label: "Production & Supplier Validation" },
  { to: "/services/mdsap/complaint-vigilance", label: "Complaints & Vigilance" },
  { to: "/services/mdsap/capa-remediation", label: "CAPA Remediation" },
  { to: "/services/mdsap/audit-documentation", label: "Audit Documentation" },
  { to: "/services/mdsap/mock-audits", label: "Mock Audits" },
  { to: "/services/mdsap/jurisdiction-readiness", label: "Jurisdiction Readiness" },
  { to: "/services/mdsap/post-certification", label: "Post-Certification Support" },
];

const cosmeticsChildren: NavChild[] = [
  { to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance", label: "EU Cosmetics Compliance", note: "EU Responsible Person, CPNP", flag: "eu" },
  { to: "/industries/cosmetics/india-cosmetics-regulatory-compliance", label: "India Cosmetics Compliance", note: "CDSCO cosmetics rules", flag: "in" },
  { to: "/industries/cosmetics/india/cosmetic-manufacturing-license-in-india", label: "India: Manufacturing Licence", flag: "in" },
  { to: "/industries/cosmetics/india/cosmetics-registration-for-importers-in-india", label: "India: Importer Registration", flag: "in" },
  { to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance", label: "UK Cosmetics Compliance", note: "UK Responsible Person, SCPN", flag: "gb" },
  { to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance", label: "USA Cosmetics Compliance", note: "FDA & MoCRA", flag: "us" },
];

const serviceCategories: { category: string; items: NavItem[] }[] = [
  {
    category: "Regulatory & Market Access",
    items: [
      {
        to: "/services/global-medical-device-ivd-regulatory-affairs-consulting",
        label: "Global Medical Device & IVD Registration",
        childrenTitle: "Registration by country",
        children: countryChildren,
      },
      { to: "/services/drug-device-combination-product-consulting", label: "Drug-Device Combination Product Consulting" },
      { to: "/services/medical-device-ivd-regulatory-due-diligence", label: "Regulatory Due Diligence for Devices & IVDs" },
      {
        to: "/industries/cosmetics-regulatory-compliance-support",
        label: "Cosmetics Regulatory & Market Access",
        childrenTitle: "Cosmetics by market",
        children: cosmeticsChildren,
      },
      { to: "/services/drug-licenses-importers-india-form-10-form-41", label: "Drug Licenses for Importers (Form 41/10)" },
      { to: "/services/global-market-access-consulting-medical-devices", label: "Market Access Strategy" },
      { to: "/services/pharmaceutical-cleanroom-manufacturing-equipment", label: "Manufacturing & Facilities" },
    ],
  },
  {
    category: "Quality, Technical & Special Approvals",
    items: [
      { to: "/services/iso-13485-implementation-certification-consulting", label: "ISO 13485 & QMS" },
      {
        to: "/services/mdsap-audit-readiness-consulting",
        label: "MDSAP Audit Readiness",
        childrenTitle: "MDSAP services",
        children: mdsapChildren,
      },
      { to: "/services/medical-device-technical-documentation-consulting", label: "Technical Documentation & DHF" },
      { to: "/services/medical-device-audit-compliance-support", label: "Audit & Compliance Support" },
      { to: "/services/wpc-approval-wireless-medical-devices-india", label: "WPC Wireless Device Approval" },
      { to: "/services/pc-pndt-registration-consultant-certificate-india", label: "PC-PNDT Certificate" },
      { to: "/services/iec-ad-code-registration-india", label: "IEC & AD Code Registration" },
    ],
  },
];

const allServiceItems: NavItem[] = serviceCategories.flatMap((category) => category.items);
/** The detail panel shows this item's pages until another item with pages is hovered. */
const DEFAULT_ACTIVE = allServiceItems.find((item) => item.children)?.to ?? "";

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
  const [mobileOpenItem, setMobileOpenItem] = useState<string | null>(null);
  const [activeService, setActiveService] = useState(DEFAULT_ACTIVE);
  const activeItem = allServiceItems.find((item) => item.to === activeService && item.children);
  // Hover intent: switching the detail panel waits ~100 ms so sweeping the mouse across the menu toward the panel
  // does not flip it between items.
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previewService = (to: string) => {
    if (previewTimer.current) clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => setActiveService(to), 100);
  };
  const cancelPreview = () => {
    if (previewTimer.current) clearTimeout(previewTimer.current);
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
              <a href="#" aria-label="Twitter" className="hover:text-white/80 transition-colors">
                <Twitter className="h-3.5 w-3.5 fill-current" />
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

            {/* Services mega menu: two columns of services + a detail panel that follows the hovered item */}
            <div className="group relative" onMouseLeave={() => { cancelPreview(); setActiveService(DEFAULT_ACTIVE); }}>
              <Link
                to="/services"
                className={`${linkClass} inline-flex items-center gap-1`}
                activeProps={{ className: "text-navy font-semibold" }}
                activeOptions={{ exact: false }}
              >
                Services <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>

              <div className="invisible absolute -left-12 top-full z-50 w-[940px] max-w-[calc(100vw-2rem)] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl overscroll-contain max-h-[calc(100vh-95px)] overflow-y-auto">
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-x-5 gap-y-2">
                    {serviceCategories.map((cat, i) => (
                      <div key={i} className="flex flex-col">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b3a96] pb-2 mb-1.5 border-b border-gray-100 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0b3a96]" />
                          {cat.category}
                        </div>
                        <div className="space-y-0.5">
                          {cat.items.map((s) => {
                            const isActive = Boolean(s.children) && activeService === s.to;
                            return (
                              <Link
                                key={s.to}
                                to={s.to}
                                onMouseEnter={() => s.children && previewService(s.to)}
                                onMouseLeave={cancelPreview}
                                onFocus={() => s.children && setActiveService(s.to)}
                                className={`group/item flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition-all hover:bg-blue-50/70 hover:text-navy ${
                                  isActive ? "bg-blue-50 text-navy" : "text-foreground/80"
                                }`}
                              >
                                <span className="leading-snug">{s.label}</span>
                                {s.children ? (
                                  <ChevronRight className={`ml-1 h-3.5 w-3.5 shrink-0 transition-all ${isActive ? "text-[#0b3a96]" : "text-gray-400"}`} />
                                ) : (
                                  <ChevronRight className="ml-1 h-3.5 w-3.5 shrink-0 text-gray-300 opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:text-[#0b3a96] group-hover/item:opacity-100" />
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {/* Detail panel */}
                    {activeItem && (
                      <div className="flex flex-col rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/60 to-white p-3.5">
                        <div className="mb-2 flex items-center justify-between gap-2 border-b border-blue-100 pb-2">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b3a96]">{activeItem.childrenTitle}</span>
                          <Link to={activeItem.to} className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#0b3a96] hover:text-[#082b70]">
                            Overview <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="max-h-[360px] space-y-0.5 overflow-y-auto pr-1">
                          {activeItem.children!.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[12.5px] font-medium text-navy/85 transition-all hover:bg-white hover:text-navy hover:shadow-xs"
                            >
                              {child.flag && (
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={`/flags/w40/${child.flag}.png`}
                                  srcSet={`/flags/w80/${child.flag}.png 2x`}
                                  alt=""
                                  width={22}
                                  height={14}
                                  className="h-3.5 w-[22px] shrink-0 rounded-xs border border-gray-200 object-cover shadow-2xs"
                                />
                              )}
                              <span className="flex min-w-0 flex-col">
                                <span className="truncate font-semibold leading-tight">{child.label}</span>
                                {child.note && <span className="truncate text-[10px] leading-tight text-navy/60">{child.note}</span>}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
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

            {/* Markets Dropdown with Flags */}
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
                    {allServiceItems.map((s) => (
                      <div key={s.to} className="flex flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            to={s.to}
                            onClick={() => setOpen(false)}
                            className="text-sm font-medium text-foreground/70 hover:text-navy"
                            activeProps={{ className: "text-navy font-bold" }}
                          >
                            {s.label}
                          </Link>
                          {s.children && (
                            <button
                              type="button"
                              aria-label={`Show ${s.childrenTitle}`}
                              aria-expanded={mobileOpenItem === s.to}
                              onClick={() => setMobileOpenItem(mobileOpenItem === s.to ? null : s.to)}
                              className="shrink-0 rounded-md p-1.5 text-navy/70 hover:bg-blue-50"
                            >
                              <ChevronDown className={`h-4 w-4 transition-transform ${mobileOpenItem === s.to ? "rotate-180" : ""}`} />
                            </button>
                          )}
                        </div>
                        {s.children && mobileOpenItem === s.to && (
                          <div className="ml-2 mt-2 flex flex-col space-y-2 border-l-2 border-blue-100 pl-3">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0b3a96]">{s.childrenTitle}</span>
                            {s.children.map((child) => (
                              <Link
                                key={child.to}
                                to={child.to}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2 text-[13px] font-medium text-foreground/75 hover:text-navy"
                                activeProps={{ className: "text-navy font-bold" }}
                              >
                                {child.flag && (
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    src={`/flags/w40/${child.flag}.png`}
                                    alt=""
                                    width={18}
                                    height={12}
                                    className="h-3 w-[18px] shrink-0 rounded-xs border border-gray-200 object-cover"
                                  />
                                )}
                                <span>{child.label}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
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
