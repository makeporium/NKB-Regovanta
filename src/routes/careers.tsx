import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Bits";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { EnquiryForm, Field, inputClass } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at NKB Regovanta | Join Our Regulatory Team" },
      {
        name: "description",
        content:
          "Interested in a career in regulatory affairs, quality systems or medical device compliance? Share your profile with NKB Regovanta and we will contact you when a suitable role opens.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/careers" }],
  }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Careers"
        title="Build a Career in Global Regulatory Affairs"
        description="We work with manufacturers and importers on regulatory, quality and market-access projects across many markets. If that interests you, we would like to hear from you."
      >
        <div className="rounded-lg border border-border bg-white p-6">
          <h2 className="text-lg font-bold text-navy">Open positions</h2>
          {/* TEAM: replace this paragraph with a list of real roles once they are available. */}
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            We do not have specific openings listed at the moment. You are welcome to share your profile below and we
            will contact you if a suitable role opens.
          </p>
        </div>
      </PageHero>

      <section className="bg-surface pb-12 pt-6 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="card-elevated max-w-3xl p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-navy">Share your profile</h2>
            <EnquiryForm subject="New Careers Enquiry from nkbregovanta.com" submitLabel="Submit Profile">
              <Field id="c-name" label="Name *">
                <input id="c-name" name="name" type="text" required className={inputClass} />
              </Field>
              <Field id="c-email" label="Email *">
                <input id="c-email" name="email" type="email" required className={inputClass} />
              </Field>
              <Field id="c-phone" label="Phone">
                <div className="flex h-10 items-stretch gap-2">
                  <CountryCodeSelect name="countryCode" value="+91" />
                  <input id="c-phone" name="phone" type="tel" className={`${inputClass} h-full`} />
                </div>
              </Field>
              <Field id="c-area" label="Area of interest *">
                <select id="c-area" name="area_of_interest" required className={inputClass}>
                  <option value="">Select area</option>
                  <option>Regulatory affairs</option>
                  <option>Quality systems (ISO 13485 / MDSAP)</option>
                  <option>Technical documentation</option>
                  <option>Clinical / performance evaluation</option>
                  <option>Business development</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field id="c-link" label="LinkedIn or portfolio link" wide>
                <input id="c-link" name="profile_link" type="url" placeholder="https://" className={inputClass} />
              </Field>
              <Field id="c-message" label="About you *" wide>
                <textarea
                  id="c-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Your experience, markets you have worked on and the role you are looking for"
                  className={inputClass}
                />
              </Field>
              <p className="text-xs text-muted-foreground sm:col-span-2">
                To share a CV, email it to contact@nkbregovanta.com after submitting this form.
              </p>
            </EnquiryForm>
          </div>
        </div>
      </section>
    </>
  );
}
