import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-technical-documentation-and-evidence-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Technical Documentation & Evidence | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada technical documentation and IMDRF ToC dossier strategy for Class II, III, and IV medical devices: Essential Principles, ISO 14971 risk, V&V, and clinical evidence.",
      },
      { property: "og:title", content: "Health Canada Technical Documentation & Evidence | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "IMDRF ToC technical files, Essential Principles, ISO 14971 risk, and clinical evidence strategy for Health Canada.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-technical-documentation-and-evidence-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Technical Documentation & Evidence | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "IMDRF ToC technical files, Essential Principles, ISO 14971 risk, and clinical evidence strategy for Health Canada.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-technical-documentation-and-evidence-strategy",
      },
    ],
  }),
  component: CanadaTechDocsPage,
});

function CanadaTechDocsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · IMDRF ToC & Evidence Strategy",
        h1: "Health Canada Technical Documentation & Evidence Strategy",
        heroSummary:
          "Strong, well-structured technical documentation accelerates Health Canada review and minimizes Additional Information (AI) requests. NKB Regovanta compiles and audits IMDRF Table of Contents (ToC) dossiers, Essential Principles checklists, ISO 14971 risk files, V&V summaries, and clinical evidence.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Technical Documentation and IMDRF ToC Strategy",
        ctaLabel: "Audit Your Technical File",
        overviewHeading: "Structured Evidence for Class II, III & IV Reviews",
        overviewParagraphs: [
          "Health Canada evaluates safety and effectiveness evidence proportionally to device risk. While Class II submissions emphasize conformity declarations, device descriptions, and standards lists, Class III and IV applications require deep scientific dossiers organized in the IMDRF Table of Contents (ToC) format.",
          "Our technical documentation specialists leverage existing EU MDR or US FDA evidence wherever scientifically valid - eliminating duplicate testing while closing every Canada-specific gap before formal submission.",
        ],
        highlightTitle: "What Makes a Dossier Review-Ready",
        highlightPoints: [
          "Organized strictly to Health Canada's IMDRF ToC structure",
          "Traceable link from hazards (ISO 14971) to test reports and claims",
          "Cross-leveraging existing EU MDR / US FDA testing and clinical data",
          "Full alignment with bilingual EN/FR labelling and MDSAP scope",
        ],
        pillarsHeading: "Technical Documentation Services",
        pillarsSubheading:
          "End-to-end gap assessment, compilation, and pre-submission QC across every dossier chapter.",
        pillars: [
          {
            title: "IMDRF ToC Dossier Assembly",
            desc: "Structure complete regional and global dossier chapters ready for Health Canada e-submission screening and technical review.",
          },
          {
            title: "Essential Principles & Standards Matrix",
            desc: "Map each applicable safety and effectiveness requirement to recognized ISO/IEC standards, test reports, and rationales.",
          },
          {
            title: "ISO 14971 Risk Management Files",
            desc: "Align Risk Management Plans, FMEA/hazard controls, residual risk appraisals, and Risk Management Reports with clinical claims.",
          },
          {
            title: "Verification & Validation Summaries",
            desc: "Synthesize bench, electrical safety, EMC, biocompatibility, sterilization, packaging, and shelf-life evidence clearly.",
          },
          {
            title: "Clinical & Literature Evidence",
            desc: "Compile clinical study summaries, equivalence justifications, and systematic literature reviews supporting Class III & IV devices.",
          },
          {
            title: "Pre-Submission Quality Check",
            desc: "Verify cross-section consistency across device identifiers, materials, manufacturing sites, MDSAP certificate, and bilingual labels.",
          },
        ],
        checklistHeading: "Core Dossier Sections Verified",
        checklistItems: [
          "Executive summary, device description, and intended use statement",
          "Classification rationale and regulatory marketing history",
          "Risk management file (ISO 14971) and benefit-risk conclusion",
          "List of recognized standards and Declaration of Conformity",
          "Non-clinical V&V, biocompatibility, sterilization, and software reports",
          "Clinical / performance evidence and bilingual EN/FR labelling",
        ],
        faqs: [
          {
            q: "Can we reuse our EU MDR Technical File or US FDA 510(k) for Canada?",
            a: "Yes, significant evidence can be leveraged. However, the dossier must be reorganized to Health Canada's IMDRF ToC structure and updated with Canadian regulatory references, MDSAP details, and bilingual labelling.",
          },
          {
            q: "Is the IMDRF ToC format required for Class III and IV applications?",
            a: "Yes. Health Canada expects Class III and IV licence applications to be submitted in the standardized IMDRF Table of Contents format.",
          },
          {
            q: "What causes the most common technical documentation delays?",
            a: "Missing traceability between risk controls and test reports, outdated standards versions, incomplete literature appraisals, or mismatched device identifiers across documents.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "Testing & Lab Coordination",
            to: "/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
          },
          {
            label: "SaMD & Cybersecurity",
            to: "/services/canada/health-canada-samd-and-cybersecurity-compliance",
          },
          {
            label: "Regulatory Liaison Support",
            to: "/services/canada/health-canada-regulatory-liaison-support",
          },
        ],
      }}
    />
  );
}
