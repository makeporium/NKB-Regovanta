import { createFileRoute } from "@tanstack/react-router";
import { UaeSubpageLayout, type UaeSubpageData } from "@/components/site/UAESubpageLayout";

export const Route = createFileRoute(
  "/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UAE MOIAT ECAS Certification | NKB Regovanta" },
      {
        name: "description",
        content:
          "UAE MOIAT ECAS conformity assessment for medical device electrical modules, power units, and wireless systems. Certificate of Conformity (CoC) guidance.",
      },
      { property: "og:title", content: "UAE MOIAT ECAS Certification | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "UAE MOIAT ECAS conformity assessment for medical device electrical modules, power units, and wireless systems. Certificate of Conformity (CoC) guidance.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UAE MOIAT ECAS Certification | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "UAE MOIAT ECAS conformity assessment for medical device electrical modules, power units, and wireless systems. Certificate of Conformity (CoC) guidance.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uae/ecas-moiat-conformity-assessment-where-separately-applicable",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "UAE MOIAT / ECAS Conformity Assessment (Where Separately Applicable)",
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          description:
            "MOIAT ECAS (Emirates Conformity Assessment Scheme) applicability screening and Certificate of Conformity support where separately applicable to regulated electrical or RoHS components.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
        }),
      },
    ],
  }),
  component: UAEECASPage,
});

const PAGE_DATA: UaeSubpageData = {
  heroVariant: "ivory-arch",
  eyebrow: "MOIAT Conformity Assessment",
  h1: "ECAS / MOIAT Conformity Assessment (Where Separately Applicable)",
  heroSummary:
    "ECAS is the Emirates Conformity Assessment Scheme administered through the UAE Ministry of Industry and Advanced Technology (MOIAT). It is a separate conformity-certification route for products subject to MOIAT technical regulations; it is not the MOHAP medical-device registration portal. For a medical-device project, NKB Regovanta screens whether ECAS is separately relevant and aligns documentation so MOIAT and MOHAP pathways never contradict.",
  ctaLabel: "Assess ECAS / MOIAT Applicability",
  overviewHeading:
    "Distinguishing MOIAT / ECAS Conformity From MOHAP / EDE Device Registration",
  overviewParagraphs: [
    "One of the most frequent regulatory misunderstandings when entering the UAE is assuming ECAS (Emirates Conformity Assessment Scheme) registers medical devices. It does not. Federal medical device authorization sits with MOHAP / Emirates Drug Establishment (EDE) under Federal Decree-Law No. (38) of 2024, whereas ECAS is administered by the Ministry of Industry and Advanced Technology (MOIAT) for products governed by UAE industrial technical regulations.",
    "For medical technology manufacturers, ECAS may become separately relevant when importing regulated accessories or sub-assemblies such as external power adapters, low-voltage electrical units, RoHS-scoped electronics, energy-efficiency appliances, or wireless modules that also interact with TDRA telecom approvals.",
    "NKB Regovanta performs clear applicability screening before you spend time on unnecessary certifications. Where ECAS truly applies, we align ISO/IEC 17025 and IECEE CB Scheme reports with your medical technical file, coordinate CoC submissions through licensed UAE trade entities, and resolve customs inquiries cleanly.",
  ],
  highlightTitle: "Preventing Authority Confusion",
  highlightPoints: [
    "ECAS is administered by MOIAT - NOT the MOHAP / EDE device registration system.",
    "Screen finished equipment vs power supplies, RoHS items, and wireless modules.",
    "Reuse recognized ISO/IEC 17025 and CB Scheme reports wherever aligned.",
    "Keep electrical ratings and model numbers identical across both regulatory tracks.",
  ],
  tableHeading: "MOHAP / EDE vs. MOIAT / ECAS Comparison Matrix",
  tableHeaders: ["Regulatory Dimension", "MOHAP / EDE Route", "MOIAT / ECAS Route"],
  tableRows: [
    {
      col1: "Governing Authority",
      col2: "MOHAP / Emirates Drug Establishment (EDE)",
      col3: "Ministry of Industry & Advanced Technology (MOIAT)",
    },
    {
      col1: "Primary Mandate",
      col2: "Safety, efficacy & performance of medical devices & IVDs",
      col3: "Technical regulation conformity (LVD, RoHS, electrical, efficiency)",
    },
    {
      col1: "Medical Device Scope",
      col2: "All regulated Class I-IV devices, IVDs & SaMD",
      col3: "Only where product or sub-component falls under MOIAT rules",
    },
    {
      col1: "Core Evidence",
      col2: "FSC, CE/FDA reference, ISO 13485, CER, Arabic IFU",
      col3: "ISO/IEC 17025 / CB Scheme test reports, RoHS declarations, CoC",
    },
    {
      col1: "Customs Impact",
      col2: "Mandatory device registration for import clearance",
      col3: "Prevents holds on regulated electrical adapters or accessories",
    },
  ],
  pillarsHeading: "Six Pillars of Our MOIAT / ECAS Advisory",
  pillarsSubheading:
    "Avoiding unnecessary certificates while closing genuine conformity obligations cleanly at UAE ports.",
  pillars: [
    {
      title: "HS Code & Scope Screening",
      desc: "Confirm whether the finished medical device or only external electrical accessories trigger MOIAT technical rules.",
    },
    {
      title: "Standard Alignment Check",
      desc: "Evaluate applicable Low Voltage (LVD), RoHS, energy efficiency, and wireless/TDRA interfaces.",
    },
    {
      title: "CB & 17025 Report Audit",
      desc: "Check accreditation status and edition currency of IECEE CB Scheme and ILAC-recognized laboratory reports.",
    },
    {
      title: "Dual-Track Harmonization",
      desc: "Ensure voltage, frequency, wattage, and model codes match identically across MOHAP/EDE and MOIAT filings.",
    },
    {
      title: "CoC Filing Coordination",
      desc: "Support Certificate of Conformity applications via the licensed UAE trade entity where required.",
    },
    {
      title: "Customs Hold Resolution",
      desc: "Respond rapidly to border queries clarifying medical device exemptions or separate ECAS applicability.",
    },
  ],
  triggers: [
    "A medical device or accessory includes electrical, low-voltage (LVD), or wireless radio components regulated by MOIAT",
    "Screening whether finished equipment or accessories require separate ECAS Certificate of Conformity (CoC)",
    "Addressing UAE customs inquiries regarding MOIAT / ECAS compliance for imported medical electronics",
    "Harmonizing accredited laboratory test reports between MOHAP registration files and MOIAT requirements",
  ],
  challenges: [
    "Is ECAS applicable to the finished medical device or only to specific power adapters and electrical sub-components?",
    "Do test reports originate from ILAC-accredited or IECEE CB Scheme laboratories recognized by MOIAT?",
    "Is there total consistency between product ratings on the ECAS application, MOHAP file, and device labels?",
    "Does the local UAE trade entity have the appropriate commercial license activities for ECAS issuance?",
    "Is the ECAS Certificate of Conformity kept active to prevent shipment holds at UAE customs ports?",
  ],
  supportTitle: "Our MOIAT / ECAS Advisory Scope",
  supportItems: [
    "ECAS / MOIAT technical regulation applicability screening for medical products and electrical modules",
    "Product-scope and mandatory standard review (Low Voltage, RoHS, Energy Efficiency, Wireless / TDRA)",
    "Accredited ISO/IEC 17025 laboratory test-report readiness and CB Scheme certificate review",
    "UAE commercial trade license and local applicant interface coordination",
    "Certificate of Conformity (CoC) electronic application preparation and documentation filing",
    "Alignment of MOIAT conformity evidence with MOHAP medical equipment technical files",
    "ECAS annual renewal planning and regulatory lifecycle maintenance",
    "Resolution of UAE customs and border inspection queries regarding ECAS certification",
  ],
  principleTitle: "Distinction Clarification:",
  principleText:
    "MOHAP medical equipment registration and MOIAT/ECAS are separate regulatory systems. We ensure that electrical safety, EMC, and wireless evidence submitted to MOIAT are completely aligned with the medical device technical file submitted to MOHAP.",
  faqs: [
    {
      q: "Is ECAS used to register medical devices in the UAE?",
      a: "No. Medical devices are registered federally with MOHAP / Emirates Drug Establishment (EDE). ECAS is a separate MOIAT conformity-assessment program assessed only when specific electrical, RoHS, or regulated accessories fall under MOIAT technical regulations.",
    },
    {
      q: "When might a medical device project still encounter ECAS?",
      a: "Typically when external power adapters, chargers, general electrical accessories, RoHS-scoped components, or consumer-adjacent devices fall inside mandatory MOIAT HS-code technical regulations.",
    },
    {
      q: "What about wireless medical devices using Bluetooth or Wi-Fi?",
      a: "Wireless connectivity modules may trigger separate telecom type-approval considerations (TDRA) alongside federal medical device registration. Check radio specifications upfront before importing.",
    },
    {
      q: "Can existing IEC 60601 or CB Scheme reports be reused?",
      a: "Often yes as technical evidence, provided they come from recognized accredited laboratories and match the exact product ratings and model numbers listed on the device label and federal file.",
    },
  ],
  relatedLinks: [
    {
      label: "Regulatory Strategy & Classification",
      to: "/services/uae/uae-mohap-regulatory-strategy-and-product-classification",
    },
    {
      label: "Testing Strategy & Lab Coordination",
      to: "/services/uae/testing-strategy-and-laboratory-coordination-uae",
    },
    {
      label: "SaMD, AI & Cybersecurity",
      to: "/services/uae/samd-software-ai-and-cybersecurity-uae-mohap",
    },
    {
      label: "Medical Warehouse & Supply Chain",
      to: "/services/uae/medical-warehouse-local-supply-chain-and-commercial-readiness",
    },
  ],
  bottomCtaTitle: "Screen and Secure MOIAT / ECAS Conformity for Regulated Components",
  bottomCtaDesc:
    "Our UAE conformity engineers assess ECAS applicability, review CB Scheme reports, and coordinate Certificates of Conformity.",
};

function UAEECASPage() {
  return <UaeSubpageLayout data={PAGE_DATA} />;
}
