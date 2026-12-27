import { createFileRoute } from "@tanstack/react-router";
import { CountrySubpageLayout } from "@/components/site/CountrySubpageLayout";
import euHeroImg from "@/assets/eu-hero-map.optimized.webp";

export const Route = createFileRoute("/services/eu/ce-registration")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "EU CE Device Registration & EUDAMED | NKB Regovanta" },
      {
        name: "description",
        content:
          "Complete EU CE device registration consulting under EU MDR (2017/745) and IVDR (2017/746): Declaration of Conformity, EUDAMED SRN, UDI registration, and certificate lifecycle care.",
      },
      { property: "og:title", content: "EU CE Device Registration & EUDAMED | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "EU CE device registration, EUDAMED actor/device filing, and DoC governance under MDR 2017/745 and IVDR 2017/746.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/eu/ce-registration" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "EU CE Device Registration & EUDAMED | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "EU CE device registration, EUDAMED actor/device filing, and DoC governance under MDR 2017/745 and IVDR 2017/746.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/services/eu/ce-registration" }],
  }),
  component: CERegistrationPage,
});

function CERegistrationPage() {
  return (
    <CountrySubpageLayout
      data={{
        backTo: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking",
        backLabel: "Back to EU MDR & IVDR Hub",
        eyebrow: "European Union · CE & EUDAMED Registration",
        h1: "EU CE Device Registration & EUDAMED Compliance",
        heroSummary:
          "Achieving CE marking under EU MDR (2017/745) or IVDR (2017/746) requires structured conformity assessment, a signed EU Declaration of Conformity (DoC), economic operator onboarding, and accurate device registration inside EUDAMED. NKB Regovanta manages every step across all 27 EU member states.",
        heroImage: euHeroImg,
        heroImageAlt: "EU CE Device Registration and EUDAMED Portal Support",
        ctaLabel: "Discuss EU CE Registration",
        overviewHeading: "From Conformity Assessment to Active EU Registration",
        overviewParagraphs: [
          "CE marking is the mandatory passport to place medical devices and IVDs across the 27 European Union member states, 3 EEA countries, and Turkey. Depending on risk classification, manufacturers either complete self-declaration (Class I non-sterile/non-measuring devices and Class A non-sterile IVDs) or undergo Notified Body conformity assessment.",
          "Alongside technical documentation and CE certification, manufacturers and EU Authorized Representatives (EAR) must manage Single Registration Number (SRN) issuance, Basic UDI-DI hierarchy setup, and EUDAMED actor and device registrations to remain fully transparent to European authorities.",
        ],
        highlightTitle: "Key Registration Pillars",
        highlightPoints: [
          "SRN issuance & Actor registration inside EUDAMED",
          "Basic UDI-DI and UDI-DI device registration accuracy",
          "Compliant EU Declaration of Conformity (Annex IV) authoring",
          "Ongoing maintenance for CE certificates & product changes",
        ],
        pillarsHeading: "End-to-End CE Registration Services",
        pillarsSubheading:
          "Structured support connecting conformity evidence, Notified Body certification, and EUDAMED listings.",
        pillars: [
          {
            title: "Conformity Route Verification",
            desc: "Confirm exact MDR or IVDR Annex conformity pathway and verify whether Notified Body involvement is mandatory for your device class.",
          },
          {
            title: "EUDAMED Actor & SRN Registration",
            desc: "Prepare and verify legal manufacturer, EU Authorized Representative, and importer registrations to obtain active Single Registration Numbers.",
          },
          {
            title: "Basic UDI-DI & Device Upload",
            desc: "Structure device family groupings, nomenclature codes (EMDN), risk attributes, and UDI-DI submissions inside EUDAMED.",
          },
          {
            title: "EU Declaration of Conformity (DoC)",
            desc: "Draft and audit Annex IV Declarations of Conformity aligning product identifiers, standards, certificates, and EAR details.",
          },
          {
            title: "National Transition Registrations",
            desc: "Coordinate residual country-level database notifications where required during phased EUDAMED rollout.",
          },
          {
            title: "Certificate & Record Maintenance",
            desc: "Track CE certificate renewals, scope updates, and discontinued models to keep European registrations continuously accurate.",
          },
        ],
        checklistHeading: "Pre-Registration Readiness Checklist",
        checklistItems: [
          "Confirmed MDR (Class I-III) or IVDR (Class A-D) risk classification",
          "Completed Annex II/III Technical Documentation & GSPR checklist",
          "Signed Clinical Evaluation (CER) or Performance Evaluation (PER)",
          "Designated EU Authorized Representative (EAR) agreement (non-EU firms)",
          "Valid Basic UDI-DI, UDI-DI, and EMDN nomenclature codes",
          "Signed Annex IV EU Declaration of Conformity",
        ],
        faqs: [
          {
            q: "Does every CE-marked device need EUDAMED registration?",
            a: "Under EU MDR and IVDR, actor and device registration inside EUDAMED is being phased in progressively; preparing clean SRN, Basic UDI-DI, and device data prevents compliance bottlenecks.",
          },
          {
            q: "Can a non-EU manufacturer register in EUDAMED without an EAR?",
            a: "No. Manufacturers located outside the EU must appoint an EU Authorized Representative (EAR / EC REP) to validate their actor registration and liaise with EU authorities.",
          },
          {
            q: "Is CE registration the same across all 27 EU member states?",
            a: "Yes, a valid CE mark grants access across all 27 EU states and EEA countries, provided national language and IFU labeling requirements are satisfied.",
          },
        ],
        relatedLinks: [
          { label: "Full EU CE Marking Guide", to: "/services/eu/ce-marking" },
          {
            label: "EUDAMED & UDI Compliance",
            to: "/services/eu/eudamed-udi-and-economic-operator-compliance",
          },
          {
            label: "EU Authorized Representative (EAR)",
            to: "/services/eu/european-authorized-representative-ec-rep-ear-services",
          },
          {
            label: "EU Technical Documentation",
            to: "/services/eu/technical-documentation",
          },
        ],
      }}
    />
  );
}
