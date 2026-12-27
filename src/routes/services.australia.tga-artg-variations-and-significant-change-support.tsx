import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-artg-variations-and-significant-change-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA ARTG Variations & Changes | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA significant change evaluation, Section 9D variations, kind-of-device impact analysis, AusUDID triggers, and Manufacturer Evidence updates in Australia.",
      },
      { property: "og:title", content: "TGA ARTG Variations & Changes | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA significant change evaluation, Section 9D variations, kind-of-device impact analysis, and Manufacturer Evidence updates in Australia.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-artg-variations-and-significant-change-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA ARTG Variations & Changes | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA significant change evaluation, Section 9D variations, kind-of-device impact analysis, and Manufacturer Evidence updates in Australia.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-artg-variations-and-significant-change-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA ARTG Variations & Significant Change Consulting",
          description:
            "TGA Section 9D variation applications and significant change management for medical devices in Australia.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Australia",
          },
        }),
      },
    ],
  }),
  component: AustraliaChangeManagementPage,
});

function AustraliaChangeManagementPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Lifecycle & Section 9D Variations",
        h1: "TGA ARTG Variations & Significant Change Support",
        heroSummary:
          "A single engineering or corporate modification can ripple across conformity certificates, Manufacturer Evidence, ARTG entries, UDI records, labelling, Sponsor governance, and post-market duties. Changes must be impact-assessed against Therapeutic Goods legislation before production release.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA ARTG Variations and Significant Change Management",
        ctaLabel: "Assess a Device Change",
        overviewHeading: "Protecting Active ARTG Entries Through Controlled Change",
        overviewParagraphs: [
          "From material substitutions, software releases, and sterilisation updates to manufacturing site transfers, corporate restructuring, and EU MDR/IVDR certificate transitions, our core regulatory test evaluates whether a change alters the conformity basis or the 'kind of medical device' recorded in the ARTG.",
          "We give engineering, QA, and Sponsor teams a documented decision trail covering verification deltas, Section 9D variation versus new ARTG inclusion, Manufacturer Evidence updates, UDI triggers, and synchronised IFU changes.",
        ],
        highlightTitle: "Lifecycle Mistakes We Prevent",
        highlightPoints: [
          "Changes released into production before regulatory impact sign-off",
          "New variants assumed covered without checking kind-of-device grouping",
          "Overseas certificate updates left unsynchronised in TGA Business Services",
          "Software or catalogue updates missing required UDI-DI / AusUDID triggers",
        ],
        pillarsHeading: "ARTG Variation & Change-Control Services",
        pillarsSubheading:
          "End-to-end lifecycle change assessment across design, sites, certificates, and Sponsors.",
        pillars: [
          {
            title: "Regulatory Change-Impact Assessment",
            desc: "Evaluate proposed design, material, supplier, software, process, or indication changes against TGA legislation.",
          },
          {
            title: "Section 9D Variation vs New ARTG",
            desc: "Determine whether updates qualify for ARTG variation, Manufacturer Evidence update, or a brand-new ARTG inclusion.",
          },
          {
            title: "Manufacturer Evidence & Certificate Updates",
            desc: "Manage notified body switches, MDR/IVDR transitions, scope renewals, and site-change filings in TGA Business Services.",
          },
          {
            title: "Technical, Risk & Clinical Updates",
            desc: "Scope required V&V deltas, ISO 14971 re-evaluations, Essential Principles updates, and CER/performance supplements.",
          },
          {
            title: "Labelling, IFU & AusUDID Triggers",
            desc: "Check packaging artwork changes, UDI-DI assignment rules, and synchronized AusUDID database record updates.",
          },
          {
            title: "Sponsor Transfer & Continuity",
            desc: "Support corporate mergers, legal manufacturer changes, ARTG Sponsor transfers, and uninterrupted market supply.",
          },
        ],
        tableHeading: "Common Change Triggers & Regulatory Actions",
        tableHeaders: ["Change Type", "Primary Question", "Typical Regulatory Pathway"],
        tableRows: [
          {
            col1: "Design, material, or critical supplier",
            col2: "Impacts safety, performance, or EP proof?",
            col3: "V&V delta, risk update & certificate check",
          },
          {
            col1: "Software, firmware, or AI algorithm",
            col2: "Changes clinical output or risk profile?",
            col3: "IEC 62304 delta & ARTG/UDI review",
          },
          {
            col1: "Manufacturing site or sterilisation",
            col2: "Covered under current COR / certificate?",
            col3: "Manufacturer Evidence & process validation",
          },
          {
            col1: "Indication or intended purpose change",
            col2: "Still the same kind of medical device?",
            col3: "Variation or new ARTG inclusion filing",
          },
          {
            col1: "Sponsor transfer or corporate change",
            col2: "Legal entity matches ARTG & labels?",
            col3: "Sponsor transfer, TBS & label update",
          },
        ],
        checklistHeading: "Pre-Implementation Change Checklist",
        checklistItems: [
          "Written change-impact memo completed before commercial cut-over",
          "Kind-of-medical-device and risk classification impact re-confirmed",
          "Overseas certificate / COR scope coverage verified for new site or variant",
          "Manufacturer Evidence variation requirement checked in TBS",
          "ISO 14971 risk file, V&V, CER, and Essential Principles updates planned",
          "UDI-DI trigger, AusUDID metadata, IFU, and Sponsor notifications scheduled",
        ],
        faqs: [
          {
            q: "When can a change be handled via a Section 9D variation instead of a new ARTG entry?",
            a: "Minor corrections or updates that do not change the fundamental kind of medical device, risk class, or core regulatory basis may qualify for variation, while significant scope or intended-purpose changes can require a new ARTG inclusion.",
          },
          {
            q: "Do we need to inform our Australian Sponsor of overseas manufacturing changes?",
            a: "Yes. Sponsors hold legal obligations tied to active ARTG entries and Manufacturer Evidence, so timely change notification prior to shipping updated stock is essential.",
          },
          {
            q: "Can a change to a product's catalogue number trigger an AusUDID update?",
            a: "Yes. Model, catalogue, packaging, or specification modifications must be evaluated against Australian UDI trigger rules to maintain accurate AusUDID traceability.",
          },
        ],
        relatedLinks: [
          { label: "Manufacturer Evidence", to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
          { label: "Labelling, IFU & AusUDID", to: "/services/australia/australian-labelling-ifu-and-ausudid-compliance" },
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
          { label: "SaMD, AI & Cybersecurity", to: "/services/australia/australia-tga-samd-ai-and-cybersecurity-support" },
        ],
      }}
    />
  );
}
