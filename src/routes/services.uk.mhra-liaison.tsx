import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute("/services/uk/mhra-liaison")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MHRA Regulatory Liaison & Query Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Direct MHRA regulatory liaison for device registration queries, vigilance correspondence, inspection preparation, and compliance clarifications under UK MDR 2002.",
      },
      { property: "og:title", content: "MHRA Regulatory Liaison & Query Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Direct MHRA regulatory liaison for registration queries, vigilance correspondence, and UK MDR 2002 compliance.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/uk/mhra-liaison" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MHRA Regulatory Liaison & Query Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Direct MHRA regulatory liaison for registration queries, vigilance correspondence, and UK MDR 2002 compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/uk/mhra-liaison" }],
  }),
  component: UkMhraLiaisonPage,
});

function UkMhraLiaisonPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Services",
        eyebrow: "United Kingdom · MHRA Communication",
        h1: "MHRA Regulatory Liaison & Query Support",
        heroSummary:
          "Timely, accurate communication with the Medicines and Healthcare products Regulatory Agency (MHRA) protects your UK market access. NKB Regovanta manages official correspondence, registration clarifications, safety inquiries, and audit requests under UK MDR 2002.",
        heroImage: ukHeroImg,
        heroImageAlt: "MHRA Regulatory Liaison and Official Correspondence Support",
        ctaLabel: "Speak to a UK Liaison Expert",
        overviewHeading: "Keeping MHRA Communications Clear and Audit-Ready",
        overviewParagraphs: [
          "Whether validating a DORS device registration, responding to post-market safety inquiries, or clarifying borderline product status under UK MDR 2002, regulators expect prompt, evidence-based answers from the manufacturer or designated UK Responsible Person.",
          "Our UK regulatory liaison specialists manage the complete correspondence lifecycle - structuring formal replies, verifying supporting Declarations of Conformity and technical records, and coordinating escalations cleanly across your engineering, quality, and leadership teams.",
        ],
        highlightTitle: "Core Liaison Advantages",
        highlightPoints: [
          "Single coordinated point of contact for MHRA correspondence",
          "Fast, technically verified responses backed by source documentation",
          "Alignment between DORS records, labels, vigilance, and UKRP duties",
          "Complete audit-ready archive of every official authority exchange",
        ],
        pillarsHeading: "MHRA Liaison Service Scope",
        pillarsSubheading:
          "Structured representation across routine queries, safety events, and inspection requests.",
        pillars: [
          {
            title: "DORS Registration Queries",
            desc: "Resolve agency questions regarding GMDN codes, device classifications, certificate scope, or UKRP appointment documentation.",
          },
          {
            title: "Borderline & Classification Inquiries",
            desc: "Prepare scientific and regulatory rationale letters when product status overlaps between medical devices, IVDs, medicines, or cosmetics.",
          },
          {
            title: "Vigilance & Incident Correspondence",
            desc: "Coordinate follow-up questions from MHRA regarding adverse incidents, Field Safety Corrective Actions (FSCA), and trend reports.",
          },
          {
            title: "Technical File Request Handling",
            desc: "Assemble, check, and transmit requested Declarations of Conformity, certificates, or technical file sections when MHRA requests review.",
          },
          {
            title: "Non-Compliance & CAPA Replies",
            desc: "Draft structured root-cause analyses and Corrective and Preventive Action (CAPA) responses addressing regulatory observations.",
          },
          {
            title: "Correspondence Governance",
            desc: "Maintain traceable logs of every incoming letter, submitted response, regulatory commitment, and official agency outcome.",
          },
        ],
        checklistHeading: "What Our Liaison Process Delivers",
        checklistItems: [
          "Thorough regulatory breakdown of each MHRA inquiry or request",
          "Cross-check of technical documentation, labels, and certificates for consistency",
          "Evidence-backed written response drafted in clear regulatory language",
          "Coordinated sign-off with the manufacturer and designated UKRP",
          "Archived submission proof and tracked follow-up obligations",
        ],
        faqs: [
          {
            q: "Who should respond when the MHRA contacts a foreign manufacturer?",
            a: "For non-UK manufacturers, communications are normally routed through the appointed UK Responsible Person (UKRP), working closely with the manufacturer's regulatory team.",
          },
          {
            q: "Can NKB Regovanta assist with MHRA vigilance follow-up questions?",
            a: "Yes. We coordinate incident investigation summaries, FSN wording, FSCA tracking, and formal written responses to MHRA vigilance reviewers.",
          },
          {
            q: "What if the MHRA requests our Technical File for inspection?",
            a: "We help verify document completeness, check alignment with your Declaration of Conformity and labels, and package the file cleanly for prompt agency review.",
          },
        ],
        relatedLinks: [
          {
            label: "UK Responsible Person (UKRP)",
            to: "/services/uk/uk-responsible-person-ukrp-services",
          },
          {
            label: "DORS Device Registration",
            to: "/services/uk/mhra-dors-device-registration-system",
          },
          {
            label: "UK Vigilance & FSCA",
            to: "/services/uk/uk-vigilance-and-field-safety-corrective-action-fsca",
          },
          {
            label: "UK MDR Technical Documentation",
            to: "/services/uk/uk-mdr-technical-documentation-and-gap-assessment",
          },
        ],
      }}
    />
  );
}
