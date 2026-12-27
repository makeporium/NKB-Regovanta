import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MOHAP Technical Documentation (UAE) | NKB Regovanta" },
      {
        name: "description",
        content:
          "MOHAP & EDE medical equipment technical file compilation in UAE. Essential principles, ISO 14971 risk files, clinical evaluation, and pre-clinical evidence.",
      },
      { property: "og:title", content: "MOHAP Technical Documentation (UAE) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "MOHAP & EDE medical equipment technical file compilation in UAE. Essential principles, ISO 14971 risk files, clinical evaluation, and pre-clinical evidence.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MOHAP Technical Documentation (UAE) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "MOHAP & EDE medical equipment technical file compilation in UAE. Essential principles, ISO 14971 risk files, clinical evaluation, and pre-clinical evidence.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/technical-documentation-and-safety-performance-evidence-uae-mohap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "MOHAP & EDE Medical Device Technical Documentation (UAE)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "Technical documentation and dossier preparation for UAE medical device registrations - design dossier, ISO 14971 risk management, and clinical evidence.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAETechnicalDocPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "obsidian-skyline",
  eyebrow: "Safety & Efficacy Evidence",
  h1: "Technical Documentation & Safety / Performance Evidence (UAE MOHAP)",
  heroSummary:
    "Technical Documentation Must Substantiate the Product Being Registered. MOHAP may review the evidence supporting the device's safety, efficacy/performance and conformity. The dossier should therefore tell one consistent story from intended purpose and risk through verification, validation, clinical/performance evidence and labeling.",
  ctaLabel: "Review Your UAE Technical File",
  overviewHeading:
    "Traceable Technical Documentation for UAE MOHAP & EDE Submissions",
  overviewParagraphs: [
    "Federal technical committees in the UAE evaluate whether a device's technical documentation substantiates every safety, efficacy, and performance claim printed on packaging, IFUs, and commercial brochures. Simply attaching overseas test PDFs without cross-referencing exact models, recognized standards, and risk controls invites follow-up deficiencies.",
    "Whether adapting an EU MDR/IVDR STED technical file or a US FDA 510(k)/PMA submission for the UAE market, documentation must bridge design specifications, ISO 14971 risk analysis, biocompatibility (ISO 10993), electrical safety and EMC (IEC 60601), sterilization, shelf life, software V&V (IEC 62304), usability (IEC 62366-1), and clinical or analytical performance evidence.",
    "NKB Regovanta audits, harmonizes, and authors cohesive UAE technical dossiers. We eliminate discrepancies between marketing brochures, IFUs, and laboratory reports so evaluators can trace compliance effortlessly from intended purpose through post-market surveillance plans.",
  ],
  highlightTitle: "Core Technical File Expectations",
  highlightPoints: [
    "End-to-end traceability from intended use down to test acceptance criteria.",
    "Tested configurations match finished commercial UAE product SKUs or worst case.",
    "Current, recognized ISO/IEC standard editions supported by clear gap analyses.",
    "Brochure and bilingual IFU claims stay strictly within verified clinical evidence.",
  ],
  tableHeading: "UAE Technical Documentation Evidence Domains",
  tableHeaders: ["Evidence Domain", "Primary Standards / Basis", "Evaluator Check"],
  tableRows: [
    {
      col1: "Device Design & Specs",
      col2: "Specifications, drawings, variants, accessories",
      col3: "Complete alignment with catalogue numbers and manufacturing sites.",
    },
    {
      col1: "Risk Management",
      col2: "ISO 14971",
      col3: "Identified hazards, risk mitigations, residual risk & benefit-risk conclusion.",
    },
    {
      col1: "Biocompatibility & Sterile",
      col2: "ISO 10993 / Sterilization & ISO 11607",
      col3: "Material contact profile, cycle validation, barrier integrity, and shelf life.",
    },
    {
      col1: "Electrical & Software",
      col2: "IEC 60601 / IEC 62304 / IEC 62366-1",
      col3: "EMC safety, software version lock, cybersecurity, and human factors data.",
    },
    {
      col1: "Clinical & IVD Evidence",
      col2: "CER / Clinical Data / Analytical Studies",
      col3: "Substantiates diagnostic sensitivity/specificity or Class III/IV safety claims.",
    },
    {
      col1: "Labeling & PMS Plans",
      col2: "Arabic/English IFU, brochures & PMS SOPs",
      col3: "Warnings, storage conditions, and claims mirror approved technical data.",
    },
  ],
  pillarsHeading: "Six Pillars of Technical File Readiness",
  pillarsSubheading:
    "Transforming fragmented engineering reports into one defensible, committee-ready safety and performance dossier.",
  pillars: [
    {
      title: "Global Dossier Adaptation",
      desc: "Map EU MDR/IVDR or US FDA files into UAE submission structures while closing market-specific wording gaps.",
    },
    {
      title: "ISO 14971 Risk Linkage",
      desc: "Verify every residual risk and mitigation measure connects directly to verified test outputs and IFU warnings.",
    },
    {
      title: "Standards Currency Check",
      desc: "Confirm consensus standards cited across bench, biocompatibility, EMC, and sterilization reports remain current.",
    },
    {
      title: "Worst-Case Justification",
      desc: "Document engineering rationales demonstrating why tested articles cover full commercial device families.",
    },
    {
      title: "Clinical & IVD Appraisal",
      desc: "Audit CERs, clinical summaries, and IVD analytical/clinical studies directly against UAE marketed claims.",
    },
    {
      title: "Brochure & IFU Sync",
      desc: "Ensure marketing sheets, user manuals, and bilingual labels never overstate verified device indications.",
    },
  ],
  triggers: [
    "Compiling a comprehensive technical dossier for Class I, II, III, or IV MOHAP registration",
    "Adapting an overseas EU MDR/IVDR technical file or US FDA 510(k)/PMA dossier for the UAE market",
    "Responding to MOHAP technical evaluation committee requests for safety and performance evidence",
    "Verifying end-to-end traceability between risk mitigations, test reports, and marketing brochure claims",
  ],
  challenges: [
    "Is the tested device configuration identical to the finished commercial article to be supplied in the UAE?",
    "Do pre-clinical laboratory reports substantiate the exact clinical claims made in the product brochure and IFU?",
    "Are test standards and version editions recognized and accepted by MOHAP technical evaluators?",
    "Are worst-case product selection rationales scientifically defended in mechanical and biological test reports?",
    "Do all risk mitigation controls in the risk file have corresponding, verified test evidence?",
  ],
  supportTitle: "Technical File Components We Compile & Review",
  supportItems: [
    "Device description, engineering specifications, models, configurations, and accessories",
    "Intended clinical purpose, indications, contraindications, and marketing claim alignment",
    "Design and manufacturing process flows, critical supplier evaluations, and facility controls",
    "Risk management file and benefit-risk documentation under ISO 14971",
    "Applicable international standards review and conformity evidence mapping",
    "Biological evaluation and biocompatibility testing evidence (ISO 10993 series)",
    "Sterilization validation and sterile barrier packaging integrity reports",
    "Packaging transit simulation and real-time / accelerated shelf-life aging evidence",
    "Electrical safety and Electromagnetic Compatibility (EMC) testing reports (IEC 60601)",
    "Software lifecycle documentation, architecture, and cybersecurity verification (IEC 62304)",
    "Usability and human factors engineering documentation (IEC 62366-1)",
    "Clinical evaluation reports (CER) and clinical safety/efficacy evidence for medical devices",
    "Analytical and clinical performance evaluation evidence for IVDs",
    "Bilingual labeling, Instructions for Use (IFU), and promotional brochure consistency review",
    "Post-market surveillance plans and lifecycle documentation update procedures",
  ],
  principleTitle: "Traceability Standard:",
  principleText:
    "We review evidence traceability: Intended Purpose -> Classification -> Risk -> Verification / Validation -> Clinical or Performance Evidence -> Labeling. A report is not sufficient merely because it exists; it must apply to the marketed configuration and support the claims being registered.",
  faqs: [
    {
      q: "Can we reuse an EU MDR technical file for UAE registration?",
      a: "Yes, an EU MDR/IVDR technical file provides a strong foundation, but model coverage, standard editions, country-of-origin certificates, Arabic/English labels, and marketing claims must be reconciled specifically for the UAE.",
    },
    {
      q: "Why do brochures cause issues during technical documentation reviews?",
      a: "Commercial brochures frequently contain broader performance or aesthetic claims than those validated inside the CER, risk file, or bench reports. Aligning promotional wording prevents avoidable reviewer objections.",
    },
    {
      q: "What level of clinical evidence is expected for Class III and IV devices?",
      a: "Higher-risk implantable, life-sustaining, or active therapeutic devices require comprehensive clinical evaluation reports, clinical investigation summaries, or equivalent robust clinical safety/efficacy data.",
    },
    {
      q: "Does the technical file need updates after UAE approval?",
      a: "Yes. Post-market surveillance learnings, design modifications, standard revisions, and certificate renewals must be kept synchronized inside the controlled technical documentation.",
    },
  ],
  relatedLinks: [
    {
      label: "Registration & Dossier Strategy",
      to: "/services/uae/mohap-medical-device-registration-and-dossier-strategy",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    },
    {
      label: "Labeling, IFU & Market Claims",
      to: "/services/uae/labeling-ifu-packaging-and-market-claim-compliance-uae",
    },
    {
      label: "Queries & Deficiency Response",
      to: "/services/uae/mohap-queries-deficiency-response-and-technical-review-support",
    },
  ],
  bottomCtaTitle: "Harmonize Your Technical Dossier for UAE MOHAP / EDE Review",
  bottomCtaDesc:
    "Our regulatory engineers compile technical documentation, map evidence matrices, and review pre-clinical data for federal conformity.",
};

function UAETechnicalDocPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
