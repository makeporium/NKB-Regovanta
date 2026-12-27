import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        name: "description",
        content:
          "ISO 17025 testing strategy and laboratory coordination for EU MDR CE marking: IEC 60601 electrical safety, EMC, ISO 10993 biocompatibility, sterilization, packaging, and usability.",
      },
      { property: "og:title", content: "EU MDR Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-clinical testing roadmaps, worst-case rationale, and accredited lab coordination aligned with EU MDR Annex I GSPR.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR Testing Strategy & Lab Coordination | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-clinical testing roadmaps, worst-case rationale, and accredited lab coordination for EU MDR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-testing-strategy-and-laboratory-coordination",
      },
    ],
  }),
  component: EUTestingStrategyPage,
});

function EUTestingStrategyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Pre-Clinical Testing & Standards",
        h1: "EU MDR Testing Strategy & Laboratory Coordination",
        heroSummary:
          "Avoid costly re-testing by planning verification backward from EU MDR Annex I GSPRs and state-of-the-art harmonized standards. NKB Regovanta designs worst-case test matrices, coordinates ISO 17025 accredited laboratories, and validates final test reports for Notified Body acceptance.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR Testing Strategy and Accredited Laboratory Coordination",
        ctaLabel: "Plan Your Testing Matrix",
        overviewHeading: "Testing Built to Satisfy State-of-the-Art EU Standards",
        overviewParagraphs: [
          "Notified Bodies expect every Annex I GSPR claim to be backed by verifiable test evidence conducted on final, production-equivalent device configurations under current harmonized or state-of-the-art EN/ISO/IEC standards.",
          "Using outdated standard editions, missing worst-case family justifications, or testing pre-production prototypes triggers immediate deficiency rounds and expensive repeat studies. Our team coordinates end-to-end testing alignment so every report slots directly into your Technical File.",
        ],
        highlightTitle: "Core Standards Families Covered",
        highlightPoints: [
          "IEC 60601-1 / 60601-1-2 Electrical Safety & EMC",
          "ISO 10993 Biocompatibility & Chemical Characterization",
          "ISO 11135 / 11137 / 17665 Sterilization Validation",
          "ASTM F1980 / ISO 11607 Packaging & Shelf-Life Studies",
        ],
        pillarsHeading: "Testing & Lab Coordination Services",
        pillarsSubheading:
          "Smart test planning that prevents duplication across global markets while meeting EU MDR rigor.",
        pillars: [
          {
            title: "Standards Gap & Edition Audit",
            desc: "Verify existing reports against current EN ISO/IEC harmonized editions and EU state-of-the-art expectations.",
          },
          {
            title: "Worst-Case Sample Rationales",
            desc: "Group device variants logically to minimize redundant testing while keeping selections defensible to Notified Bodies.",
          },
          {
            title: "Biocompatibility (ISO 10993)",
            desc: "Structure Biological Evaluation Plans (BEP), chemical characterization, toxicological risk assessments, and BER conclusions.",
          },
          {
            title: "Electrical Safety, EMC & Wireless",
            desc: "Coordinate IEC 60601, collateral standards, radio/wireless coexistence, and essential performance verification.",
          },
          {
            title: "Sterilization, Cleaning & Shelf-Life",
            desc: "Align EO/gamma/steam validation, reprocessing instructions, accelerated/real-time aging, and distribution simulation.",
          },
          {
            title: "Accredited Lab Report Verification",
            desc: "Audit ISO 17025 lab scopes, test protocols, acceptance criteria, raw data summaries, and deviations prior to submission.",
          },
        ],
        checklistHeading: "Test Readiness & Submission Checklist",
        checklistItems: [
          "Confirmed applicable EN/ISO/IEC harmonized standard edition list",
          "Documented worst-case configuration & device-family grouping rationale",
          "ISO 17025 accreditation proof for external testing laboratories",
          "Production-equivalent sample traceability linked to test reports",
          "Pre-approved test protocols with clear quantitative acceptance criteria",
          "Traceability matrix linking every report directly to GSPR & Risk File",
        ],
        faqs: [
          {
            q: "Can existing US FDA or ISO test reports be reused for EU MDR?",
            a: "Often yes, provided the test configuration matches the final EU device, the standard edition meets current EU state-of-the-art expectations, and lab accreditation requirements are satisfied.",
          },
          {
            q: "Why do Notified Bodies reject older biocompatibility reports?",
            a: "Because ISO 10993-1 and ISO 10993-18 shifted toward material/chemical characterization and toxicological risk assessment rather than legacy checkbox testing.",
          },
          {
            q: "Should testing start before finalizing classification and intended use?",
            a: "No. Locking intended use, contact duration, and device classification first avoids testing the wrong endpoints or worst-case variants.",
          },
        ],
        relatedLinks: [
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "EU MDR 2017/745 Overview", to: "/services/eu/eu-mdr-2017-745-regulatory-consulting" },
          { label: "EU Qualification & Classification", to: "/services/eu/eu-mdr-and-ivdr-qualification-and-classification" },
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
        ],
      }}
    />
  );
}
