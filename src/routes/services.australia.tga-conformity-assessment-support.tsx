import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-conformity-assessment-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Conformity Assessment Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Direct Australia TGA Conformity Assessment application consulting for high-risk medical devices and IVDs: QMS procedures, design examination dossiers, and audit defense.",
      },
      { property: "og:title", content: "TGA Conformity Assessment Support | NKB Regovanta" },
      { property: "og:description", content: "Direct TGA Conformity Assessment dossier compilation, QMS alignment, and deficiency defense." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-conformity-assessment-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Conformity Assessment Support | NKB Regovanta" },
      { name: "twitter:description", content: "Direct TGA Conformity Assessment dossier compilation, QMS alignment, and deficiency defense." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/tga-conformity-assessment-support" }],
  }),
  component: TgaConformityAssessmentPage,
});

function TgaConformityAssessmentPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · TGA Conformity Assessment",
        h1: "TGA Conformity Assessment Certificate Support",
        heroSummary:
          "When Comparable Overseas Regulator (COR) approvals are unavailable or direct TGA certification is required (such as certain Class III, AIMD, medicinal-substance, or Class 4 IVD products), NKB Regovanta compiles complete TGA Conformity Assessment dossiers.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA Conformity Assessment Support",
        ctaLabel: "Discuss Conformity Assessment",
        overviewHeading: "Direct Certification Under TG (MD) Regulations 2002",
        overviewParagraphs: [
          "While many overseas manufacturers leverage EU MDR/IVDR, MDSAP, FDA, or Health Canada evidence, certain high-risk or novel devices - including devices incorporating medicinal substances, tissues of animal/microbial origin, or Class 4 IVDs lacking accepted COR certificates - must undergo direct TGA Conformity Assessment.",
          "Our regulatory engineers and quality specialists assemble structured QMS and Design Examination dossiers addressing Schedule 1 Essential Principles, Schedule 3 procedures, ISO 13485 conformity, and clinical/analytical performance expectations.",
        ],
        highlightTitle: "When Direct TGA Assessment Applies",
        highlightPoints: [
          "No qualifying Comparable Overseas Regulator certificate exists",
          "Class III / AIMD devices requiring TGA Design Examination",
          "Devices containing medicinal substances or biological tissues",
          "Novel Class 4 IVDs or specialized high-risk technologies",
        ],
        pillarsHeading: "Conformity Assessment Services",
        pillarsSubheading:
          "End-to-end support from pre-submission scoping through TGA certificate issuance and surveillance.",
        pillars: [
          { title: "Route & COR Eligibility Check", desc: "Verify whether an overseas approval qualifies as Manufacturer Evidence or direct TGA assessment is required." },
          { title: "Schedule 3 Procedure Selection", desc: "Select the right conformity assessment procedure (Full QMS, Design Exam, Production QA, or Type Exam)." },
          { title: "Design Examination Dossier", desc: "Compile structured device specs, ISO 14971 risk files, biocompatibility, V&V, and clinical evidence." },
          { title: "QMS & ISO 13485 Alignment", desc: "Align manufacturing quality procedures, supplier controls, and PMS obligations with TGA audit expectations." },
          { title: "Pre-Submission Meeting Prep", desc: "Draft briefing packages and targeted regulatory questions for pre-submission engagements with TGA." },
          { title: "Assessment Query & RFI Defense", desc: "Respond cleanly to TGA assessor questions, deficiency notices, and surveillance audit findings." },
        ],
        checklistHeading: "Conformity Assessment Readiness Checklist",
        checklistItems: [
          "Confirmed device risk class & Schedule 3 assessment procedure",
          "Completed Essential Principles checklist mapped to evidence files",
          "Current ISO 13485 QMS documentation covering Australian duties",
          "V&V, sterilization, stability & biocompatibility test reports",
          "Clinical evaluation (CER) or IVD performance evaluation evidence",
          "Draft Australian Declaration of Conformity & EP 13 labelling",
        ],
        faqs: [
          {
            q: "Is direct TGA Conformity Assessment needed if we have EU MDR CE marking?",
            a: "In many cases no - valid EU MDR/IVDR certificates from designated Notified Bodies can be accepted as Manufacturer Evidence, subject to TGA exclusions and application audit rules.",
          },
          {
            q: "What is a TGA Design Examination?",
            a: "An in-depth evaluation of technical documentation, safety, risk, and clinical evidence required for highest-risk Class III and AIMD devices under Full Quality Assurance.",
          },
          {
            q: "Do TGA Conformity Assessment certificates require ongoing surveillance?",
            a: "Yes. Certified manufacturers undergo periodic QMS surveillance audits and must notify TGA of substantial device or site changes.",
          },
        ],
        relatedLinks: [
          { label: "Manufacturer Evidence", to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
          { label: "Essential Principles & Tech Docs", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "Audit Defense & RFI Support", to: "/services/australia/tga-application-audit-defense-and-rfi-support" },
          { label: "Clinical Evidence Strategy", to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
        ],
      }}
    />
  );
}
