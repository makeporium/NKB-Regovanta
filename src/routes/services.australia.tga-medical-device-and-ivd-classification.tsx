import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-medical-device-and-ivd-classification",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Australia TGA Medical Device & IVD Classification | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA risk classification under TG (MD) Regulations 2002 Schedule 2 & 2A for medical devices (Class I-III, AIMD) and IVDs (Class 1-4), plus GMDN and device grouping.",
      },
      { property: "og:title", content: "Australia TGA Medical Device & IVD Classification | NKB Regovanta" },
      { property: "og:description", content: "Defensible TGA classification, GMDN code mapping, and kind-of-medical-device grouping." },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-medical-device-and-ivd-classification" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Australia TGA Medical Device & IVD Classification | NKB Regovanta" },
      { name: "twitter:description", content: "Defensible TGA classification, GMDN code mapping, and kind-of-medical-device grouping." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/australia/tga-medical-device-and-ivd-classification" }],
  }),
  component: TgaClassificationPage,
});

function TgaClassificationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia · Schedule 2 & 2A Rules",
        h1: "TGA Medical Device & IVD Classification",
        heroSummary:
          "Accurate risk classification under Australia's Therapeutic Goods (Medical Devices) Regulations 2002 dictates Manufacturer Evidence rules, mandatory application audits, ARTG fees, and clinical evidence expectations. NKB Regovanta delivers clear, defensible classification memos.",
        heroImage: australiaHeroImg,
        heroImageAlt: "Australia TGA Medical Device and IVD Classification",
        ctaLabel: "Verify Your TGA Class",
        overviewHeading: "Applying TGA Classification Rules & 'Kind of Medical Device'",
        overviewParagraphs: [
          "Australia classifies general medical devices into Class I (including Is/Im), Class IIa, Class IIb, Class III, and Active Implantable Medical Devices (AIMD) under Schedule 2. In Vitro Diagnostics (IVDs) are classified into Class 1, 2, 3, and 4 under Schedule 2A.",
          "Alongside risk class, manufacturers must determine accurate GMDN terms and 'kind of medical device' criteria (same sponsor, same manufacturer, same classification, same GMDN code, and unique product identifier for Class III/AIMD/Class 4 IVDs) to avoid unnecessary duplicate ARTG applications.",
        ],
        highlightTitle: "Core Classification Factors",
        highlightPoints: [
          "Intended purpose, clinical claims & user environment",
          "Invasiveness, contact duration, active energy & implant status",
          "Software (SaMD) rules & exclusion/exemption screening",
          "GMDN selection & 'kind of medical device' grouping",
        ],
        pillarsHeading: "Classification & Grouping Services",
        pillarsSubheading:
          "Rule-by-rule assessments aligned directly with TGA guidance and COR eligibility.",
        pillars: [
          { title: "Schedule 2 (Medical Device) Rules", desc: "Apply all TGA rules across non-invasive, invasive, active, software, contraceptive, and disinfectant devices." },
          { title: "Schedule 2A (IVD) Rules", desc: "Map analytes, screening claims, near-patient use, and self-test risks into Class 1, 2, 3, or 4 IVDs." },
          { title: "Boundary & Exclusion Checks", desc: "Screen whether software, wellness apps, or combination products qualify as exempt, excluded, or regulated." },
          { title: "GMDN Code & Grouping Strategy", desc: "Optimize 'kind of medical device' entries to minimize redundant ARTG fees and ongoing annual charges." },
          { title: "COR Evidence Alignment", desc: "Check whether existing EU, FDA, MDSAP, or Health Canada approvals match your exact TGA class." },
          { title: "Written Rationale Memo", desc: "Provide signed documentation ready for Sponsor review, Manufacturer Evidence, and TGA audit requests." },
        ],
        tableHeading: "TGA Risk Class Summary",
        tableHeaders: ["Category", "Classes", "ARTG Oversight"],
        tableRows: [
          { col1: "Medical Devices", col2: "Class I (non-sterile/non-measuring)", col3: "Auto-included (Manufacturer DoC)" },
          { col1: "Medical Devices", col2: "Class Is, Im, IIa, IIb, III, AIMD", col3: "Manufacturer Evidence + ARTG Assessment" },
          { col1: "IVDs", col2: "Class 1", col3: "Auto-included (Manufacturer DoC)" },
          { col1: "IVDs", col2: "Class 2, 3, 4", col3: "Manufacturer Evidence + ARTG / Audit Review" },
        ],
        checklistHeading: "Classification Memo Deliverables",
        checklistItems: [
          "Exact intended purpose & Australian claim boundary review",
          "Rule-by-rule Schedule 2 or 2A evaluation matrix",
          "Selected GMDN term and 'kind of medical device' grouping",
          "Mandatory TGA application audit trigger check",
          "Mapped Manufacturer Evidence & COR certificate route",
        ],
        faqs: [
          {
            q: "Is TGA classification identical to EU MDR?",
            a: "Often similar, but not always identical - always verify against Schedule 2/2A, especially for software, Class III/AIMD, and Class 4 IVDs.",
          },
          {
            q: "What is a 'kind of medical device'?",
            a: "A group of devices sharing the same sponsor, manufacturer, classification, and GMDN code (and for Class III/AIMD/Class 4 IVDs, a unique product identifier).",
          },
          {
            q: "Do software products follow separate TGA rules?",
            a: "Yes. Specific Schedule 2 rules govern software based on whether it diagnoses, monitors, recommends therapy, or provides information to clinicians or patients.",
          },
        ],
        relatedLinks: [
          { label: "ARTG Inclusion Preparation", to: "/services/australia/tga-artg-inclusion-strategy-and-application-preparation" },
          { label: "IVD Strategy & ARTG", to: "/services/australia/tga-ivd-regulatory-strategy-and-artg-inclusion" },
          { label: "SaMD, AI & Cybersecurity", to: "/services/australia/australia-tga-samd-ai-and-cybersecurity-support" },
          { label: "Manufacturer Evidence", to: "/services/australia/tga-manufacturer-evidence-and-conformity-assessment" },
        ],
      }}
    />
  );
}
