import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Clinical Evidence & CER | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA Clinical Evaluation Reports (CER), equivalence justifications, systematic literature reviews, benefit-risk analysis, and clinical audit readiness in Australia.",
      },
      { property: "og:title", content: "TGA Clinical Evidence & CER | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA Clinical Evaluation Reports (CER), equivalence justifications, systematic literature reviews, benefit-risk analysis, and clinical audit readiness.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Clinical Evidence & CER | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA Clinical Evaluation Reports (CER), equivalence justifications, systematic literature reviews, benefit-risk analysis, and clinical audit readiness.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-clinical-evidence-and-benefit-risk-strategy",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA Clinical Evidence & CER Consulting",
          description:
            "Clinical Evaluation Reports (CER) and clinical evidence strategy under Australian TGA guidelines.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Australia",
          },
        }),
      },
    ],
  }),
  component: AustraliaClinicalEvidencePage,
});

function AustraliaClinicalEvidencePage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Clinical Evaluation & Benefit-Risk",
        h1: "TGA Clinical Evidence & Benefit-Risk Strategy",
        heroSummary:
          "Clinical evidence must objectively substantiate intended purpose, safety, clinical performance, and overall benefit-risk. The depth required depends on device risk class, novelty, claims, technology maturity, comparable evidence, and whether TGA selects the application for audit.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA Clinical Evidence and Clinical Evaluation Reports",
        ctaLabel: "Review Your Clinical Evidence",
        overviewHeading: "Applying the Evidence-Sufficiency Test for TGA Audits",
        overviewParagraphs: [
          "We do not simply ask whether a Clinical Evaluation Report exists. We evaluate whether the clinical data is genuinely sufficient for the exact intended purpose, target patient population, risk profile, and marketing claims made in Australia - and whether it can withstand scrutiny during a TGA application audit.",
          "Our clinical regulatory specialists remediate EU MDR CERs for TGA Clinical Evidence Guidelines, build technical and clinical equivalence justifications, run systematic literature searches, and integrate PMCF and registry data into ongoing benefit-risk conclusions.",
        ],
        highlightTitle: "Common Clinical Audit Triggers",
        highlightPoints: [
          "Equivalence claimed without full technical, biological, and clinical alignment",
          "Marketing or IFU claims extending beyond published or investigation data",
          "Dated literature reviews lacking reproducible search and appraisal criteria",
          "Residual risks from ISO 14971 disconnected from CER benefit-risk conclusions",
        ],
        pillarsHeading: "Clinical Evidence Services",
        pillarsSubheading:
          "Structured CER authoring, equivalence defense, and TGA audit preparation.",
        pillars: [
          {
            title: "TGA Clinical Gap Assessment",
            desc: "Benchmark existing clinical files against the TGA Clinical Evidence Guidelines for your device class and intended use.",
          },
          {
            title: "Systematic Literature Reviews",
            desc: "Design reproducible search protocols, inclusion/exclusion criteria, and weighted scientific appraisal summaries.",
          },
          {
            title: "CER Drafting & Remediation",
            desc: "Author, update, or adapt EU MDR / legacy CERs into concise, audit-defensible Australian Clinical Evaluation Reports.",
          },
          {
            title: "Equivalence Justifications",
            desc: "Document comparable device technical, biological, and clinical equivalence with transparent gap mitigation.",
          },
          {
            title: "Benefit-Risk & ISO 14971 Link",
            desc: "Quantify residual clinical risk against demonstrated patient benefit across all claimed indications and contraindications.",
          },
          {
            title: "PMCF, Registries & Audit Defense",
            desc: "Integrate post-market clinical follow-up, registry outputs, and draft targeted responses to TGA clinical RFIs.",
          },
        ],
        tableHeading: "Clinical Evidence Expectations by Device Profile",
        tableHeaders: ["Device Profile", "Primary Evidence Route", "Audit Scrutiny Focus"],
        tableRows: [
          {
            col1: "Well-established Class IIa / IIb",
            col2: "Systematic literature + comparable device data",
            col3: "Relevance of literature to exact claims",
          },
          {
            col1: "Implantable / Class III / AIMD",
            col2: "Device-specific clinical data & long-term outcomes",
            col3: "Safety margins, survivorship & mandatory audit",
          },
          {
            col1: "Novel or first-in-class technology",
            col2: "Primary clinical investigation + benefit-risk file",
            col3: "Endpoint validity & clinical performance proof",
          },
          {
            col1: "Expanded indication or new claim",
            col2: "Targeted clinical supplement + updated CER",
            col3: "Substantiation for every newly added claim",
          },
        ],
        checklistHeading: "Clinical Evaluation Deliverables",
        checklistItems: [
          "TGA Clinical Evidence Guidelines gap matrix and remediation plan",
          "Reproducible systematic literature search protocol and appraisal logs",
          "Signed Clinical Evaluation Report (CER) aligned with Australian claims",
          "Comparable/equivalent device justification table (where relied upon)",
          "ISO 14971 residual risk and clinical benefit-risk reconciliation",
          "PMCF / registry evidence roadmap and clinical RFI response readiness",
        ],
        faqs: [
          {
            q: "Can we submit an EU MDR CER directly to TGA?",
            a: "An EU MDR CER is a strong starting point, but it should be reviewed for Australian terminology, exact ARTG intended purpose, TGA Clinical Evidence Guidelines alignment, and any Australian-specific claims or post-market registry data.",
          },
          {
            q: "When is primary clinical investigation data required?",
            a: "Novel, high-risk, implantable, or first-in-class devices without adequate comparable clinical data generally require device-specific clinical investigation evidence to substantiate safety and performance.",
          },
          {
            q: "How does clinical evidence link to risk management?",
            a: "Every clinical hazard, contraindication, and residual risk in ISO 14971 must be evaluated in the CER so the documented clinical benefit clearly outweighs residual risk.",
          },
        ],
        relatedLinks: [
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "Application Audit Defense & RFI", to: "/services/australia/tga-application-audit-defense-and-rfi-support" },
          { label: "Testing Strategy & Lab Coordination", to: "/services/australia/tga-testing-strategy-and-laboratory-coordination-australia" },
          { label: "Post-Market Surveillance Plans", to: "/services/australia/tga-post-market-surveillance-pms-plans" },
        ],
      }}
    />
  );
}
