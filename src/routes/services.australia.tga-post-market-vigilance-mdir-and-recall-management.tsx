import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import australiaHeroImg from "@/assets/australia-hero-sydney.optimized.webp";

export const Route = createFileRoute(
  "/services/australia/tga-post-market-vigilance-mdir-and-recall-management",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "TGA Post-Market Vigilance & MDIR | NKB Regovanta" },
      {
        name: "description",
        content:
          "TGA post-market vigilance consulting: Medical Device Incident Reporting (MDIR IRIS), statutory reporting obligations, recalls, and PRAC market actions in Australia.",
      },
      { property: "og:title", content: "TGA Post-Market Vigilance & MDIR | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "TGA post-market vigilance consulting: Medical Device Incident Reporting (MDIR IRIS), statutory reporting obligations, recalls, and PRAC market actions.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/australia/tga-post-market-vigilance-mdir-and-recall-management" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TGA Post-Market Vigilance & MDIR | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "TGA post-market vigilance consulting: Medical Device Incident Reporting (MDIR IRIS), statutory reporting obligations, recalls, and PRAC market actions.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/australia/tga-post-market-vigilance-mdir-and-recall-management",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "TGA Post-Market Vigilance & MDIR Support",
          description:
            "MDIR reporting in TGA IRIS, adverse incident management, and recall execution for Australian medical devices.",
          provider: {
            "@type": "Organization",
            name: "NKB Regovanta",
            url: "https://www.nkbregovanta.com",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Australia",
          },
        }),
      },
    ],
  }),
  component: AustraliaPostMarketPage,
});

function AustraliaPostMarketPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/australia-tga-medical-device-registration-consulting",
        backLabel: "Back to Australia TGA Hub",
        eyebrow: "Australia - IRIS Vigilance, MDIR & Recalls",
        h1: "TGA Post-Market Vigilance, MDIR & Recall Management",
        heroSummary:
          "ARTG inclusion creates continuous post-market duties. Australian Sponsors must monitor device safety and performance, triage complaints, file Medical Device Incident Reports (MDIR) via TGA's IRIS portal, coordinate root-cause investigations and recalls, and respond promptly to post-market compliance requests.",
        heroImage: australiaHeroImg,
        heroImageAlt: "TGA Post-Market Vigilance MDIR IRIS and Recall Management",
        ctaLabel: "Strengthen Post-Market Compliance",
        overviewHeading: "Maintaining a Complete Vigilance Trail from Complaint to Closure",
        overviewParagraphs: [
          "Global manufacturers often manage complaints centrally while local Sponsors remain legally accountable in Australia. Without aligned SOPs, overseas recalls, safety alerts, or recurring complaint trends can trigger compliance gaps or conflicting reports.",
          "Our core test ensures the Australian Sponsor can demonstrate an unbroken documentary trail from the initial complaint receipt through reportability rationale, IRIS submission, manufacturer CAPA investigation, risk-file updates, and market-action closure.",
        ],
        highlightTitle: "Vigilance Gaps We Eliminate",
        highlightPoints: [
          "Missing documented rationale for non-reportable complaint decisions",
          "Conflicting conclusions between overseas manufacturer and Sponsor reports",
          "Overseas safety notices unassessed for Australian ARTG supply impact",
          "Unreconciled distribution volumes in mandatory high-risk annual reports",
        ],
        pillarsHeading: "Post-Market Vigilance & Recall Services",
        pillarsSubheading:
          "Operational IRIS reporting, trend detection, CAPA linkage, and recall coordination.",
        pillars: [
          {
            title: "PMS Operating Model & SOPs",
            desc: "Establish complaint triage, Australian vigilance SOPs, and Sponsor-manufacturer escalation workflows upon ARTG launch.",
          },
          {
            title: "MDIR Assessment & IRIS Filing",
            desc: "Determine statutory reportability and lodge initial, follow-up, and final Medical Device Incident Reports via TGA IRIS.",
          },
          {
            title: "Trend Analysis & Signal Detection",
            desc: "Run statistical complaint trend reviews, detect safety signals, and link findings back to ISO 14971 risk files.",
          },
          {
            title: "CAPA & Root-Cause Coordination",
            desc: "Align manufacturer investigations, corrective and preventive actions, and any resulting IFU or design updates.",
          },
          {
            title: "Recalls, Market Actions & PRAC",
            desc: "Coordinate Australian recall strategies, product corrections, hazard alerts, and official overseas safety action notifications.",
          },
          {
            title: "High-Risk Annual Reports & Reviews",
            desc: "Author mandatory annual reports for implantable Class IIb, Class III, and Class 4 IVDs plus post-market inquiry responses.",
          },
        ],
        tableHeading: "Statutory MDIR Adverse-Event Reporting Categories",
        tableHeaders: ["Event Category", "Statutory Framework", "Primary Regulatory Action"],
        tableRows: [
          {
            col1: "Serious public health threat",
            col2: "Mandatory urgent IRIS notification",
            col3: "Immediate escalation & coordinated safety notice",
          },
          {
            col1: "Death or serious deterioration in health",
            col2: "Mandatory expedited MDIR filing",
            col3: "Initial IRIS submission + root-cause investigation",
          },
          {
            col1: "Potential recurrence / near-incident",
            col2: "Mandatory standard MDIR filing",
            col3: "Technical evaluation & preventive action tracking",
          },
          {
            col1: "Overseas recall / FSCA",
            col2: "Australian supply impact assessment",
            col3: "Sponsor alignment & PRAC / market action review",
          },
        ],
        checklistHeading: "Vigilance & Recall Readiness Checklist",
        checklistItems: [
          "Documented Australian PMS and complaint-triage SOP integrated with global QA",
          "Written reportability decision tree tied to TGA IRIS definitions",
          "Escalation protocol covering overseas recalls, safety alerts, and FSCAs",
          "Manufacturer root-cause CAPA feedback loop into ISO 14971 and CER",
          "Accurate distribution volume logs for Class IIb implantable, Class III & Class 4 IVD annual reports",
          "Customer contact lists and PRAC recall communication templates ready",
        ],
        faqs: [
          {
            q: "Who is legally responsible for filing MDIR reports in Australia?",
            a: "The Australian Sponsor listed on the ARTG holds the statutory obligation to submit Medical Device Incident Reports through TGA's IRIS portal, supported by investigation data from the legal manufacturer.",
          },
          {
            q: "Do overseas recalls need to be evaluated for Australia?",
            a: "Yes. Any Field Safety Corrective Action, recall, or safety notice issued overseas for the same or similar device must be assessed promptly for impact on devices supplied in Australia.",
          },
          {
            q: "Which devices require mandatory post-market annual reports?",
            a: "Higher-risk devices including Class III, implantable Class IIb, and Class 4 IVDs carry mandatory annual reporting obligations to the TGA following ARTG inclusion.",
          },
        ],
        relatedLinks: [
          { label: "Post-Market Surveillance Plans", to: "/services/australia/tga-post-market-surveillance-pms-plans" },
          { label: "Australian Sponsor Services", to: "/services/australia/tga-australian-sponsor-services-and-governance" },
          { label: "Supply-Chain Compliance", to: "/services/australia/australia-importer-distributor-and-supply-chain-compliance" },
          { label: "Clinical Evidence & CER", to: "/services/australia/tga-clinical-evidence-and-benefit-risk-strategy" },
        ],
      }}
    />
  );
}
