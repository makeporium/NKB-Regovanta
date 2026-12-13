import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | NKB Regovanta" },
      {
        name: "description",
        content:
          "The terms that govern your use of the NKB Regovanta website, including intellectual property, acceptable use, third-party links and limitation of liability.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/terms" }],
  }),
  component: TermsOfUse,
});

function TermsOfUse() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Use"
      intro="By accessing or using www.nkbregovanta.com you agree to these terms. If you do not agree, please do not use the website."
    >
      <LegalSection title="1. About these terms">
        <p>
          This website is operated by NKB Regovanta Solutions Private Limited ("NKB Regovanta", "we", "us"), Lucknow,
          Uttar Pradesh, India. These terms apply to your use of the website only. Our consulting services are provided
          under separate written engagement agreements, which take priority over these terms for those services.
        </p>
      </LegalSection>

      <LegalSection title="2. Information only – no professional engagement">
        <p>
          Content on this website, including articles, insights, regulatory updates, case studies and service
          descriptions, is general information. It is not legal, regulatory or professional advice and does not create a
          consultant-client relationship. Please read our <Link to="/disclaimer">Disclaimer</Link>.
        </p>
      </LegalSection>

      <LegalSection title="3. Intellectual property">
        <p>
          All content on the website (text, graphics, logos, images, layout, articles and case studies) is owned by or
          licensed to NKB Regovanta and protected by copyright, trademark and other laws. "NKB Regovanta" and our logo
          are our marks.
        </p>
        <p>
          You may view and print pages for your own internal business use. You may not copy, republish, scrape, sell or
          create derivative works from the content without our prior written permission. Short quotations with clear
          attribution and a link to the source page are permitted.
        </p>
        <p>
          Names and marks of regulators and third parties (for example CDSCO, US FDA, EU institutions, MHRA) belong to
          their owners and appear only to describe the regulatory frameworks we work with. No affiliation or endorsement
          is implied.
        </p>
      </LegalSection>

      <LegalSection title="4. Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>use the website unlawfully or to infringe the rights of others;</li>
          <li>attempt to gain unauthorised access to the website, its servers, databases or admin areas;</li>
          <li>introduce malware, or interfere with or overload the website (including automated scraping or crawling that harms performance);</li>
          <li>submit false, misleading or abusive information through our forms, or use the forms to send unsolicited marketing;</li>
          <li>misrepresent your identity or your affiliation with any organisation.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Enquiries and submissions">
        <p>
          Information you submit through forms is handled under our <Link to="/privacy-policy">Privacy Policy</Link>.
          Submitting an enquiry does not create a contract or oblige either party to enter one. Do not submit
          confidential or proprietary technical information through the forms; we will agree a secure channel and
          confidentiality terms before you share such material.
        </p>
      </LegalSection>

      <LegalSection title="6. Accuracy and changes to content">
        <p>
          Regulatory requirements change frequently. We aim to keep content accurate and current but do not warrant that
          it is complete, up to date or error-free. We may change, suspend or remove any content or part of the website
          at any time without notice.
        </p>
      </LegalSection>

      <LegalSection title="7. Third-party links and services">
        <p>
          The website may link to third-party sites (for example regulator portals and social networks) and uses
          third-party services. We do not control and are not responsible for third-party content, availability or
          practices, and a link is not an endorsement.
        </p>
      </LegalSection>

      <LegalSection title="8. Disclaimer of warranties">
        <p>
          The website and its content are provided "as is" and "as available", without warranties of any kind, express
          or implied, to the fullest extent permitted by law. We do not guarantee uninterrupted or error-free access.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitation of liability">
        <p>
          To the fullest extent permitted by law, NKB Regovanta and its directors, employees and consultants will not be
          liable for any indirect, incidental, special or consequential loss, or for loss of profit, revenue, data or
          business opportunity, arising from your use of, or inability to use, the website or reliance on its content.
          Nothing in these terms excludes liability that cannot be excluded by law.
        </p>
      </LegalSection>

      <LegalSection title="10. Indemnity">
        <p>
          You agree to indemnify NKB Regovanta against claims, losses and expenses arising from your breach of these
          terms or misuse of the website.
        </p>
      </LegalSection>

      <LegalSection title="11. Governing law and jurisdiction">
        <p>
          These terms are governed by the laws of India. The competent courts in India
          have exclusive jurisdiction over any dispute, subject to any mandatory consumer-protection rights you may have
          in your country of residence.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes to these terms">
        <p>
          We may update these terms from time to time. Continued use of the website after an update means you accept the
          revised terms.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          Questions about these terms: <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a> or our{" "}
          <Link to="/contact">contact page</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
