import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-testing-strategy-and-laboratory-coordination-australia",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia TGA Testing Strategy | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic pre-clinical testing protocol design, ISO 17025 and NATA lab coordination, biocompatibility, electrical safety EMC, and IVD studies for TGA Essential Principles.",
      },
      { property: "og:title", content: "Australia TGA Testing Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Strategic pre-clinical testing protocol design, ISO 17025/NATA lab coordination, biocompatibility, electrical safety EMC, and IVD studies for TGA.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-testing-strategy-and-laboratory-coordination-australia" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia TGA Testing Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Strategic pre-clinical testing protocol design, ISO 17025/NATA lab coordination, biocompatibility, electrical safety EMC, and IVD studies for TGA.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-testing-strategy-and-laboratory-coordination-australia",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Australia Medical Device Testing Strategy & Laboratory Coordination",
          description:
            "Pre-clinical testing design, ISO 17025 and NATA laboratory coordination, and Essential Principles compliance.",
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
  component: AustraliaTestingStrategyPage,
});

function AustraliaTestingStrategyPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - NATA & ISO 17025 Lab Coordination",
        h1: "TGA Testing Strategy & Laboratory Coordination (Australia)",
        heroSummary:
          "Testing should be engineered around the exact regulatory question it must answer. NKB Regovanta defines defensible test plans from your risk class, Essential Principles, claims, and overseas evidence, then coordinates execution with NATA and ISO 17025 accredited laboratories where new data is needed.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA Testing Strategy and ISO 17025 Lab Coordination",
        ctaLabel: "Build Your Testing Strategy",
        overviewHeading: "Designing Test Protocols That Hold Up Under TGA Audit",
        overviewParagraphs: [
          "Running laboratory tests without checking worst-case configurations, standard editions, or production-equivalent samples leads to costly repeat testing and TGA audit objections. We design testing strategies specifically to bridge gaps between existing overseas reports and Australian Essential Principles expectations.",
          "Our core benchmark before releasing any protocol is clear: will the final laboratory report directly answer the safety or performance question a TGA auditor is likely to ask - or merely prove that a generic test was completed?",
        ],
        highlightTitle: "Testing Risks We Challenge Pre-Execution",
        highlightPoints: [
          "Worst-case test articles chosen for convenience rather than clinical risk",
          "Protocol acceptance criteria lacking technical or clinical justification",
          "Outdated standard editions that omit current Australian expectations",
          "Final reports disconnected from Schedule 3 Essential Principles traceability",
        ],
        pillarsHeading: "Testing Domains We Design & Coordinate",
        pillarsSubheading:
          "Full-spectrum pre-clinical, safety, software, and diagnostic verification support.",
        pillars: [
          {
            title: "Biocompatibility & Toxicology",
            desc: "ISO 10993 biological evaluation plans, chemical characterisation, extractables/leachables, and toxicological risk assessments.",
          },
          {
            title: "Sterilisation, Packaging & Shelf-Life",
            desc: "EO, Gamma, E-beam, Steam, and VHP validation plus ISO 11607 packaging, ASTM D4169 transit, and ageing studies.",
          },
          {
            title: "Electrical Safety, EMC & Bench",
            desc: "IEC 60601-1 and 60601-1-2 compliance, mechanical durability, fatigue, tensile, and functional performance verification.",
          },
          {
            title: "Software, Cyber & Usability",
            desc: "IEC 62304 software V&V, cybersecurity vulnerability and penetration testing, and IEC 62366-1 human factors validation.",
          },
          {
            title: "IVD Analytical & Clinical Studies",
            desc: "Analytical sensitivity, specificity, LoD, precision, and clinical comparator studies matched to claimed specimen types.",
          },
          {
            title: "Lab Selection & Report Review",
            desc: "Coordinate with NATA and ISO 17025 accredited facilities and perform regulatory pre-review of protocols and final reports.",
          },
        ],
        tableHeading: "Key Triggers for New or Supplemental Testing",
        tableHeaders: ["Scenario", "Recommended Testing Focus", "Dossier Output"],
        tableRows: [
          {
            col1: "First ARTG submission with data gaps",
            col2: "Gap-targeted V&V, safety & performance plan",
            col3: "Traceable Schedule 3 EP report package",
          },
          {
            col1: "TGA application audit RFI",
            col2: "Protocol remediation or supplemental lab testing",
            col3: "Evidence-backed audit response dossier",
          },
          {
            col1: "Material, supplier, or site change",
            col2: "ISO 10993 re-evaluation, sterilisation or bench delta",
            col3: "Change-impact technical justification",
          },
          {
            col1: "Software or firmware major update",
            col2: "Regression V&V, cybersecurity & usability delta",
            col3: "Updated IEC 62304 & threat-modelling file",
          },
        ],
        checklistHeading: "Protocol & Lab Review Checklist",
        checklistItems: [
          "Worst-case device configuration justified by engineering and clinical risk",
          "Test samples confirmed production-equivalent to final marketed devices",
          "Current applicable editions of ISO/IEC/ASTM standards verified",
          "Acceptance criteria scientifically and clinically justified before execution",
          "NATA or ISO 17025 laboratory accreditation scope checked in advance",
          "Final test report mapped directly into the Schedule 3 Essential Principles checklist",
        ],
        faqs: [
          {
            q: "Does TGA require all testing to be performed inside Australia?",
            a: "No. TGA accepts test reports from accredited overseas laboratories (such as ISO 17025 accredited facilities or NATA-recognized partners) provided the methodology, standard edition, and device configuration match the Australian submission.",
          },
          {
            q: "How do we avoid unnecessary repeat testing?",
            a: "We start by auditing your existing EU, FDA, or Health Canada reports against the exact Australian risk class and Essential Principles, scoping new lab work only where true regulatory gaps exist.",
          },
          {
            q: "Can you review lab protocols before testing begins?",
            a: "Yes. Pre-execution review of protocols, sample sizes, worst-case selection, and acceptance criteria prevents costly re-runs and audit deficiencies later.",
          },
        ],
        relatedLinks: [
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "Clinical Evidence & CER", to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
          { label: "IVD Strategy & ARTG", to: "/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion" },
          { label: "Application Audit Defense & RFI", to: "/services/australia/tga-application-audit-defense-and-rfi-support" },
        ],
      }}
    />
  );
}
