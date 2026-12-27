import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/australian-labelling-ifu-and-ausudid-compliance",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Labelling & AusUDID Compliance | NKB Regovanta" },
      {
        name: "description",
        content:
          "Australian medical device labelling review under Essential Principle 13, Sponsor identification, TGA Advertising Code, and AusUDID database submission.",
      },
      { property: "og:title", content: "TGA Labelling & AusUDID Compliance | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Australian medical device labelling review under Essential Principle 13, Sponsor identification, TGA Advertising Code, and AusUDID database submission.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/australian-labelling-ifu-and-ausudid-compliance" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Labelling & AusUDID Compliance | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Australian medical device labelling review under Essential Principle 13, Sponsor identification, TGA Advertising Code, and AusUDID database submission.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/australian-labelling-ifu-and-ausudid-compliance",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Australian Medical Device Labelling & AusUDID Compliance",
          description:
            "Essential Principle 13 compliance, artwork audit, and AusUDID database management in Australia.",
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
  component: AustraliaLabelingPage,
});

function AustraliaLabelingPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - Essential Principle 13 & AusUDID",
        h1: "Australian Labelling, IFU & AusUDID Compliance",
        heroSummary:
          "Australian medical device labelling must stay strictly aligned with intended purpose, technical evidence, Manufacturer Evidence, and the active ARTG inclusion. With Australia rolling out phased Unique Device Identification (AusUDID), packaging artwork, digital metadata, and advertising claims must be governed as one controlled system.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australian Medical Device Labelling IFU and AusUDID Compliance",
        ctaLabel: "Review Labelling & UDI Readiness",
        overviewHeading: "Synchronising Artwork, IFU, ARTG & AusUDID Data",
        overviewParagraphs: [
          "Under Essential Principle 13, every label, Instructions for Use (IFU), electronic IFU, and software interface must clearly identify the legal manufacturer and Australian Sponsor, reflect validated indications and warnings, and remain accurate under the TGA Advertising Code.",
          "Whenever a product changes, our core governance test checks which linked records must move together: physical label, UDI-DI barcode carrier, AusUDID submission, ARTG entry, Declaration of Conformity, and underlying technical documentation.",
        ],
        highlightTitle: "Labelling & UDI Gaps We Catch Early",
        highlightPoints: [
          "UDI carriers placed on the wrong packaging hierarchy level",
          "AusUDID metadata conflicting with ARTG entries or carton artwork",
          "EU or US UDI identifiers reused without verifying Australian data attributes",
          "Web or brochure claims exceeding the approved ARTG intended purpose",
        ],
        pillarsHeading: "Labelling, Advertising & AusUDID Services",
        pillarsSubheading:
          "Complete Essential Principle 13 artwork audits and structured AusUDID data readiness.",
        pillars: [
          {
            title: "EP 13 Label & IFU Review",
            desc: "Audit primary labels, cartons, IFUs, warnings, contraindications, sterile/measuring marks, and Sponsor details.",
          },
          {
            title: "IVD & Software e-Labelling",
            desc: "Verify IVD analytical limitations, storage/stability statements, electronic IFU access, and software UI labelling.",
          },
          {
            title: "TGA Advertising Code Review",
            desc: "Screen professional healthcare and direct-to-consumer marketing claims against ARTG intended purpose boundaries.",
          },
          {
            title: "UDI & Packaging Hierarchy",
            desc: "Map GS1/HIBCC carriers and UDI-DI assignment across unit-of-use, primary, secondary, and shipper levels.",
          },
          {
            title: "AusUDID Compilation & Filing",
            desc: "Prepare, validate, and submit machine-readable records for Australia's AusUDID database and Consent-to-Supply requests.",
          },
          {
            title: "Change-Trigger Harmonization",
            desc: "Assess when catalogue, design, or label updates trigger a new UDI-DI and synchronize all regulatory records.",
          },
        ],
        tableHeading: "Key Triggers for Labelling & AusUDID Support",
        tableHeaders: ["Scenario", "Compliance Requirement", "Key Verification Output"],
        tableRows: [
          {
            col1: "New Australian market launch",
            col2: "Essential Principle 13 & Sponsor label check",
            col3: "Marked-up artwork & IFU audit report",
          },
          {
            col1: "Phased AusUDID onboarding",
            col2: "GS1/HIBCC verification & database entry",
            col3: "Validated AusUDID attribute sheet",
          },
          {
            col1: "Reusing EU MDR or US FDA UDI",
            col2: "Crosswalk against Australian data rules",
            col3: "Gap checklist & remediation actions",
          },
          {
            col1: "Indication, claim, or warning update",
            col2: "ARTG, DoC, label & Advertising Code check",
            col3: "Synchronized regulatory change log",
          },
        ],
        checklistHeading: "Labelling & AusUDID Audit Checklist",
        checklistItems: [
          "Legal manufacturer and Australian Sponsor name/address correctly displayed",
          "Intended purpose, indications, and claims matched verbatim to ARTG scope",
          "Contraindications, precautions, symbols, and residual risk warnings verified",
          "Promotional and website claims screened under the TGA Advertising Code",
          "UDI barcode format (GS1/HIBCC) and packaging hierarchy validated",
          "AusUDID attributes reconciled with labels, IFU, ARTG, and Declaration of Conformity",
        ],
        faqs: [
          {
            q: "Must the Australian Sponsor's details appear on the device?",
            a: "Yes. Under Essential Principle 13, the Australian Sponsor's name and address must be supplied with the device (typically on the label, packaging, or an accompanying leaflet/over-label as permitted).",
          },
          {
            q: "Can existing EU or US UDI barcodes be used in Australia?",
            a: "Often the same GS1 or HIBCC barcode carrier can be leveraged, but manufacturers must verify that Australian-specific AusUDID data attributes and ARTG links are accurately submitted.",
          },
          {
            q: "What if a device is temporarily non-compliant with labelling or UDI rules?",
            a: "Where eligible, manufacturers and Sponsors may assess a Consent-to-Supply application with TGA rather than supplying non-compliant stock.",
          },
        ],
        relatedLinks: [
          { label: "Essential Principles & Tech File", to: "/services/australia/tga-technical-documentation-and-essential-principles" },
          { label: "ARTG Variations & Changes", to: "/services/australia/tga-artg-variations-and-significant-change-support" },
          { label: "SaMD, AI & Cybersecurity", to: "/services/australia/australia-tga-samd-ai-and-cybersecurity-support" },
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
        ],
      }}
    />
  );
}
