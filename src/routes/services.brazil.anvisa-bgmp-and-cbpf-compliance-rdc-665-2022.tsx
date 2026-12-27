import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA BGMP & CBPF Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA BGMP / CBPF compliance, RDC 665/2022 gap assessment, ISO 13485 cross-mapping, and ANVISA inspection readiness for Brazil device registrations.",
      },
      { property: "og:title", content: "ANVISA BGMP & CBPF Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA BGMP / CBPF compliance, RDC 665/2022 gap assessment, ISO 13485 cross-mapping, and ANVISA inspection readiness for Brazil device registrations.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA BGMP & CBPF Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA BGMP / CBPF compliance, RDC 665/2022 gap assessment, ISO 13485 cross-mapping, and ANVISA inspection readiness for Brazil device registrations.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA BGMP / CBPF Compliance & Inspection Readiness (RDC 665/2022)",
          description:
            "BGMP gap assessment, CBPF certification support, and ANVISA audit preparation for Brazil medical device manufacturers.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilBGMPPage,
});

function BrazilBGMPPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "RDC 665/2022 & RDC 687/2022",
        h1: "ANVISA BGMP & CBPF Compliance (RDC 665/2022)",
        heroSummary:
          "Brazilian Good Manufacturing Practice expectations for medical devices and IVDs are consolidated in RDC 665/2022. For manufacturers of Class III and IV devices, ANVISA CBPF certification is governed by RDC 687/2022 and related administrative requirements. The regulatory issue is not simply whether the manufacturer holds ISO 13485 certification; ANVISA expects evidence that the applicable Brazilian GMP requirements are effectively implemented.",
        ctaLabel: "Prepare for BGMP / CBPF Review",
        overviewHeading: "How RDC 665/2022 & RDC 687/2022 Work Together",
        overviewParagraphs: [
          "RDC 665/2022 (which replaced RDC 16/2013) defines the technical quality management system rules for Brazilian Good Manufacturing Practices (BGMP). While structurally aligned with ISO 13485 and US FDA QMSR principles, ANVISA inspects objective implementation records across design controls, risk management, supplier oversight, CAPA, complaints, production validation, and Brazil-specific traceability.",
          "RDC 687/2022 (which replaced RDC 183/2017) sets the administrative procedures and risk matrix for granting and renewing the CBPF (Certificado de Boas Práticas de Fabricação) for Class III and IV manufacturing sites - including subcontracted critical manufacturing stages. It also enables streamlined pathways leveraging valid MDSAP (Medical Device Single Audit Program) audit reports where scope covers the exact manufacturing unit and products.",
        ],
        highlightTitle: "BGMP & CBPF Essentials",
        highlightPoints: [
          "RDC 665/2022 sets technical QMS & manufacturing requirements",
          "RDC 687/2022 governs CBPF issuance, renewals & risk matrix",
          "Mandatory CBPF certification for Class III & IV manufacturing sites",
          "MDSAP audit reports can streamline CBPF review where in scope",
          "Covers legal manufacturers and critical outsourced sub-processes",
        ],
        tableHeading: "BGMP & CBPF Certification Pathways",
        tableHeaders: ["Certification Route", "Applicable Resolution", "Audit / Review Mechanism"],
        tableRows: [
          { col1: "MDSAP-Leveraged CBPF", col2: "RDC 687/2022", col3: "Desk review leveraging qualifying MDSAP audit report" },
          { col1: "Risk-Based Desk Review", col2: "RDC 687/2022", col3: "Document review per ANVISA published risk matrix" },
          { col1: "ANVISA On-Site Inspection", col2: "RDC 687/2022 & RDC 665/2022", col3: "Direct plant inspection for high-risk or new sites" },
          { col1: "Subcontracted Critical Steps", col2: "RDC 687/2022", col3: "Verification of sterilization or specialized steps" },
        ],
        pillarsHeading: "BGMP Implementation & Audit Readiness Pillars",
        pillarsSubheading:
          "Record-level inspection readiness testing procedures, controls, and objective evidence end-to-end.",
        pillars: [
          { title: "RDC 665/2022 Gap Audit", desc: "Cross-map ISO 13485 SOPs directly to Brazilian GMP clauses, flagging Brazil-specific documentation gaps." },
          { title: "Design & Risk Controls", desc: "Verify DHF traceability, design change links, and ISO 14971 risk-management updates across product lines." },
          { title: "Supplier & Outsourced Controls", desc: "Assess critical vendor qualifications, incoming inspections, and subcontracted process agreements." },
          { title: "CAPA & Complaint Linkage", desc: "Test closed-loop root-cause investigations connecting complaints, Tecnovigilância, and CAPA effectiveness." },
          { title: "Process Validation & DHR", desc: "Review cleanroom, sterilization, special-process validations, DMR accuracy, and lot traceability records." },
          { title: "CBPF Filing & Mock Audits", desc: "Prepare war-room evidence rooms, coach site SMEs, compile CBPF petitions, and close inspection findings." },
        ],
        triggers: [
          "A Class III or IV medical device or IVD product registration is planned in Brazil",
          "A formal CBPF (Certificado de Boas Práticas de Fabricação) initial application or renewal is required",
          "The manufacturer is preparing for an ANVISA on-site inspection or risk-based desk review",
          "Existing ISO 13485 procedures need to be mapped to Brazilian RDC 665/2022 requirements",
          "ANVISA or an MDSAP auditing organization has identified GMP non-conformances requiring remediation",
        ],
        challenges: [
          "Can the company demonstrate active implementation through records, not only written SOPs?",
          "Are design changes systematically linked to risk management updates and verification/validation?",
          "Are supplier evaluation and incoming controls commensurate with component/process risk?",
          "Are customer complaints actively feeding CAPA investigations and product risk evaluations?",
          "Can manufacturing sites explain outsourced processes and critical suppliers consistently during audit?",
        ],
        extraHighlight: {
          title: "MDSAP Program Considerations for Brazil",
          body: "Where MDSAP evidence is relevant to ANVISA certification strategy, we assess how the available audit/certificate scope can be leveraged and whether any Brazil-specific gaps (such as tecnovigilância interfaces, RDC 665/2022 technical specifications, and legal manufacturer representation) remain.",
        },
        supportTitle: "Our BGMP & CBPF Support Scope",
        supportItems: [
          "RDC 665/2022 comprehensive quality-system gap assessment",
          "ISO 13485-to-Brazil Good Manufacturing Practice cross-mapping",
          "Design control and Design History File (DHF) review",
          "Risk-management integration and benefit-risk documentation (ISO 14971)",
          "Supplier controls, critical subcontractor evaluation, and purchasing controls",
          "CAPA, complaint handling, nonconformity management, and root-cause systems",
          "Process validation, cleanroom qualification, and special-process controls",
          "Software validation within the quality management system (IEC 62304 / ISO 13485)",
          "Traceability, Device Master Record (DMR), and Device History Record (DHR) controls",
          "Internal audit and executive management review readiness",
          "Mock inspection, auditor training, and evidence-room / war-room preparation",
          "CAPA strategy, root cause analysis, and formal response for inspection findings",
          "CBPF petition compilation, filing, and status follow-up with ANVISA",
        ],
        principleTitle: "Audit Methodology:",
        principleText:
          "We test implementation, not document titles. For each system, we follow objective evidence through the process - procedure, record, decision, risk impact, CAPA and effectiveness - in the same way an experienced ANVISA inspector would.",
        faqs: [
          {
            q: "Is ISO 13485 certification alone enough to obtain ANVISA CBPF?",
            a: "No. While ISO 13485 provides a strong baseline, ANVISA requires compliance with RDC 665/2022 and formal CBPF certification via RDC 687/2022 (or a qualifying MDSAP audit report).",
          },
          {
            q: "How does MDSAP help foreign manufacturers in Brazil?",
            a: "ANVISA is an official MDSAP participant. Valid MDSAP reports covering the exact manufacturing site and device scope can significantly streamline CBPF certification under RDC 687/2022.",
          },
          {
            q: "Do contract manufacturers or sterilizers need CBPF review?",
            a: "Yes. RDC 687/2022 explicitly addresses manufacturing sites and critical subcontracted steps (such as sterilization or specialized IVD sub-processes).",
          },
          {
            q: "How are Class I and II devices affected by RDC 665/2022?",
            a: "Although Class I and II devices do not require a CBPF certificate before Notificação, manufacturers must still operate a compliant quality system meeting RDC 665/2022 expectations.",
          },
        ],
        relatedLinks: [
          { label: "Registro Pathway", to: "/services/brazil/anvisa-registro-pathway-brazil" },
          { label: "Exigência & Inspection Response", to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
        ],
        bottomCtaTitle: "Prepare for ANVISA BGMP Inspection and Secure CBPF Certification",
        bottomCtaDesc:
          "Our quality system auditors conduct mock audits, remediate RDC 665/2022 gaps, and manage CBPF petition submissions.",
      }}
    />
  );
}
