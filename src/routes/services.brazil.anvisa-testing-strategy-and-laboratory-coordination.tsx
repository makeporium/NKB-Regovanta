import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-testing-strategy-and-laboratory-coordination",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Testing Strategy (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "Pre-clinical testing strategy for ANVISA registrations - INMETRO safety, biocompatibility, sterilization, and accredited lab coordination for Brazil.",
      },
      { property: "og:title", content: "ANVISA Testing Strategy (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Pre-clinical testing strategy for ANVISA registrations - INMETRO safety, biocompatibility, sterilization, and accredited lab coordination for Brazil.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-testing-strategy-and-laboratory-coordination" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Testing Strategy (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Pre-clinical testing strategy for ANVISA registrations - INMETRO safety, biocompatibility, sterilization, and accredited lab coordination for Brazil.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-testing-strategy-and-laboratory-coordination",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Medical Device Testing Strategy & Laboratory Coordination",
          description:
            "Pre-clinical testing strategy, INMETRO coordination, biocompatibility, sterilization validation, and ILAC-accredited laboratory management for ANVISA Brazil registrations.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilTestingStrategyPage,
});

function BrazilTestingStrategyPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "ILAC & ANVISA Lab Coordination",
        h1: "ANVISA Testing Strategy & Laboratory Coordination",
        heroSummary:
          "Testing should be planned from the regulatory decision backward. NKB Regovanta helps manufacturers identify what evidence is needed for Brazil, whether existing global reports can be leveraged, and where new studies are required. Where third-party testing is needed, we can coordinate with established laboratories and review protocols and reports before they enter the ANVISA dossier.",
        ctaLabel: "Build Your Brazil Testing Strategy",
        overviewHeading: "Engineering Defensible Pre-Clinical & INMETRO Test Plans",
        overviewParagraphs: [
          "In Brazil, product testing underpins both RDC 848/2024 Essential Safety and Performance compliance and mandatory third-party certification schemes such as INMETRO certification for applicable electromedical devices, breast implants, gloves, syringes, and other regulated categories.",
          "Rather than commissioning redundant tests, our team audits your existing ISO, IEC, ASTM, and CLSI reports first - verifying accreditation (ILAC/MRA or RBC/INMETRO), current standard editions, production-equivalent sample configurations, and worst-case family justifications - before scoping targeted laboratory work where genuine gaps remain.",
        ],
        highlightTitle: "Testing Governance Essentials",
        highlightPoints: [
          "Gap-first review leveraging qualifying existing global test reports",
          "INMETRO mandatory certification interface for active/electrical devices",
          "ILAC / RBC (ISO 17025) accredited laboratory coordination",
          "Defensible worst-case configuration & sample-size justifications",
          "Pre-execution protocol & final report review before Solicita filing",
        ],
        tableHeading: "ANVISA Pre-Clinical & Certification Testing Matrix",
        tableHeaders: ["Testing Category", "Core Standard / Framework", "Key Acceptance Check"],
        tableRows: [
          { col1: "Electrical Safety & EMC", col2: "IEC 60601-1 / 60601-1-2 & INMETRO", col3: "Accredited lab, valid Brazilian OCP certificate" },
          { col1: "Biocompatibility & Chemistry", col2: "ISO 10993 series", col3: "Final-finished sterile device & contact duration" },
          { col1: "Sterilization & Packaging", col2: "ISO 11135/11137, ISO 11607, ASTM D4169", col3: "Worst-case load, transit & shelf-life ageing" },
          { col1: "Software & Cybersecurity", col2: "IEC 62304, threat modelling & pen-testing", col3: "Release build traceability & residual risk review" },
          { col1: "Usability & Human Factors", col2: "IEC 62366-1", col3: "Intended user group & Portuguese UI context" },
          { col1: "IVD Analytical & Clinical", col2: "RDC 830/2023 & CLSI protocols", col3: "Claimed specimen matrix & comparator validity" },
        ],
        pillarsHeading: "Testing & Laboratory Coordination Pillars",
        pillarsSubheading:
          "Structured validation engineering connecting standards, lab execution, and ANVISA dossier acceptance.",
        pillars: [
          { title: "Global Report Gap Audit", desc: "Check existing EU, FDA, or Health Canada reports against current Brazilian standard editions and device scope." },
          { title: "Worst-Case Rationale", desc: "Document scientifically defensible worst-case family representatives to reduce redundant testing cost." },
          { title: "Protocol Pre-Review", desc: "Validate test methods, sample sizes, lot selection, and acceptance criteria before lab work begins." },
          { title: "INMETRO & ILAC Labs", desc: "Coordinate accredited laboratories in Brazil and globally for electrical safety, EMC, bio, and bench studies." },
          { title: "IVD Performance Planning", desc: "Structure analytical LoD/LoQ, precision, stability, and clinical comparator studies under RDC 830/2023." },
          { title: "Report Traceability Check", desc: "Verify model numbers, software builds, and pass/fail summaries map cleanly into RDC 848/2024 checklists." },
        ],
        triggers: [
          "Existing global test reports do not fully cover the Brazilian marketed device configuration",
          "ANVISA has raised a specific testing or pre-clinical validation exigência during technical review",
          "A new device family or complex grouping requires scientifically justified worst-case model selection",
          "IVD analytical or clinical performance evaluation studies are required under RDC 830/2023",
          "A design, raw material, manufacturing site, or sterilization change creates new testing requirements",
        ],
        challenges: [
          "Does the study protocol test the actual commercial device or an appropriate, justified worst case?",
          "Are acceptance criteria linked directly to design inputs, risk controls, or clinical relevance?",
          "Does the final lab report identify models, lot numbers, software versions, and configurations clearly?",
          "Can the test evidence bridge minor engineering differences between global and Brazilian variants?",
          "Will ANVISA assessors be able to cleanly trace the test outcome to the claimed clinical performance?",
        ],
        supportTitle: "Testing Areas We Support & Coordinate",
        supportItems: [
          "Testing gap assessment against Brazilian and international recognized standards",
          "Applicable standard and test method review (ISO, IEC, ASTM, CLSI, Pharmacopoeia)",
          "Worst-case device and configuration rationale documentation",
          "Sample-size, lot selection, and statistical power rationale development",
          "Protocol and acceptance-criteria review prior to study initiation",
          "Laboratory coordination with ANVISA-recognized and ILAC/RBC-accredited facilities",
          "Biocompatibility and chemical characterization testing (ISO 10993)",
          "Sterilization validation, packaging seal integrity, and shelf-life ageing studies",
          "Electrical safety and EMC testing (IEC 60601 series & INMETRO certification interface)",
          "Bench, mechanical, durability, and functional performance testing",
          "Software verification and validation (IEC 62304)",
          "Cybersecurity penetration and vulnerability assessment evidence",
          "Human factors and usability engineering testing (IEC 62366-1)",
          "IVD analytical and clinical performance studies",
          "Final laboratory report regulatory adequacy review before dossier insertion",
        ],
        principleTitle: "Regulatory Testing Philosophy:",
        principleText:
          "We do not simply send a test list to a laboratory. We define the regulatory question the study must answer, challenge the configuration and acceptance criteria, and make sure the resulting report can be used directly in the Brazilian technical dossier.",
        faqs: [
          {
            q: "Can foreign ISO 17025 / ILAC test reports be accepted in Brazil?",
            a: "Often yes for biocompatibility, sterilization, bench, and IVD studies when accredited under ILAC/MRA and executed on matching device configurations. Certain INMETRO-regulated categories require Brazilian OCP certification.",
          },
          {
            q: "When is INMETRO certification required for medical devices?",
            a: "Mandatory INMETRO certification applies to specific regulated groups such as electromedical equipment under the IEC 60601 series, surgical/exam gloves, syringes, needles, and select implants.",
          },
          {
            q: "Why do manufacturers get testing exigências from ANVISA?",
            a: "Common reasons include expired standard editions, missing lot/model identification in reports, weak worst-case family justifications, or lab reports disconnected from claimed clinical uses.",
          },
          {
            q: "Can we test only one model to represent a whole family?",
            a: "Yes, where a documented engineering and risk-based worst-case rationale proves that testing the representative configuration covers every remaining family variant.",
          },
        ],
        relatedLinks: [
          { label: "Technical Dossier (RDC 848)", to: "/services/brazil/anvisa-technical-dossier-and-safety-performance-evidence" },
          { label: "IVD Registration (RDC 830)", to: "/services/brazil/anvisa-ivd-registration-and-performance-evidence-rdc-830-2023" },
          { label: "Exigência Response Strategy", to: "/services/brazil/anvisa-exigencia-and-inspection-response-strategy" },
          { label: "SaMD & AI (RDC 657)", to: "/services/brazil/anvisa-samd-software-ai-and-cybersecurity-regulatory-consulting" },
        ],
        bottomCtaTitle: "Design and Coordinate Your Pre-Clinical Testing for ANVISA Approval",
        bottomCtaDesc:
          "Our team structures test plans, justifies worst-case articles, and manages accredited testing laboratories.",
      }}
    />
  );
}
