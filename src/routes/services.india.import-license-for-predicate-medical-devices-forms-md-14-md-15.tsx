import { createFileRoute } from "@tanstack/react-router";
import { IndiaServiceDetailView } from "@/components/site/IndiaServiceDetailView";

const faqs = [
  {
    question: "Can multiple Indian importers hold separate Form MD-15 import licences for the same medical device or IVD?",
    answer:
      "Yes. Under MDR 2017, more than one eligible Authorized Agent or importer may register and import the same overseas medical device or IVD kit, provided each applicant holds manufacturer authorization and submits its own complete Form MD-14 dossier with statutory fees.",
  },
  {
    question: "What documents are needed when a second importer applies for an already approved product?",
    answer:
      "The new Authorized Agent must upload Form MD-14, a newly executed apostilled Power of Attorney, government fees, Wholesale Licence (Form 20B/21B or MD-42), specimen labels and IFU, copy of the existing MD-15 licence, and a manufacturer undertaking confirming no change in DMF/PMF along with the previous agent's registration reference.",
  },
  {
    question: "How are site fees charged when one overseas plant manufactures devices across Class A, B, C, and D?",
    answer:
      "Under the Second Schedule of MDR 2017, when one overseas manufacturing site produces devices spanning multiple risk classes inside the same application, the single site fee is assessed at the highest risk class applied alongside individual per-device fees.",
  },
  {
    question: "Does changing the Indian Authorized Agent require a fresh Form MD-14 / MD-15 import licence?",
    answer:
      "Yes. Because an Indian Import Licence (Form MD-15) is tied to the specific Authorized Agent entity on record, switching to a new Authorized Agent requires a fresh Form MD-14 import application.",
  },
  {
    question: "What is the 5-year retention fee structure for Class A, B, C, and D medical devices?",
    answer:
      "To maintain perpetual Form MD-15 validity every 5 years under the Second Schedule (excluding IVDs unless specified), overseas site + per-device retention fees match grant rates: Class A ($1,000 site + $50/device), Class B ($2,000 site + $1,000/device), and Class C/D ($3,000 site + $1,500/device).",
  },
] as const;

export const Route = createFileRoute("/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15")({
  component: PredicateDevicesPage,
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Predicate Device Import License (MD-15) | NKB Regovanta" },
      {
        name: "description",
        content:
          "CDSCO MD-14 & MD-15 import license consulting for Class A-D predicate medical devices in India. Indian Authorized Agent, SUGAM filing, and dossier support.",
      },
      { property: "og:title", content: "Predicate Device Import License (MD-15) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "CDSCO MD-14 & MD-15 import license consulting for Class A-D predicate medical devices in India. Indian Authorized Agent, SUGAM filing, and dossier support.",
      },
      {
        property: "og:url",
        content: "https://www.nkbregovanta.com/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Predicate Device Import License (MD-15) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "CDSCO MD-14 & MD-15 import license consulting for Class A-D predicate medical devices in India. Indian Authorized Agent, SUGAM filing, and dossier support.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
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
              name: "CDSCO Predicate Medical Device Import License (MD-14 & MD-15)",
              description:
                "CDSCO consulting for MD-14 import license applications and MD-15 import license grant for predicate medical devices in India.",
              url: "https://www.nkbregovanta.com/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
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
                  name: "Import Licence MD-14 & MD-15",
                  item: "https://www.nkbregovanta.com/services/india/import-license-for-predicate-medical-devices-forms-md-14-md-15",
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

function PredicateDevicesPage() {
  return (
    <IndiaServiceDetailView
      eyebrow="Central Licensing Authority (CDSCO)"
      backLink={{ label: "Back to MD Importers Guide", to: "/india-regulatory-services/medical-device-for-importer" }}
      breadcrumbLabel="Import Licence (MD-14/15)"
      title="Import Licence for Medical Devices & IVDs in India (Form MD-14 & Form MD-15)"
      subtitle="Obtain commercial CDSCO Form MD-15 Import Licences across Class A, B, C, and D predicate medical devices and diagnostic kits through compliant Indian Authorized Agent appointment, Fourth Schedule DMF/PMF dossiers, and SUGAM Form MD-14 filings."
      timeline="6 to 9 Months"
      validity="Perpetual (5-Year Retention)"
      govtFeeSummary="USD 1,000-3,000 Site + Per Device"
      authoritySummary="Central Licensing Authority (CDSCO)"
      overviewTitle="Form MD-14 & Form MD-15 Import Licence Overview"
      overviewParagraphs={[
        "Under the Medical Devices Rules, 2017, any overseas medical device or In-Vitro Diagnostic (IVD) kit imported for commercial sale or clinical distribution in India requires a valid site and product Import Licence in Form MD-15 issued by CDSCO.",
        "Because foreign manufacturers cannot file directly with CDSCO, an eligible Indian Authorized Agent holding valid Wholesale Licences (Form 20B and Form 21B or Form MD-42) or domestic manufacturing licences submits Form MD-14 via the online SUGAM portal accompanied by Fourth Schedule technical files, Free Sale Certificates, and apostilled Power of Attorney.",
      ]}
      whoCanApply="Indian importers or CDSCO-eligible Authorized Agents appointed via apostilled Power of Attorney by overseas medical device or IVD manufacturers, holding active Form 20B/21B Wholesale Licences (or Form MD-42 / Manufacturing Licence)."
      comparisonCards={[
        {
          title: "Indian Importers (Wholesale Holders)",
          description:
            "Indian distribution companies importing foreign devices directly register on SUGAM and submit Form MD-14 under their Form 20B/21B or MD-42 wholesale licence.",
        },
        {
          title: "Independent Authorized Indian Agents",
          description:
            "Overseas manufacturers appoint an independent regulatory agent (such as NKB Regovanta) to hold Form MD-15 cleanly while working flexibly with multiple Indian distributors.",
        },
      ]}
      flowchartTitle="Form MD-14 to Form MD-15 Import Approval Flowchart"
      flowchartAriaLabel="Six-stage Form MD-14 to Form MD-15 import licensing flowchart covering MDR risk classification, Authorized Agent PoA, SUGAM Fourth Schedule dossier compilation, Form MD-14 filing, CDSCO query resolution, and Form MD-15 commercial grant"
      flowchartSteps={[
        { step: "STEP 01", title: "MDR & Class Audit", subtitle: "Verify Predicate & Class A-D" },
        { step: "STEP 02", title: "Appoint Indian AIR", subtitle: "Apostilled PoA & Form 20B/21B" },
        { step: "STEP 03", title: "Fourth Schedule Dossier", subtitle: "PMF, DMF, ISO 13485 & FSC" },
        { step: "STEP 04", title: "Submit Form MD-14", subtitle: "SUGAM Filing & USD Fees" },
        { step: "STEP 05", title: "CDSCO Query Closure", subtitle: "Technical Scrutiny Response" },
        { step: "STEP 06", title: "Form MD-15 Granted", subtitle: "Perpetual (5-Yr Retention)", highlight: true },
      ]}
      applySteps={[
        {
          title: "Step 1: Confirm MDR Applicability, Predicate & Risk Class (A-D)",
          description:
            "Verify whether the device or diagnostic kit requires registration under MDR 2017 and classify it across Class A, B, C, or D (note: novel devices without an Indian predicate require prior MD-27/MD-29 approval).",
        },
        {
          title: "Step 2: Appoint Authorized Agent & Assemble Form MD-14 Checklist",
          description:
            "Execute and apostille the Power of Attorney in prescribed MDR format alongside Plant Master File (PMF), Device Master File (DMF), ISO 13485 certificate, Free Sale Certificate from GHTF countries, and IFU/Labels.",
        },
        {
          title: "Step 3: Draft Form MD-14 & Apply CDSCO Grouping Guidelines",
          description:
            "Structure families, systems, and accessories cleanly under CDSCO's Medical Device Grouping Guidelines to optimize statutory fee calculations and avoid unnecessary filings.",
        },
        {
          title: "Step 4: Remit Schedule II Fees, Submit & Close Technical Queries",
          description:
            "Verify draft entries, pay site + per-device statutory fees online on SUGAM, and track technical scrutiny queries through to Form MD-15 grant (typically 6 to 9 months).",
        },
      ]}
      feeBreakdown={[
        "Class A Medical Devices (Non-IVD): USD 1,000 per site + USD 50 per distinct device",
        "Class B Medical Devices (Non-IVD): USD 2,000 per site + USD 1,000 per distinct device",
        "Class C or Class D Medical Devices (Non-IVD): USD 3,000 per site + USD 1,500 per distinct device",
        "In-Vitro Diagnostics (Class A-D): USD 1,000 per overseas manufacturing site + USD 10 per distinct IVD kit",
      ]}
      validityNote="A granted Form MD-15 Import Licence remains valid in perpetuity, provided Second Schedule retention fees for both the manufacturing site and each listed medical device are paid before completion of every 5 years from issue date."
      importantDocuments={[
        "Apostilled Power of Attorney (MDR 2017 Format)",
        "Authorized Agent Wholesale Licence (20B/21B or MD-42)",
        "Free Sale Certificate (GHTF / Country of Origin)",
        "Plant Master File (PMF) - Fourth Schedule",
        "Device Master File (DMF) & Risk Analysis",
        "Valid ISO 13485 Quality System Certificate",
        "Biocompatibility & Clinical Evidence Summaries",
        "Indian Specimen Labels & Instructions for Use (IFU)",
      ]}
      essentialTips={[
        "Prepare the Power of Attorney strictly in the wording and format prescribed under MDR 2017 and follow mandatory apostillation/notarization rules.",
        "Format Device Master Files and Site/Plant Master Files according to MDR 2017 Fourth Schedule templates before portal upload.",
        "If no approved Indian predicate device exists, obtain prior permission in Form MD-27 (Medical Devices) or Form MD-29 (IVDs) before Form MD-15 can be granted.",
      ]}
      expertAdvice={[
        "Reconcile every model number, catalog code, and legal manufacturer name across the PoA, FSC, DMF, Labels, and IFU - single-character mismatches stall reviews.",
        "Apply official CDSCO Device Grouping Guidelines strategically across families, systems, and IVD reagent kits to avoid paying inflated per-device fees.",
      ]}
      faqs={faqs}
      sidebarTitle="Streamline Your MD-15 Import Licence"
      sidebarIntro="Incomplete apostilled Powers of Attorney, inconsistent model numbers across FSC and DMF files, or misgrouped SKUs routinely add months to CDSCO scrutiny. NKB Regovanta acts as your Authorized Agent and technical dossier partner."
      sidebarBullets={[
        "Indian Authorized Agent representation (Form 20B/21B)",
        "Fourth Schedule DMF, PMF & PoA verification",
        "CDSCO Device Grouping optimization to reduce fees",
        "Proactive SUGAM filing & deficiency query resolution",
      ]}
      relatedServices={[
        { label: "Authorized Agent Support in India", to: "/services/india/authorized-agent-in-india" },
        { label: "SUGAM Portal Registration", to: "/services/india/sugam-registration-for-medical-devices-and-ivd" },
        { label: "Clarification Letter / NOC for MD & IVD", to: "/services/india/clarification-letter-noc-for-medical-devices-and-ivd" },
        { label: "Test Licence to Import (MD-16 / MD-17)", to: "/services/india/test-license-for-ivd-devices-forms-md-16-md-17" },
        { label: "New Medical Device Permit (MD-26 / MD-27)", to: "/services/india/manufacture-or-import-new-medical-device-forms-md-26-and-md-27" },
      ]}
    />
  );
}
