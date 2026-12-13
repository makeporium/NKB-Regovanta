import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer | NKB Regovanta" },
      {
        name: "description",
        content:
          "Important notice about the regulatory information on the NKB Regovanta website: general information only, not legal advice, no guarantee of approvals or timelines.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/disclaimer" }],
  }),
  component: Disclaimer,
});

function Disclaimer() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Disclaimer"
      intro="Please read this notice before relying on any information published on www.nkbregovanta.com."
    >
      <LegalSection title="1. General information only">
        <p>
          The articles, regulatory updates, service pages, case studies and other content on this website are published
          for general information about medical device, IVD, pharmaceutical and cosmetic regulation. They are not legal
          advice, regulatory advice or a substitute for professional guidance on your specific product, facts or
          jurisdiction. Reading this website does not create a consultant-client relationship with NKB Regovanta.
        </p>
      </LegalSection>

      <LegalSection title="2. Regulations change">
        <p>
          Regulatory requirements, fees, forms, classifications and timelines issued by authorities such as CDSCO, the
          US FDA, EU Notified Bodies and Commission, MHRA, TGA, Health Canada, ANVISA, SFDA and MOHAP change frequently
          and may differ for your product. Content reflects our understanding at the time of publication or last review
          and may be out of date. Always confirm current requirements with the relevant authority or a qualified
          adviser before acting.
        </p>
      </LegalSection>

      <LegalSection title="3. No guarantee of outcomes">
        <p>
          Approval, registration, licence, certification and market-access decisions are made solely by the competent
          authorities and conformity-assessment bodies. Any timelines, costs or pathways described on this website are
          indicative only. NKB Regovanta does not guarantee that any application will be accepted or approved, or that
          any review will be completed within a particular period.
        </p>
      </LegalSection>

      <LegalSection title="4. Case studies and examples">
        <p>
          Case studies describe past engagements in general terms. Results depend on each product's facts and are not a
          promise of similar results. Client details are anonymised or generalised where appropriate.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-party names and links">
        <p>
          References to regulators, standards bodies, standards (for example ISO 13485, ISO 14971, IEC 62304) and other
          third parties are descriptive only. NKB Regovanta is not affiliated with or endorsed by them unless expressly
          stated. We are not responsible for the content of linked third-party websites.
        </p>
      </LegalSection>

      <LegalSection title="6. AI-assisted and automated content">
        <p>
          Some sections, such as the regulatory news feed, may be compiled or summarised with automated or AI-assisted
          tools from public sources. They may contain errors or omissions and should be verified against the original
          source.
        </p>
      </LegalSection>

      <LegalSection title="7. Limitation of liability">
        <p>
          To the fullest extent permitted by law, NKB Regovanta accepts no liability for loss or damage arising from
          reliance on the content of this website. See also our <Link to="/terms">Terms of Use</Link>.
        </p>
      </LegalSection>

      <LegalSection title="8. Getting advice for your product">
        <p>
          For advice specific to your product and target markets, please <Link to="/contact">contact us</Link>. Our services are provided under a written engagement
          agreement.
        </p>
      </LegalSection>

      <LegalSection title="9. Governing law">
        <p>
          This Disclaimer is governed by the laws of India. Any dispute connected with this website or this notice is
          subject to the courts of India, as set out in our <Link to="/terms">Terms of Use</Link>.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to this notice">
        <p>
          We may update this Disclaimer, or change or remove content on the website, at any time. The "Last updated" date
          above shows the latest revision. Continuing to use the website after a change means you accept the updated
          notice.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
