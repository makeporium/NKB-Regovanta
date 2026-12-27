import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR PMCF Strategy & Evaluation Reports | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU MDR Annex XIV Part B Post-Market Clinical Follow-Up (PMCF) plans, MDCG 2020-7/2020-8 templates, registries, clinical surveys, and PMCF evaluation reports.",
      },
      { property: "og:title", content: "EU MDR PMCF Strategy & Evaluation Reports | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Design proportionate, audit-ready EU MDR PMCF plans, physician surveys, and PMCF evaluation reports linked to your CER and PSUR.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR PMCF Strategy & Evaluation Reports | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU MDR PMCF plans, surveys, registries, and evaluation reports linked to CER and PSUR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/post-market-clinical-follow-up-pmcf-strategy-and-execution",
      },
    ],
  }),
  component: EUPmcfPage,
});

function EUPmcfPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · EU MDR Annex XIV Part B",
        h1: "Post-Market Clinical Follow-Up (PMCF) Strategy & Execution",
        heroSummary:
          "PMCF is a mandatory, proactive process under EU MDR (2017/745) that continuously confirms safety and performance throughout a device's expected lifetime. NKB Regovanta builds MDCG 2020-7 / 2020-8 aligned PMCF plans, high-quality survey protocols, and defensible PMCF evaluation reports.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR Post-Market Clinical Follow-Up PMCF Strategy",
        ctaLabel: "Build Your PMCF Plan",
        overviewHeading: "Proportionate Clinical Follow-Up That Satisfies Notified Bodies",
        overviewParagraphs: [
          "Under EU MDR Annex XIV Part B, passive complaint monitoring is never enough on its own. Manufacturers must actively collect clinical experience data to confirm safety and performance, detect emerging risks, identify systematic misuse, and verify the continued acceptability of identified residual risks.",
          "Rather than defaulting to unnecessarily expensive clinical trials, we match each residual risk or data gap to the right proportionate PMCF activity - from general literature/registry screening to structured Level 4 user surveys or dedicated Level 1-2 PMCF studies.",
        ],
        highlightTitle: "Core PMCF Objectives Under MDR",
        highlightPoints: [
          "Confirm clinical safety and performance over expected lifetime",
          "Identify previously unknown side effects and monitor known risks",
          "Ensure continued acceptability of the benefit-risk ratio",
          "Detect possible systematic misuse or off-label use patterns",
        ],
        pillarsHeading: "PMCF Strategy & Execution Services",
        pillarsSubheading:
          "End-to-end documentation and data-collection workflows seamlessly connected to your CER and PSUR.",
        pillars: [
          {
            title: "PMCF Applicability & Gap Assessment",
            desc: "Review CER conclusions and ISO 14971 residual risks to determine whether specific PMCF activities or a documented justification applies.",
          },
          {
            title: "MDCG 2020-7 PMCF Plan Authoring",
            desc: "Draft structured PMCF plans detailing general and specific methods, rationales, reference standards, endpoints, and update cycles.",
          },
          {
            title: "Clinical Survey & Registry Design",
            desc: "Develop unbiased, statistically sound clinician/patient survey questionnaires and registry data-extraction protocols.",
          },
          {
            title: "MDCG 2020-8 Evaluation Reports",
            desc: "Analyze collected clinical experience, adverse events, and literature updates inside clear, audit-ready PMCF Evaluation Reports.",
          },
          {
            title: "CER, Risk & PSUR Integration",
            desc: "Feed verified PMCF outcomes directly into your Clinical Evaluation Report, Risk Management File, IFU, and PSUR.",
          },
          {
            title: "NB Clinical Reviewer Defense",
            desc: "Respond to Notified Body questions challenging sample sizes, survey methodology, or PMCF waiver justifications.",
          },
        ],
        checklistHeading: "PMCF Readiness Checklist",
        checklistItems: [
          "MDCG 2020-7 structured PMCF Plan aligned with device intended purpose",
          "Explicit mapping of residual risks & CER gaps to PMCF methods",
          "Validated clinician/user survey or registry protocol (where applicable)",
          "Defined endpoints, acceptance criteria & sample-size rationale",
          "MDCG 2020-8 PMCF Evaluation Report linked to CER, Risk & PSUR",
        ],
        faqs: [
          {
            q: "Can a manufacturer claim PMCF is not applicable for a device?",
            a: "Only in limited cases where safety and performance are already fully established across the device's lifetime, supported by a robust, written clinical justification inside the CER and PMS Plan.",
          },
          {
            q: "Are simple customer satisfaction surveys accepted as PMCF?",
            a: "No. Notified Bodies reject generic marketing or satisfaction questionnaires; surveys must capture specific clinical safety, performance, and adverse-event endpoints.",
          },
          {
            q: "How does PMCF connect to the PSUR?",
            a: "Main findings from the PMCF Evaluation Report are mandatory inputs summarized directly inside Periodic Safety Update Reports (PSURs) for Class IIa, IIb, and III devices.",
          },
        ],
        relatedLinks: [
          { label: "EU MDR CER Strategy", to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy" },
          { label: "EU PMS & Vigilance", to: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "IVDR PMPF Strategy", to: "/services/eu/ivdr-pmpf" },
        ],
      }}
    />
  );
}
