import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight, MessageCircle } from "lucide-react";
import coverage from "@/generated/schema-coverage.json";
import { SITE_PAGES } from "@/lib/siteIndex";
import { SLUG_RENAMES } from "@/lib/slugRenames";
import { getRelatedLinks } from "@/lib/relatedLinks";
import { EnquiryForm, Field, inputClass } from "@/components/site/EnquiryForm";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { PRODUCT_TYPE_OPTIONS, SERVICE_OPTIONS, TARGET_MARKET_OPTIONS, whatsappUrl } from "@/lib/enquiryOptions";

const ORIGIN = "https://www.nkbregovanta.com";
const COVERAGE = coverage as Record<string, { service: boolean; breadcrumb: boolean; form: boolean }>;
const TOP_LEVEL: Record<string, string> = { services: "Services", industries: "Industries" };

/** True for pages that get breadcrumbs / related links / the inline form. */
export function isServicePath(path: string) {
  return /^\/(services|industries)\/.+/.test(path);
}

function usePageTitle(path: string): string {
  const title = useRouterState({
    select: (s) => {
      const metas = s.matches[s.matches.length - 1]?.meta as Array<{ title?: string } | undefined> | undefined;
      return metas?.find((m) => m && typeof m.title === "string")?.title;
    },
  });
  const cleaned = title?.replace(/\s*[|–-]\s*NKB Regovanta.*$/i, "").trim();
  return cleaned || SITE_PAGES.find((p) => p.route === path)?.title || path.split("/").pop() || "";
}

function trail(path: string, currentTitle: string) {
  const segments = path.split("/").filter(Boolean);
  const known = new Map(SITE_PAGES.map((p) => [p.route, p.title]));
  const crumbs: { label: string; to: string }[] = [{ label: "Home", to: "/" }];
  for (let i = 1; i <= segments.length; i++) {
    const route = "/" + segments.slice(0, i).join("/");
    if (i === segments.length) crumbs.push({ label: currentTitle, to: route });
    else if (i === 1) crumbs.push({ label: TOP_LEVEL[segments[0]!] ?? known.get(route) ?? segments[0]!, to: route });
    else if (known.has(route)) crumbs.push({ label: known.get(route)!, to: route });
    else if (SLUG_RENAMES[route] && known.has(SLUG_RENAMES[route]!)) {
      // Hub that moved to a descriptive URL: breadcrumb points at the new address.
      crumbs.push({ label: known.get(SLUG_RENAMES[route]!)!, to: SLUG_RENAMES[route]! });
    }
  }
  return crumbs;
}

/** Visible breadcrumb + BreadcrumbList (only when the page does not already ship one). DEV-17 */
export function ServiceBreadcrumbs({ path }: { path: string }) {
  const title = usePageTitle(path);
  const crumbs = trail(path, title);
  const needsSchema = !COVERAGE[path]?.breadcrumb;

  return (
    <>
      {needsSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: crumbs.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.label,
                item: c.to === "/" ? `${ORIGIN}/` : `${ORIGIN}${c.to}`,
              })),
            }),
          }}
        />
      )}
      <nav aria-label="Breadcrumb" className="border-b border-border bg-white">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-2.5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          {crumbs.map((crumb, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li key={crumb.to} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="max-w-[60vw] truncate font-semibold text-navy">
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.to as "/"} className="hover:text-accent hover:underline">
                    {crumb.label}
                  </Link>
                )}
                {!last && <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

const BENCHMARK_PILLARS = [
  { value: "2018", label: "Experience Since", sub: "Regulatory & Quality Practice" },
  { value: "550+", label: "Projects Delivered", sub: "Filings, QMS & Testing" },
  { value: "31+", label: "Global Clients", sub: "Devices, IVDs & Cosmetics" },
  { value: "15+", label: "Countries Covered", sub: "India, US, EU, UK, CA, AU, GCC" },
];

const AUTHORITY_RIBBON = [
  "CDSCO India · MDR 2017",
  "US FDA · 510(k), De Novo & MoCRA",
  "EU MDR 2017/745 & IVDR",
  "UK MHRA & UKRP",
  "Health Canada MDL / MDEL",
  "Australia TGA ARTG",
  "Brazil ANVISA",
  "Saudi Arabia SFDA",
  "ISO 13485 & MDSAP QMS",
  "Global Cosmetics · EU CPNP & India COS-1/2",
];

/** Highlighted benchmark strip + continuous calm authority marquee used across service & India pages. */
export function RegulatoryBenchmarkRibbon() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-t border-[#c29b57]/30 py-8 sm:py-10">
      <div className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[#3b82f6]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#c29b57]/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {BENCHMARK_PILLARS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-4.5 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]"
            >
              <div className="font-display text-3xl sm:text-[36px] font-black tracking-tight text-white leading-none">
                {item.value}
              </div>
              <div className="mt-2 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#e7c985]">
                {item.label}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-blue-100/80">{item.sub}</div>
            </div>
          ))}
        </div>

        <div className="marquee-pause-on-hover relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] py-2.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0a1d3c] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0f2c59] to-transparent" />
          <div className="animate-marquee-slow items-center gap-5 px-4">
            {[...Array(2)].flatMap((_, loopIdx) =>
              AUTHORITY_RIBBON.map((tag) => (
                <span
                  key={`${loopIdx}-${tag}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1 text-[11px] font-bold text-blue-100/95"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c985]" />
                  <span>{tag}</span>
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Related links block + inline enquiry form + missing Service JSON-LD. DEV-08, DEV-09 */
export function ServiceRelatedAndForm({ path }: { path: string }) {
  const title = usePageTitle(path);
  const related = getRelatedLinks(path);
  const entry = COVERAGE[path];
  const needsServiceSchema = entry && !entry.service;
  const hasOwnForm = entry?.form;

  return (
    <>
      {needsServiceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: title,
              url: `${ORIGIN}${path}`,
              provider: { "@id": `${ORIGIN}/#organization` },
            }),
          }}
        />
      )}
      <RegulatoryBenchmarkRibbon />
      <section
        className="relative overflow-hidden border-t border-[#dce4f0] bg-gradient-to-br from-[#f3f7fd] via-[#f8fafd] to-[#fdf8ee] py-12 lg:py-16"
        aria-labelledby="related-heading"
      >
        <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[#c29b57]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-4 w-[3px] bg-[#c29b57]" aria-hidden="true" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b48c46]">
                Next Regulatory Pathways
              </span>
            </div>
            <h2 id="related-heading" className="text-2xl sm:text-[26px] font-extrabold text-navy tracking-tight">
              Related services and guides
            </h2>
            <ul className="mt-5 space-y-2.5">
              {related.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to as "/"}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#dce4f0] bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c29b57]/60 hover:bg-[#fafcff] hover:shadow-md"
                  >
                    <span>
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#b48c46]">
                        {link.kind}
                      </span>
                      <span className="mt-0.5 block text-sm sm:text-[15px] font-bold text-navy group-hover:text-[#0b3a96] transition-colors">
                        {link.label}
                      </span>
                    </span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[#c29b57] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {!hasOwnForm && (
            <div
              id="enquire"
              className="rounded-2xl border border-[#dce4f0] border-t-[3px] border-t-[#c29b57] bg-white p-6 sm:p-7 shadow-lg"
            >
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-navy tracking-tight">
                Talk to a regulatory specialist
              </h2>
              <p className="mb-5 mt-1.5 text-sm text-muted-foreground">
                Tell us about your product and target market. We aim to reply within 24 business hours.
              </p>
              <EnquiryForm subject={`Service page enquiry: ${title}`} submitLabel="Send Enquiry" formName="service_page">
                <input type="hidden" name="source_page" value={`${ORIGIN}${path}`} />
                <Field id="sp-name" label="Name *">
                  <input id="sp-name" name="name" type="text" required className={inputClass} />
                </Field>
                <Field id="sp-email" label="Email *">
                  <input id="sp-email" name="email" type="email" required className={inputClass} />
                </Field>
                <Field id="sp-phone" label="Phone" wide>
                  <div className="flex h-10 items-stretch gap-2">
                    <CountryCodeSelect name="countryCode" />
                    <input id="sp-phone" name="phone" type="tel" className={`${inputClass} h-full`} />
                  </div>
                </Field>
                <Field id="sp-service" label="Service of interest">
                  <select id="sp-service" name="service" className={inputClass} defaultValue="">
                    <option value="">Select service</option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="sp-market" label="Target market">
                  <select id="sp-market" name="target_market" className={inputClass} defaultValue="">
                    <option value="">Select market</option>
                    {TARGET_MARKET_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="sp-product" label="Product type" wide>
                  <select id="sp-product" name="product_type" className={inputClass} defaultValue="">
                    <option value="">Select product type</option>
                    {PRODUCT_TYPE_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="sp-message" label="Message *" wide>
                  <textarea id="sp-message" name="message" required rows={3} className={inputClass} />
                </Field>
              </EnquiryForm>
              <a
                href={whatsappUrl(`Hello NKB Regovanta, I am enquiring about: ${title}`)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Prefer WhatsApp? Chat with us
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
