import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-post-market-surveillance-and-mpr",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Post-Market Surveillance & MPR | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada Mandatory Problem Reporting (MPR), post-market surveillance (PMS), foreign risk notifications, recalls, and summary reporting under SOR/98-282.",
      },
      { property: "og:title", content: "Health Canada Post-Market Surveillance & MPR | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Health Canada MPR, foreign risk alerts, recalls, and summary report compliance for medical devices and IVDs.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-post-market-surveillance-and-mpr",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Post-Market Surveillance & MPR | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Health Canada MPR, foreign risk alerts, recalls, and summary report compliance for medical devices and IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-post-market-surveillance-and-mpr",
      },
    ],
  }),
  component: CanadaPmsPage,
});

function CanadaPmsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Vigilance, MPR & Summary Reports",
        h1: "Health Canada Post-Market Surveillance & MPR",
        heroSummary:
          "Ongoing Canadian compliance requires structured monitoring of adverse incidents, foreign regulatory actions, complaints, and device safety trends. NKB Regovanta builds compliant Mandatory Problem Reporting (MPR), recall, foreign risk notification, and summary reporting systems under SOR/98-282.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Post-Market Surveillance and Mandatory Problem Reporting",
        ctaLabel: "Strengthen Your PMS System",
        overviewHeading: "Continuous Safety Oversight in Canada",
        overviewParagraphs: [
          "Health Canada requires manufacturers and importers to actively monitor real-world performance after a device reaches the Canadian market. Serious incidents, deteriorations in health, device malfunctions, and relevant foreign regulatory actions must be evaluated promptly and reported where statutory criteria are met.",
          "In addition, holders of Class II, III, and IV licences must prepare periodic summary reports evaluating complaints, incidents, and risk-benefit balance. Connecting your complaint logs, CAPAs, ISO 14971 risk file, and vigilance reporting into one workflow keeps licences defensible during MDSAP audits and Health Canada inspections.",
        ],
        highlightTitle: "Core Canadian PMS Pillars",
        highlightPoints: [
          "Clear Mandatory Problem Reporting (MPR) triage and filing workflows",
          "Foreign risk notification tracking for Class II - IV devices",
          "Structured recall notification and effectiveness-check procedures",
          "Summary report preparation evaluating real-world safety trends",
        ],
        pillarsHeading: "Post-Market Surveillance Services",
        pillarsSubheading:
          "Practical systems protecting patients and active Health Canada licences across the product lifecycle.",
        pillars: [
          {
            title: "MPR Triage & Reporting SOPs",
            desc: "Establish clear criteria for evaluating domestic and foreign incidents, assigning reportability, and submitting preliminary/final MPR reports.",
          },
          {
            title: "Foreign Risk Notification Tracking",
            desc: "Monitor regulatory warnings, recalls, safety alerts, and licence suspensions across foreign jurisdictions requiring Health Canada disclosure.",
          },
          {
            title: "Recall & Advisory Notice Management",
            desc: "Coordinate health-hazard evaluations, customer communications, bilingual recall notices, and Health Canada closure reports.",
          },
          {
            title: "Summary Report Authoring",
            desc: "Compile periodic summary reports analyzing complaint volumes, incident trends, and conclusions on ongoing benefit-risk profiles.",
          },
          {
            title: "Complaint & CAPA Integration",
            desc: "Connect customer complaints directly to root-cause investigations, ISO 14971 risk-file updates, and design change reviews.",
          },
          {
            title: "PMS Audit & Inspection Readiness",
            desc: "Verify complete traceability of safety decisions, submitted reports, and closed recalls before MDSAP or Health Canada audits.",
          },
        ],
        checklistHeading: "Key Post-Market Records to Maintain",
        checklistItems: [
          "Written Complaint Handling, MPR, and Recall SOPs",
          "Centralized complaint log linked to lot/serial numbers",
          "Documented reportability rationale for every serious incident",
          "Copies of submitted MPR, foreign risk, and recall notifications",
          "Periodic summary reports for Class II, III, and IV licences",
          "Evidence of risk-file updates and CAPA effectiveness verification",
        ],
        faqs: [
          {
            q: "Who is responsible for Mandatory Problem Reporting in Canada?",
            a: "Both the manufacturer and the Canadian importer share obligations to evaluate and report qualifying incidents to Health Canada, making clear written quality agreements essential.",
          },
          {
            q: "Are foreign safety events ever reportable to Health Canada?",
            a: "Yes. Certain serious incidents and foreign regulatory risk actions involving Class II, III, or IV devices marketed in Canada can trigger mandatory notification.",
          },
          {
            q: "How do summary reports link to ISO 13485 and MDSAP?",
            a: "Auditing Organizations review complaint trends, MPR timeliness, and summary reports directly during MDSAP audits to verify post-market control.",
          },
        ],
        relatedLinks: [
          {
            label: "MDSAP Canada & ISO 13485",
            to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
          },
          {
            label: "Inspection Readiness & Defense",
            to: "/services/canada/health-canada-inspection-readiness-and-defense",
          },
          {
            label: "Supply Chain & Importer Compliance",
            to: "/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
          },
          {
            label: "Regulatory Liaison Support",
            to: "/services/canada/health-canada-regulatory-liaison-support",
          },
        ],
      }}
    />
  );
}
