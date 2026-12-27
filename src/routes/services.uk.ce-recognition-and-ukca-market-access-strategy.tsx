import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute(
  "/services/uk/ce-recognition-and-ukca-market-access-strategy",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "UK CE Recognition & UKCA Market Access Strategy | NKB Regovanta" },
      {
        name: "description",
        content:
          "Strategic Great Britain market access under UK MDR 2002: leveraging transitional CE marking recognition vs transitioning to UKCA certification, plus Northern Ireland CE / UKNI alignment.",
      },
      { property: "og:title", content: "UK CE Recognition & UKCA Market Access Strategy | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Plan transitional CE marking recognition vs UKCA conformity assessment under UK MDR 2002 for Great Britain and Northern Ireland.",
      },
      {
        property: "og:url",
        content:
          "https://www.nkbregovanta.com/services/uk/ce-recognition-and-ukca-market-access-strategy",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UK CE Recognition & UKCA Market Access Strategy | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Transitional CE recognition vs UKCA certification strategy under UK MDR 2002.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/uk/ce-recognition-and-ukca-market-access-strategy",
      },
    ],
  }),
  component: UkCeRecognitionPage,
});

function UkCeRecognitionPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · UK MDR 2002 Strategy",
        h1: "CE Recognition & UKCA Market Access Strategy",
        heroSummary:
          "Since Brexit, Great Britain accepts both UKCA marking and qualifying EU CE-marked devices under MHRA transitional rules. NKB Regovanta helps manufacturers choose the smartest, lowest-risk pathway across Great Britain (UKCA / CE) and Northern Ireland (CE / UKNI).",
        heroImage: ukHeroImg,
        heroImageAlt: "UK CE Recognition and UKCA Market Access Strategy",
        ctaLabel: "Plan Your UK Access Route",
        overviewHeading: "Choosing Between Transitional CE Recognition & UKCA",
        overviewParagraphs: [
          "Under the UK Medical Devices Regulations 2002 (as amended), Great Britain maintains transitional acceptance for valid CE-marked medical devices and IVDs certified under EU MDR, IVDR, or eligible legacy directives. However, non-UK manufacturers must still appoint a UK Responsible Person (UKRP) and register every device in MHRA DORS before placing it on the market.",
          "Meanwhile, Northern Ireland follows aligned EU medical device rules recognizing CE and CE UKNI markings. Our team maps your current certificate validity, portfolio risk classes, and UK commercial plans so you transition cleanly to UKCA or leverage CE recognition without duplicate cost.",
        ],
        highlightTitle: "Core Strategic Decisions",
        highlightPoints: [
          "Confirm eligibility under current MHRA transitional CE rules",
          "Evaluate UKCA certification vs leveraging EU MDR/IVDR certificates",
          "Separate Great Britain (UKCA / CE) vs Northern Ireland (CE / UKNI) needs",
          "Align UKRP appointment, DORS listing & packaging transitions",
        ],
        pillarsHeading: "Market Access Strategy Services",
        pillarsSubheading:
          "Actionable roadmaps connecting existing global approvals directly to Great Britain market entry.",
        pillars: [
          {
            title: "CE Certificate Eligibility Audit",
            desc: "Verify whether existing EU MDD/AIMDD/IVDD or MDR/IVDR certificates qualify for Great Britain transitional acceptance.",
          },
          {
            title: "UKCA Transition Planning",
            desc: "Determine when UK Approved Body conformity assessment is required and sequence dossier upgrades efficiently.",
          },
          {
            title: "GB vs Northern Ireland Mapping",
            desc: "Clarify distinct labeling, authorized representative (UKRP vs EC REP), and registration rules between GB and NI.",
          },
          {
            title: "DORS & UKRP Alignment",
            desc: "Connect your chosen conformity mark seamlessly with UKRP designation letters and MHRA DORS device registrations.",
          },
          {
            title: "Dual-Mark Packaging Strategy",
            desc: "Design compliant artwork supporting shared CE + UKCA packs without obstructing traceability or mandatory symbols.",
          },
          {
            title: "Regulatory Update Monitoring",
            desc: "Track evolving MHRA post-market, PMS, and future UK MDR reform obligations affecting active certificates.",
          },
        ],
        tableHeading: "Great Britain vs Northern Ireland Mark Recognition",
        tableHeaders: ["Territory", "Accepted Conformity Marks", "Local Representative"],
        tableRows: [
          {
            col1: "Great Britain (England, Scotland, Wales)",
            col2: "UKCA mark or qualifying transitional CE mark",
            col3: "UK Responsible Person (UKRP) for non-UK firms",
          },
          {
            col1: "Northern Ireland",
            col2: "CE mark or CE + UKNI mark (UK Approved Body)",
            col3: "EU Authorized Representative (EC REP) if non-EU/NI",
          },
        ],
        checklistHeading: "UK Market Access Readiness Checklist",
        checklistItems: [
          "Audit of current EU CE certificates, scopes & transitional eligibility",
          "Confirmed UK MDR 2002 classification for every SKU",
          "Selected conformity mark pathway (CE recognition vs UKCA)",
          "Signed UK Responsible Person (UKRP) appointment letter",
          "Active MHRA DORS device registration records",
          "Reviewed labeling & IFU compliant for target UK nations",
        ],
        faqs: [
          {
            q: "Can we sell a CE-marked device in Great Britain without a UKRP?",
            a: "No. Even when relying on transitional CE marking recognition, non-UK manufacturers must appoint a UK Responsible Person (UKRP) and register devices in MHRA DORS.",
          },
          {
            q: "Is the UKNI mark accepted in the European Union?",
            a: "No. The CE UKNI mark applies strictly to qualifying goods placed on the Northern Ireland market using a UK Approved Body and cannot be used for EU member states.",
          },
          {
            q: "Does every Class I device need a UK Approved Body for UKCA?",
            a: "Only Class I sterile (Is), measuring (Im), or reusable surgical instruments require Approved Body involvement; standard Class I devices follow self-declaration.",
          },
        ],
        relatedLinks: [
          { label: "UK Responsible Person (UKRP)", to: "/services/uk/uk-responsible-person-ukrp-services" },
          { label: "MHRA DORS Registration", to: "/services/uk/mhra-dors-device-registration-system" },
          { label: "UK Approved Body Readiness", to: "/services/uk/uk-approved-body-and-conformity-assessment-readiness" },
          { label: "UKCA Labeling & Artwork", to: "/services/uk/ukca-labeling-and-artwork-compliance" },
        ],
      }}
    />
  );
}
