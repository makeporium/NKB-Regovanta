import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MDSAP & ISO 13485 for Health Canada | NKB Regovanta" },
      {
        name: "description",
        content:
          "MDSAP QMS readiness and ISO 13485 alignment for Health Canada Class II, III, and IV MDL licences: gap assessment, audit prep, SOP integration, and nonconformity remediation.",
      },
      { property: "og:title", content: "MDSAP & ISO 13485 for Health Canada | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MDSAP QMS readiness and ISO 13485 alignment for Health Canada Class II, III, and IV MDL licences: gap assessment, audit prep, SOP integration, and nonconformity remediation.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MDSAP & ISO 13485 for Health Canada | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MDSAP QMS readiness and ISO 13485 alignment for Health Canada Class II, III, and IV MDL licences.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MDSAP Canada & ISO 13485 Quality System Readiness",
          description:
            "Medical Device Single Audit Program (MDSAP) QMS gap assessment, audit preparation, and ISO 13485 compliance alignment for Health Canada.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: { "@type": "Country", name: "Canada" },
        }),
      },
    ],
  }),
  component: CanadaMDSAPPage,
});

function CanadaMDSAPPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Mandatory for Class II, III & IV",
        h1: "MDSAP Canada & ISO 13485 Quality System Readiness",
        heroSummary:
          "Health Canada requires manufacturers of Class II, III, and IV medical devices and IVDs to hold valid ISO 13485 certification issued through a recognized Medical Device Single Audit Program (MDSAP) Auditing Organization. NKB Regovanta aligns your QMS, SOPs, technical files, and licence scope so your MDSAP certificate, dossier, and MDL tell one consistent, audit-ready story.",
        heroImage: canadaHeroImg,
        heroImageAlt: "MDSAP Canada and ISO 13485 Quality System Readiness",
        ctaLabel: "Assess Your MDSAP Readiness",
        overviewHeading: "How MDSAP Works for Health Canada Licensing",
        overviewParagraphs: [
          "Under Canada's Medical Devices Regulations (SOR/98-282), standard standalone ISO 13485 certificates are not accepted for Class II, III, or IV Medical Device Licence (MDL) applications or renewals. Health Canada mandates certification under MDSAP, administered by recognized Auditing Organizations (AOs).",
          "A single MDSAP audit evaluates ISO 13485:2016 alongside country-specific regulatory requirements for participating jurisdictions: Canada (Health Canada), United States (FDA), Australia (TGA), Brazil (ANVISA), and Japan (MHLW/PMDA). Ensuring alignment between your legal manufacturer name, licensed devices, manufacturing controls, and post-market reporting processes prevents costly major nonconformities and stalled MDL reviews.",
        ],
        highlightTitle: "Why Alignment Matters Beyond the Certificate",
        highlightPoints: [
          "MDSAP certificate scope must match every licensed Class II-IV device and site",
          "Replaces standalone ISO 13485 audits for Canadian MDL eligibility",
          "Links QMS procedures directly to Mandatory Problem Reporting (MPR) & recalls",
          "Covers participating regulators across Canada, USA, Australia, Brazil & Japan",
        ],
        pillarsHeading: "Our MDSAP Canada Support Scope",
        pillarsSubheading:
          "Practical, hands-on quality system alignment from initial gap assessment through audit defense and nonconformity closure.",
        pillars: [
          {
            title: "MDSAP & SOR/98-282 Gap Assessment",
            desc: "Audit existing Quality Manual, SOPs, and objective evidence against ISO 13485:2016, the MDSAP Audit Approach, and Canadian-specific requirements.",
          },
          {
            title: "Certificate & Licence Scope Alignment",
            desc: "Verify that legal manufacturer identity, physical sites, outsourced processes, and product categories match your active and planned MDL applications.",
          },
          {
            title: "Design, Risk & Supplier Controls",
            desc: "Strengthen design and development controls, ISO 14971:2019 risk management integration, critical supplier evaluations, and quality agreements.",
          },
          {
            title: "MPR, Recall & Post-Market Interfaces",
            desc: "Embed Canada-specific complaint handling, Mandatory Problem Reporting (MPR), advisory notices, and recall procedures cleanly inside your QMS.",
          },
          {
            title: "CAPA, Change Control & Licence Impact",
            desc: "Build traceable CAPA and change-control workflows that evaluate whether design, material, or site edits trigger MDL amendments.",
          },
          {
            title: "Mock Audits & AO Nonconformity Replies",
            desc: "Conduct simulated MDSAP process audits, coach auditees, and author root-cause analyses and remediation plans for Auditing Organization findings.",
          },
        ],
        tableHeading: "Standalone ISO 13485 vs MDSAP for Canada",
        tableHeaders: ["Criterion", "Standalone ISO 13485", "MDSAP Certification"],
        tableRows: [
          {
            col1: "Accepted for Class II-IV MDL",
            col2: "No - not accepted by Health Canada",
            col3: "Yes - mandatory for new & renewed MDLs",
          },
          {
            col1: "Regulatory Scope Audited",
            col2: "ISO 13485 quality standard only",
            col3: "ISO 13485 + country-specific rules (e.g. SOR/98-282)",
          },
          {
            col1: "Multi-Market Acceptance",
            col2: "Varies by jurisdiction",
            col3: "Accepted by Canada, US, Australia, Brazil & Japan",
          },
          {
            col1: "Audit Body Requirement",
            col2: "Standard accredited registrar",
            col3: "MDSAP-recognized Auditing Organization (AO)",
          },
        ],
        checklistHeading: "MDSAP Canada Audit Readiness Checklist",
        checklistItems: [
          "Quality Manual and SOPs updated with Health Canada SOR/98-282 clauses",
          "Legal manufacturer, site addresses, and product scope verified on certificate",
          "Traceable Design History Files (DHF) and ISO 14971:2019 risk files",
          "Approved critical supplier list, evaluations, and written quality agreements",
          "Documented complaint handling, MPR, recall, and advisory notice procedures",
          "Internal audit records, management review outputs, and closed CAPAs",
        ],
        faqs: [
          {
            q: "Is MDSAP mandatory for Class I medical devices in Canada?",
            a: "No. Class I medical devices generally fall under the Medical Device Establishment Licence (MDEL) pathway rather than MDL, so they do not require an MDSAP certificate.",
          },
          {
            q: "Can a single MDSAP audit support markets outside Canada?",
            a: "Yes. MDSAP is a single-audit program recognized by participating regulatory authorities in Canada, the United States, Australia, Brazil, and Japan, reducing duplicate QMS audits.",
          },
          {
            q: "What happens if our MDSAP certificate scope does not match our MDL?",
            a: "Health Canada can screen out or reject an MDL application, or suspend renewal processing, if the legal manufacturer name, manufacturing site, or device scope differs between the certificate and the licence.",
          },
          {
            q: "Can NKB Regovanta help remediate MDSAP audit nonconformities?",
            a: "Yes. We assist with root-cause investigation, correction and CAPA drafting, objective evidence compilation, and structured responses to your Auditing Organization.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "MDL & MDEL Annual Renewals",
            to: "/services/canada/health-canada-mdl-and-mdel-annual-renewals",
          },
          {
            label: "Inspection Readiness & Defense",
            to: "/services/canada/health-canada-inspection-readiness-and-defense",
          },
          {
            label: "Global MDSAP Audit Readiness",
            to: "/services/mdsap-audit-readiness-consulting",
          },
        ],
      }}
    />
  );
}
