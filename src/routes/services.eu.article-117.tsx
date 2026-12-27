import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/article-117")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR Article 117 Notified Body Opinion | NKB Regovanta" },
      {
        name: "description",
        content:
          "EU MDR Article 117 consulting for integral drug-device combination products: Notified Body Opinion (NBOp), GSPR evidence, technical documentation, and EMA/national filing support.",
      },
      { property: "og:title", content: "EU MDR Article 117 Notified Body Opinion | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "EU MDR Article 117 Notified Body Opinion (NBOp) dossier strategy, GSPR checklist, and regulatory coordination for combination products.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/article-117" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR Article 117 Notified Body Opinion | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU MDR Article 117 Notified Body Opinion (NBOp) dossier strategy, GSPR checklist, and regulatory coordination.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/article-117" }],
  }),
  component: EUArticle117Page,
});

function EUArticle117Page() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu/eu-mdr-2017-745-regulatory-consulting",
        backLabel: "Back to EU MDR Overview",
        eyebrow: "European Union · EU MDR Article 117",
        h1: "EU MDR Article 117 Notified Body Opinion (NBOp)",
        heroSummary:
          "Integral drug-device combination products regulated as medicinal products in the EU require a Notified Body Opinion (NBOp) confirming the device part meets applicable General Safety and Performance Requirements (GSPRs) under EU MDR Annex I. NKB Regovanta prepares complete, defensible NBOp dossiers.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR Article 117 Notified Body Opinion Support",
        ctaLabel: "Discuss Your Article 117 Strategy",
        overviewHeading: "Understanding Article 117 for Integral Combination Products",
        overviewParagraphs: [
          "Article 117 of Regulation (EU) 2017/745 amended Directive 2001/83/EC, requiring Marketing Authorization Applications (MAAs) for integral drug-device combinations - such as pre-filled syringes, autoinjectors, pens, and inhalers - to include either a CE certificate or a Notified Body Opinion (NBOp) on the device constituent.",
          "Without a complete GSPR package aligned with EMA Q&A guidance, Notified Body reviews stall medicinal product filings. Our consultants connect device engineering, usability, ISO 14971 risk management, and eCTD Module 3.2.R documentation so pharma and medtech teams move cleanly through review.",
        ],
        highlightTitle: "Key Article 117 Applicability Triggers",
        highlightPoints: [
          "Single integral product combining a medicinal substance and device",
          "Device is intended exclusively for use in the given combination",
          "Combination product is non-reusable (single-use integral system)",
          "Required for new MAAs and major device-part lifecycle variations",
        ],
        pillarsHeading: "Article 117 Consulting Services",
        pillarsSubheading:
          "End-to-end preparation from jurisdictional confirmation through Notified Body Opinion issuance.",
        pillars: [
          {
            title: "Applicability & Scope Assessment",
            desc: "Verify whether your combination product triggers Article 117, check transitional provisions, and confirm the lead Notified Body qualification scope.",
          },
          {
            title: "Annex I GSPR Compliance Matrix",
            desc: "Build a rigorous General Safety and Performance Requirements checklist tailored strictly to the device constituent and drug-device interface.",
          },
          {
            title: "NBOp Technical Dossier Compilation",
            desc: "Assemble structured device descriptions, design verification, biocompatibility, sterilization, container-closure, and extractables/leachables summaries.",
          },
          {
            title: "Human Factors & Risk Management",
            desc: "Align ISO 14971 risk files and IEC 62366-1 usability/human factors evaluations with intended patient populations and medicinal instructions.",
          },
          {
            title: "Notified Body Liaison & Query Replies",
            desc: "Support Notified Body selection, pre-submission alignment, and structured responses to technical deficiency letters during NBOp review.",
          },
          {
            title: "Lifecycle & Variation Assessments",
            desc: "Evaluate whether post-approval design, material, or supplier changes to the device constituent require a new or updated NBOp.",
          },
        ],
        tableHeading: "EU MDR Article 117 Compliance Mapping",
        tableHeaders: ["Document / Element", "Applicable Standard / Guidance", "Review Role"],
        tableRows: [
          {
            col1: "Device Constituent Classification",
            col2: "EU MDR Annex VIII",
            col3: "Confirms NB designation scope",
          },
          {
            col1: "GSPR Matrix",
            col2: "EU MDR Annex I",
            col3: "Core basis of Notified Body Opinion",
          },
          {
            col1: "Risk Management File",
            col2: "ISO 14971",
            col3: "Covers device & drug-interface hazards",
          },
          {
            col1: "Usability Engineering",
            col2: "IEC 62366-1",
            col3: "Validates safe patient/user administration",
          },
          {
            col1: "MAA Integration",
            col2: "eCTD Module 3.2.R",
            col3: "Includes signed NBOp in EMA/NCA filing",
          },
        ],
        checklistHeading: "Article 117 NBOp Readiness Checklist",
        checklistItems: [
          "Written applicability memo confirming integral single-use combination status",
          "Annex I GSPR checklist covering every relevant device requirement",
          "Device constituent description, drawings, bill of materials & specifications",
          "Verification testing covering dose accuracy, mechanical integrity & shelf-life",
          "ISO 10993 biocompatibility & sterilization validation summaries",
          "ISO 14971 risk management and IEC 62366-1 human factors reports",
          "Draft IFU/labeling aligned with SmPC and medicinal product claims",
        ],
        faqs: [
          {
            q: "Does an Article 117 NBOp mean the drug-device combination gets a CE mark?",
            a: "No. An integral drug-device combination regulated as a medicine does not carry a CE mark; the NBOp confirms to the medicines authority that the device part complies with applicable EU MDR Annex I GSPRs.",
          },
          {
            q: "Can a separate standalone CE certificate replace an NBOp?",
            a: "If the device constituent already carries a valid CE certificate covering the exact intended use, that certificate may satisfy Article 117 instead of a separate Notified Body Opinion.",
          },
          {
            q: "Do changes to the device part after MAA approval require a new NBOp?",
            a: "Significant changes affecting safety, performance, or GSPR conformity of the device constituent generally require an updated or new NBOp during the variation filing.",
          },
        ],
        relatedLinks: [
          {
            label: "EU MDR 2017/745 Overview",
            to: "/services/eu/eu-mdr-2017-745-regulatory-consulting",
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
            label: "Drug-Device Combination Consulting",
            to: "/services/drug-device-combination-product-consulting",
          },
        ],
      }}
    />
  );
}
