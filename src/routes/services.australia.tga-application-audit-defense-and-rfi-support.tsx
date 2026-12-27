import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-application-audit-defense-and-rfi-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Application Audit Defense | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA Level 1 & Level 2 application audit defense, Section 41JA request responses, mock audits, and clinical justifications for ARTG inclusion in Australia.",
      },
      { property: "og:title", content: "TGA Application Audit Defense | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA Level 1 & 2 application audit defense, Section 41JA request responses, mock audits, and clinical justifications for ARTG inclusion in Australia.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-application-audit-defense-and-rfi-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Application Audit Defense | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA Level 1 & 2 application audit defense, Section 41JA request responses, mock audits, and clinical justifications for ARTG inclusion in Australia.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-application-audit-defense-and-rfi-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA Application Audit & Section 41JA Defense",
          description:
            "Level 1/2 application audit defense, mock audit assessments, and formal RFI response preparation.",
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
  component: AustraliaTGAAuditPage,
});

function AustraliaTGAAuditPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Application Audit & RFI Defense",
        h1: "TGA Application Audit Defense & RFI Support",
        heroSummary:
          "TGA may select an ARTG application for mandatory or discretionary audit based on risk class, conformity evidence, or device novelty. Audit requests probe beyond administrative fields to scrutinise classification, Manufacturer Evidence scope, clinical or performance data, Essential Principles, labelling, and ISO 14971 risk controls.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA Application Audit Defense and Section 41JA RFI Support",
        ctaLabel: "Prepare for TGA Review",
        overviewHeading: "Resolving Underlying TGA Concerns with Defensible Evidence",
        overviewParagraphs: [
          "Effective Section 41JA and RFI defense starts by identifying the exact regulatory conclusion TGA is currently unable to reach from the dossier, rather than merely replying to the literal sentence of a question or flooding reviewers with unindexed files.",
          "Our senior strategists run pre-audit mock assessments before filing, map high-risk vulnerability areas, and author tightly cross-referenced response packages that keep technical files, CERs, labelling, and Manufacturer Evidence completely consistent.",
        ],
        highlightTitle: "Response Pitfalls We Prevent",
        highlightPoints: [
          "Answering literally without addressing the root safety or clinical concern",
          "Submitting large unindexed annexes with no executive rationale or roadmap",
          "Creating new contradictions across files during isolated document edits",
          "Relying on overseas approval instead of demonstrating Australian applicability",
        ],
        pillarsHeading: "Audit Defense & RFI Services",
        pillarsSubheading:
          "Structured mock audits, Section 41JA response authoring, and technical justification support.",
        pillars: [
          {
            title: "Pre-Audit Readiness & Mock Audits",
            desc: "Stress-test ARTG dossiers against likely mandatory and discretionary audit questions prior to formal TGA lodgement.",
          },
          {
            title: "Section 41JA & RFI Management",
            desc: "Deconstruct official TGA notices, assign technical owners, and compile structured, indexed response packages.",
          },
          {
            title: "Essential Principles Cross-Checking",
            desc: "Verify line-item traceability linking Schedule 3 checklists to standards, test reports, and signed engineering rationales.",
          },
          {
            title: "Clinical & IVD Evidence Defense",
            desc: "Strengthen CER equivalence arguments, literature appraisals, and IVD analytical/clinical performance justifications.",
          },
          {
            title: "Risk & Labelling Harmonization",
            desc: "Reconcile ISO 14971 hazard controls, IFU warnings, intended purpose wording, and promotional claims across updated files.",
          },
          {
            title: "TGA Meetings & Teleconferences",
            desc: "Prepare briefing books, scientific talking points, and technical subject-matter experts for formal regulator discussions.",
          },
        ],
        tableHeading: "Common Audit & RFI Triggers",
        tableHeaders: ["Trigger", "Audit Scope", "Defense Focus"],
        tableRows: [
          {
            col1: "Mandatory audit category",
            col2: "High-risk Class III, AIMD, or Class 4 IVD",
            col3: "Full clinical, risk, EP & QMS evidence verification",
          },
          {
            col1: "Discretionary audit selection",
            col2: "Novel claims, COR scope gaps, or borderline class",
            col3: "Rule-based classification & overseas equivalence proof",
          },
          {
            col1: "Section 41JA information notice",
            col2: "Specific dossier deficiency or data mismatch",
            col3: "Indexed root-cause reply with updated controlled files",
          },
          {
            col1: "Pre-submission complex technology",
            col2: "Proactive alignment on pathway or evidence",
            col3: "Briefing package & targeted regulatory questions",
          },
        ],
        checklistHeading: "RFI Response Quality Checklist",
        checklistItems: [
          "Root regulatory concern behind every TGA question clearly identified",
          "Executive summary roadmap linking every answer to exact file/page numbers",
          "Classification, GMDN, and kind-of-device rationale backed by Schedule 2/2A rules",
          "Consistency verified across revised CER, risk file, EP checklist, and IFU",
          "Overseas evidence explicitly mapped to exact Australian intended purpose",
          "Final response reviewed through the Australian Sponsor before lodgement",
        ],
        faqs: [
          {
            q: "What is the difference between a Level 1 and Level 2 TGA application audit?",
            a: "Level 1 focuses primarily on conformity assessment, labelling, Manufacturer Evidence, and Declaration of Conformity, whereas Level 2 extends deeply into risk management, Essential Principles, and clinical or performance evidence.",
          },
          {
            q: "Can a mock audit reduce the risk of deficiencies?",
            a: "Yes. Identifying scope mismatches, missing test references, or weak clinical justifications before filing dramatically lowers the likelihood of prolonged deficiency cycles or rejection.",
          },
          {
            q: "Why do regulators sometimes reject well-meaning RFI replies?",
            a: "Common reasons include attaching huge unindexed PDFs, addressing symptoms instead of root causes, or introducing conflicting statements between updated documents.",
          },
        ],
        relatedLinks: [
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "Clinical Evidence & CER", to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
          { label: "Manufacturer Evidence", to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
        ],
      }}
    />
  );
}
