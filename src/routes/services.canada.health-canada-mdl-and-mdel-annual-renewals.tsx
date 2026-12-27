import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-mdl-and-mdel-annual-renewals",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada MDL & MDEL Annual Renewals | NKB Regovanta" },
      {
        name: "description",
        content:
          "Structured Health Canada annual Medical Device Licence (MDL) renewals and MDEL Annual Licence Reviews (ALR) under SOR/98-282 to prevent lapses or market disruption.",
      },
      { property: "og:title", content: "Health Canada MDL & MDEL Annual Renewals | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Structured Health Canada annual Medical Device Licence (MDL) renewals and MDEL Annual Licence Reviews (ALR) under SOR/98-282.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-mdl-and-mdel-annual-renewals",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada MDL & MDEL Annual Renewals | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Structured Health Canada annual Medical Device Licence (MDL) renewals and MDEL Annual Licence Reviews (ALR) under SOR/98-282.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-mdl-and-mdel-annual-renewals",
      },
    ],
  }),
  component: CanadaRenewalsPage,
});

function CanadaRenewalsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Health Canada SOR/98-282",
        h1: "Health Canada MDL & MDEL Annual Renewals",
        heroSummary:
          "Maintaining an active Canadian licence requires disciplined annual verification, fee tracking, and accurate confirmation of device, site, and contact records. NKB Regovanta manages annual Medical Device Licence (MDL) renewals and MDEL Annual Licence Reviews (ALR) so your portfolio stays listed on the MHPD without administrative suspension.",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada MDL and MDEL Annual Renewals Compliance",
        ctaLabel: "Discuss Annual Renewals",
        overviewHeading: "Why Annual Licence Renewals Matter in Canada",
        overviewParagraphs: [
          "Obtaining a Health Canada licence is only the first step in Canadian market access. Under the Medical Devices Regulations (SOR/98-282), every holder of a Class II, III, or IV Medical Device Licence (MDL) must confirm each year that the information submitted to Health Canada remains accurate and continue paying applicable Right-to-Sell fees.",
          "Similarly, holders of a Medical Device Establishment Licence (MDEL) - including Class I manufacturers, importers, and distributors - must complete an Annual Licence Review (ALR) verifying active establishments, supply-chain roles, complaint procedures, recall processes, and billing details. Missing a renewal confirmation can lead to automatic cancellation and immediate customs or distribution halts.",
        ],
        highlightTitle: "Core Renewal Safeguards",
        highlightPoints: [
          "Continuous verification of active MDL and MDEL records against MHPD",
          "Reconciliation of active MDSAP certificates prior to MDL confirmation",
          "Check for unreported manufacturing site, name, or identifier changes",
          "Small business fee mitigation verification where eligible",
        ],
        pillarsHeading: "End-to-End Renewal & Lifecycle Services",
        pillarsSubheading:
          "We manage both routine renewals and underlying discrepancies uncovered before submission.",
        pillars: [
          {
            title: "MDL Annual Confirmation Audit",
            desc: "Verify device names, licence numbers, manufacturing sites, active SKUs, and discontinued models before confirming accuracy to Health Canada.",
          },
          {
            title: "MDEL Annual Licence Review (ALR)",
            desc: "Review establishment activities, importer/distributor listings, attestation boxes, and updated contact information prior to submission.",
          },
          {
            title: "MDSAP Certificate Alignment",
            desc: "Confirm your current MDSAP certificate covers every licensed Class II-IV site, legal manufacturer name, and quality system scope.",
          },
          {
            title: "Fee & Billing Coordination",
            desc: "Verify applicable Right-to-Sell or establishment fee invoices, eligibility checks for small-business mitigation, and payment confirmation logs.",
          },
          {
            title: "Pre-Renewal Change Screening",
            desc: "Flag pending design, labelling, or address modifications that should be submitted separately as MDL amendments or fax-back updates.",
          },
          {
            title: "MHPD Listing Verification",
            desc: "Confirm public records inside the Marketed Health Products Database (MHPD) reflect active licence status after Health Canada processes renewal.",
          },
        ],
        tableHeading: "MDL Renewal vs MDEL Annual Licence Review (ALR)",
        tableHeaders: ["Parameter", "MDL Renewal (Class II - IV)", "MDEL ALR (Establishment)"],
        tableRows: [
          {
            col1: "Applies To",
            col2: "Active Class II, III & IV Medical Device Licences",
            col3: "Class I manufacturers, importers & distributors",
          },
          {
            col1: "Core Confirmation",
            col2: "Accuracy of device, identifier & manufacturer data",
            col3: "Site activities, attestations & SOP compliance",
          },
          {
            col1: "QMS Link",
            col2: "Requires valid MDSAP certificate on file",
            col3: "Requires written complaint & recall SOPs",
          },
          {
            col1: "Public Database",
            col2: "Medical Devices Active Licence Listing (MDALL)",
            col3: "MDEL Active Listing Registry",
          },
        ],
        checklistHeading: "Annual Renewal Readiness Checklist",
        checklistItems: [
          "Reconciled inventory of all active MDL and MDEL numbers",
          "Up-to-date legal manufacturer, site address, and contact details",
          "Valid MDSAP certificate matching every Class II-IV manufacturing site",
          "Confirmation of active vs discontinued device identifiers and SKUs",
          "Verification of written distribution, complaint, and recall SOPs (MDEL)",
          "Completed fee invoice review and signed confirmation archive",
        ],
        faqs: [
          {
            q: "What happens if an MDL or MDEL annual renewal is missed?",
            a: "Health Canada can cancel the licence administratively. Once cancelled, devices may no longer be legally sold, advertised, or imported into Canada until a brand-new application is submitted and approved.",
          },
          {
            q: "Can device changes be submitted inside the annual renewal form?",
            a: "No. Material changes such as new models, material revisions, or manufacturing site changes require separate MDL amendment applications or administrative updates.",
          },
          {
            q: "Do all Class II, III, and IV renewals require an active MDSAP certificate?",
            a: "Yes. Maintaining a valid MDSAP certificate aligned with the licensed manufacturer and sites is mandatory to keep Class II, III, and IV licences active.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "MDEL Establishment Licensing",
            to: "/services/canada/health-canada-medical-device-establishment-licence-mdel",
          },
          {
            label: "MDL Amendments & Significant Changes",
            to: "/services/canada/health-canada-mdl-amendments-and-significant-changes",
          },
          {
            label: "MDSAP Canada Readiness",
            to: "/services/canada/mdsap-canada-and-iso-13485-quality-system-readiness",
          },
        ],
      }}
    />
  );
}
