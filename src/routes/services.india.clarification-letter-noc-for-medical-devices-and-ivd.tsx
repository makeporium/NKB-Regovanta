import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "What does a CDSCO Clarification Letter / No Objection Certificate (NOC) confirm?",
    answer:
      "A Clarification Letter or NOC issued by the Central Drugs Standard Control Organisation (CDSCO) states the formal Indian regulatory status of a medical device or In-Vitro Diagnostic kit - confirming whether the item falls under regulated MDR 2017 licensing or qualifies as non-regulated / exempt for customs or commercial clarity.",
  },
  {
    question: "Who is eligible to apply for a CDSCO Clarification NOC?",
    answer:
      "Both Indian importers (on behalf of foreign manufacturers) and domestic Indian manufacturers can submit a request to CDSCO's Medical Device Division to obtain formal regulatory status clarification.",
  },
  {
    question: "Is there any CDSCO government fee for filing a Clarification NOC request?",
    answer:
      "No. CDSCO does not levy a statutory government fee for evaluating a Clarification Letter or regulatory status NOC application.",
  },
  {
    question: "Why is a Clarification NOC valuable for importers clearing Indian customs?",
    answer:
      "When border/port customs or hospital procurement teams question whether an accessory, software utility, Wellness device, or Research Use Only reagent requires Form MD-15 import licensing, a written CDSCO Clarification NOC prevents shipment demurrage and repeated customs holds.",
  },
] as const;

export const Route = createFileRoute("/services/india/clarification-letter-noc-for-medical-devices-and-ivd")({
  component: ClarificationNocPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Clarification Letter / NOC for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "description",
        content:
          "CDSCO Clarification Letter and No Objection Certificate (NOC) support in India for importers & manufacturers to confirm medical device or IVD regulatory status.",
      },
      { property: "og:title", content: "Clarification Letter / NOC for Medical Devices & IVDs | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "CDSCO Clarification Letter and No Objection Certificate (NOC) support in India for importers & manufacturers to confirm medical device or IVD regulatory status.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Clarification Letter / NOC for Medical Devices & IVDs | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "CDSCO Clarification Letter and No Objection Certificate (NOC) support in India for importers & manufacturers to confirm medical device or IVD regulatory status.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "CDSCO Clarification Letter / No Objection Certificate (NOC) for Medical Devices and IVDs",
              description:
                "CDSCO Clarification Letter and No Objection Certificate (NOC) support in India for importers and manufacturers to confirm product regulatory status.",
              url: "https://www.nkbregovanta.com/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
              provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
              areaServed: { "@type": "Country", name: "India" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nkbregovanta.com/" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "India CDSCO",
                  item: "https://www.nkbregovanta.com/services/cdsco-medical-device-registration-india",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Clarification Letter / NOC",
                  item: "https://www.nkbregovanta.com/services/india/clarification-letter-noc-for-medical-devices-and-ivd",
                },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
});

function ClarificationNocPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="CDSCO Regulatory Status Determination"
      backLink={{ label: "Back to MD Importers Guide", to: "/india-regulatory-services/medical-device-for-importer" }}
      breadcrumbLabel="Clarification Letter / NOC"
      title="Clarification Letter / No Objection Certificate (NOC) for Medical Devices & IVDs in India"
      subtitle="Eliminate customs ambiguity and confirm whether your product, software, reagent, or accessory falls under regulated MDR 2017 licensing through formal CDSCO Clarification Letter / NOC filings."
      timeline="Not Specified (Often 30+ Days)"
      validity="No Fixed Expiry"
      govtFeeSummary="Nil (No Statutory Fee)"
      authoritySummary="CDSCO (Medical Device Division)"
      overviewTitle="CDSCO Clarification Letter / NOC Overview"
      overviewParagraphs={[
        "Under evolving Indian Medical Devices Rules, 2017 schedules, importers and manufacturers frequently face grey areas involving general wellness tools, RUO (Research Use Only) laboratory reagents, medical software modules, spare components, or borderline diagnostic kits where customs officials demand proof of regulatory classification.",
        "To resolve product applicability formally, importers and domestic manufacturers submit a written request alongside complete technical specifications and country-of-origin regulatory certificates to CDSCO's Medical Device Division seeking a Clarification Letter / No Objection Certificate (NOC).",
      ]}
      whoCanApply="Any Indian importer, overseas manufacturer's representative, or domestic Indian manufacturer needing authoritative written confirmation from CDSCO regarding MDR 2017 applicability or risk classification."
      comparisonCards={[
        {
          title: "Borderline Import / Customs Clearance",
          description:
            "Presents product intended use, catalogue literature, and Free Sale Certificate so CDSCO confirms non-regulated status or exact MDR risk tier prior to shipment.",
        },
        {
          title: "Domestic Classification Clarity",
          description:
            "Assists local developers and OEMs confirm whether a component or kit falls outside MDR 2017 or requires State FDA / CDSCO licensing.",
        },
      ]}
      flowchartTitle="CDSCO Clarification NOC Submission Flowchart"
      flowchartAriaLabel="Four-stage CDSCO Clarification Letter NOC flowchart covering technical description and IFU review, country-of-origin regulatory proof collection, hard-copy submission to CDSCO Medical Device Division, and NOC / Clarification Letter issuance"
      flowchartSteps={[
        { step: "STEP 01", title: "Compile Intended Use", subtitle: "Exact IFU, Claims & Specs" },
        { step: "STEP 02", title: "Origin Proofs Ready", subtitle: "Country Regulatory Certificate" },
        { step: "STEP 03", title: "Submit to CDSCO Div.", subtitle: "Physical Dossier Filing (No Fee)" },
        { step: "STEP 04", title: "Clarification NOC", subtitle: "Official Status Letter Issued", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Prepare Complete Product Description & Intended Use",
          description:
            "Compile technical datasheets, catalogue brochures, labels, and the exact intended use claimed verbatim in the manufacturer's Instructions for Use (IFU).",
        },
        {
          title: "Step 2: Attach Country-of-Origin Regulatory Status Certificate",
          description:
            "Include Free Sale Certificates, CE/FDA classification proof, or RUO/exempt manufacturer declarations from the exporting country.",
        },
        {
          title: "Step 3: Submit Physical Hard-Copy Dossier to CDSCO Medical Device Division",
          description:
            "File the bound application and cover letter directly with CDSCO's Medical Device Division (zero government fee payable).",
        },
        {
          title: "Step 4: Track Review & Receive Official Clarification Letter / NOC",
          description:
            "Respond to any technical questions from CDSCO examiners until the written Clarification Letter / NOC is issued (typically taking 30+ days as no fixed statutory clock applies).",
        },
      ]}
      feeBreakdown={[
        "Government Application Fee: INR 0 (CDSCO charges no statutory fee for Clarification NOC inquiries)",
      ]}
      validityNote="Neither MDR 2017 nor CDSCO fixes an expiration date or rigid statutory processing timeline for Clarification NOCs; expect 30+ days of technical division review depending on product complexity."
      importantDocuments={[
        "Cover Letter Explaining Product Applicability Query",
        "Complete Medical Device / IVD Technical Description",
        "Instructions for Use (IFU) & Specimen Labels",
        "Regulatory Certificate / FSC from Country of Origin",
        "Product Brochures, Schematics & Mechanism of Action",
        "Manufacturer Non-Clinical / Intended Purpose Declaration",
      ]}
      essentialTips={[
        "Ensure every detail in your product description aligns strictly with the intended use statements printed in the manufacturer's official IFU.",
        "Submit clear country-of-origin regulatory status certificates upfront, as CDSCO does not follow a fixed clock and takes 30+ days on ambiguous files.",
        "If CDSCO clarifies that the product IS regulated, immediately map into Class A G.S.R. 777(E) or Form MD-14/MD-15 licensing.",
      ]}
      expertAdvice={[
        "Never use conflicting marketing claims alongside conservative IFU wording when applying for a Clarification NOC; port customs cross-checks both.",
        "Prepare a concise technical comparison explaining why borderline wellness or RUO items lack diagnostic or therapeutic medical claims.",
      ]}
      faqs={faqs}
      sidebarTitle="Clear Regulatory Ambiguity Early"
      sidebarIntro="Stalled port shipments and unclear MDR classifications cost weeks of warehousing fees. NKB Regovanta drafts crisp technical Clarification NOC submissions aligned cleanly to CDSCO review criteria."
      sidebarBullets={[
        "Intended-use & MDR First Schedule risk assessment",
        "IFU, catalogue & country-of-origin proof compilation",
        "Hard-copy filing with CDSCO Medical Device Division",
        "Direct transition to MD-14 / MD-15 or GSR 777(E) if regulated",
      ]}
      relatedServices={[
        { label: "MD Importers Hub (MD-14 / MD-15)", to: "/india-regulatory-services/medical-device-for-importer" },
        { label: "Diagnostic Kits (IVD) Hub", to: "/india-regulatory-services/diagnostic-kit" },
        { label: "Import Licence MD-14 & MD-15", to: "/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15" },
        { label: "Class A Import Registration GSR 777(E)", to: "/services/india/class-a-import-registration-as-per-gsr-777e" },
      ]}
    />
  );
}
