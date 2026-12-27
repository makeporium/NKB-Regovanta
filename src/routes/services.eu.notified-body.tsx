import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/notified-body")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU Notified Body Strategy & Selection | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic EU Notified Body selection, NANDO scope verification, pre-submission readiness, conformity assessment coordination, and deficiency response under EU MDR and IVDR.",
      },
      { property: "og:title", content: "EU Notified Body Strategy & Selection | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Select the right designated EU Notified Body, prepare audit-ready submissions, and manage technical review inquiries under MDR and IVDR.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/notified-body" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU Notified Body Strategy & Selection | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Select the right designated EU Notified Body, prepare audit-ready submissions, and manage technical review inquiries.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/notified-body" }],
  }),
  component: EUNotifiedBodyPage,
});

function EUNotifiedBodyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Notified Body Coordination",
        h1: "EU Notified Body Strategy, Selection & Readiness",
        heroSummary:
          "Selecting the right MDR- or IVDR-designated Notified Body and submitting a structured, first-time-right dossier saves months of avoidable review rounds. NKB Regovanta manages NANDO scope checks, application prep, audit readiness, and technical deficiency defense.",
        heroImage: euHeroImg,
        heroImageAlt: "EU Notified Body Strategy and Selection Support",
        ctaLabel: "Discuss Notified Body Strategy",
        overviewHeading: "Aligning Your Dossier With Designated Notified Bodies",
        overviewParagraphs: [
          "Not all European Notified Bodies hold designation for every device code (MDA/MDN/MDS/MDT under MDR or IVR/IVS/IVT under IVDR). Engaging an improperly scoped body - or filing an unpolished Technical File before closing key evidence gaps - creates severe delays and wasted application fees.",
          "Our consultants match your portfolio to appropriately designated Notified Bodies, run pre-submission mock reviews mirroring reviewer checklists, and manage round-by-round technical questions smoothly until certificate issuance.",
        ],
        highlightTitle: "What Drives Successful NB Reviews",
        highlightPoints: [
          "Verified NANDO designation matching exact MDR/IVDR product codes",
          "Well-indexed, bookmarked Technical Files with zero contradictions",
          "Traceable links connecting GSPR, risk, testing, CER/PER & IFU",
          "Structured, evidence-backed responses to every NB question",
        ],
        pillarsHeading: "Notified Body Support Services",
        pillarsSubheading:
          "Practical coordination across selection, submission, QMS audits, and query resolution.",
        pillars: [
          {
            title: "NANDO Scope & Capacity Matching",
            desc: "Identify designated Notified Bodies covering your exact device codes, sterilization types, active functions, or IVD risk classes.",
          },
          {
            title: "Application & Quotation Prep",
            desc: "Compile accurate device scope descriptions, classification summaries, and QMS details for initial Notified Body application intake.",
          },
          {
            title: "Pre-Submission Readiness Audit",
            desc: "Perform a rigorous completeness and consistency check against Annex II/III before formally lodging your Technical Documentation.",
          },
          {
            title: "QMS Certification Audit Prep",
            desc: "Run mock ISO 13485 and MDR/IVDR quality system audits covering PRRC, PMS, risk, CAPA, and technical file linkage.",
          },
          {
            title: "Technical Query & Deficiency Defense",
            desc: "Deconstruct reviewer observations and author crisp, cross-referenced responses with supplemental evidence where needed.",
          },
          {
            title: "Ongoing Surveillance & Renewals",
            desc: "Support annual surveillance audits, significant change notifications, and certificate renewal submissions.",
          },
        ],
        checklistHeading: "Pre-Application Notified Body Checklist",
        checklistItems: [
          "Verified MDR/IVDR device code matching target Notified Body NANDO scope",
          "Complete Annex II/III Technical File indexed per reviewer template",
          "Consistent intended purpose across CER/PER, IFU, labels, and risk file",
          "Current ISO 13485 QMS procedures incorporating MDR/IVDR obligations",
          "Documented PMS Plan, PMCF/PMPF plan & vigilance workflows",
          "Clear project owner and response governance for technical inquiries",
        ],
        faqs: [
          {
            q: "Can we change our Notified Body if needed?",
            a: "Yes, a formal transfer between designated Notified Bodies is permitted under MDR/IVDR via a documented tripartite transfer agreement, though careful planning is required to prevent certificate gaps.",
          },
          {
            q: "Does a Class I non-sterile device need a Notified Body?",
            a: "No. Self-declared Class I medical devices (and Class A non-sterile IVDs) do not require Notified Body conformity assessment, though full Technical Documentation and EUDAMED readiness still apply.",
          },
          {
            q: "What causes the most common Notified Body review delays?",
            a: "Missing literature search details, mismatched device claims across documents, outdated harmonized standard references, and poorly indexed evidence attachments.",
          },
        ],
        relatedLinks: [
          {
            label: "NB Technical Review & Deficiency Response",
            to: "/services/eu/eu-notified-body-technical-review-and-deficiency-response",
          },
          { label: "EU Technical Documentation", to: "/services/eu/technical-documentation" },
          { label: "EU CE Marking Guide", to: "/services/eu/ce-marking" },
          { label: "MDD / IVDD Transition", to: "/services/eu/mdr-ivdr-transition" },
        ],
      }}
    />
  );
}
