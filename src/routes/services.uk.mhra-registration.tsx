import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import ukHeroImg from "@/assets/uk-hero-visual.optimized.webp";

export const Route = createFileRoute("/services/uk/mhra-registration")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "MHRA Medical Device Registration Guide | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete MHRA medical device and IVD registration services for Great Britain: classification, UKRP onboarding, DoC verification, GMDN mapping, and DORS portal filings.",
      },
      { property: "og:title", content: "MHRA Medical Device Registration Guide | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "End-to-end MHRA device registration under UK MDR 2002 covering Class I-III medical devices, IVDs, and custom-made devices.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/uk/mhra-registration" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MHRA Medical Device Registration Guide | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "End-to-end MHRA device registration under UK MDR 2002 covering all device classes and IVDs.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/uk/mhra-registration" }],
  }),
  component: UkMhraRegistrationPage,
});

function UkMhraRegistrationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/uk-mhra-medical-device-registration-ukca",
        backLabel: "Back to UK MHRA Hub",
        eyebrow: "United Kingdom · MHRA Statutory Registration",
        h1: "MHRA Medical Device & IVD Registration",
        heroSummary:
          "Before any medical device, IVD, custom-made device, or system/procedure pack is placed on the Great Britain market, it must be registered with the Medicines and Healthcare products Regulatory Agency (MHRA). NKB Regovanta manages classification, UKRP verification, GMDN mapping, and DORS submissions.",
        heroImage: ukHeroImg,
        heroImageAlt: "MHRA Medical Device and IVD Registration Services",
        ctaLabel: "Register Your Devices With MHRA",
        overviewHeading: "Mandatory Great Britain Registration Under UK MDR 2002",
        overviewParagraphs: [
          "MHRA registration establishes official transparency of every manufacturer, UK Responsible Person (UKRP), and device family placed on the Great Britain market. It applies equally to Class I, Is, Im, Ir, IIa, IIb, and III medical devices as well as all IVD classes.",
          "Incomplete documentation, incorrect GMDN terms, mismatched certificate scopes, or missing UKRP appointment letters are the primary reasons DORS filings get paused. Our consultants validate every record prior to submission so your portfolio publishes cleanly on the MHRA Public Access Database.",
        ],
        highlightTitle: "Core Registration Essentials",
        highlightPoints: [
          "Mandatory for every device class placed on the GB market",
          "Valid UKRP letter of designation required for non-UK firms",
          "Accurate GMDN terminology & UK MDR 2002 classification",
          "Ongoing duty to keep DORS records accurate after changes",
        ],
        pillarsHeading: "MHRA Registration Services",
        pillarsSubheading:
          "Turnkey execution across initial device listing, portfolio additions, and statutory updates.",
        pillars: [
          {
            title: "Pre-Registration Readiness Audit",
            desc: "Check device classifications, Declarations of Conformity, CE/UKCA certificates, and manufacturer details before filing.",
          },
          {
            title: "UKRP Designation Coordination",
            desc: "Execute compliant Regulation 40 appointment agreements and verify UKRP account permissions inside DORS.",
          },
          {
            title: "GMDN Code Selection & Grouping",
            desc: "Map exact Global Medical Device Nomenclature (GMDN) codes and optimize logical device family groupings.",
          },
          {
            title: "DORS Filing & Fee Submission",
            desc: "Complete online registration entries, upload supporting certificates, confirm fee references, and lodge applications.",
          },
          {
            title: "MHRA Clarification Responses",
            desc: "Handle reviewer inquiries swiftly regarding device descriptions, certificate validity, or conformity routes.",
          },
          {
            title: "Continuous Listing Maintenance",
            desc: "Process new models, renewed certificates, address changes, and product discontinuations promptly.",
          },
        ],
        checklistHeading: "MHRA Registration Document Checklist",
        checklistItems: [
          "Legal manufacturer details & business contact confirmation",
          "Signed UK Responsible Person (UKRP) letter of designation",
          "Valid Declaration of Conformity & CE / UKCA certificates",
          "GMDN code, device class, model list & catalogue numbers",
          "Sterility, measuring, implantable, or custom-made attributes",
          "MHRA statutory fee payment reference",
        ],
        faqs: [
          {
            q: "Does MHRA registration mean our device is 'MHRA Approved'?",
            a: "No. Registration is a statutory notification confirming you hold valid conformity documentation; it cannot be advertised as MHRA approval or endorsement.",
          },
          {
            q: "Do Class I devices need to be registered with MHRA?",
            a: "Yes. Every Class I medical device and general IVD must be registered in DORS prior to being placed on the Great Britain market.",
          },
          {
            q: "Are registered devices visible to the public?",
            a: "Yes. Active manufacturer, UKRP, and device records are published on the MHRA Public Access Registration Database (PARD).",
          },
        ],
        relatedLinks: [
          { label: "DORS Portal System", to: "/services/uk/mhra-dors-device-registration-system" },
          { label: "UK Responsible Person (UKRP)", to: "/services/uk/uk-responsible-person-ukrp-services" },
          { label: "CE Recognition & UKCA Strategy", to: "/services/uk/ce-recognition-and-ukca-market-access-strategy" },
          { label: "MHRA Liaison Support", to: "/services/uk/mhra-liaison" },
        ],
      }}
    />
  );
}
