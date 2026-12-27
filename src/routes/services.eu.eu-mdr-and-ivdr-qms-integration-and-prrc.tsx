import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute(
  "/services/eu/eu-mdr-and-ivdr-qms-integration-and-prrc",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU MDR & IVDR QMS Integration & PRRC | NKB Regovanta" },
      {
        name: "description",
        content:
          "Integrate ISO 13485 with EU MDR Article 10(9) / IVDR Article 10(8) QMS requirements and establish Article 15 Person Responsible for Regulatory Compliance (PRRC) governance.",
      },
      { property: "og:title", content: "EU MDR & IVDR QMS Integration & PRRC | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ISO 13485 QMS integration and Article 15 PRRC compliance procedures for EU MDR (2017/745) and IVDR (2017/746).",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-qms-integration-and-prrc",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU MDR & IVDR QMS Integration & PRRC | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ISO 13485 QMS integration and Article 15 PRRC compliance procedures for EU MDR and IVDR.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/eu/eu-mdr-and-ivdr-qms-integration-and-prrc",
      },
    ],
  }),
  component: EUQmsPrrcPage,
});

function EUQmsPrrcPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · Article 10 & Article 15",
        h1: "EU MDR & IVDR QMS Integration & PRRC Compliance",
        heroSummary:
          "ISO 13485 alone is no longer sufficient for Europe. Manufacturers must integrate Article 10 regulatory strategy, PMS, vigilance, UDI, and EUDAMED procedures directly into their QMS - and designate a qualified Person Responsible for Regulatory Compliance (PRRC) under Article 15.",
        heroImage: euHeroImg,
        heroImageAlt: "EU MDR and IVDR QMS Integration and PRRC Compliance",
        ctaLabel: "Discuss EU QMS & PRRC",
        overviewHeading: "Extending ISO 13485 to Meet Full EU MDR & IVDR Duties",
        overviewParagraphs: [
          "EU MDR Article 10(9) and IVDR Article 10(8) specify mandatory QMS elements extending beyond ISO 13485:2016, including a regulatory compliance strategy, clinical/performance evaluation governance, UDI verification, economic operator oversight, PMS/PMCF/PMPF, and serious incident reporting.",
          "Under Article 15, manufacturers (and EU Authorized Representatives) must also ensure access to a qualified PRRC responsible for checking conformity before batch release, keeping technical documentation current, overseeing PMS and vigilance, and signing clinical investigation/performance study declarations.",
        ],
        highlightTitle: "Core Article 15 PRRC Duties",
        highlightPoints: [
          "Verify device conformity prior to commercial release",
          "Ensure Technical Documentation & DoC remain drawn up and current",
          "Oversee post-market surveillance obligations (PMSR / PSUR)",
          "Ensure vigilance, FSCA & clinical investigation reporting compliance",
        ],
        pillarsHeading: "QMS Integration & PRRC Services",
        pillarsSubheading:
          "Audit-ready quality system upgrades tailored to Notified Body certification expectations.",
        pillars: [
          {
            title: "ISO 13485 vs MDR/IVDR Gap Audit",
            desc: "Pinpoint missing clauses covering Article 10(9)/10(8), economic operators, GSPR, clinical linkage, UDI, and post-market reporting.",
          },
          {
            title: "Regulatory Compliance Strategy SOP",
            desc: "Document conformity assessment selection, significant change management, and ongoing regulatory intelligence monitoring.",
          },
          {
            title: "PRRC Qualification & Mandate Setup",
            desc: "Verify Article 15 education/experience qualifications, draft formal appointment letters, and define deputy/backup procedures.",
          },
          {
            title: "PMS, Vigilance & EUDAMED Procedures",
            desc: "Embed structured complaint trending, serious incident evaluation, FSCA, EUDAMED updates, and UDI verification workflows.",
          },
          {
            title: "Supplier & Economic Operator Controls",
            desc: "Align quality agreements with EAR, importers, distributors, and critical subcontractors to protect traceability.",
          },
          {
            title: "Mock Notified Body QMS Audits",
            desc: "Test objective evidence across real records so your team handles certification and unannounced audits confidently.",
          },
        ],
        checklistHeading: "QMS & PRRC Readiness Checklist",
        checklistItems: [
          "Gap matrix mapping ISO 13485 to EU MDR Art. 10(9) / IVDR Art. 10(8)",
          "Documented Regulatory Compliance Strategy SOP",
          "Signed PRRC appointment letter & documented qualification proof",
          "Defined batch-release verification & DoC maintenance workflows",
          "Integrated PMS, PMCF/PMPF, vigilance, and CAPA procedures",
          "UDI assignment & EUDAMED registration control SOPs",
        ],
        faqs: [
          {
            q: "Can a micro or small enterprise outsource the PRRC role?",
            a: "Yes. Micro and small enterprises (fewer than 50 staff and turnover/balance sheet below €10M) may have an external PRRC permanently and continuously at their disposal under a documented agreement.",
          },
          {
            q: "Does an EU Authorized Representative also need a PRRC?",
            a: "Yes. Under Article 15(6), EU Authorized Representatives must independently retain access to a qualified PRRC.",
          },
          {
            q: "Will a Notified Body verify PRRC qualifications during an audit?",
            a: "Yes. Auditors routinely inspect PRRC CVs, diplomas, regulatory experience, appointment letters, and actual evidence of batch-release oversight.",
          },
        ],
        relatedLinks: [
          { label: "ISO 13485 Implementation", to: "/services/iso-13485-implementation-certification-consulting" },
          { label: "Notified Body Strategy", to: "/services/eu/notified-body" },
          { label: "EU PMS & Vigilance", to: "/services/eu/eu-post-market-surveillance-pms-and-vigilance-support" },
          { label: "EU Authorized Representative (EAR)", to: "/services/eu/european-authorized-representative-ec-rep-ear-services" },
        ],
      }}
    />
  );
}
