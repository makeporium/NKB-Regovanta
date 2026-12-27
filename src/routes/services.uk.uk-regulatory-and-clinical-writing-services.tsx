import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/uk-regulatory-and-clinical-writing-services",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK Regulatory & Clinical Writing Services | NKB Regovanta" },
      {
        name: "description",
        content:
          "Scientific and regulatory writing for UK MDR 2002 compliance: Clinical Evaluation Reports (CER), PERs, risk management files, PMS plans, PMSRs, and PSURs.",
      },
      { property: "og:title", content: "UK Regulatory & Clinical Writing Services | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Expert CER, PER, risk management, PMSR, and PSUR writing aligned with UK MDR 2002 and MHRA expectations.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/uk-regulatory-and-clinical-writing-services",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK Regulatory & Clinical Writing Services | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Expert CER, PER, risk management, PMSR, and PSUR writing aligned with UK MDR 2002 and MHRA expectations.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/uk-regulatory-and-clinical-writing-services",
      },
    ],
  }),
  component: UkWritingPage,
});

function UkWritingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Services",
        eyebrow: "United Kingdom · Scientific & Regulatory Writing",
        h1: "UK Regulatory & Clinical Writing Services",
        heroSummary:
          "Defensible technical and clinical evidence is essential for UKCA conformity assessment and MHRA post-market oversight. NKB Regovanta authors structured Clinical Evaluation Reports (CERs), Performance Evaluation Reports (PERs), ISO 14971 risk files, PMS plans, PMSRs, and PSURs.",
        heroImage: ukHeroImg,
        heroImageAlt: "UK Regulatory and Clinical Writing Services for UK MDR 2002",
        ctaLabel: "Discuss Writing Support",
        overviewHeading: "Evidence-Driven Documentation Built for Reviewer Clarity",
        overviewParagraphs: [
          "UK Approved Bodies and MHRA reviewers scrutinize whether clinical claims, benefit-risk conclusions, and post-market monitoring align consistently across a device's Technical Documentation. Fragmented or outdated reports quickly trigger major non-conformities and stalled approvals.",
          "Our scientific and regulatory writers transform engineering data, literature reviews, testing reports, and post-market feedback into cohesive, audit-ready documentation aligned seamlessly across UK MDR 2002 and international standards.",
        ],
        highlightTitle: "Documentation Quality Standards",
        highlightPoints: [
          "Clear traceability between claims, hazards, testing & clinical data",
          "Structured systematic literature searches and appraisal protocols",
          "Consistent terminology across CER, IFU, risk file, and PMS outputs",
          "Review-ready formatting tailored to Approved Body expectations",
        ],
        pillarsHeading: "Core Writing Deliverables",
        pillarsSubheading:
          "Comprehensive scientific authoring across the entire UK medical device and IVD lifecycle.",
        pillars: [
          {
            title: "Clinical Evaluation Reports (CEP & CER)",
            desc: "Systematic literature reviews, state-of-the-art analysis, equivalence justification, and benefit-risk appraisals supporting medical device safety.",
          },
          {
            title: "Performance Evaluation Reports (IVDs)",
            desc: "Scientific validity, analytical performance, and clinical performance documentation supporting UK IVD technical files.",
          },
          {
            title: "ISO 14971 Risk Management Files",
            desc: "Risk Management Plans, hazard analyses, FMEA alignment, residual risk evaluations, and Risk Management Reports.",
          },
          {
            title: "PMS Plans, PMSRs & PSURs",
            desc: "Structured Post-Market Surveillance plans and periodic safety reports integrating complaint trends, vigilance data, and literature monitoring.",
          },
          {
            title: "Biological Evaluation Summaries (BEP/BER)",
            desc: "ISO 10993-aligned biocompatibility evaluation plans and reports synthesizing material characterization and test outcomes.",
          },
          {
            title: "Essential Principles & Technical Summaries",
            desc: "Clear executive checklists and verification narratives linking standards, test reports, and design outputs cleanly.",
          },
        ],
        checklistHeading: "What Every Writing Engagement Includes",
        checklistItems: [
          "Initial evidence gap analysis identifying missing literature or test inputs",
          "Structured outline aligned with UK MDR 2002 and applicable standards",
          "Cross-document consistency check (claims vs IFU vs risk vs CER)",
          "Complete bibliography, search methodology, and traceable references",
          "Technical peer review prior to final client sign-off",
        ],
        faqs: [
          {
            q: "Can existing EU MDR CERs be adapted for UK MDR 2002?",
            a: "Yes. Existing EU MDR clinical evaluation reports can often be leveraged efficiently, provided UK-specific regulatory references, PMS data, and market scope are updated.",
          },
          {
            q: "Do you handle both medical devices and IVDs?",
            a: "Yes. Our writers support medical device CERs as well as IVD performance evaluation plans and reports.",
          },
          {
            q: "Can you help resolve clinical or technical documentation findings from an audit?",
            a: "Yes. We remediate incomplete literature searches, weak equivalence arguments, missing benefit-risk conclusions, and inconsistent PMS linkages.",
          },
        ],
        relatedLinks: [
          {
            label: "UK MDR Technical Documentation",
            to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
          },
          {
            label: "UK PMS, PMSR & PSUR",
            to: "/services/uk/uk-post-market-surveillance-pms-pmsr-and-psur",
          },
          {
            label: "UK Approved Body Readiness",
            to: "/services/uk/uk-approved-body-and-conformity-assessment-readiness",
          },
          {
            label: "EU MDR CER Strategy",
            to: "/services/eu/eu-mdr-clinical-evaluation-and-cer-strategy",
          },
        ],
      }}
    />
  );
}
