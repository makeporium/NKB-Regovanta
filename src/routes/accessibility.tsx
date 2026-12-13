import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement | NKB Regovanta" },
      {
        name: "description",
        content:
          "NKB Regovanta's commitment to making its website usable by everyone, the standard we aim for, known limitations and how to report an accessibility problem.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/accessibility" }],
  }),
  component: Accessibility,
});

function Accessibility() {
  return (
    <LegalLayout
      eyebrow="Accessibility"
      title="Accessibility Statement"
      intro="We want everyone, including people with disabilities, to be able to use www.nkbregovanta.com."
    >
      <LegalSection title="Our commitment">
        <p>
          NKB Regovanta aims to make this website accessible and to meet the Web Content Accessibility Guidelines (WCAG)
          2.1 Level AA where reasonably practicable. We work to keep a clear structure, readable text, keyboard-friendly
          navigation and descriptive text for images.
        </p>
      </LegalSection>

      <LegalSection title="Known limitations">
        <ul>
          <li>Some older articles and case studies may contain images without full text descriptions.</li>
          <li>Some PDF documents or embedded third-party content may not be fully accessible.</li>
          <li>Colour contrast and focus indicators may not meet the target level on every page.</li>
        </ul>
        <p>We are working to fix these as we update content.</p>
      </LegalSection>

      <LegalSection title="Feedback and help">
        <p>
          If you have trouble using any part of the website, or need information in a different format, please tell us
          the page address, the problem and the assistive technology you use:
        </p>
        <ul>
          <li>
            Email: <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a>
          </li>
          <li>
            Phone: <a href="tel:+919180351425">+91 91803 51425</a>
          </li>
          <li>
            Or use our <Link to="/contact">contact form</Link>
          </li>
        </ul>
      </LegalSection>
    </LegalLayout>
  );
}
