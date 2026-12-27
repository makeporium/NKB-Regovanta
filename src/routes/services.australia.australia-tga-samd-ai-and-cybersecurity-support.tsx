import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/australia-tga-samd-ai-and-cybersecurity-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia TGA SaMD & AI Consultant | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA SaMD consulting: software exclusions and exemptions, Schedule 2 classification, IEC 62304 lifecycle, cybersecurity risk management, SBOM, and AI/ML clinical evidence in Australia.",
      },
      { property: "og:title", content: "Australia TGA SaMD & AI Consultant | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA SaMD consulting: exclusions, IEC 62304 lifecycle, cybersecurity risk management, and AI/ML clinical evidence in Australia.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/australia-tga-samd-ai-and-cybersecurity-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia TGA SaMD & AI Consultant | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA SaMD consulting: exclusions, IEC 62304 lifecycle, cybersecurity risk management, and AI/ML clinical evidence in Australia.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/australia-tga-samd-ai-and-cybersecurity-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Australia TGA SaMD, AI & Cybersecurity Consulting",
          description:
            "Software as a Medical Device qualification, IEC 62304 lifecycle compliance, and cybersecurity risk management in Australia.",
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
  component: AustraliaSoftwarePage,
});

function AustraliaSoftwarePage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Digital Health, SaMD & AI",
        h1: "Australia TGA SaMD, AI & Cybersecurity Support",
        heroSummary:
          "Australian software regulation begins with regulatory-status assessment. Some digital tools meet the medical-device definition and require ARTG inclusion, while specific software categories are excluded or exempt. For regulated software, intended medical purpose drives classification, Essential Principles evidence, cybersecurity, and change-control obligations.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA SaMD AI and Cybersecurity Consulting",
        ctaLabel: "Review Your Software Strategy",
        overviewHeading: "Engineering Compliant Software, AI/ML & Connected Devices",
        overviewParagraphs: [
          "Australia applies dedicated Schedule 2 classification rules for software-based medical devices alongside specific exclusions for consumer wellness, administrative systems, and certain clinical decision tools. Products classified as non-devices overseas may still trigger ARTG regulation in Australia.",
          "Once in scope, TGA expects integrated IEC 62304 lifecycle documentation, ISO 14971 safety risk analysis, threat modelling, a controlled Software Bill of Materials (SBOM), and disciplined change control so routine sprint releases or AI model updates never silently alter regulatory classification or clinical claims.",
        ],
        highlightTitle: "Digital Health Gaps We Challenge Early",
        highlightPoints: [
          "Clinical claims introduced during agile releases without regulatory impact review",
          "Cybersecurity treated separately from patient safety and ISO 14971 risk files",
          "SBOM and open-source/SOUP libraries missing QMS configuration control",
          "AI/ML model retraining executed without assessing ARTG or labelling impact",
        ],
        pillarsHeading: "SaMD, AI & Cybersecurity Services",
        pillarsSubheading:
          "Practical regulatory engineering for standalone apps, cloud AI, and connected hardware.",
        pillars: [
          {
            title: "Regulatory Status & Exclusions",
            desc: "Assess medical-device qualification, intended purpose, marketing claims, and Australian software exclusion/exemption rules.",
          },
          {
            title: "Software Classification Rules",
            desc: "Apply dedicated Schedule 2 rules based on diagnosis, therapy, monitoring, and clinician vs patient-facing decision support.",
          },
          {
            title: "IEC 62304 Lifecycle & V&V",
            desc: "Structure architecture, unit, integration, and system verification documentation aligned with final production-equivalent builds.",
          },
          {
            title: "Cybersecurity, Threat Modelling & SBOM",
            desc: "Integrate threat modelling, vulnerability monitoring, cloud data-flow diagrams, and SOUP controls into your Essential Principles file.",
          },
          {
            title: "AI/ML Clinical Evidence Strategy",
            desc: "Align algorithm performance validation, dataset representativeness, drift controls, and clinical claims for diagnostic or predictive AI.",
          },
          {
            title: "UDI & Release Change Control",
            desc: "Define versioning, patch management, downloadable/cloud software UDI strategy, and ARTG change-impact gates.",
          },
        ],
        tableHeading: "Key Triggers for SaMD Regulatory Review",
        tableHeaders: ["Software Event", "Regulatory Question", "Recommended Action"],
        tableRows: [
          {
            col1: "New SaMD / mobile medical app launch",
            col2: "Regulated device vs excluded/exempt tool?",
            col3: "Status memo, class check & ARTG plan",
          },
          {
            col1: "AI / ML diagnostic or triage algorithm",
            col2: "Does intended claim drive clinical decisions?",
            col3: "Performance validation & EP evidence file",
          },
          {
            col1: "Cloud-connected medical device",
            col2: "What cyber risks affect patient safety?",
            col3: "Threat model, SBOM & patch governance",
          },
          {
            col1: "Sprint release or model parameter change",
            col2: "Alters intended function or risk profile?",
            col3: "Change-control review & ARTG delta check",
          },
        ],
        checklistHeading: "SaMD & Cybersecurity Deliverables",
        checklistItems: [
          "Written TGA software qualification, exclusion, and exemption memo",
          "Schedule 2 software-based device classification rationale",
          "IEC 62304 lifecycle and V&V traceability review",
          "ISO 14971 hazard analysis integrated with cybersecurity threat modelling",
          "Controlled SBOM and SOUP vulnerability governance checklist",
          "Software release change-control SOP and AusUDID readiness review",
        ],
        faqs: [
          {
            q: "Is every clinical decision support app regulated by TGA?",
            a: "No. Certain software categories are excluded or exempt under Australian digital health reforms, depending on whether the user can independently review the basis of the recommendation and whether it performs autonomous diagnosis or therapy.",
          },
          {
            q: "How does TGA view cybersecurity in Essential Principles compliance?",
            a: "Cybersecurity is treated as a patient-safety requirement. Threat modelling, secure architecture, SBOM tracking, vulnerability management, and patch procedures must link directly to Essential Principles and risk management.",
          },
          {
            q: "Do software updates require a new ARTG entry?",
            a: "Routine bug fixes typically do not, but updates that change the intended medical function, performance claim, algorithm logic, or risk classification must be assessed for ARTG variation or new application requirements.",
          },
        ],
        relatedLinks: [
          { label: "Device & IVD Classification", to: "/services/australia/tga-medical-device-and-ivd-classification" },
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "Labelling, IFU & AusUDID", to: "/services/australia/australian-labelling-ifu-and-ausudid-compliance" },
          { label: "ARTG Variations & Changes", to: "/services/australia/tga-artg-variations-and-significant-change-support" },
        ],
      }}
    />
  );
}
