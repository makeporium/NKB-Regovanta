import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | NKB Regovanta" },
      {
        name: "description",
        content:
          "How NKB Regovanta Solutions Private Limited collects, uses, stores and protects personal data submitted through nkbregovanta.com, and the rights available to you.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/privacy-policy" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains what personal data NKB Regovanta collects through this website, why we collect it, who we share it with and what rights you have."
    >
      <LegalSection title="1. Who we are">
        <p>
          This website, www.nkbregovanta.com, is operated by <strong>NKB Regovanta Solutions Private Limited</strong>{" "}
          ("NKB Regovanta", "we", "us"), a regulatory affairs and quality consulting company. Registered office: Building
          No 20, Awadh Kunj, Faridi Nagar, CIMAP, Lucknow, Uttar Pradesh 226015, India. We also maintain an office at
          16192 Coastal Highway, Lewes, Delaware 19958, USA.
        </p>
        <p>
          Privacy contact: <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="2. Personal data we collect">
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Contact, quote and "Have a Query?" forms:</strong> name, company, email address, phone number
            (including country code), country, service of interest and the message or project details you write.
          </li>
          <li>
            <strong>Careers enquiries:</strong> name, email, phone, LinkedIn or portfolio link, area of interest and any
            message you include.
          </li>
          <li>
            <strong>Emails and phone calls</strong> you send or make to us directly.
          </li>
        </ul>
        <p>
          Please do not send confidential product dossiers, patient data or other sensitive information through the
          website forms. We will arrange a secure channel and, where appropriate, a confidentiality agreement before you
          share such material.
        </p>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Technical data</strong> processed by our hosting provider when you visit (IP address, browser type,
            device, pages requested, date and time) for security and reliability.
          </li>
          <li>
            <strong>Analytics data</strong> (pages viewed, approximate location, device and referral source) collected
            through Google Analytics / Google Tag Manager for all visitors.
          </li>
          <li>
            <strong>Your preferences</strong>, such as your cookie choice and selected language, stored in your browser.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Why we use your data and our legal basis">
        <ul>
          <li>
            <strong>To respond to your enquiry and provide a quote or services</strong> – taking steps at your request
            before a contract, or performance of a contract; legitimate interests in running our business.
          </li>
          <li>
            <strong>To consider job enquiries</strong> – legitimate interests in recruiting; your consent where you
            submit data voluntarily.
          </li>
          <li>
            <strong>To keep the website secure and working</strong> – legitimate interests.
          </li>
          <li>
            <strong>To measure and improve the website (analytics)</strong> – our legitimate interests in understanding
            and improving how the site is used.
          </li>
          <li>
            <strong>To meet legal obligations</strong> – for example tax, accounting and responding to lawful requests.
          </li>
        </ul>
        <p>
          For visitors in India this processing is carried out on the basis of your consent and for the "legitimate uses"
          recognised by the Digital Personal Data Protection Act, 2023.
        </p>
        <p>We do not sell personal data and we do not use website enquiries for automated decision-making or profiling.</p>
      </LegalSection>

      <LegalSection title="4. Who we share data with">
        <p>We share personal data only with service providers who help us run the website and our business:</p>
        <ul>
          <li>
            <strong>Web3Forms</strong> – receives form submissions and delivers them to our email inbox.
          </li>
          <li>
            <strong>Supabase</strong> – database and content-management service used to run the website.
          </li>
          <li>
            <strong>Vercel</strong> – website hosting and delivery network.
          </li>
          <li>
            <strong>Google (Analytics, Tag Manager)</strong> – website analytics.
          </li>
          <li>
            Professional advisers, auditors and authorities where required by law.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. International transfers">
        <p>
          NKB Regovanta is based in India and our service providers operate globally, so your data may be processed in
          India, the United States and other countries. Where required, we rely on appropriate safeguards such as
          standard contractual clauses or equivalent mechanisms.
        </p>
      </LegalSection>

      <LegalSection title="6. How long we keep data">
        <p>
          We keep personal data only for as long as it is needed for the purposes described above, and for as long as
          the law requires (for example for tax, accounting and legal claims). When it is no longer needed, we delete or
          anonymise it.
        </p>
      </LegalSection>

      <LegalSection title="7. Cookies">
        <p>
          We use essential cookies and analytics cookies on all visitors. See our{" "}
          <Link to="/cookie-policy">Cookie Policy</Link> for details and how to control cookies in your browser.
        </p>
      </LegalSection>

      <LegalSection title="8. Your rights">
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>access the personal data we hold about you and obtain a copy;</li>
          <li>correct inaccurate or incomplete data;</li>
          <li>erase your data or restrict/object to its processing;</li>
          <li>withdraw consent at any time (this does not affect earlier lawful processing);</li>
          <li>receive your data in a portable format (EU/UK);</li>
          <li>nominate another person to exercise your rights if you are unable to (India);</li>
          <li>lodge a complaint with your data-protection authority (for India, the Data Protection Board of India).</li>
        </ul>
        <p>
          To exercise these rights, email <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a>. We may
          need to verify your identity first and will respond within the period required by applicable law.
        </p>
      </LegalSection>

      <LegalSection title="9. Security">
        <p>
          We use reasonable technical and organisational measures, including encrypted (HTTPS) connections and
          access-controlled systems, to protect personal data. No method of transmission over the internet is completely
          secure, so we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="10. Children">
        <p>
          This website is intended for business users and is not directed at children. We do not knowingly collect
          personal data from children under 18.
        </p>
      </LegalSection>

      <LegalSection title="11. External links">
        <p>
          Our website links to third-party sites, such as LinkedIn and regulator websites. We are not responsible for
          their privacy practices; please read their policies.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes to this policy">
        <p>
          We may update this policy from time to time. The "Last updated" date at the top shows when it last changed.
          Material changes will be highlighted on this page.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact us">
        <p>
          Questions about this policy? Email <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a>, call{" "}
          <a href="tel:+919180351425">+91 91803 51425</a> or use our <Link to="/contact">contact form</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
