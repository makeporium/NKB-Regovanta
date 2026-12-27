import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/change-assessment")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR & IVDR Change Assessment | NKB Regovanta" },
      {
        name: "description",
        content:
          "Structured EU MDR and IVDR significant change assessments under Article 120/110 and MDCG guidance: evaluating design, intended purpose, software, supplier, and site modifications.",
      },
      { property: "og:title", content: "EU MDR & IVDR Change Assessment | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Determine whether device modifications trigger Notified Body notification or impact legacy transition eligibility under EU MDR and IVDR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/change-assessment" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR & IVDR Change Assessment | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU MDR and IVDR significant change assessments for design, intended purpose, software, and manufacturing modifications.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/change-assessment" }],
  }),
  component: EUChangeAssessmentPage,
});

function EUChangeAssessmentPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Lifecycle Change Control",
        h1: "EU MDR & IVDR Change Assessment & Significant Change Control",
        heroSummary:
          "Unplanned design, software, supplier, or labelling modifications can invalidate legacy MDD/IVDD transition eligibility or trigger mandatory Notified Body notifications. NKB Regovanta delivers documented regulatory change-impact assessments aligned with MDCG 2020-3 and MDCG 2022-6 principles.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR Regulatory Change Assessment",
        ctaLabel: "Assess a Planned Change",
        overviewHeading: "Protecting Active Certificates & Transition Status",
        overviewParagraphs: [
          "Every modification to a CE-marked medical device or IVD must be screened through your QMS change-control system before implementation. Under EU MDR and IVDR, certain changes - such as alterations in intended purpose, critical materials, sterilization methods, or software algorithms - carry major regulatory consequences.",
          "Our specialists document clear, evidence-backed decision trees distinguishing non-significant administrative updates from reportable changes requiring Notified Body review, supplemental V&V testing, CER/PER updates, or revised EUDAMED/UDI records.",
        ],
        highlightTitle: "High-Scrutiny Change Categories",
        highlightPoints: [
          "Intended purpose, indications, contraindications & target population",
          "Design architecture, materials, components & software algorithms",
          "Sterilization method, packaging barrier & shelf-life extensions",
          "Manufacturing sites, critical suppliers & quality system scope",
        ],
        pillarsHeading: "Change Assessment Service Scope",
        pillarsSubheading:
          "Defensible impact evaluations protecting both active MDR/IVDR certificates and legacy transition devices.",
        pillars: [
          {
            title: "Intended Purpose & Claims Screening",
            desc: "Verify whether updated marketing claims, clinical indications, or user environments alter risk classification or clinical evidence needs.",
          },
          {
            title: "Design, Material & Software Review",
            desc: "Assess hardware, raw material, biocompatibility, cybersecurity, and software release modifications against original verification baselines.",
          },
          {
            title: "Sterilization & Packaging Impact",
            desc: "Evaluate changes in sterilization cycles, sterile barrier materials, shelf-life claims, and transport validation requirements.",
          },
          {
            title: "Supplier & Manufacturing Site Changes",
            desc: "Determine Notified Body notification duties for relocated manufacturing sites, outsourced processes, or critical supplier swaps.",
          },
          {
            title: "Legacy Transition Eligibility Check",
            desc: "Apply MDCG significant-change flowcharts to confirm legacy MDD/IVDD devices retain transitional selling rights.",
          },
          {
            title: "Dossier, UDI & EUDAMED Updates",
            desc: "Map cascading updates across Technical Documentation, ISO 14971 risk files, CER/PER, IFU, UDI-DI triggers, and Declarations of Conformity.",
          },
        ],
        checklistHeading: "Change Assessment File Deliverables",
        checklistItems: [
          "Exact engineering/commercial description of the proposed change",
          "Side-by-side comparison against the cleared/certified baseline",
          "MDCG significant-change decision-tree evaluation",
          "Required testing, risk, biocompatibility, or clinical rationale updates",
          "Determination of Notified Body notification vs internal documentation",
          "UDI-DI / EUDAMED / DoC / labeling update action plan",
        ],
        faqs: [
          {
            q: "What makes a change 'significant' for legacy MDD/IVDD devices?",
            a: "Changes affecting intended purpose or materially altering design, safety, performance, or sterilization without being strictly required by authority corrective actions can disqualify legacy transition status.",
          },
          {
            q: "Can minor administrative updates still require documentation?",
            a: "Yes. Every change should be recorded inside QMS change control with a brief regulatory rationale demonstrating why no Notified Body notification was triggered.",
          },
          {
            q: "Does a change always require a new UDI-DI?",
            a: "Only when the change could lead to misidentification or altered traceability (such as version, model, sterility, or package quantity changes) under EU UDI triggering rules.",
          },
        ],
        relatedLinks: [
          { label: "MDR / IVDR Transition", to: "/services/eu/mdr-ivdr-transition" },
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
          { label: "EUDAMED & UDI Compliance", to: "/services/eu/eudamed-udi-and-economic-operator-compliance" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
        ],
      }}
    />
  );
}
