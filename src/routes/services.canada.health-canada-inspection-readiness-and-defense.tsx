import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-inspection-readiness-and-defense",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada Inspection Readiness & Defense | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada medical device inspection readiness, mock audits, MDEL/MDL record verification, observation replies, and CAPA remediation under SOR/98-282.",
      },
      { property: "og:title", content: "Health Canada Inspection Readiness & Defense | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Health Canada inspection readiness, mock audits, observation responses, and CAPA closure under SOR/98-282.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-inspection-readiness-and-defense",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada Inspection Readiness & Defense | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Health Canada inspection readiness, mock audits, observation responses, and CAPA closure under SOR/98-282.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-inspection-readiness-and-defense",
      },
    ],
  }),
  component: CanadaInspectionPage,
});

function CanadaInspectionPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Regulatory Compliance & Enforcement",
        h1: "Health Canada Inspection Readiness & Defense",
        heroSummary:
          "Health Canada inspects manufacturers, importers, and distributors to verify active compliance with the Medical Devices Regulations (SOR/98-282). NKB Regovanta conducts realistic mock inspections, prepares objective evidence binders, and guides CAPA responses to inspection observations.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Inspection Readiness and Audit Defense",
        ctaLabel: "Book a Mock Inspection",
        overviewHeading: "Staying Ready for Announced and For-Cause Inspections",
        overviewParagraphs: [
          "Holding an active MDEL or MDL means Health Canada inspectors can request verification of written SOPs, distribution traceability, complaint logs, recall records, bilingual labelling, and post-market reporting workflows at any time.",
          "Rather than scrambling after receiving an inspection notice, our quality and regulatory consultants simulate real inspector sampling paths - confirming that every procedure, record, agreement, and team member aligns cleanly with what is declared on your licences.",
        ],
        highlightTitle: "Common Inspection Focus Areas",
        highlightPoints: [
          "Distribution records and rapid recall traceability drills",
          "Complaint handling and Mandatory Problem Reporting (MPR) decisions",
          "Bilingual English and French labelling verification on commercial stock",
          "MDEL attestation accuracy and active Class II-IV MDL verification",
        ],
        pillarsHeading: "Inspection Readiness & Defense Services",
        pillarsSubheading:
          "End-to-end support before, during, and after Health Canada regulatory inspections.",
        pillars: [
          {
            title: "Pre-Inspection Gap Assessment",
            desc: "Audit MDEL/MDL records, written SOPs, supplier agreements, and labelling samples to identify high-risk compliance gaps early.",
          },
          {
            title: "Mock Health Canada Inspections",
            desc: "Run realistic simulated inspections testing document retrieval speed, interview clarity, and objective evidence consistency.",
          },
          {
            title: "Recall & Traceability Drills",
            desc: "Execute mock product recalls verifying distribution logs accurately identify affected lot numbers, customers, and shipped quantities.",
          },
          {
            title: "Back-Room & Inspector Support",
            desc: "Coordinate structured document review, tracking logs, and clear technical responses during live on-site or remote inspections.",
          },
          {
            title: "Inspection Observation Responses",
            desc: "Draft thorough root-cause analyses, immediate corrections, and formal CAPA commitments addressing every exit-notice observation.",
          },
          {
            title: "CAPA Verification & Closure",
            desc: "Confirm sustainable process fixes, retraining records, and effectiveness checks so repeat findings do not occur in future cycles.",
          },
        ],
        checklistHeading: "Inspection Readiness Binder Contents",
        checklistItems: [
          "Current MDEL / MDL copies and valid MDSAP certificate (if applicable)",
          "Written SOPs for distribution, complaints, recalls, and MPR",
          "Traceable distribution logs linked to lot/serial identifiers",
          "Complaint evaluation logs and incident reporting rationale",
          "Representative commercial bilingual EN/FR labels and IFUs",
          "Signed quality agreements and staff training records",
        ],
        faqs: [
          {
            q: "Who can be inspected by Health Canada?",
            a: "Health Canada inspects MDEL holders including Canadian importers, distributors, and Class I manufacturers, as well as MDL holders when compliance concerns arise.",
          },
          {
            q: "What causes non-compliant inspection ratings?",
            a: "Common triggers include missing written SOPs, incomplete distribution records, unreported serious incidents, non-compliant English/French labels, or selling unlicensed devices.",
          },
          {
            q: "Can NKB Regovanta help draft responses after we receive an inspection report?",
            a: "Yes. We help investigate root causes, structure defensible corrective action plans, and compile objective evidence for submission to Health Canada.",
          },
        ],
        relatedLinks: [
          {
            label: "MDSAP Canada & ISO 13485",
            to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
          },
          {
            label: "Supply Chain & Importer Compliance",
            to: "/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
          },
          {
            label: "Post-Market Surveillance & MPR",
            to: "/services/canada/health-canada-post-market-surveillance-and-mpr",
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
