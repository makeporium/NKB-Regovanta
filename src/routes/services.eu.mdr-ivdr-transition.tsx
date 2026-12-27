import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/mdr-ivdr-transition")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MDD to MDR & IVDD to IVDR Transition Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "Structured legacy device transition from MDD/AIMDD to EU MDR (2017/745) and IVDD to EU IVDR (2017/746): gap assessments, dossier remediation, QMS alignment, and Notified Body readiness.",
      },
      { property: "og:title", content: "MDD to MDR & IVDD to IVDR Transition Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Legacy medical device and IVD transition planning, gap remediation, and Notified Body readiness under EU MDR and IVDR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/mdr-ivdr-transition" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MDD to MDR & IVDD to IVDR Transition Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Legacy medical device and IVD transition planning, gap remediation, and Notified Body readiness under EU MDR and IVDR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/mdr-ivdr-transition" }],
  }),
  component: EUMdrIvdrTransitionPage,
});

function EUMdrIvdrTransitionPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Legacy Directive Transition",
        h1: "MDD to MDR & IVDD to IVDR Transition Consulting",
        heroSummary:
          "Migrating legacy products from the former MDD/AIMDD or IVDD directives into Regulation (EU) 2017/745 (MDR) and (EU) 2017/746 (IVDR) requires portfolio prioritization, technical file remediation, updated clinical/performance evidence, and proactive Notified Body coordination.",
        heroImage: euHeroImg,
        heroImageAlt: "MDD to MDR and IVDD to IVDR Transition Consulting",
        ctaLabel: "Plan Your Transition Roadmap",
        overviewHeading: "Maintaining Uninterrupted EU Market Continuity",
        overviewParagraphs: [
          "While transitional provisions provide breathing room for qualifying legacy devices, strict conditions apply - including active QMS compliance, ongoing post-market surveillance, zero unacceptable safety risks, and restrictions on significant design or intended-purpose changes.",
          "NKB Regovanta turns legacy portfolios into structured, prioritized transition roadmaps so high-revenue SKUs remediate efficiently, obsolete SKUs are retired cleanly, and Notified Body submissions meet current expectations on the first review cycle.",
        ],
        highlightTitle: "Critical Transition Safeguards",
        highlightPoints: [
          "SKU-by-SKU portfolio triage and reclassification audit",
          "Gap assessment across Technical Files, GSPR, CER/PER & ISO 14971",
          "Strict control over design changes affecting legacy status",
          "Early QMS, PRRC, PMS & EUDAMED alignment",
        ],
        pillarsHeading: "Transition & Remediation Services",
        pillarsSubheading:
          "End-to-end support from legacy file audit through MDR/IVDR certificate issuance.",
        pillars: [
          {
            title: "Portfolio Triage & Reclassification",
            desc: "Evaluate every legacy SKU against Annex VIII MDR/IVDR rules to identify up-classified devices, rationalized families, or retirement candidates.",
          },
          {
            title: "Legacy Technical File Gap Audit",
            desc: "Benchmark existing MDD/IVDD dossiers against Annex II/III, GSPR, state-of-the-art standards, and current Notified Body expectations.",
          },
          {
            title: "CER / PER Evidence Remediation",
            desc: "Close clinical evaluation gaps, replace legacy equivalence arguments where invalid, and build robust IVDR PER documentation.",
          },
          {
            title: "QMS, PMS & Vigilance Upgrade",
            desc: "Embed MDR/IVDR-mandated PMS Plans, PSURs, PMCF/PMPF, PRRC duties, and economic operator procedures into ISO 13485.",
          },
          {
            title: "Notified Body Application Prep",
            desc: "Compile complete, formatted submission packages aligned with target Notified Body review checklists to reduce round-by-round delays.",
          },
          {
            title: "Labeling, UDI & EUDAMED Migration",
            desc: "Transition packaging, symbols, IFUs, Basic UDI-DI assignments, and actor/device registrations cleanly into MDR/IVDR compliance.",
          },
        ],
        checklistHeading: "Legacy Transition Readiness Checklist",
        checklistItems: [
          "Confirmed MDR / IVDR risk class for every SKU in the portfolio",
          "Gap analysis comparing legacy directive files to Annex II & III",
          "Verified compliance with transitional legacy-device conditions",
          "Updated ISO 14971 risk files and harmonized standard test summaries",
          "Upgraded CER (MDR) or PER (IVDR) with PMCF/PMPF plans",
          "Formal PRRC appointment, QMS update & EAR agreement in place",
        ],
        faqs: [
          {
            q: "Can legacy MDD/IVDD equivalence data still be used for MDR?",
            a: "Only when strict technical, biological, and clinical equivalence criteria and full technical file access requirements are satisfied under EU MDR Annex XIV.",
          },
          {
            q: "Why do many IVDs jump from self-declaration to Notified Body review under IVDR?",
            a: "IVDR Annex VIII introduced stricter risk-based rules that reclassified the majority of previously self-declared IVDD products into Class B, C, or D requiring Notified Body conformity assessment.",
          },
          {
            q: "Should we start PMS and EUDAMED alignment before certification?",
            a: "Yes. Legacy devices continuing under transition provisions must already fulfill applicable post-market surveillance, vigilance, and registration obligations.",
          },
        ],
        relatedLinks: [
          { label: "Change Assessment", to: "/services/eu/change-assessment" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
          { label: "EU MDR 2017/745 Overview", to: "/services/eu/eu-mdr-2017-745-regulatory-consulting" },
        ],
      }}
    />
  );
}
