import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { PageHero, CTABand } from "@/components/site/Bits";

// General, non-time-sensitive answers only. Anything with fees, timelines or legal
// thresholds should be reviewed by the regulatory team before being added here.
const faqGroups: { heading: string; items: { q: string; a: string }[] }[] = [
  {
    heading: "About NKB Regovanta",
    items: [
      {
        q: "What does NKB Regovanta do?",
        a: "We provide regulatory affairs, quality management, technical documentation and market-access consulting for medical devices, IVDs, pharmaceuticals and cosmetics across India, the US, EU, UK and other markets.",
      },
      {
        q: "Which markets do you support?",
        a: "Our services cover India (CDSCO), the United States (FDA), the European Union (MDR/IVDR), the United Kingdom (MHRA), Canada, Australia, Brazil, Saudi Arabia, the UAE and New Zealand. See our Markets and Services pages for the details of each.",
      },
      {
        q: "Which industries do you work with?",
        a: "Medical devices, in vitro diagnostics (IVDs), pharmaceuticals and cosmetics, from start-ups to established manufacturers and importers.",
      },
    ],
  },
  {
    heading: "Working with us",
    items: [
      {
        q: "How do I get started?",
        a: "Send us a short description of your product and the markets you are targeting through the contact page. A regulatory specialist will review it and suggest a practical next step.",
      },
      {
        q: "How quickly will you respond?",
        a: "We aim to respond to enquiries within 24 business hours. For urgent matters, please call us using the numbers on the contact page.",
      },
      {
        q: "Do you sign a confidentiality agreement?",
        a: "Yes. We can sign an NDA before you share technical documents or product specifications. Please avoid sending confidential material through the website forms.",
      },
      {
        q: "Can you help if my product is already on the market in another country?",
        a: "Often yes. Existing approvals, technical files and quality-system records can usually be reused or adapted, and we will tell you what can be leveraged and what must be generated for the new market.",
      },
    ],
  },
  {
    heading: "Regulatory approvals",
    items: [
      {
        q: "Can you guarantee approval?",
        a: "No consultant can. Approvals are decided by the regulator or the notified/conformity-assessment body. We focus on a complete, well-prepared submission and on responding effectively to authority queries.",
      },
      {
        q: "How long does registration or licensing take?",
        a: "It depends on the market, the product's risk class, the completeness of your documentation and the authority's workload. We give a realistic estimate for your specific case after reviewing your product.",
      },
      {
        q: "How much do your services cost?",
        a: "Costs depend on scope: product classification, number of markets and the state of your existing documentation. Request a quote and we will provide a clear, scoped proposal.",
      },
      {
        q: "Do I need a local representative or authorised agent?",
        a: "Many markets require a local legal entity, such as an Indian Authorised Agent, an EU Authorised Representative or a UK Responsible Person, for foreign manufacturers. We can advise which applies to you.",
      },
    ],
  },
  {
    heading: "This website",
    items: [
      {
        q: "Is the information on this website legal advice?",
        a: "No. It is general information and regulations change. Please read our Disclaimer, and contact us for advice on your specific product.",
      },
      {
        q: "How do you handle my personal data?",
        a: "Please see our Privacy Policy and Cookie Policy. You can change your cookie choices at any time from the footer.",
      },
    ],
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | NKB Regovanta" },
      {
        name: "description",
        content:
          "Answers to common questions about working with NKB Regovanta: markets and industries we support, how to get started, confidentiality, timelines, costs and approvals.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.nkbregovanta.com/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Help Centre"
        title="Frequently Asked Questions"
        description="Quick answers about our services, how we work and what to expect. Can't find what you need? Talk to a specialist."
      />
      <section className="bg-background py-6 lg:py-8">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl space-y-10">
          {faqGroups.map((group) => (
            <div key={group.heading}>
              <h2 className="text-xl font-bold text-navy">{group.heading}</h2>
              <div className="mt-4 divide-y divide-border rounded-lg border border-border bg-white">
                {group.items.map((item) => (
                  <details key={item.q} className="group p-4 sm:p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy">
                      {item.q}
                      <ChevronDown className="h-4 w-4 shrink-0 text-accent transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <p className="text-sm text-muted-foreground">
            See also our <Link to="/privacy-policy" className="font-semibold text-accent hover:underline">Privacy Policy</Link>,{" "}
            <Link to="/cookie-policy" className="font-semibold text-accent hover:underline">Cookie Policy</Link> and{" "}
            <Link to="/disclaimer" className="font-semibold text-accent hover:underline">Disclaimer</Link>.
          </p>
        </div></div>
      </section>
      <CTABand
        title="Still have a question?"
        description="Tell us about your product and target markets and a regulatory specialist will get back to you."
        action="Contact Us"
      />
    </>
  );
}
