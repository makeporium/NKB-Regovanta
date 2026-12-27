import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-medical-device-licence-mdl-application",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada MDL Application Consulting | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete Health Canada Medical Device Licence (MDL) applications for Class II, III, and IV devices under SOR/98-282: IMDRF ToC dossiers, MDSAP checks, bilingual labelling, and review defense.",
      },
      { property: "og:title", content: "Health Canada MDL Application Consulting | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "End-to-end Class II, III, and IV MDL application preparation, submission, and Health Canada review support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-licence-mdl-application",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada MDL Application Consulting | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "End-to-end Class II, III, and IV MDL application preparation and review support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-licence-mdl-application",
      },
    ],
  }),
  component: CanadaMdlPage,
});

function CanadaMdlPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Hub",
        eyebrow: "Canada · Class II, III & IV Device Licensing",
        h1: "Health Canada Medical Device Licence (MDL) Applications",
        heroSummary:
          "Every Class II, III, and IV medical device or IVD must obtain a Medical Device Licence (MDL) from Health Canada before it can be sold, advertised, or imported. NKB Regovanta manages classification, MDSAP alignment, IMDRF ToC dossiers, bilingual labelling, and reviewer defense.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Medical Device Licence MDL Application",
        ctaLabel: "Start Your MDL Application",
        overviewHeading: "Structured MDL Submissions Built for First-Pass Screening",
        overviewParagraphs: [
          "Under Canada's Medical Devices Regulations (SOR/98-282), an MDL is issued to the specific device brand/family for the legal manufacturer. Class II applications rely on formal attestations and safety/effectiveness summaries, while Class III and IV applications undergo full scientific, risk, testing, and clinical evidence review formatted in IMDRF Table of Contents (ToC) structure.",
          "Every Class II-IV application also requires a valid MDSAP certificate matching the exact legal manufacturer name and manufacturing sites. Our team eliminates screening rejections by aligning every form, certificate, label, and evidence attachment before submission.",
        ],
        highlightTitle: "Core MDL Requirements by Class",
        highlightPoints: [
          "Class II: Application form, bilingual label, MDSAP & safety attestations",
          "Class III: Full IMDRF ToC summary, risk, V&V, sterilisation & clinical data",
          "Class IV: Highest-depth pre-clinical, clinical, manufacturing & QMS review",
          "Valid MDSAP certificate mandatory across all Class II, III & IV filings",
        ],
        pillarsHeading: "MDL Application Services",
        pillarsSubheading:
          "Complete preparation, formatting, filing, and review management for Class II-IV portfolios.",
        pillars: [
          {
            title: "Pre-Submission Readiness Audit",
            desc: "Check risk classification, licence grouping strategy (single, family, system, kit), and MDSAP certificate alignment.",
          },
          {
            title: "Application Forms & Cover Letters",
            desc: "Complete official Health Canada MDL forms, fee mitigation checks, device identifier lists, and regulatory cover letters.",
          },
          {
            title: "IMDRF ToC Technical Dossier",
            desc: "Assemble Class III and IV dossiers organizing Essential Principles, ISO 14971 risk, V&V, biocompatibility, and clinical evidence.",
          },
          {
            title: "Bilingual EN/FR Labelling Package",
            desc: "Verify English and French labels, symbols, IFUs, and packaging match application claims and intended use.",
          },
          {
            title: "Screening & AI Request Defense",
            desc: "Respond promptly to administrative screening notices and technical Additional Information (AI) letters from reviewers.",
          },
          {
            title: "MHPD Listing & Lifecycle Care",
            desc: "Confirm publication on the Medical Devices Active Licence Listing (MDALL) and manage ongoing renewals and amendments.",
          },
        ],
        checklistHeading: "MDL Submission Readiness Checklist",
        checklistItems: [
          "Confirmed Class II, III, or IV classification & licence grouping type",
          "Valid MDSAP certificate matching exact legal manufacturer & site names",
          "Completed official Health Canada MDL application form & fee calculation",
          "Device identifiers (catalogue numbers/SKUs) reconciled with labelling",
          "IMDRF ToC dossier with safety/effectiveness evidence (Class III & IV)",
          "Bilingual English & French labels and Instructions for Use",
        ],
        faqs: [
          {
            q: "Can a distributor hold the MDL on behalf of a foreign manufacturer?",
            a: "No. An MDL is always issued directly to the legal manufacturer named on the device label and MDSAP certificate (though importers/distributors hold their own MDEL).",
          },
          {
            q: "Do Class II applications require submitting the full test reports?",
            a: "Generally no - Class II uses formal attestations confirming objective evidence exists on file, though Health Canada may request supporting data if needed.",
          },
          {
            q: "How does Health Canada structure electronic Class III & IV dossiers?",
            a: "Health Canada expects Class III and IV MDL dossiers organized in the harmonized IMDRF Table of Contents (ToC) electronic structure.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/canada/health-canada-medical-device-and-ivd-classification" },
          { label: "MDSAP Canada Readiness", to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness" },
          { label: "MDL Amendments", to: "/services/canada/health-canada-mdl-amendments-and-significant-changes" },
          { label: "Annual Licence Renewals", to: "/services/canada/health-canada-mdl-and-mdel-annual-renewals" },
        ],
      }}
    />
  );
}
