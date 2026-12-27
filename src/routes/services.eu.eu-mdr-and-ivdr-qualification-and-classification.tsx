import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-and-ivdr-qualification-and-classification",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR & IVDR Qualification & Classification | NKB Regovanta" },
      {
        name: "description",
        content:
          "Annex VIII risk classification and product qualification under EU MDR (2017/745) and IVDR (2017/746), including borderline devices, Rule 11 software, and Annex XVI products.",
      },
      { property: "og:title", content: "EU MDR & IVDR Qualification & Classification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Defensible EU MDR (Class I-III) and IVDR (Class A-D) risk classification memos under Annex VIII rules.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-qualification-and-classification",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR & IVDR Qualification & Classification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Defensible EU MDR and IVDR risk classification memos under Annex VIII rules.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-qualification-and-classification",
      },
    ],
  }),
  component: EUClassificationPage,
});

function EUClassificationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Annex VIII Rules",
        h1: "EU MDR & IVDR Qualification & Classification",
        heroSummary:
          "Classification is the single most decisive step in European market access - governing Notified Body involvement, clinical/performance evidence depth, EURL verification, and PSUR frequency. NKB Regovanta prepares defensible qualification and Annex VIII classification rationales.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR Qualification and Risk Classification",
        ctaLabel: "Verify Your EU Device Class",
        overviewHeading: "Accurate Qualification Prevents Costly Reclassification Later",
        overviewParagraphs: [
          "Under EU MDR (2017/745) and IVDR (2017/746), qualification first confirms whether a product meets the legal definition of a medical device, IVD, accessory, Annex XVI non-medical aesthetic device, or borderline medicinal/cosmetic/biocidal product.",
          "Next, Annex VIII applies 22 rules for medical devices (Classes I, Is, Im, Ir, IIa, IIb, III) and 7 rules for IVDs (Classes A, B, C, D). Applying the strictest governing rule up front prevents rejected Notified Body applications and mid-project redesigns.",
        ],
        highlightTitle: "High-Impact Classification Areas",
        highlightPoints: [
          "Medical Device Software (MDSW) under MDR Rule 11",
          "Borderline drug-device, cosmetic, and biocidal products",
          "Annex XVI aesthetic devices without a medical purpose",
          "IVDR Rule 1-7 shifts from self-declaration to Class B, C & D",
        ],
        pillarsHeading: "Qualification & Classification Services",
        pillarsSubheading:
          "Structured, MDCG-aligned assessments ready for Notified Body and Competent Authority review.",
        pillars: [
          {
            title: "Product Qualification Assessment",
            desc: "Evaluate intended purpose, principal mode of action, and EU borderline manuals to confirm MDR, IVDR, or non-device status.",
          },
          {
            title: "MDR Annex VIII Rule Analysis",
            desc: "Apply all 22 medical device rules covering invasiveness, contact duration, active energy, implants, and nanomaterial exposure.",
          },
          {
            title: "IVDR Annex VIII Rule 1-7 Review",
            desc: "Map diagnostic analytes, screening claims, near-patient use, and self-testing risk across Classes A, B, C, and D.",
          },
          {
            title: "Rule 11 Software Classification",
            desc: "Assess decision-support, monitoring, diagnostic, and therapeutic software against MDCG 2019-11 qualification criteria.",
          },
          {
            title: "Systems, Procedure Packs & Accessories",
            desc: "Determine Article 22 obligations for combined kits, accessories, and multi-device surgical packs.",
          },
          {
            title: "Conformity Route & Code Mapping",
            desc: "Translate final classification directly into applicable MDR/IVDR conformity annexes, NB device codes, and EUDAMED attributes.",
          },
        ],
        tableHeading: "EU Risk Class Overview",
        tableHeaders: ["Framework", "Risk Classes", "Conformity Involvement"],
        tableRows: [
          {
            col1: "EU MDR 2017/745",
            col2: "Class I (non-sterile/non-measuring)",
            col3: "Manufacturer Self-Declaration",
          },
          {
            col1: "EU MDR 2017/745",
            col2: "Class Is, Im, Ir, IIa, IIb, III",
            col3: "Notified Body Conformity Assessment",
          },
          {
            col1: "EU IVDR 2017/746",
            col2: "Class A (non-sterile)",
            col3: "Manufacturer Self-Declaration",
          },
          {
            col1: "EU IVDR 2017/746",
            col2: "Class A (sterile), B, C, D",
            col3: "Notified Body (+ EURL for Class D where applicable)",
          },
        ],
        checklistHeading: "Classification Memo Deliverables",
        checklistItems: [
          "Exact intended purpose statement & marketing claim boundary check",
          "Product qualification rationale referencing MDCG borderline guidance",
          "Rule-by-rule Annex VIII evaluation identifying the strictest rule",
          "Applicable MDR/IVDR device codes for Notified Body scoping",
          "Mapped conformity assessment route & evidence expectations",
        ],
        faqs: [
          {
            q: "If multiple Annex VIII rules apply, which one decides the class?",
            a: "Always the strictest rule resulting in the highest risk classification governs the device.",
          },
          {
            q: "Are aesthetic lasers and dermal fillers covered under EU MDR?",
            a: "Yes. Annex XVI covers designated products without an intended medical purpose, including certain aesthetic lasers, dermal fillers, and contact lenses.",
          },
          {
            q: "Does changing intended purpose claims change the device class?",
            a: "Yes. Adding screening, diagnostic, monitoring, or higher-risk clinical claims can immediately move a device into a higher class requiring Notified Body review.",
          },
        ],
        relatedLinks: [
          { label: "EU MDR Software & SaMD", to: "/services/eu/eu-mdr-software-and-samd-regulatory-consulting" },
          { label: "IVDR Classification", to: "/services/eu/ivdr-classification" },
          { label: "Class D IVDR Strategy", to: "/services/eu/class-d-ivdr" },
          { label: "EU CE Marking Guide", to: "/services/eu/ce-marking" },
        ],
      }}
    />
  );
}
