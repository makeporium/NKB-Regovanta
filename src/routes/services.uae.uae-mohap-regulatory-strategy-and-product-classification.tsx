import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Device Classification (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE product classification for medical devices and IVDs in UAE. Class I-IV determination, SaMD qualification, and classification letter applications.",
      },
      { property: "og:title", content: "MOHAP Device Classification (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE product classification for medical devices and IVDs in UAE. Class I-IV determination, SaMD qualification, and classification letter applications.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Device Classification (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE product classification for medical devices and IVDs in UAE. Class I-IV determination, SaMD qualification, and classification letter applications.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Classification (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Medical device classification consulting under UAE MOHAP and Emirates Drug Establishment regulations - risk-based class determination and classification letters.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEClassificationPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "obsidian-skyline",
  eyebrow: "MOHAP / EDE Risk Classes I-IV",
  h1: "UAE MOHAP Regulatory Strategy & Product Classification",
  heroSummary:
    "Classification Should Establish the Entire UAE Regulatory Route. The UAE pathway should begin with product qualification, intended purpose and the regulatory status of the product - not with a registration form. MOHAP's classification service can determine whether a product requires MOHAP registration and provides a formal classification outcome based on the information submitted.",
  ctaLabel: "Define Your UAE Regulatory Pathway",
  overviewHeading:
    "Product Qualification & Risk Classification Under Federal Decree-Law No. 38/2024",
  overviewParagraphs: [
    "Launching medical devices, IVDs, or standalone software in the United Arab Emirates starts with confirming federal regulatory status before drafting dossier files or shipping inventory. Under Federal Decree-Law No. (38) of 2024 - which transitions federal medical device oversight from MOHAP to the Emirates Drug Establishment (EDE) - products are qualified based on primary mode of action, intended clinical purpose, invasiveness, duration of contact, and risk profile.",
    "Formal product classification establishes whether your product requires federal medical device registration, falls into Class I, II, III, or IV, or belongs under another UAE framework such as MOIAT/ECAS or municipal consumer-product authorities. Securing an official classification letter eliminates customs clearance ambiguity for borderline aesthetic, wellness, digital health, and combination products.",
    "NKB Regovanta audits product catalogues, instructions for use, marketing claims, and reference-market clearances (EU MDR/IVDR, US FDA, Health Canada, Japan MHLW) to prepare defensible classification requests and end-to-end UAE market access roadmaps.",
  ],
  highlightTitle: "Why Early Classification Matters",
  highlightPoints: [
    "Confirms whether MOHAP / EDE device registration is required before customs shipment.",
    "Separates medical devices from cosmetics, wellness goods, or MOIAT/ECAS items.",
    "Documents optimal system, kit, accessory, and device-family grouping logic.",
    "Aligns classification letter claims directly with reference-country approvals.",
  ],
  tableHeading: "UAE Medical Device Classification & Authority Matrix",
  tableHeaders: ["Risk Class / Scope", "Typical Product Characteristics", "Registration & Evidence Focus"],
  tableRows: [
    {
      col1: "Class I",
      col2: "Low-risk non-invasive devices and general clinical consumables",
      col3: "Qualification, catalogue consistency, labeling, and federal listing/registration confirmation.",
    },
    {
      col1: "Class II",
      col2: "Short-term invasive, measuring, sterile, or active devices",
      col3: "ISO 13485 QMS, Declaration of Conformity, and relevant safety/performance test reports.",
    },
    {
      col1: "Class III",
      col2: "Long-term invasive, energy-delivering, or higher-risk diagnostic devices",
      col3: "Full technical documentation, risk file, clinical evaluation, and reference clearances.",
    },
    {
      col1: "Class IV",
      col2: "Highest-risk implantable, life-sustaining, or critical IVDs",
      col3: "Rigorous clinical efficacy/safety data, detailed review, and heightened PMS oversight.",
    },
    {
      col1: "Borderline / Other",
      col2: "Aesthetic, electrical sub-modules, wellness apps, or combination items",
      col3: "Formal classification letter distinguishing EDE/MOHAP vs MOIAT/ECAS or municipal bodies.",
    },
  ],
  pillarsHeading: "Six Pillars of Our UAE Classification Strategy",
  pillarsSubheading:
    "Turning intended purpose and reference approvals into an official, customs-ready federal classification outcome.",
  pillars: [
    {
      title: "Qualification & Boundary Check",
      desc: "Determine whether primary mode of action and clinical claims place the item inside federal medical device law.",
    },
    {
      title: "Class I-IV Rule Assessment",
      desc: "Apply risk-based criteria covering contact duration, invasiveness, active energy, and IVD public-health risk.",
    },
    {
      title: "SaMD & Digital Screening",
      desc: "Separate clinical decision support, diagnostic AI, and monitoring software from non-medical wellness apps.",
    },
    {
      title: "Reference-Market Mapping",
      desc: "Align EU CE, US FDA, Health Canada, and Japan MHLW approvals with UAE classification submission wording.",
    },
    {
      title: "Family & Accessory Grouping",
      desc: "Organize procedure kits, consumables, accessories, and model variants cleanly before dossier filing.",
    },
    {
      title: "Authority Overlap Check",
      desc: "Confirm whether MOIAT/ECAS or municipal consumer authorities apply separately alongside federal health rules.",
    },
  ],
  triggers: [
    "Introducing a new medical device, IVD, software, or combination product into the UAE market",
    "Formal confirmation is required regarding whether the product requires MOHAP registration",
    "Borderline product qualification (medical equipment vs cosmetic vs general consumer product)",
    "Structuring a device family, kit, system, or accessory grouping for registration filing",
    "An engineering modification or clinical claim expansion may alter the established risk class",
  ],
  challenges: [
    "Does the product's primary mode of action qualify it as medical equipment under MOHAP definitions?",
    "Will a clinical claim on marketing leaflets push a borderline product into a higher medical device class?",
    "Do all system accessories and consumables share the same classification rationale?",
    "Does the product catalogue align with the regulatory authorization in the country of origin?",
    "Has a formal MOHAP classification letter been obtained to avoid customs clearance delays?",
  ],
  supportTitle: "Our Classification & Strategy Support Scope",
  supportItems: [
    "Product qualification and UAE federal regulatory-status assessment",
    "Intended purpose, clinical indications, claims, and target user-population review",
    "Class I, II, III, and IV risk classification assessment for medical equipment/devices",
    "IVD Class I-IV risk classification and analytical route determination",
    "Assessment of accessories, procedure kits, systems, and model families",
    "Software as a Medical Device (SaMD) and digital health regulatory status assessment",
    "Review of country-of-origin (COO) and reference-country (EU, US, Japan) regulatory authorizations",
    "Product catalogue, packaging labels, leaflet, and technical brochure readiness",
    "MOHAP Product Classification Service application filing and official letter receipt",
    "Assessment of whether another UAE authority (e.g. MOIAT / ECAS, Dubai Municipality) applies",
    "Comprehensive regulatory roadmap connecting classification to registration dossier depth",
  ],
  principleTitle: "Strategic Regulatory Rule:",
  principleText:
    "We do not treat classification as a label. We use it to determine evidence depth, registration route, local applicant requirements, technical documentation, testing, labeling and post-market obligations.",
  faqs: [
    {
      q: "Why request an official UAE product classification letter before registration?",
      a: "A formal classification letter confirms whether your product falls under federal medical device registration (MOHAP / EDE), assigns the applicable class, and prevents customs clearance disputes for borderline items.",
    },
    {
      q: "How does Federal Decree-Law No. 38 of 2024 affect classification scope?",
      a: "The decree-law transfers federal medical device oversight to the Emirates Drug Establishment (EDE) and explicitly captures modern health technologies including wearable devices, AI-driven diagnostics, and standalone SaMD.",
    },
    {
      q: "Can marketing claims alter a product's classification in the UAE?",
      a: "Yes. Therapeutic, diagnostic, or clinical claims printed on brochures or packaging can shift a wellness or cosmetic item into regulated medical device territory or elevate a device's risk tier.",
    },
    {
      q: "Does a classification letter authorize sale in the UAE?",
      a: "No. Classification establishes the regulatory status and pathway. Regulated medical devices still require full federal product registration through a licensed UAE applicant before commercial importation.",
    },
  ],
  relatedLinks: [
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
    },
    {
      label: "MOIAT / ECAS Applicability",
      to: "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
    },
    {
      label: "Local Applicant & MAH Services",
      to: "/services/uae/uae-local-applicant-marketing-authorization-holder-and-regulatory-interface",
    },
  ],
  bottomCtaTitle: "Determine Your MOHAP / EDE Medical Device Classification",
  bottomCtaDesc:
    "Our UAE regulatory specialists evaluate intended purpose, submit classification requests, and obtain formal classification letters.",
};

function UAEClassificationPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
