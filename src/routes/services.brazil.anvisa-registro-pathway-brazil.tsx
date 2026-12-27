import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-registro-pathway-brazil",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Registro Pathway (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA Registro consulting for Class III & IV medical devices in Brazil - full technical dossier review, BGMP/CBPF certification, exigência defense, and revalidação support.",
      },
      { property: "og:title", content: "ANVISA Registro Pathway (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA Registro consulting for Class III & IV medical devices in Brazil - pre-submission strategy, technical dossiers, queries, and lifecycle support.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-registro-pathway-brazil" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Registro Pathway (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA Registro consulting for Class III & IV medical devices in Brazil - pre-submission strategy, technical dossiers, queries, and lifecycle support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-registro-pathway-brazil",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Registro Pathway",
          description:
            "ANVISA Registro pathway consulting for Class III and IV medical device registration in Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: RegistroPathwayPage,
});

function RegistroPathwayPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 751/2022 - Class III & IV Devices",
        h1: "ANVISA Registro Pathway (Brazil)",
        heroSummary:
          "High-risk Class III and Class IV medical devices (and corresponding high-risk IVDs under RDC 830/2023) require full ANVISA Registro approval prior to commercialization in Brazil. This pathway involves complete technical dossier evaluation, mandatory BGMP / CBPF certification under RDC 665/2022 and RDC 687/2022, and structured responses to agency exigências until final deferimento.",
        ctaLabel: "Plan Your Registro Approval",
        overviewHeading: "Full Pre-Market Approval for Class III & IV Devices",
        overviewParagraphs: [
          "Registro is ANVISA's highest level of pre-market scrutiny, applying to implantable, active therapeutic, life-sustaining, blood-screening, and novel high-risk medical devices and IVDs. Unlike Notificação, a Registro submission undergoes full scientific and technical review inside Solicita before authorization is published in the Official Gazette (DOU).",
          "Three interdependent streams must align smoothly: an RDC 848/2024 technical dossier backed by clinical and pre-clinical evidence, valid BGMP/CBPF certification (or qualifying MDSAP leverage under RDC 687/2022) covering every manufacturing site, and a properly authorized Brazil Registration Holder (BRH) managing legal filings, Portuguese IFUs, and post-market vigilance.",
        ],
        highlightTitle: "Registro Core Requirements",
        highlightPoints: [
          "Mandatory for Class III & IV medical devices and high-risk IVDs",
          "Full ANVISA technical & clinical evaluation via Solicita",
          "Mandatory BGMP / CBPF certification (MDSAP leverage eligible)",
          "INMETRO & accredited testing where device scope triggers it",
          "Ongoing revalidação renewals & prior-approval alterações",
        ],
        tableHeading: "Registro Stream Synchronization Matrix",
        tableHeaders: ["Approval Stream", "Governing Rule", "Key Gate Before Deferimento"],
        tableRows: [
          { col1: "Technical Dossier", col2: "RDC 751/2022 & RDC 848/2024", col3: "Complete safety, risk, testing & clinical proof" },
          { col1: "Manufacturing GMP (CBPF)", col2: "RDC 665/2022 & RDC 687/2022", col3: "Valid CBPF or qualifying MDSAP report" },
          { col1: "BRH & Legal Authorizations", col2: "RDC 751/2022 & AFE Rules", col3: "Apostilled LoA, BRH AFE & Portuguese IFU" },
          { col1: "Technical Queries", col2: "Solicita Exigência Process", col3: "Indexed evidence-backed replies to approval" },
        ],
        pillarsHeading: "Registro Approval Pillars",
        pillarsSubheading:
          "Synchronized regulatory execution across dossiers, manufacturing quality systems, and agency review.",
        pillars: [
          { title: "Pathway & Scope Strategy", desc: "Confirm Class III/IV classification, nome técnico, grouping, and INMETRO applicability upfront." },
          { title: "RDC 848/2024 Dossier Build", desc: "Compile full technical documentation, CER/PER, ISO 14971 risk files, and V&V evidence packages." },
          { title: "BGMP / CBPF & MDSAP", desc: "Align RDC 665/2022 compliance and file CBPF applications leveraging qualifying MDSAP reports." },
          { title: "BRH & Legal Readiness", desc: "Coordinate apostilled Power of Attorney, Letter of Authorization, and BRH AFE alignment." },
          { title: "Solicita & Exigência Defense", desc: "Manage electronic petitions, track reviewer milestones, and craft structured query responses." },
          { title: "Revalidação & Alterations", desc: "Protect active approvals with proactive change assessments, SIUD records, and renewal filings." },
        ],
        triggers: [
          "Launching Class III or Class IV implantable, active, or life-sustaining devices in Brazil",
          "Securing or renewing mandatory BGMP / CBPF certification for foreign manufacturing sites",
          "Leveraging MDSAP, EU MDR, or US FDA technical and clinical evidence for Registro submission",
          "Responding to ANVISA pre-market technical review exigências during registration",
          "Managing statutory revalidação renewals and significant post-approval alterations",
        ],
        challenges: [
          "Starting a Registro filing before verifying BGMP / CBPF eligibility or MDSAP scope alignment",
          "Incomplete clinical evaluation, biocompatibility, sterilization, or INMETRO test reports",
          "Inconsistent model tables, technical specifications, and Portuguese IFU claims across the dossier",
          "Addressing ANVISA exigências with unindexed attachments instead of root-cause justifications",
          "Implementing manufacturing, supplier, or design changes before obtaining prior ANVISA approval",
        ],
        supportTitle: "Our Registro Pathway Support Includes",
        supportItems: [
          "Pre-submission regulatory strategy, classification, and grouping validation",
          "Full technical dossier compilation aligned with RDC 751/2022 & RDC 848/2024",
          "Clinical evidence, CER, ISO 14971 risk management, and pre-clinical testing gap audits",
          "BGMP / CBPF certification strategy and MDSAP leverage assessment (RDC 665/2022 & 687/2022)",
          "INMETRO electrical safety and EMC compliance coordination where applicable",
          "Legal manufacturer, BRH authorization, apostilled documents, and AFE alignment",
          "Solicita electronic petition filing and real-time review status tracking",
          "Technical query and official exigência response drafting through final deferimento",
          "Post-approval alteration, revalidação renewal, SIUD UDI, and Tecnovigilância support",
        ],
        principleTitle: "Registro Readiness Principle:",
        principleText:
          "For Class III and IV devices, registration success depends on synchronizing three pillars before filing: an audit-ready technical dossier, a compliant BGMP / CBPF manufacturing status, and an aligned Brazilian Registration Holder.",
        faqs: [
          {
            q: "Can we submit a Registro application while CBPF is still pending?",
            a: "In many scenarios the CBPF protocol can be coordinated alongside the product review strategy, though final product approval depends on satisfying applicable CBPF requirements under RDC 687/2022.",
          },
          {
            q: "Does a valid MDSAP certificate replace an ANVISA inspection?",
            a: "ANVISA actively leverages qualifying MDSAP audit reports during CBPF review, often eliminating the need for a separate on-site ANVISA inspection where risk criteria and scope match.",
          },
          {
            q: "How does Registro handle clinical evidence?",
            a: "Class III and IV devices require robust clinical evaluation data, peer-reviewed literature, or primary clinical investigations substantiating safety, performance, and benefit-risk for exact Brazilian claims.",
          },
          {
            q: "Do Registro approvals require renewal (revalidação)?",
            a: "Yes. High-risk Registro approvals remain subject to statutory revalidação filing requirements tracked well ahead of expiration to prevent any interruption in supply.",
          },
        ],
        relatedLinks: [
          { label: "BGMP & CBPF (RDC 665)", to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Exigência Response Strategy", to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
          { label: "Notificação Pathway (Class I/II)", to: "/services/brazil/anvisa-notificacao-pathway-brazil" },
        ],
        bottomCtaTitle: "Secure Class III & IV ANVISA Registro Approval",
        bottomCtaDesc:
          "Partner with our senior Brazil regulatory team to align BGMP/CBPF, compile complete technical dossiers, and navigate ANVISA review.",
      }}
    />
  );
}
