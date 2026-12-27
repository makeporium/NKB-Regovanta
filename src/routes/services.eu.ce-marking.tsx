import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ce-marking")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU CE Marking for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete EU CE marking services under MDR (2017/745) and IVDR (2017/746): risk classification, GSPR, Technical Documentation, CER/PER, Notified Body review, and Declaration of Conformity.",
      },
      { property: "og:title", content: "EU CE Marking for Medical Devices & IVDs | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "End-to-end EU CE marking consulting for Class I-III medical devices and Class A-D IVDs across all 27 EU member states.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ce-marking" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU CE Marking for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "End-to-end EU CE marking consulting for Class I-III medical devices and Class A-D IVDs across all 27 EU member states.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ce-marking" }],
  }),
  component: EUCeMarkingPage,
});

function EUCeMarkingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · CE Marking Certification",
        h1: "EU CE Marking for Medical Devices & IVDs",
        heroSummary:
          "Affixing the CE mark legally demonstrates that your medical device or in vitro diagnostic meets every applicable safety, performance, and quality requirement under EU MDR (2017/745) or IVDR (2017/746) - unlocking market access across 27 EU member states, 3 EEA nations, and Turkey.",
        heroImage: euHeroImg,
        heroImageAlt: "EU CE Marking Certification for Medical Devices and IVDs",
        ctaLabel: "Plan Your CE Marking Route",
        overviewHeading: "How CE Marking Works Under MDR & IVDR",
        overviewParagraphs: [
          "CE marking is not a sticker or administrative fee - it is a legally binding declaration backed by complete Technical Documentation (Annex II & III), clinical or performance evidence, ISO 13485 quality management, risk control, and post-market surveillance systems.",
          "Class I (non-sterile, non-measuring, non-reusable) medical devices and Class A (non-sterile) IVDs generally follow manufacturer self-declaration once full documentation and EUDAMED setup are complete. All higher-risk classes require formal conformity assessment and certification from a designated European Notified Body.",
        ],
        highlightTitle: "Core CE Marking Pillars",
        highlightPoints: [
          "Defensible MDR (I-III) or IVDR (A-D) risk classification",
          "Audit-ready Annex II & III Technical File and GSPR checklist",
          "Signed CER (MDR) or PER (IVDR) clinical/performance evidence",
          "ISO 13485 QMS, PRRC designation & EU Authorized Representative",
        ],
        pillarsHeading: "End-to-End CE Marking Support",
        pillarsSubheading:
          "Every step from initial product classification to signed Declaration of Conformity and ongoing surveillance.",
        pillars: [
          {
            title: "Classification & Conformity Route",
            desc: "Confirm device class under Annex VIII and map the exact conformity assessment pathway (self-declaration vs Annex IX / X / XI).",
          },
          {
            title: "Technical Documentation & GSPR",
            desc: "Build traceable Annex II/III files addressing every applicable Annex I General Safety and Performance Requirement.",
          },
          {
            title: "Clinical & Performance Evaluation",
            desc: "Author Clinical Evaluation Reports (CER) for MDR or Performance Evaluation Reports (PER) for IVDR backed by systematic evidence.",
          },
          {
            title: "Notified Body Assessment",
            desc: "Manage application scoping, submission readiness, technical deficiency replies, and certification milestone tracking.",
          },
          {
            title: "Declaration of Conformity & Labeling",
            desc: "Draft Annex IV EU Declarations of Conformity and verify multilingual packaging, symbols, UDI, and EC REP labeling.",
          },
          {
            title: "Post-Market CE Retention",
            desc: "Maintain PMSP, PMSR/PSUR, PMCF/PMPF, vigilance, and EUDAMED updates to protect your CE certificate continuously.",
          },
        ],
        checklistHeading: "CE Marking Readiness Checklist",
        checklistItems: [
          "Confirmed intended purpose, qualification, and Annex VIII risk class",
          "Complete Annex II & III Technical Documentation and GSPR matrix",
          "ISO 14971 risk management and ISO 10993 biological evaluation files",
          "V&V testing reports aligned with harmonized EU standards",
          "Signed CER (MDR) or PER (IVDR) and PMCF/PMPF plan",
          "ISO 13485 QMS, PRRC appointment & EU Authorized Representative",
          "Signed EU Declaration of Conformity (Annex IV) & compliant labeling",
        ],
        faqs: [
          {
            q: "Can a Class I medical device still need a Notified Body?",
            a: "Yes. Class Is (sterile), Im (measuring function), and Ir (reusable surgical instruments) require Notified Body involvement for those specific aspects.",
          },
          {
            q: "Does CE marking cover Northern Ireland as well?",
            a: "Yes, CE marking continues to be accepted in Northern Ireland alongside CE UKNI rules where applicable.",
          },
          {
            q: "What happens if Technical Documentation is incomplete during an audit?",
            a: "Notified Bodies issue major non-conformities or pause certification until evidence gaps, risk updates, or clinical rationale deficiencies are closed.",
          },
        ],
        relatedLinks: [
          {
            label: "EU CE Registration & EUDAMED",
            to: "/services/eu/ce-registration",
          },
          {
            label: "EU Technical Documentation",
            to: "/services/eu/technical-documentation",
          },
          {
            label: "Notified Body Strategy",
            to: "/services/eu/notified-body",
          },
          {
            label: "EU Labeling & IFU Compliance",
            to: "/services/eu/eu-mdr-and-ivdr-labeling-and-ifu-compliance",
          },
        ],
      }}
    />
  );
}
