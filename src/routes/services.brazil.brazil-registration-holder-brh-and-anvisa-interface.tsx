import { createFileRoute } from "@tanstack/react-router";
import { BrazilSubpageLayout } from "@/components/site/BrazilSubpageLayout";

export const Route = createFileRoute(
  "/services/brazil/brazil-registration-holder-brh-and-anvisa-interface",
)({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Brazil Registration Holder (BRH) Support | NKB Regovanta" },
      {
        name: "description",
        content:
          "Brazil Registration Holder (BRH) representation, AFE verification, dossier governance, tecnovigilância reporting, and recall coordination with ANVISA.",
      },
      { property: "og:title", content: "Brazil Registration Holder (BRH) Support | NKB Regovanta" },
      {
        property: "og:description",
        content:
          "Brazil Registration Holder (BRH) representation, AFE verification, dossier governance, tecnovigilância reporting, and recall coordination with ANVISA.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/services/brazil/brazil-registration-holder-brh-and-anvisa-interface" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Brazil Registration Holder (BRH) Support | NKB Regovanta" },
      {
        name: "twitter:description",
        content:
          "Brazil Registration Holder (BRH) representation, AFE verification, dossier governance, tecnovigilância reporting, and recall coordination with ANVISA.",
      },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.nkbregovanta.com/services/brazil/brazil-registration-holder-brh-and-anvisa-interface",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Brazil Registration Holder (BRH) & Local Regulatory Interface",
          description:
            "BRH readiness, manufacturer-holder agreements, AFE compliance, and ANVISA regulatory interface for foreign medical device manufacturers.",
          provider: { "@type": "Organization", name: "NKB Regovanta", url: "https://www.nkbregovanta.com" },
          areaServed: { "@type": "Country", name: "Brazil" },
        }),
      },
    ],
  }),
  component: BrazilBRHPage,
});

function BrazilBRHPage() {
  return (
    <BrazilSubpageLayout
      data={{
        eyebrow: "Detentor do Registro & Governance",
        h1: "Brazil Registration Holder (BRH) & ANVISA Interface",
        heroSummary:
          "Foreign manufacturers require a legally established Brazilian entity to hold the ANVISA notification or registration and interface with the Agency. The local holder is more than an address: it is central to submissions, changes, importation coordination, post-market reporting, field actions and access to the technical documentation that supports the product.",
        ctaLabel: "Discuss Brazil Registration Holder Support",
        overviewHeading: "Understanding the BRH (Detentor do Registro) Role in Brazil",
        overviewParagraphs: [
          "Overseas manufacturers without a Brazilian subsidiary must appoint a local legal entity holding an active Operating Authorization (AFE) from ANVISA for medical devices or IVDs, along with appropriate local sanitary licensing (Alvará Sanitário) and a qualified Responsible Technician.",
          "Because the BRH legally holds the ANVISA registration/notification, manages Solicita filings, interfaces with customs clearance, transmits SIUD UDI records, and executes Tecnovigilância reporting, many manufacturers select an independent BRH model rather than tying registration ownership to a single commercial distributor.",
        ],
        highlightTitle: "BRH Legal & Operational Duties",
        highlightPoints: [
          "Active ANVISA AFE & local sanitary license covering device scope",
          "Legal ownership & Solicita filing authority for ANVISA entries",
          "Direct interface for customs import release & distributor control",
          "Statutory Tecnovigilância, NOTIVISA & Field Action responsibility",
          "Independent BRH protects commercial flexibility across distributors",
        ],
        tableHeading: "BRH Responsibilities vs Legal Manufacturer Roles",
        tableHeaders: ["Regulatory Function", "Legal Manufacturer (OEM)", "Brazil Registration Holder (BRH)"],
        tableRows: [
          { col1: "Solicita Filing & Ownership", col2: "Supplies apostilled LoA & technical files", col3: "Files & legally holds ANVISA registration" },
          { col1: "Technical Dossier & QMS", col2: "Maintains RDC 848 dossier & RDC 665 QMS", col3: "Keeps dossier access ready for ANVISA audits" },
          { col1: "Import & Distribution", col2: "Ships compliant labeled products", col3: "Authorizes importers & tracks supply chain" },
          { col1: "Tecnovigilância & Recalls", col2: "Executes root-cause investigation & CAPA", col3: "Submits NOTIVISA & coordinates Ações de Campo" },
        ],
        pillarsHeading: "BRH Setup & Governance Pillars",
        pillarsSubheading:
          "Clear contracts, technical-file confidentiality, and uninterrupted regulatory access across the full lifecycle.",
        pillars: [
          { title: "AFE & Qualification Checks", desc: "Verify Brazilian entity licensing, Responsible Technician coverage, and ANVISA activity scope." },
          { title: "Legal Authorization Setup", desc: "Coordinate apostilled Power of Attorney (Procuração) and Letter of Authorization packages." },
          { title: "Quality & Regulatory Agreements", desc: "Define ownership of dossiers, timelines for change notices, vigilance duties, and transfer terms." },
          { title: "Independent Multi-Distributor Control", desc: "Structure holder arrangements allowing multiple commercial importers without registration lock-in." },
          { title: "Vigilance & Audit Interface", desc: "Establish complaint escalation pathways, NOTIVISA filing duties, and rapid ANVISA audit response." },
          { title: "Ownership Transfer Readiness", desc: "Plan clean Transferência de Titularidade execution whenever changing local partners." },
        ],
        triggers: [
          "The foreign manufacturer has no established commercial or legal entity in Brazil",
          "A new Brazilian importer or registration holder is being appointed for market entry",
          "The manufacturer seeks stronger governance over regulatory data, technical files, complaints, and changes",
          "A transfer of registration ownership (transferência de titularidade) or local partner change is being planned",
        ],
        challenges: [
          "Who legally and commercially owns the master regulatory data and approved Brazilian labeling?",
          "How quickly must the manufacturer notify the holder of design, supplier, manufacturing site, or software changes?",
          "Can the holder independently access investigation and safety information when ANVISA requests it during an audit?",
          "Are complaint, tecnovigilância, and field-action responsibilities contractually and operationally clear?",
          "Does the holder legal identity match the Portuguese labeling, packaging artwork, and ANVISA database records?",
        ],
        supportTitle: "Our BRH Support Includes",
        supportItems: [
          "Brazilian Registration Holder (BRH) readiness assessment and legal qualification",
          "Manufacturer-Holder Quality and Regulatory Interface Agreement drafting",
          "Legal authorization documentation, consularization/apostille, and Power of Attorney (Procuração) coordination",
          "Company Operating Authorization (AFE) and activity-scope alignment checks with ANVISA",
          "Submission, petition, and variation communication pathway governance",
          "Technical documentation and dossier access protocol establishment",
          "Complaint, adverse-event, and tecnovigilância escalation workflows",
          "Field-action, safety alert, and recall communication pathways under ANVISA rules",
          "Lifecycle change-notification governance between manufacturer and Brazilian holder",
          "Import, customs clearance, and distribution regulatory interface support",
        ],
        principleTitle: "Regulatory Governance Model:",
        principleText:
          "We establish a governance model between the manufacturer and the Brazilian holder. The key question is not only who submits the dossier, but whether the holder can access the information and decisions needed to meet ANVISA obligations throughout the lifecycle.",
        faqs: [
          {
            q: "Should we appoint our commercial distributor as our BRH?",
            a: "Many OEMs prefer an independent BRH so they retain control over their ANVISA registrations, protect confidential technical files, and work with multiple distributors simultaneously.",
          },
          {
            q: "What is an AFE in Brazil?",
            a: "Autorização de Funcionamento de Empresa (AFE) is the ANVISA corporate operating authorization proving a Brazilian company is legally licensed to import, store, distribute, or hold registrations for medical devices.",
          },
          {
            q: "Can a BRH be changed later?",
            a: "Yes, via ANVISA's formal Transferência de Titularidade process - provided the original agreement grants clear transfer cooperation terms.",
          },
          {
            q: "Do we need apostilled authorization documents?",
            a: "Yes. Foreign Letters of Authorization and corporate powers typically require notarization, Hague Apostille (or consularization), and sworn Portuguese translation for ANVISA filings.",
          },
        ],
        relatedLinks: [
          { label: "Notification & Registration", to: "/services/brazil/anvisa-notification-and-registration-cadastro-and-registro" },
          { label: "Tecnovigilância & PMS", to: "/services/brazil/anvisa-tecnovigilancia-and-post-market-surveillance" },
          { label: "Portuguese Labeling & SIUD", to: "/services/brazil/anvisa-portuguese-labeling-udi-and-siud-compliance" },
          { label: "Changes & Revalidação", to: "/services/brazil/anvisa-changes-variations-and-revalidacao-support" },
        ],
        bottomCtaTitle: "Establish Independent Brazil Registration Holder Governance",
        bottomCtaDesc:
          "Our Brazilian regulatory consultants coordinate local representative agreements, maintain AFE alignments, and manage ANVISA communications.",
      }}
    />
  );
}
