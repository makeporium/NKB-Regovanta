import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-medical-device-and-ivd-classification",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Device & IVD Classification | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada risk classification for medical devices and IVDs under SOR/98-282 Schedule 1. Determine Class I, II, III, or IV status and your exact MDL, MDEL, and MDSAP route.",
      },
      { property: "og:title", content: "Health Canada Device & IVD Classification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Definitive device and IVD risk classification under Schedule 1 of Canada's Medical Devices Regulations.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-and-ivd-classification",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Device & IVD Classification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Definitive device and IVD risk classification under Schedule 1 of Canada's Medical Devices Regulations.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-and-ivd-classification",
      },
    ],
  }),
  component: CanadaClassificationPage,
});

function CanadaClassificationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Hub",
        eyebrow: "Canada · SOR/98-282 Schedule 1 Rules",
        h1: "Health Canada Medical Device & IVD Classification",
        heroSummary:
          "Classification is the foundational regulatory decision in Canada - determining whether you need an MDEL or MDL, whether MDSAP certification applies, and the depth of scientific, clinical, and testing evidence Health Canada expects.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Medical Device and IVD Classification",
        ctaLabel: "Define Your Canada Pathway",
        overviewHeading: "Defensible Classification Built on Intended Use & Rules",
        overviewParagraphs: [
          "We begin with the statutory definition and exact intended use rather than guessing based on a superficially similar product. Applying Schedule 1 Part 1 (non-IVDs) or Part 2 (IVDs) of the Medical Devices Regulations (SOR/98-282) establishes a documented, audit-ready rationale.",
          "The real strategic question is not simply 'What class is this device?' - it is 'What regulatory obligations, QMS rules, labelling standards, and clinical evidence does this classification trigger for Health Canada?'",
        ],
        highlightTitle: "Core Classification Drivers",
        highlightPoints: [
          "Non-IVDs: invasiveness, contact duration, active energy & vital monitoring",
          "IVDs: analyte risk, public health impact & self-test/PoC context",
          "Borderline review vs drugs, biologics, cosmetics, or consumer goods",
          "Highest applicable rule always governs final Class I-IV status",
        ],
        pillarsHeading: "Classification Assessment Services",
        pillarsSubheading:
          "Rule-by-rule evaluation translating Schedule 1 criteria into clear Canadian licensing roadmaps.",
        pillars: [
          {
            title: "Product Definition & Qualification",
            desc: "Confirm whether your product meets the Food and Drugs Act definition of a medical device, IVD, or software as a medical device.",
          },
          {
            title: "Schedule 1 Part 1 (Non-IVD Rules)",
            desc: "Evaluate Rules 1-16 covering invasiveness, contact duration, energy transfer, implants, and CNS/circulatory contact.",
          },
          {
            title: "Schedule 1 Part 2 (IVD Rules)",
            desc: "Evaluate analyte clinical risk, donor/transfusion screening, infectious disease severity, and point-of-care vs self-testing.",
          },
          {
            title: "Device Grouping & System Families",
            desc: "Structure logical device groups, families, kits, and systems to avoid unnecessary duplicate MDL application fees.",
          },
          {
            title: "MDL / MDEL / MDSAP Mapping",
            desc: "Link final risk classification directly to establishment licensing, device licensing, and MDSAP audit obligations.",
          },
          {
            title: "Written Rationale & Liaison Support",
            desc: "Deliver signed classification memos and support formal Health Canada classification inquiry letters for borderline cases.",
          },
        ],
        tableHeading: "Health Canada Risk Class Summary (SOR/98-282)",
        tableHeaders: ["Risk Class", "Risk Profile", "Licensing & QMS Requirement"],
        tableRows: [
          { col1: "Class I", col2: "Low risk", col3: "MDEL (if importing/distributing or selling directly)" },
          { col1: "Class II", col2: "Low-moderate risk", col3: "MDL + Valid MDSAP Certificate" },
          { col1: "Class III", col2: "Moderate-high risk", col3: "MDL + MDSAP + Detailed Evidence Summary" },
          { col1: "Class IV", col2: "High risk", col3: "MDL + MDSAP + Full Clinical & Pre-Clinical Review" },
        ],
        checklistHeading: "Classification Memo Checklist",
        checklistItems: [
          "Exact intended use, indications, user group & care environment",
          "Rule-by-rule Schedule 1 Part 1 or Part 2 evaluation matrix",
          "Highest-risk governing rule identification & rationale",
          "Applicable MDL vs MDEL and MDSAP compliance obligations",
          "Recommended device family grouping & bilingual labelling triggers",
        ],
        faqs: [
          {
            q: "Is Health Canada classification always identical to US FDA or EU MDR?",
            a: "No. While conceptually similar, Schedule 1 rules in Canada can assign a different risk class than FDA product codes or EU Annex VIII rules.",
          },
          {
            q: "Do all Class I devices bypass Health Canada completely?",
            a: "No. Most Class I manufacturers, importers, and distributors selling in Canada require an MDEL and must maintain complaint and recall SOPs.",
          },
          {
            q: "Can changing marketing claims alter our device's risk class?",
            a: "Yes. Adding diagnostic, screening, monitoring, or higher-risk clinical claims can elevate a device into a higher class requiring MDSAP and full MDL review.",
          },
        ],
        relatedLinks: [
          { label: "MDL Application Support", to: "/services/canada/health-canada-medical-device-licence-mdl-application" },
          { label: "MDEL Establishment Licensing", to: "/services/canada/health-canada-medical-device-establishment-licence-mdel" },
          { label: "Canada IVD Strategy", to: "/services/canada/health-canada-ivd-registration-and-performance-strategy" },
          { label: "MDSAP Canada Readiness", to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness" },
        ],
      }}
    />
  );
}
