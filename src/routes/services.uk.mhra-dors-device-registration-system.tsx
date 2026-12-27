import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/mhra-dors-device-registration-system",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MHRA DORS Device Registration System | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete MHRA Device Online Registration System (DORS) setup, GMDN mapping, UKRP account verification, device listing, and ongoing registration updates for Great Britain.",
      },
      { property: "og:title", content: "MHRA DORS Device Registration System | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Complete MHRA DORS setup, GMDN mapping, device listing, and registration maintenance under UK MDR 2002.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/mhra-dors-device-registration-system",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MHRA DORS Device Registration System | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Complete MHRA DORS setup, GMDN mapping, device listing, and registration maintenance under UK MDR 2002.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/mhra-dors-device-registration-system",
      },
    ],
  }),
  component: UkDorsPage,
});

function UkDorsPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Services",
        eyebrow: "United Kingdom · MHRA DORS Portal",
        h1: "MHRA DORS Device Registration System",
        heroSummary:
          "Every medical device, IVD, custom-made device, and system/procedure pack placed on the Great Britain market must be registered inside the MHRA Device Online Registration System (DORS). NKB Regovanta handles account setup, GMDN classification, document uploads, and ongoing DORS record maintenance.",
        heroImage: ukHeroImg,
        heroImageAlt: "MHRA Device Online Registration System DORS Support",
        ctaLabel: "Start DORS Registration",
        overviewHeading: "Understanding the MHRA DORS Portal",
        overviewParagraphs: [
          "The Device Online Registration System (DORS) is the official digital portal operated by the Medicines and Healthcare products Regulatory Agency (MHRA) to maintain a complete register of devices placed on the UK market. Registration is mandatory before commercial distribution in Great Britain.",
          "Manufacturers established outside the UK cannot register directly in DORS; their designated UK Responsible Person (UKRP) must hold the account, verify conformity evidence, register each device family using accurate GMDN codes, and keep listings updated whenever products, certificates, or addresses change.",
        ],
        highlightTitle: "What DORS Records Cover",
        highlightPoints: [
          "Legal manufacturer details and UKRP appointment verification",
          "Device classification under UK MDR 2002 and GMDN terminology",
          "CE or UKCA certificate validity and conformity route details",
          "Publicly searchable listing in the MHRA Public Access Database",
        ],
        pillarsHeading: "End-to-End DORS Registration Support",
        pillarsSubheading:
          "Accurate portal configuration and error-free submissions across every risk class.",
        pillars: [
          {
            title: "Account & Organisation Setup",
            desc: "Register and validate manufacturer and UKRP organization profiles, authorised contacts, and supporting proof documents inside DORS.",
          },
          {
            title: "GMDN Code & Portfolio Mapping",
            desc: "Verify accurate Global Medical Device Nomenclature (GMDN) terms, product families, models, and SKU attributes before data entry.",
          },
          {
            title: "Document & Certificate Uploads",
            desc: "Check and upload UKCA/CE certificates, Declarations of Conformity, and UKRP letters of designation so MHRA validation runs cleanly.",
          },
          {
            title: "Fee Grouping & Submission",
            desc: "Optimize logical device groupings, verify statutory MHRA application fees, and submit complete registration batches.",
          },
          {
            title: "Portal Query Resolution",
            desc: "Track DORS status updates and respond promptly to any MHRA reviewer clarifications regarding certificates, scope, or GMDN codes.",
          },
          {
            title: "Ongoing Changes & De-Listings",
            desc: "Promptly update certificate renewals, new variants, manufacturing site changes, or discontinued products to keep records compliant.",
          },
        ],
        checklistHeading: "Information Needed for DORS Registration",
        checklistItems: [
          "Legal manufacturer name, registered address, and contact details",
          "Signed UK Responsible Person (UKRP) letter of designation (non-UK firms)",
          "UK MDR 2002 device class, risk category, and GMDN code per product",
          "Valid Declaration of Conformity and CE / UKCA certificates (if applicable)",
          "Product names, models, catalogue numbers, and sterility/measuring attributes",
          "Confirmation of statutory MHRA fee payment reference",
        ],
        faqs: [
          {
            q: "Can a non-UK manufacturer create its own DORS account?",
            a: "No. Foreign manufacturers must appoint a UK Responsible Person (UKRP) established in the UK, and the UKRP manages device registrations on their behalf inside DORS.",
          },
          {
            q: "Is DORS registration the same as MHRA approval?",
            a: "No. DORS registration is a mandatory statutory notification confirming the manufacturer holds valid conformity documentation. It does not represent an MHRA product approval or endorsement.",
          },
          {
            q: "When must a DORS record be updated?",
            a: "Records must be updated promptly whenever there is a change in certificate validity, device classification, legal manufacturer address, UKRP appointment, or product discontinuation.",
          },
        ],
        relatedLinks: [
          {
            label: "UK Responsible Person (UKRP)",
            to: "/services/uk/uk-responsible-person-ukrp-services",
          },
          {
            label: "MHRA Registration Overview",
            to: "/services/uk/mhra-registration",
          },
          {
            label: "CE Recognition & UKCA Strategy",
            to: "/services/uk/ce-recognition-and-ukca-market-access-strategy",
          },
          {
            label: "UKCA Labeling & Artwork Compliance",
            to: "/services/uk/ukca-labeling-and-artwork-compliance",
          },
        ],
      }}
    />
  );
}
