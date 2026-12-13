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
      <section className="border-t border-border bg-surface py-10 lg:py-14" aria-labelledby="related-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 id="related-heading" className="text-xl font-extrabold text-navy">
              Related services and guides
            </h2>
            <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-white">
              {related.map((link) => (
                <li key={link.to}>
                  <Link to={link.to as "/"} className="flex items-center justify-between gap-3 p-4 hover:bg-surface">
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-accent">{link.kind}</span>
                      <span className="block text-sm font-semibold text-navy">{link.label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {!hasOwnForm && (
            <div id="enquire" className="card-elevated p-6">
              <h2 className="text-xl font-extrabold text-navy">Talk to a regulatory specialist</h2>
              <p className="mb-5 mt-1 text-sm text-muted-foreground">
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
