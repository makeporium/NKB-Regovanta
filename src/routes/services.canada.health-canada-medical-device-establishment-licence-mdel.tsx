import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import canadaHeroImg from "@/assets/canada-hero-clean.optimized.webp";

export const Route = createFileRoute(
  "/services/canada/health-canada-medical-device-establishment-licence-mdel",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Health Canada MDEL Establishment Licence | NKB Regovanta" },
      {
        name: "description",
        content:
          "Health Canada Medical Device Establishment Licence (MDEL) consulting for Class I manufacturers, importers, and distributors under SOR/98-282, including SOPs and ALR.",
      },
      { property: "og:title", content: "Health Canada MDEL Establishment Licence | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MDEL applications, SOP attestation readiness, and Annual Licence Review (ALR) support for Canada.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-establishment-licence-mdel",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Health Canada MDEL Establishment Licence | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MDEL applications, SOP attestation readiness, and Annual Licence Review (ALR) support for Canada.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/canada/health-canada-medical-device-establishment-licence-mdel",
      },
    ],
  }),
  component: CanadaMdelPage,
});

function CanadaMdelPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/health-canada-medical-device-licensing-consulting",
        backLabel: "Back to Health Canada Services",
        eyebrow: "Canada · Class I, Importers & Distributors",
        h1: "Health Canada Medical Device Establishment Licence (MDEL)",
        heroSummary:
          "An MDEL authorizes Class I medical device manufacturers (without an authorized importer/distributor), Canadian importers, and distributors to legally import or sell medical devices in Canada. NKB Regovanta handles MDEL applications, required SOPs, attestations, and Annual Licence Reviews (ALR).",
        heroImage: canadaHeroImg,
        heroImageAlt: "Health Canada Medical Device Establishment Licence MDEL",
        ctaLabel: "Start Your MDEL Application",
        overviewHeading: "Who Requires a Health Canada MDEL?",
        overviewParagraphs: [
          "Under Section 44 of the Medical Devices Regulations (SOR/98-282), any entity importing or selling Class I, II, III, or IV medical devices in Canada must hold a Medical Device Establishment Licence (MDEL) unless a specific exemption applies - such as retailers, healthcare facilities, or Class II-IV manufacturers who sell solely through a licensed Canadian importer.",
          "Unlike an MDL (which is issued for a specific Class II-IV product), an MDEL licenses the establishment's activities and legally binds the holder to attest that written procedures are in place for distribution records, complaint handling, recalls, and Mandatory Problem Reporting (MPR).",
        ],
        highlightTitle: "Core MDEL Compliance Obligations",
        highlightPoints: [
          "Verify whether your exact supply-chain role triggers an MDEL",
          "Prepare compliant written SOPs BEFORE signing Health Canada attestations",
          "Accurate listing of all manufacturers, sites, and device classes",
          "Ongoing Annual Licence Review (ALR) and prompt change updates",
        ],
        pillarsHeading: "MDEL Application & Maintenance Scope",
        pillarsSubheading:
          "Complete setup from applicability verification through active MDEL listing and inspection readiness.",
        pillars: [
          {
            title: "MDEL Applicability Assessment",
            desc: "Determine whether Class I manufacturer, importer, distributor, or sterilizer exemptions apply to your commercial model.",
          },
          {
            title: "FRM-0292 Application Preparation",
            desc: "Compile accurate establishment details, manufacturer listings, device class selections, and senior official attestations.",
          },
          {
            title: "Mandatory Written SOP Development",
            desc: "Author tailored procedures covering distribution traceability, complaint handling, recalls, MPR, and handling/storage controls.",
          },
          {
            title: "Small Business Fee Mitigation",
            desc: "Check eligibility for reduced Health Canada establishment fees and coordinate supporting documentation before filing.",
          },
          {
            title: "Screening & Clarification Replies",
            desc: "Address Health Canada screening questions regarding site addresses, listed manufacturers, or activity declarations.",
          },
          {
            title: "Annual Licence Review & Updates",
            desc: "Manage ongoing ALR confirmations, added manufacturers, address edits, and cancellation requests cleanly.",
          },
        ],
        checklistHeading: "Attestation & Application Readiness Checklist",
        checklistItems: [
          "Confirmed establishment legal name, address, and contact details",
          "Complete list of manufacturers and device classes (Class I - IV)",
          "Written Distribution Record SOP ready and active",
          "Written Complaint Handling & Mandatory Problem Reporting SOP",
          "Written Recall Procedure tested for traceability",
          "Signed senior official attestation verifying SOPs are in place",
        ],
        faqs: [
          {
            q: "Does a Class I manufacturer need an MDSAP certificate for an MDEL?",
            a: "No. Class I devices follow the MDEL pathway and do not require MDSAP certification, though written SOPs for distribution, complaints, and recalls are mandatory.",
          },
          {
            q: "Can we submit the MDEL before writing the required SOPs?",
            a: "No. Signing the MDEL attestation certifies that the written procedures are already established and in place. Submitting without them violates SOR/98-282.",
          },
          {
            q: "Do foreign manufacturers need an MDEL for Class II-IV devices?",
            a: "If you sell Class II, III, or IV devices solely through a Canadian importer/distributor that already holds an MDEL, the foreign manufacturer generally holds only the MDL.",
          },
        ],
        relatedLinks: [
          {
            label: "MDL Application Support",
            to: "/services/canada/health-canada-medical-device-licence-mdl-application",
          },
          {
            label: "MDL & MDEL Annual Renewals",
            to: "/services/canada/health-canada-mdl-and-mdel-annual-renewals",
          },
          {
            label: "Supply Chain & Importer Compliance",
            to: "/services/canada/canada-medical-device-supply-chain-and-importer-compliance",
          },
          {
            label: "Inspection Readiness & Defense",
            to: "/services/canada/health-canada-inspection-readiness-and-defense",
          },
        ],
      }}
    />
  );
}
