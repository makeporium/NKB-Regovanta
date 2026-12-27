import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada pre-clinical testing strategy and ISO 17025 lab coordination: electrical safety (CSA/IEC 60601), EMC, ISO 10993 biocompatibility, sterilization, packaging, and usability.",
      },
      { property: "og:title", content: "Health Canada Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Risk-based test planning, worst-case sample rationale, and accredited lab coordination aligned with Health Canada standards.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Risk-based test planning, worst-case rationale, and accredited lab coordination for Health Canada.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
      },
    ],
  }),
  component: CanadaTestingStrategyPage,
});

function CanadaTestingStrategyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Hub",
        eyebrow: "Canada · Pre-Clinical Testing & Standards",
        h1: "Health Canada Testing Strategy & Laboratory Coordination",
        heroSummary:
          "Smart test planning avoids expensive re-testing by leveraging existing US FDA and EU reports wherever scientifically justified while closing Canada-specific standard gaps. NKB Regovanta coordinates ISO 17025 testing aligned with Health Canada recognized standards.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Testing Strategy and Laboratory Coordination",
        ctaLabel: "Plan Your Canada Testing Matrix",
        overviewHeading: "Aligning Verification Evidence With Recognized Standards",
        overviewParagraphs: [
          "Health Canada maintains an official List of Recognized Standards covering electrical safety, EMC, biocompatibility, sterilization, software, packaging, and usability. Demonstrating conformity with recognized standards - or justifying an equivalent test method - streamlines Class II-IV MDL evaluations.",
          "Our engineering and regulatory specialists review existing reports backward from your Canadian intended use, document defensible worst-case device family selections, and manage accredited laboratory execution so every final report integrates seamlessly into your IMDRF ToC dossier.",
        ],
        highlightTitle: "Core Standards Families Covered",
        highlightPoints: [
          "CSA C22.2 No. 60601-1 / IEC 60601-1-2 Electrical Safety & EMC",
          "ISO 10993 Biocompatibility & Chemical Characterization",
          "ISO 11135 / 11137 / 17665 Sterilization Validation",
          "IEC 62304 Software, IEC 62366-1 Usability & Shelf-Life Studies",
        ],
        pillarsHeading: "Testing & Lab Coordination Services",
        pillarsSubheading:
          "Practical testing execution preventing duplicated studies across Canada, US, and Europe.",
        pillars: [
          {
            title: "Recognized Standards Gap Audit",
            desc: "Compare existing US/EU test reports directly against Health Canada's current List of Recognized Standards and Canadian deviations.",
          },
          {
            title: "Worst-Case Sample Rationales",
            desc: "Group variants logically to minimize redundant lab samples while keeping selections fully defensible during review.",
          },
          {
            title: "Biocompatibility (ISO 10993)",
            desc: "Structure Biological Evaluation Plans (BEP), chemical characterization, toxicological risk assessments, and BER conclusions.",
          },
          {
            title: "Electrical Safety & EMC (CSA/IEC)",
            desc: "Coordinate Canadian national-deviation electrical safety, EMC immunity/emissions, and wireless coexistence testing.",
          },
          {
            title: "Sterilization & Shelf-Life Validation",
            desc: "Align EO/gamma/steam sterilization, reprocessing instructions, accelerated/real-time aging, and package integrity testing.",
          },
          {
            title: "Accredited Lab Report Verification",
            desc: "Review ISO 17025 lab scopes, protocols, acceptance criteria, and final summary conclusions before dossier submission.",
          },
        ],
        checklistHeading: "Test Readiness Checklist",
        checklistItems: [
          "Current Health Canada Recognized Standards list mapped per device",
          "Written worst-case configuration & device-family grouping rationale",
          "ISO 17025 accreditation proof for participating external laboratories",
          "Verification of Canadian electrical deviations (CSA C22.2 where active)",
          "Production-equivalent sample traceability & deviation assessments",
          "Cross-reference matrix linking reports directly into IMDRF ToC",
        ],
        faqs: [
          {
            q: "Can US FDA 510(k) test reports be reused for Health Canada?",
            a: "Yes, in most cases US FDA or EU test reports can be reused efficiently - just verify Canadian national electrical deviations (e.g., CSA C22.2) and current standard editions.",
          },
          {
            q: "Are Health Canada recognized standards mandatory?",
            a: "They are voluntary benchmarks, though declaring conformity significantly streamlines review; deviations require an equivalent scientific justification.",
          },
          {
            q: "Should testing begin before locking risk classification?",
            a: "No. Confirming device class, contact duration, and intended use first ensures you select the right endpoints and worst-case configurations.",
          },
        ],
        relatedLinks: [
          { label: "MDL Application Support", to: "/services/canada/health-canada-medical-device-licence-mdl-application" },
          { label: "Technical Documentation Strategy", to: "/services/canada/health-canada-technical-documentation-and-evidence-strategy" },
          { label: "Device & IVD Classification", to: "/services/canada/health-canada-medical-device-and-ivd-classification" },
          { label: "SaMD & Cybersecurity", to: "/services/canada/health-canada-samd-and-cybersecurity-compliance" },
        ],
      }}
    />
  );
}
