import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Bits";
import { groupPagesBySection } from "@/lib/siteIndex";

export const Route = createFileRoute("/site-map")({
  head: () => ({
    meta: [
      { title: "Sitemap | All Pages | NKB Regovanta" },
      {
        name: "description",
        content:
          "Browse every page on the NKB Regovanta website in one place: services, industries, markets, case studies, regulatory insights and company information.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/site-map" }],
  }),
  component: SiteMapPage,
});

function SiteMapPage() {
  const groups = groupPagesBySection();
  return (
    <>
      <PageHero
        compact
        eyebrow="Sitemap"
        title="All Pages on NKB Regovanta"
        description="Every public page on the website, grouped by section. Looking for something specific? Try search."
      >
        <Link
          to="/search"
          className="inline-flex w-fit items-center rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground hover:bg-navy-deep"
        >
          Search the website
        </Link>
      </PageHero>

      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {groups.map(([section, pages]) => (
            <div key={section}>
              <h2 className="border-b border-border pb-2 text-xl font-bold text-navy">
                {section} <span className="text-sm font-normal text-muted-foreground">({pages.length})</span>
              </h2>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {pages.map((page) => (
                  <li key={page.route}>
                    <Link
                      to={page.route as "/"}
                      className="text-sm text-slate-700 hover:text-accent hover:underline"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
