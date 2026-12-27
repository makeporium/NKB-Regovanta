import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Bilingual Labelling & IFU Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada English and French bilingual medical device labelling, IFU compliance, symbols, warnings, and packaging artwork review under SOR/98-282 sections 21-23.",
      },
      { property: "og:title", content: "Health Canada Bilingual Labelling & IFU Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Bilingual English and French medical device labelling, IFU reviews, and SOR/98-282 packaging audits for Canada.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Bilingual Labelling & IFU Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Bilingual English and French medical device labelling, IFU reviews, and SOR/98-282 packaging audits for Canada.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-labelling-and-bilingual-ifu-compliance",
      },
    ],
  }),
  component: CanadaLabellingPage,
});

function CanadaLabellingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · SOR/98-282 Sections 21-23",
        h1: "Health Canada Bilingual Labelling & IFU Compliance",
        heroSummary:
          "Non-compliant English and French labelling is one of the top reasons for Health Canada screening deficiencies and customs holds. NKB Regovanta audits device labels, outer cartons, Instructions for Use (IFUs), symbols, and claims strictly against SOR/98-282 Sections 21 to 23.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Bilingual English and French Labelling Compliance",
        ctaLabel: "Request Bilingual Label Review",
        overviewHeading: "Mandatory Bilingual Standards in Canada",
        overviewParagraphs: [
          "Under Sections 21 to 23 of Canada's Medical Devices Regulations (SOR/98-282), medical devices and IVDs sold to the general public must bear labelling in both English and French. For devices sold exclusively to healthcare professionals, labelling must at minimum be available in either English or French, with the other official language supplied promptly upon request.",
          "Beyond translation accuracy, Health Canada scrutinizes whether intended use statements, device identifiers, manufacturer addresses, sterility symbols, contraindications, and directions for use match the exact approved MDL application and supporting evidence.",
        ],
        highlightTitle: "Core Labelling Verification Points",
        highlightPoints: [
          "English & French regulatory accuracy (not literal machine translation)",
          "Exact match between label claims, device identifier & MDL submission",
          "Recognized ISO 15223-1 symbols and clear storage/sterility indicators",
          "Control of label updates that trigger MDL amendments",
        ],
        pillarsHeading: "Labelling & Artwork Services",
        pillarsSubheading:
          "Pre-print artwork audits preventing rejections, relabelling costs, and import detentions.",
        pillars: [
          {
            title: "Primary & Outer Carton Audits",
            desc: "Verify device name, catalogue identifier, legal manufacturer address, lot/serial codes, and expiry formatting across packaging levels.",
          },
          {
            title: "English & French IFU Alignment",
            desc: "Check Instructions for Use for consistent bilingual warnings, precautions, contraindications, and clinical indications.",
          },
          {
            title: "Symbols & Traceability Review",
            desc: "Evaluate harmonized symbols (single-use, sterile, consult IFU, temperature limits) and ensure any non-standard icons carry text explanations.",
          },
          {
            title: "Claims & Intended Use Check",
            desc: "Cross-check packaging copy, brochures, and website claims against cleared Health Canada indications and clinical evidence.",
          },
          {
            title: "IVD-Specific Labelling Checks",
            desc: "Confirm analyte description, specimen handling, storage stability, assay limitations, and professional vs self-testing wording.",
          },
          {
            title: "Label Change Impact Reviews",
            desc: "Assess whether proposed artwork, warning, or indication edits trigger a significant-change MDL amendment or administrative update.",
          },
        ],
        checklistHeading: "Mandatory Label Elements (SOR/98-282)",
        checklistItems: [
          "Device name and unique device identifier / catalogue number",
          "Name and address of the legal manufacturer",
          "Control number (lot, batch, or serial number) for Class III & IV devices",
          "Indication of contents (size, net weight, volume, or unit count)",
          "The word 'Sterile' if intended to be sold in sterile condition",
          "Expiration date and applicable storage/handling conditions",
          "Directions for use, warnings, and contraindications in English/French",
        ],
        faqs: [
          {
            q: "Is French labelling always mandatory in Canada?",
            a: "Devices sold to the general public must carry both English and French on the label. Professional-use devices must provide at least one official language at sale and make the other available on request.",
          },
          {
            q: "Can we use EU or US FDA packaging for Canada?",
            a: "Existing artwork can often be adapted, but it must be audited to confirm SOR/98-282 Section 21-23 elements, bilingual wording, and alignment with the Canadian licence.",
          },
          {
            q: "Do labelling changes require notifying Health Canada?",
            a: "Changes affecting indications, warnings, contraindications, or safety claims can require an MDL amendment before launching the updated label.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "MDL Amendments & Changes",
            to: "/services/canada/health-canada-mdl-amendments-and-significant-changes",
          },
          {
            label: "Supply Chain & Importer Compliance",
            to: "/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
          },
          {
            label: "IVD Registration Strategy",
            to: "/services/canada/health-canada-ivd-registration-and-performance-strategy",
          },
        ],
      }}
    />
  );
}
