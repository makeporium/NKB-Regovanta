import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-software-and-samd-regulatory-consulting",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR Software & SaMD Regulatory Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU MDR Medical Device Software (MDSW / SaMD) consulting: MDCG 2019-11 qualification, Rule 11 classification, IEC 62304, cybersecurity, AI/ML readiness, and CER authoring.",
      },
      { property: "og:title", content: "EU MDR Software & SaMD Regulatory Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Rule 11 classification, IEC 62304, cybersecurity, usability, and clinical evidence for EU MDSW / SaMD under EU MDR 2017/745.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-software-and-samd-regulatory-consulting",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR Software & SaMD Regulatory Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Rule 11 classification, IEC 62304, cybersecurity, and clinical evidence for EU MDSW / SaMD.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-software-and-samd-regulatory-consulting",
      },
    ],
  }),
  component: EUSoftwareSamdPage,
});

function EUSoftwareSamdPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · MDSW, SaMD & AI",
        h1: "EU MDR Software & SaMD Regulatory Consulting",
        heroSummary:
          "Standalone Medical Device Software (MDSW / SaMD), connected health apps, and AI-enabled clinical tools face strict classification under EU MDR Rule 11, lifecycle engineering standards (IEC 62304), cybersecurity mandates, and clinical validation expectations.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR Software and SaMD Regulatory Consulting",
        ctaLabel: "Discuss Your SaMD Strategy",
        overviewHeading: "Navigating MDCG 2019-11, Rule 11 & Software Compliance",
        overviewParagraphs: [
          "Under EU MDR (2017/745) and MDCG 2019-11 guidance, software qualifies as MDSW whenever it performs actions beyond simple storage, archival, communication, or lossless search to serve a medical purpose. Most diagnostic, monitoring, and decision-support software now lands in Class IIa, IIb, or III under Rule 11 - requiring Notified Body review.",
          "Our digital-health specialists align agile software engineering directly with IEC 62304 lifecycle files, MDCG 2019-16 cybersecurity requirements, IEC 62366-1 usability, clinical performance/evaluation reports, and post-release version change control.",
        ],
        highlightTitle: "Core EU MDSW / SaMD Requirements",
        highlightPoints: [
          "Qualification via MDCG 2019-11 & classification via Rule 11",
          "IEC 62304 software lifecycle & IEC 82304-1 health software controls",
          "Cybersecurity risk management & SBOM alignment (MDCG 2019-16)",
          "Clinical Evaluation (scientific validity, technical & clinical performance)",
        ],
        pillarsHeading: "SaMD & Digital Health Services",
        pillarsSubheading:
          "Connecting software engineering velocity with audit-ready EU MDR technical documentation.",
        pillars: [
          {
            title: "MDSW Qualification & Rule 11 Memo",
            desc: "Determine whether your app, platform, or AI module qualifies as MDSW and lock defensible Class I, IIa, IIb, or III classification.",
          },
          {
            title: "IEC 62304 Lifecycle Documentation",
            desc: "Structure software development plans, architecture, SRS, SOUP lists, unit/integration/system verification, and anomaly tracking.",
          },
          {
            title: "Cybersecurity & Privacy Governance",
            desc: "Align threat modeling, penetration testing summaries, SBOMs, patch policies, and GDPR interfaces with MDCG 2019-16.",
          },
          {
            title: "Usability & Human Factors (IEC 62366-1)",
            desc: "Evaluate UI workflows, alarm logic, use-error mitigation, and formative/summative usability validation files.",
          },
          {
            title: "Clinical Evaluation for Software",
            desc: "Author software-focused CERs covering valid clinical association, analytical/technical verification, and clinical validation.",
          },
          {
            title: "Agile Release & Change Control",
            desc: "Establish clear boundaries between routine bug patches, cybersecurity updates, and significant algorithm changes.",
          },
        ],
        checklistHeading: "EU MDSW Technical File Checklist",
        checklistItems: [
          "Documented MDCG 2019-11 qualification & Rule 11 classification rationale",
          "IEC 62304 software safety class & full lifecycle traceability matrix",
          "SOUP (Software of Unknown Provenance) inventory & risk analysis",
          "Cybersecurity risk file, vulnerability management & SBOM",
          "IEC 62366-1 usability engineering file and risk-control alignment",
          "Clinical Evaluation Report (CER) & post-market release monitoring plan",
        ],
        faqs: [
          {
            q: "Why do most SaMD apps land in Class IIa or higher under EU MDR?",
            a: "Rule 11 places software providing information used to take diagnostic or therapeutic decisions in at least Class IIa, and higher when serious or irreversible deterioration is possible.",
          },
          {
            q: "Do AI/ML medical devices also need to watch the EU AI Act?",
            a: "Yes. High-risk medical AI systems must coordinate EU MDR/IVDR conformity with applicable EU AI Act governance, data quality, transparency, and oversight requirements.",
          },
          {
            q: "How are cloud software versions handled for UDI?",
            a: "Major changes impacting safety, performance, or clinical functionality typically trigger a new UDI-DI, whereas minor maintenance updates may update only the UDI-PI.",
          },
        ],
        relatedLinks: [
          { label: "EU Qualification & Classification", to: "/services/eu/eu-mdr-and-ivdr-qualification-and-classification" },
          { label: "EU MDR CER Strategy", to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy" },
          { label: "EU Testing & Lab Coordination", to: "/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination" },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
        ],
      }}
    />
  );
}
