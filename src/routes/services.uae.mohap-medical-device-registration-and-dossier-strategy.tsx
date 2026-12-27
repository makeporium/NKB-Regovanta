import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Medical Device Registration (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE medical device and IVD registration in UAE. Dossier compilation, FSC, CE declaration, and technical committee approval support.",
      },
      { property: "og:title", content: "MOHAP Medical Device Registration (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE medical device and IVD registration in UAE. Dossier compilation, FSC, CE declaration, and technical committee approval support.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/mohap-medical-device-registration-and-dossier-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Medical Device Registration (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE medical device and IVD registration in UAE. Dossier compilation, FSC, CE declaration, and technical committee approval support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/mohap-medical-device-registration-and-dossier-strategy",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Registration (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "End-to-end MOHAP and Emirates Drug Establishment medical device registration consulting in the UAE - strategy, technical documentation, and dossier filing.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEMohapRegistrationPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "ivory-arch",
  eyebrow: "Medical Equipment Registration",
  h1: "MOHAP Medical Device Registration & Dossier Strategy",
  heroSummary:
    "Registration Must Be Built Around a Consistent Regulatory Evidence Package. MOHAP registration enables medical equipment to be imported and traded in the UAE when the applicable conditions are met. A strong application depends on consistency between the local applicant, manufacturing site, product family, intended purpose, classification, country-of-origin evidence, conformity documentation, technical evidence and labeling.",
  ctaLabel: "Prepare Your MOHAP Registration",
  overviewHeading:
    "Complete Federal Registration Under MOHAP & Emirates Drug Establishment (EDE)",
  overviewParagraphs: [
    "No medical device, consumable, IVD, or SaMD may be imported, distributed, or commercially marketed across the UAE (including Free Zones) without federal product registration under Federal Decree-Law No. (38) of 2024. Submissions are filed electronically through a licensed UAE medical warehouse or marketing office after the Marketing Authorization Holder (MAH) company and manufacturing site are formally registered.",
    "Evaluators cross-examine every record inside the submission package: authenticated Free Sale Certificates (FSC), reference-market authorizations (CE under EU MDR/IVDR, US FDA 510(k)/PMA, Health Canada, Japan MHLW), ISO 13485 certificates, product catalogues, exact model lists, bilingual Arabic/English artwork, and clinical safety/efficacy evidence for higher-risk classes.",
    "NKB Regovanta audits every data point for total consistency before submission. We compile complete electronic dossiers, verify certificate authentication and scopes, prepare sample/CoA packages where requested, manage committee queries, and deliver clean registration certificate handover.",
  ],
  highlightTitle: "Core Registration Readiness Checks",
  highlightPoints: [
    "MAH company and manufacturing site must be registered before product filing.",
    "Exact model numbers and site addresses must match across FSC, DoC, and catalogues.",
    "Reference approvals (CE/FDA/HC/MHLW) strengthen dossiers across Classes I-IV.",
    "Prepared sample and Certificate of Analysis (CoA) readiness prevents review holds.",
  ],
  tableHeading: "UAE Medical Device Registration Dossier Components",
  tableHeaders: ["Dossier Section", "Required Documentation", "Consistency Check"],
  tableRows: [
    {
      col1: "Administrative & Site Setup",
      col2: "MAH registration, manufacturing site profile, licensed local applicant",
      col3: "Exact legal names and facility addresses match all overseas certificates.",
    },
    {
      col1: "Origin & Reference Approvals",
      col2: "Free Sale Certificate (FSC), EU CE / US FDA / MHLW / Health Canada proofs",
      col3: "Active validity dates, authentication, and exact listed model coverage.",
    },
    {
      col1: "Quality & Conformity",
      col2: "ISO 13485 QMS certificate and Declaration of Conformity",
      col3: "Manufacturing scope aligns cleanly with the submitted device class and category.",
    },
    {
      col1: "Product & Catalogue Data",
      col2: "Model list, sizes, SKUs, accessories, and commercial brochures",
      col3: "No undocumented model codes or unapproved claims inside marketing sheets.",
    },
    {
      col1: "Technical & Clinical Files",
      col2: "ISO 14971 risk file, test reports, CER / IVD performance studies",
      col3: "Finished-device alignment supporting intended indications and Class III/IV safety.",
    },
    {
      col1: "Labeling & Samples",
      col2: "Arabic/English IFUs, artwork, CoA, and requested physical samples",
      col3: "Storage, symbols, warnings, and manufacturer details match technical files.",
    },
  ],
  pillarsHeading: "Six Pillars of Our UAE Registration Dossier Strategy",
  pillarsSubheading:
    "Engineering error-free federal electronic submissions that move smoothly through technical committee review.",
  pillars: [
    {
      title: "Site & MAH Verification",
      desc: "Confirm company registration, manufacturing site records, and active local applicant licensing before starting filing.",
    },
    {
      title: "Certificate Authentication",
      desc: "Audit Free Sale Certificates, CE/FDA reference approvals, and ISO 13485 validity and attestation status.",
    },
    {
      title: "Model & SKU Reconciliation",
      desc: "Map every catalogue code, size, accessory, and configuration identically across forms, DoCs, and brochures.",
    },
    {
      title: "Technical Evidence Assembly",
      desc: "Package ISO 14971 risk controls, pre-clinical testing, and clinical evaluation reports cleanly for evaluators.",
    },
    {
      title: "Sample & CoA Preparedness",
      desc: "Stage product samples and Certificates of Analysis proactively when required by risk class or product category.",
    },
    {
      title: "Committee Liaison & Handover",
      desc: "Track electronic review progress, answer technical deficiencies, and validate final registration certificate records.",
    },
  ],
  triggers: [
    "Registering medical equipment, consumables, IVDs, or SaMD with MOHAP for legal importation and sale in the UAE",
    "Transitioning an existing product line to current MOHAP electronic portal standards",
    "Adding new models, catalogue codes, sizes, or accessories to an active MOHAP registration certificate",
    "Addressing MOHAP technical evaluation committee queries, document deficiencies, or sample requests",
  ],
  challenges: [
    "Are manufacturer and manufacturing site details registered in the MOHAP database prior to device submission?",
    "Does the Free Sale Certificate explicitly include all submitted model variants and intended clinical indications?",
    "Is there complete data consistency between the CE DoC, IFU, brochure, and MOHAP application forms?",
    "Are high-risk device clinical evaluation reports and bench safety data defensible before technical committees?",
    "Can physical samples and Certificates of Analysis be supplied within statutory MOHAP response windows?",
  ],
  supportTitle: "Our MOHAP Dossier Compilation Scope",
  supportItems: [
    "Registration readiness and dossier submission route assessment",
    "MOHAP electronic system application form and administrative data preparation",
    "Manufacturer registration and manufacturing-site qualification verification",
    "Valid Free Sale Certificate (FSC) / Certificate of Free Sale authentication strategy",
    "Country-of-origin (COO) and reference-market evidence compilation (US FDA, EU CE, Health Canada, Japan MHLW)",
    "CE Declaration of Conformity (EU MDR / IVDR) and ISO 13485 QMS certificate review",
    "Detailed product description, models, configurations, sizes, and commercial catalogue preparation",
    "Safety and clinical efficacy evidence strategy, particularly for Class III and IV high-risk devices",
    "Bilingual packaging labeling, Instructions for Use (IFU), and marketing brochure compilation",
    "Physical sample, Certificate of Analysis (CoA), and laboratory testing readiness where requested",
    "MOHAP technical query resolution and electronic resubmission management",
    "Final MOHAP Registration Certificate review and regulatory handover",
  ],
  principleTitle: "Data Cross-Check Standard:",
  principleText:
    "We cross-check every major data point before submission: manufacturer name, product name, model list, intended purpose, classification, certificate scope, labels and technical evidence. Many avoidable delays originate from inconsistencies rather than a complete absence of documentation.",
  faqs: [
    {
      q: "Must the manufacturer and site be registered before submitting a medical device?",
      a: "Yes. Both the Marketing Authorization Holder (MAH) company and the product's manufacturing site(s) must be registered inside the UAE federal system before filing product registration applications.",
    },
    {
      q: "Does EU CE or US FDA approval eliminate the need for UAE registration?",
      a: "No. CE marking, US FDA clearance/approval, Health Canada, and Japan MHLW approvals serve as strong supporting reference evidence, but separate federal registration in the UAE is mandatory prior to importation and sale.",
    },
    {
      q: "What causes the most common registration delays in the UAE?",
      a: "Minor discrepancies across certificates, model lists missing from Free Sale Certificates, expired ISO 13485 scopes, unsubstantiated brochure claims, or missing bilingual labeling details trigger avoidable technical queries.",
    },
    {
      q: "How long does a UAE medical device registration certificate remain valid?",
      a: "Registrations are generally subject to 5-year renewal cycles alongside ongoing compliance obligations including post-market vigilance, change/variation reporting, and active local applicant licensing.",
    },
  ],
  relatedLinks: [
    {
      label: "Regulatory Strategy & Classification",
      to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    },
    {
      label: "Local Applicant & MAH Services",
      to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    },
    {
      label: "Technical Documentation",
      to: "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
    },
    {
      label: "Queries & Deficiency Response",
      to: "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
    },
  ],
  bottomCtaTitle: "File Your MOHAP / EDE Medical Device Registration with Complete Dossier Defense",
  bottomCtaDesc:
    "Our UAE regulatory specialists compile electronic dossiers, authenticate free-sale evidence, and resolve technical committee queries.",
};

function UAEMohapRegistrationPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
