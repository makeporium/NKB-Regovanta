import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-manufacturer-evidence-and-conformity-assessment",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Manufacturer Evidence Strategy | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA Manufacturer Evidence consulting: comparable overseas regulator evidence (EU MDR/IVDR, FDA, MDSAP, Health Canada, PMDA), certificate alignment, and Declaration of Conformity review.",
      },
      { property: "og:title", content: "TGA Manufacturer Evidence Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA Manufacturer Evidence consulting: overseas evidence (EU MDR/IVDR, FDA, MDSAP), certificate alignment, and Declaration of Conformity review.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Manufacturer Evidence Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA Manufacturer Evidence consulting: overseas evidence (EU MDR/IVDR, FDA, MDSAP), certificate alignment, and Declaration of Conformity review.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-manufacturer-evidence-and-conformity-assessment",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA Manufacturer Evidence Strategy & Conformity Assessment",
          description:
            "TGA Manufacturer Evidence application, comparable overseas regulator evidence review, and conformity assessment.",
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
  component: AustraliaManufacturerEvidencePage,
});

function AustraliaManufacturerEvidencePage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Conformity Assessment & COR Evidence",
        h1: "TGA Manufacturer Evidence & Conformity Assessment",
        heroSummary:
          "Manufacturer Evidence is a mandatory gate in the Australian pathway. For most medical device and IVD applications, the Australian Sponsor must hold an accepted Manufacturer Evidence identifier before an ARTG inclusion application can proceed. The evidence must be current, legally matched to the manufacturer, and suitable for the exact risk class and device scope.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA Manufacturer Evidence and Conformity Assessment Strategy",
        ctaLabel: "Review Your Manufacturer Evidence",
        overviewHeading: "Validating Overseas Certificates & TGA Conformity Assessment",
        overviewParagraphs: [
          "Australia permits manufacturers to leverage Comparable Overseas Regulator (COR) approvals - such as EU MDR/IVDR certificates, US FDA clearances or approvals, Health Canada licences, MDSAP certificates, and Japan PMDA approvals - alongside direct TGA Conformity Assessment Certificates where required or preferred.",
          "Before submitting Manufacturer Evidence in TGA Business Services, we verify every document for legal-entity consistency, manufacturing site addresses, scope alignment, transition conditions, and expiry status. The core test is simple: can the Sponsor prove, document by document, that the conformity evidence covers the exact manufacturer, device scope, and intended purpose represented in Australia?",
        ],
        highlightTitle: "Common Gaps We Challenge Pre-Submission",
        highlightPoints: [
          "Certificate scope narrower than the products proposed for ARTG inclusion",
          "Mismatched legal names, sites, or entities across certificates and Declarations",
          "Overseas evidence covering a related model rather than the exact intended purpose",
          "Expired, superseded, or transition-dependent EU/legacy certificates",
        ],
        pillarsHeading: "Manufacturer Evidence Services",
        pillarsSubheading:
          "Structured verification, filing, and lifecycle maintenance for TGA Business Services submissions.",
        pillars: [
          {
            title: "COR Eligibility Assessment",
            desc: "Review acceptable overseas regulator approvals including EU MDR/IVDR, US FDA, Health Canada, MDSAP, and Japan PMDA evidence.",
          },
          {
            title: "TGA Conformity Assessment Review",
            desc: "Support direct TGA Conformity Assessment Certificate strategy where COR evidence is unavailable or excluded for high-risk devices.",
          },
          {
            title: "TBS Filing & Variation Strategy",
            desc: "Prepare and coordinate Manufacturer Evidence applications, renewals, and variations inside TGA Business Services.",
          },
          {
            title: "Declaration of Conformity Drafting",
            desc: "Author and audit Australian Declarations of Conformity aligned with Schedule 3 Essential Principles and risk class.",
          },
          {
            title: "Scope & Entity Alignment",
            desc: "Reconcile legal manufacturer names, manufacturing site addresses, device families, and classification across all certificates.",
          },
          {
            title: "Transition & Lapse Management",
            desc: "Plan for EU MDR/IVDR transitions, notified body switches, recertification, and conditions of certification without supply disruption.",
          },
        ],
        tableHeading: "When Manufacturer Evidence Support Is Required",
        tableHeaders: ["Trigger Scenario", "Primary Regulatory Action", "Key Verification Focus"],
        tableRows: [
          {
            col1: "First Australian ARTG application",
            col2: "Establish accepted Manufacturer Evidence ID",
            col3: "Class eligibility & valid QMS/product certificate",
          },
          {
            col1: "Switching NB or certification body",
            col2: "Submit Manufacturer Evidence variation",
            col3: "Continuity of coverage & updated DoC",
          },
          {
            col1: "Legacy EU MDD/IVDD to MDR/IVDR transition",
            col2: "Assess transition conditions & replacement",
            col3: "Validity status & unchanged device scope",
          },
          {
            col1: "Adding new models or expanding family",
            col2: "Check existing certificate scope boundary",
            col3: "Exact intended purpose & site coverage",
          },
          {
            col1: "TGA inquiry on evidence adequacy",
            col2: "Prepare documentary defense package",
            col3: "Traceability across certificates, sites & labels",
          },
        ],
        checklistHeading: "Pre-Filing Manufacturer Evidence Checklist",
        checklistItems: [
          "Current, valid QMS and product-assessment certificates from an acceptable regulator or body",
          "Exact legal manufacturer name and physical site address matching all documents",
          "Device family, model variants, and intended purpose fully inside certificate scope",
          "Australian Declaration of Conformity signed and aligned with the correct TGA class",
          "Conditions of certification, restrictions, or transition rules documented for the Sponsor",
          "Backup strategy prepared for pending renewals, site changes, or certification body transfers",
        ],
        faqs: [
          {
            q: "Can EU MDR or FDA approvals be used as TGA Manufacturer Evidence?",
            a: "Yes, in many cases TGA accepts Comparable Overseas Regulator evidence such as EU MDR/IVDR certificates, US FDA approvals/clearances, MDSAP certificates, Health Canada licences, and Japan PMDA approvals, subject to device class and specific conditions.",
          },
          {
            q: "Do we need Manufacturer Evidence before submitting an ARTG application?",
            a: "Yes, for most devices above non-sterile/non-measuring Class I (and Class 1 IVDs), an accepted Manufacturer Evidence identifier must be linked to the ARTG inclusion application.",
          },
          {
            q: "What happens if our overseas certificate lapses or changes scope?",
            a: "The Sponsor must evaluate the impact on active ARTG entries, notify TGA where required, and submit updated Manufacturer Evidence to prevent suspension or cancellation of supply.",
          },
        ],
        relatedLinks: [
          { label: "TGA Conformity Assessment Support", to: "/services/australia/tga-conformity-assessment-support" },
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "ARTG Variations & Changes", to: "/services/australia/tga-artg-variations-and-significant-change-support" },
        ],
      }}
    />
  );
}
