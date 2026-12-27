import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/anvisa-changes-variations-and-revalidacao-support",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "ANVISA Changes & Revalidação (Brazil) | NKB Regovanta" },
      {
        name: "description",
        content:
          "ANVISA change categorization (alteração), registration revalidação, site changes, and lifecycle change control for Brazil medical devices.",
      },
      { property: "og:title", content: "ANVISA Changes & Revalidação (Brazil) | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "ANVISA change categorization (alteração), registration revalidação, site changes, and lifecycle change control for Brazil medical devices.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ANVISA Changes & Revalidação (Brazil) | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "ANVISA change categorization (alteração), registration revalidação, site changes, and lifecycle change control for Brazil medical devices.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/anvisa-changes-variations-and-revalidacao-support",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ANVISA Changes, Variations, Revalidação & Lifecycle Support",
          description:
            "ANVISA change impact assessment, alteração categorization, registration revalidação, and lifecycle engineering change control for Brazil.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilChangeManagementPage,
});

function BrazilChangeManagementPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "Alterações & Revalidação",
        h1: "ANVISA Changes, Variations & Revalidação Support",
        heroSummary:
          "Changes to a device after Brazilian regularization can affect the notification/registration, technical dossier, BGMP certification, labeling, UDI/SIUD data and post-market obligations. The correct action depends on the type and significance of the change and should be assessed before implementation whenever possible.",
        ctaLabel: "Assess a Brazil Device Change",
        overviewHeading: "Managing Alterações, Ownership Transfers & Revalidação",
        overviewParagraphs: [
          "Under RDC 751/2022 and RDC 830/2023, ANVISA requires structured post-approval change categorization covering administrative updates (legal name, BRH address, label formatting), moderate technical updates, and major modifications (new indications, material changes, sterilization shifts, site transfers, or adding new device models).",
          "In parallel, high-risk Registro holders must monitor statutory renewal (revalidação) deadlines, CBPF validity windows, SIUD UDI change triggers (IN 426/2026), and registration ownership transfers (transferência de titularidade) during mergers, acquisitions, or distributor changes so commercial supply in Brazil never stalls.",
        ],
        highlightTitle: "Lifecycle Governance Priorities",
        highlightPoints: [
          "Impact assessment completed before production cut-over",
          "Accurate Solicita alteração petition code categorization",
          "CBPF / BGMP scope check on site & process transfers",
          "Synchronized updates across IFU, dossier & SIUD database",
          "Proactive revalidação & ownership transfer tracking",
        ],
        tableHeading: "ANVISA Change Categories & Regulatory Actions",
        tableHeaders: ["Change Type", "Typical Examples", "Primary ANVISA Pathway"],
        tableRows: [
          { col1: "Administrative Update", col2: "Corporate name, address, artwork format", col3: "Alteração filing via Solicita + label update" },
          { col1: "Technical / Material Change", col2: "Design, resin, critical supplier, firmware", col3: "V&V delta, risk update & technical alteração" },
          { col1: "Site / Sterilization Transfer", col2: "New manufacturing plant or EO/Gamma site", col3: "CBPF scope verification + site alteration" },
          { col1: "New Model / Indication", col2: "Expanded claims or non-equivalent variant", col3: "Approval prior to launch or new filing" },
          { col1: "Ownership Transfer", col2: "Switching Brazil Registration Holder (BRH)", col3: "Transferência de titularidade petition & labels" },
        ],
        pillarsHeading: "Change Control & Lifecycle Pillars",
        pillarsSubheading:
          "Structured assessment keeping active ANVISA notifications, registrations, and CBPF certificates continuously valid.",
        pillars: [
          { title: "Pre-Change Impact Audit", desc: "Screen engineering, supplier, software, and site changes against RDC 751/2022 and RDC 830/2023 rules." },
          { title: "Alteração Petition Prep", desc: "Select exact Solicita subject codes and compile supporting technical, risk, and V&V evidence packages." },
          { title: "CBPF & Site Scope Review", desc: "Confirm manufacturing site transfers or critical subcontractors stay inside valid BGMP / MDSAP scope." },
          { title: "SIUD & IFU Synchronization", desc: "Trigger UDI-DI assessments, SIUD attribute updates, and controlled Portuguese IFU revisions together." },
          { title: "Revalidação Management", desc: "Track statutory registration renewal windows and prepare complete renewal dossiers ahead of expiry." },
          { title: "Ownership Transfer (M&A)", desc: "Execute transferencia de titularidade filings smoothly during distributor transitions or acquisitions." },
        ],
        triggers: [
          "Design, raw material, or engineering specification changes are planned for a registered device",
          "Manufacturing site relocation, line expansion, or critical component supplier is changing",
          "Software algorithms, AI/ML models, firmware, or cybersecurity patches are being released",
          "Sterilization method, packaging material, or validated shelf-life duration is changing",
          "Intended clinical use, indications, packaging artwork, or performance claims are changing",
          "A registration renewal / revalidation (revalidação de registro) deadline is approaching",
        ],
        challenges: [
          "Could the planned change alter the device risk classification or approved intended clinical use?",
          "Does the existing pre-clinical test evidence still represent the modified device configuration?",
          "Does the change require formal ANVISA approval (deferimento) prior to commercial implementation?",
          "Do Brazilian public register records, packaging labels, or SIUD data need to be updated simultaneously?",
          "Does a manufacturing site transfer affect the approved BGMP / CBPF certificate scope?",
        ],
        supportTitle: "Our Lifecycle Change Management Scope",
        supportItems: [
          "Regulatory change-impact assessment against RDC 751/2022, RDC 830/2023, and ANVISA guidance",
          "Notification / registration change categorization (alteração de notificação / alteração de registro)",
          "Technical dossier update strategy and verification/validation gap assessment",
          "Risk-management file update and benefit-risk re-evaluation (ISO 14971)",
          "Clinical and analytical performance evidence impact assessment",
          "BGMP / CBPF certification impact assessment following site transfers or process changes",
          "Legal manufacturer, manufacturing site, and certificate change petition support",
          "Portuguese label and IFU revision review and harmonization",
          "UDI change trigger analysis and SIUD database record updating",
          "Revalidation planning, petition drafting, and submission prior to statutory deadlines",
          "Transfer of registration ownership (transferência de titularidade) and cancellation strategy",
        ],
        principleTitle: "Lifecycle Evaluation Rule:",
        principleText:
          "We do not ask only whether the product changed. We ask whether the change affects the regulatory basis on which ANVISA accepted the device: classification, intended use, technical evidence, manufacturing controls, safety/performance or product identity.",
        faqs: [
          {
            q: "Can we ship modified Class III/IV devices while an alteração is under ANVISA review?",
            a: "Changes requiring prior approval (aprovação prévia) cannot be commercialized in Brazil until ANVISA publishes deferimento. Always confirm implementation status before shipping.",
          },
          {
            q: "Does changing the Brazil Registration Holder cancel the registration?",
            a: "No, when properly executed through ANVISA's Transferência de Titularidade procedure with aligned AFE and legal agreements, the product authorization transfers without starting from zero.",
          },
          {
            q: "What happens if a revalidação deadline is missed?",
            a: "Missing a statutory renewal filing window can cause the registration to expire, halting legal importation and supply until a brand-new registration is approved.",
          },
          {
            q: "Do packaging or catalogue-code updates affect SIUD?",
            a: "Yes. Evaluate every catalogue, model, or packaging hierarchy change against RDC 591/2021 and IN 426/2026 to keep SIUD database entries accurate.",
          },
        ],
        relatedLinks: [
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "BGMP & CBPF (RDC 665)", to: "/services/brazil/anvisa-bgmp-and-cbpf-compliance-rdc-665-2022" },
          { label: "Portuguese Labeling & SIUD", to: "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance" },
          { label: "Brazil Registration Holder", to: "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
        ],
        bottomCtaTitle: "Manage ANVISA Variations and Revalidation Filings",
        bottomCtaDesc:
          "Our regulatory strategists assess change impact, structure alteração petitions in Solicita, and manage revalidação renewals.",
      }}
    />
  );
}
