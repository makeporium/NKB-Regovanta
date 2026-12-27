import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-samd-and-cybersecurity-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada SaMD & Cybersecurity Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada Software as a Medical Device (SaMD), AI/ML, IEC 62304, and pre-market medical device cybersecurity consulting under SOR/98-282.",
      },
      { property: "og:title", content: "Health Canada SaMD & Cybersecurity Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Health Canada SaMD classification, IEC 62304 lifecycle, AI/ML strategy, and cybersecurity compliance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-samd-and-cybersecurity-compliance",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada SaMD & Cybersecurity Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Health Canada SaMD classification, IEC 62304 lifecycle, AI/ML strategy, and cybersecurity compliance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-samd-and-cybersecurity-compliance",
      },
    ],
  }),
  component: CanadaSamdPage,
});

function CanadaSamdPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Digital Health, SaMD & AI/ML",
        h1: "Health Canada SaMD & Cybersecurity Compliance",
        heroSummary:
          "Software as a Medical Device (SaMD), connected hardware, and AI/ML-enabled diagnostics face dedicated Health Canada expectations for risk classification, software lifecycle documentation, verification, and cybersecurity. NKB Regovanta aligns your technical dossier with Health Canada guidance and IEC 62304.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada SaMD and Medical Device Cybersecurity Compliance",
        ctaLabel: "Discuss Your SaMD Strategy",
        overviewHeading: "Regulatory Expectations for Software & Connected Devices",
        overviewParagraphs: [
          "Health Canada distinguishes standalone software meeting the medical device definition (SaMD) from general wellness or administrative IT tools. Classification depends on the healthcare situation or condition and the significance of the information provided by the software for clinical decision-making.",
          "For Class II, III, and IV connected devices and SaMD, reviewers evaluate IEC 62304 software lifecycle evidence, verification and validation protocols, usability engineering (IEC 62366-1), cybersecurity threat modeling, SBOM transparency, and post-market vulnerability management plans.",
        ],
        highlightTitle: "Core Digital Health Pillars",
        highlightPoints: [
          "Qualification and IMDRF-aligned risk classification for SaMD",
          "IEC 62304 software development, verification & traceability files",
          "Cybersecurity risk assessment, threat modeling & SBOM documentation",
          "Change-control strategy for software updates & AI/ML iterations",
        ],
        pillarsHeading: "SaMD & Cybersecurity Consulting Scope",
        pillarsSubheading:
          "Practical regulatory engineering for digital health startups and connected MedTech manufacturers.",
        pillars: [
          {
            title: "SaMD Qualification & Classification",
            desc: "Evaluate intended use claims, clinical decision support boundaries, and Health Canada SaMD risk categorization rules.",
          },
          {
            title: "IEC 62304 Lifecycle Documentation",
            desc: "Structure software development plans, architecture specifications, requirements traceability, unit/integration tests, and release notes.",
          },
          {
            title: "Cybersecurity Risk & Threat Modeling",
            desc: "Compile design-control security documentation, authentication controls, encryption rationale, and penetration testing summaries.",
          },
          {
            title: "Software Bill of Materials (SBOM)",
            desc: "Review third-party libraries, SOUP (Software of Unknown Provenance), known vulnerability tracking, and patching workflows.",
          },
          {
            title: "AI/ML & Predetermined Change Control",
            desc: "Plan training/validation data summaries, bias evaluation, performance metrics, and structured update governance for adaptive algorithms.",
          },
          {
            title: "Post-Market Patch & Vulnerability Strategy",
            desc: "Align security advisory notices, software updates, and MDL amendment triggers for ongoing cybersecurity maintenance.",
          },
        ],
        checklistHeading: "Key SaMD & Cybersecurity Deliverables",
        checklistItems: [
          "SaMD qualification memo and SOR/98-282 classification rationale",
          "IEC 62304 software requirements, architecture, and traceability matrix",
          "Software Verification & Validation (V&V) summary report",
          "Cybersecurity threat model, risk assessment, and SOUP / SBOM inventory",
          "Usability engineering file (IEC 62366-1) aligned with user workflows",
          "Software update and post-market vulnerability management SOP",
        ],
        faqs: [
          {
            q: "Does every healthcare app require Health Canada licensing?",
            a: "No. Software strictly for wellness, lifestyle tracking, or administrative record-keeping is typically outside medical device scope. Software intended to diagnose, treat, monitor, or drive clinical decisions generally qualifies as SaMD.",
          },
          {
            q: "What cybersecurity documentation does Health Canada expect?",
            a: "Health Canada expects evidence of secure-by-design architecture, threat modeling, vulnerability/SOUP tracking, security testing summaries, and ongoing post-market patching plans.",
          },
          {
            q: "Do software updates require a new MDL amendment?",
            a: "It depends on whether the update changes intended use, safety, effectiveness, or performance. We evaluate every release against Health Canada significant-change criteria.",
          },
        ],
        relatedLinks: [
          {
            label: "Device & IVD Classification",
            to: "/services/canada/health-canada-medical-device-and-ivd-classification",
          },
          {
            label: "Technical Documentation Strategy",
            to: "/services/canada/health-canada-technical-documentation-and-evidence-strategy",
          },
          {
            label: "MDL Amendments & Changes",
            to: "/services/canada/health-canada-mdl-amendments-and-significant-changes",
          },
          {
            label: "Testing & Lab Coordination",
            to: "/services/canada/health-canada-testing-strategy-and-laboratory-coordination",
          },
        ],
      }}
    />
  );
}
