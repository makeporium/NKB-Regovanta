import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-mdl-amendments-and-significant-changes",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada MDL Amendments & Significant Changes | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada Medical Device Licence (MDL) amendment filings under SOR/98-282: significant change evaluations, fax-back administrative updates, and new SKU/site additions.",
      },
      { property: "og:title", content: "Health Canada MDL Amendments & Significant Changes | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Evaluate device modifications and file significant change or fax-back MDL amendments with Health Canada.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-mdl-amendments-and-significant-changes",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada MDL Amendments & Significant Changes | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Evaluate device modifications and file significant change or fax-back MDL amendments with Health Canada.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-mdl-amendments-and-significant-changes",
      },
    ],
  }),
  component: CanadaMdlAmendmentsPage,
});

function CanadaMdlAmendmentsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Hub",
        eyebrow: "Canada · SOR/98-282 Licence Amendments",
        h1: "Health Canada MDL Amendments & Significant Changes",
        heroSummary:
          "Before implementing design, material, software, sterilization, labelling, or manufacturing site updates on a licensed Class II, III, or IV device in Canada, manufacturers must determine whether a significant change MDL amendment or fax-back notification is required.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada MDL Amendments and Significant Changes",
        ctaLabel: "Assess a Device Change",
        overviewHeading: "Choosing the Right Amendment Pathway Under SOR/98-282",
        overviewParagraphs: [
          "Under Section 34 of Canada's Medical Devices Regulations (SOR/98-282), launching a significant change to a Class III or IV device - or modifying Class II device details, licence names, or catalogue identifiers - without Health Canada approval violates Canadian law.",
          "Our specialists apply Health Canada's official 'Guidance for the Interpretation of Significant Change' decision trees to determine whether a modification stays internal (documented letter-to-file), qualifies for a fax-back administrative update, or requires a full MDL amendment dossier.",
        ],
        highlightTitle: "Common Amendment Triggers",
        highlightPoints: [
          "Changes in intended use, indications, or patient warnings",
          "Design, energy source, control mechanism, or material updates",
          "Software updates affecting diagnostic or safety functionality",
          "New manufacturing facility, name, or catalogue identifier additions",
        ],
        pillarsHeading: "MDL Amendment Consulting Services",
        pillarsSubheading:
          "Fast, defensible change-control evaluations and complete amendment submissions.",
        pillars: [
          {
            title: "Significant Change Assessment",
            desc: "Apply Health Canada decision flowcharts to classify every proposed modification cleanly before manufacturing cutover.",
          },
          {
            title: "Class II Amendment Filings",
            desc: "Prepare updated licence amendment forms, attestations, and device identifier additions for moderate-risk devices.",
          },
          {
            title: "Class III & IV Significant Amendments",
            desc: "Compile targeted engineering, verification, biocompatibility, software, or clinical evidence supporting major changes.",
          },
          {
            title: "Fax-Back Administrative Updates",
            desc: "Process non-technical manufacturer name changes, licence transfers, address updates, and identifier deletions smoothly.",
          },
          {
            title: "Bilingual Label & IFU Sync",
            desc: "Update English and French labelling files aligned directly with amended indications, warnings, or model numbers.",
          },
          {
            title: "AI Request & MHPD Follow-Up",
            desc: "Handle Health Canada reviewer clarifications and verify updated licence records publish accurately in MHPD.",
          },
        ],
        checklistHeading: "Amendment Package Checklist",
        checklistItems: [
          "Baseline comparison table (licensed device vs modified version)",
          "Completed Health Canada Significant Change decision rationale",
          "Updated MDL amendment application form & cover letter",
          "Targeted V&V, biocompatibility, sterilization, or software evidence",
          "Updated bilingual EN/FR labelling & MDSAP alignment check",
        ],
        faqs: [
          {
            q: "Can we sell the modified device while a significant change amendment is under review?",
            a: "No. Significant changes must receive written Health Canada approval before the modified device is sold, advertised, or imported into Canada.",
          },
          {
            q: "What is a Health Canada 'fax-back' amendment?",
            a: "A streamlined administrative pathway for non-significant changes such as manufacturer name/address changes, licence transfers, or minor identifier updates.",
          },
          {
            q: "Does adding a new manufacturing site always require MDSAP proof?",
            a: "Yes. Any new manufacturing facility for Class II, III, or IV devices must be covered by a valid MDSAP certificate matching the legal manufacturer.",
          },
        ],
        relatedLinks: [
          { label: "MDL Application Support", to: "/services/canada/health-canada-medical-device-licence-mdl-application" },
          { label: "Annual Licence Renewals", to: "/services/canada/health-canada-mdl-and-mdel-annual-renewals" },
          { label: "MDSAP Canada Readiness", to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness" },
          { label: "Bilingual EN/FR Labelling", to: "/services/canada/health-canada-labelling-and-bilingual-ifu-compliance" },
        ],
      }}
    />
  );
}
