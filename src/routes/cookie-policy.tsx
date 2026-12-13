import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | NKB Regovanta" },
      {
        name: "description",
        content:
          "Which cookies and similar technologies the NKB Regovanta website uses, why we use them, and how to control them through your browser.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/cookie-policy" }],
  }),
  component: CookiePolicy,
});

function CookiePolicy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookie Policy"
      intro="This policy explains how www.nkbregovanta.com uses cookies and similar technologies, and how you can control them."
    >
      <LegalSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a website. Similar technologies, such as
          browser local storage, work in a comparable way. They help a site work, remember your choices and measure how the
          site is used.
        </p>
      </LegalSection>

      <LegalSection title="2. How we use them">
        <p>
          This website uses essential cookies and analytics cookies (Google Analytics / Google Tag Manager) for every
          visitor. Analytics helps us understand how the site is used so we can improve it. By continuing to use the
          website you agree to this use of cookies.
        </p>
        <p>
          You can block or delete cookies in your browser settings, or install Google's Analytics opt-out browser add-on,
          but parts of the site may then not work as expected.
        </p>
      </LegalSection>

      <LegalSection title="3. What we use">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-surface text-navy">
                <th className="p-2.5">Name</th>
                <th className="p-2.5">Provider</th>
                <th className="p-2.5">Purpose</th>
                <th className="p-2.5">Type</th>
                <th className="p-2.5">Duration</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-border">
                <td className="p-2.5 font-mono">nkb_cookie_notice_seen_v1</td>
                <td className="p-2.5">NKB Regovanta (local storage)</td>
                <td className="p-2.5">Remembers that you have seen the cookie notice</td>
                <td className="p-2.5">Strictly necessary</td>
                <td className="p-2.5">Until cleared</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-2.5 font-mono">nkb_selected_lang</td>
                <td className="p-2.5">NKB Regovanta (local storage)</td>
                <td className="p-2.5">Remembers your language selection</td>
                <td className="p-2.5">Functional</td>
                <td className="p-2.5">Until cleared</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-2.5 font-mono">nkb_* (cache keys)</td>
                <td className="p-2.5">NKB Regovanta (local / session storage)</td>
                <td className="p-2.5">Caches site content so pages load faster</td>
                <td className="p-2.5">Strictly necessary</td>
                <td className="p-2.5">Until cleared / session</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-2.5 font-mono">_ga, _ga_*</td>
                <td className="p-2.5">Google Analytics</td>
                <td className="p-2.5">Distinguishes visitors and measures site usage</td>
                <td className="p-2.5">Analytics</td>
                <td className="p-2.5">Up to 2 years</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono">Google Tag Manager</td>
                <td className="p-2.5">Google</td>
                <td className="p-2.5">Loads analytics tags (only if configured)</td>
                <td className="p-2.5">Analytics</td>
                <td className="p-2.5">Session</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="4. Third-party requests that are not cookies">
        <p>
          Our hosting provider (Vercel) and database provider (Supabase) process technical request data when you visit
          the site, and Google receives analytics data as described above. Fonts and flag images are served from our own
          website. See our <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="5. Controlling cookies">
        <p>
          Cookies can be deleted or blocked in your browser. You can also opt out of Google Analytics across all sites
          with Google's browser add-on (tools.google.com/dlpage/gaoptout).
        </p>
      </LegalSection>

      <LegalSection title="6. Changes and contact">
        <p>
          We may update this policy when we add or remove cookies. Questions: <a href="mailto:contact@nkbregovanta.com">contact@nkbregovanta.com</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
