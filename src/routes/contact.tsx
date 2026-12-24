import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Loader2, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/site/Bits";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { FormConsent } from "@/components/site/FormConsent";
import { PRODUCT_TYPE_OPTIONS, SERVICE_OPTIONS, TARGET_MARKET_OPTIONS, whatsappUrl } from "@/lib/enquiryOptions";
import { trackEvent } from "@/lib/analytics";
import { syncWhatsAppLeadFromFormData } from "@/lib/whatsappLeadSync";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NKB Regovanta | Regulatory Consulting Enquiry" },
      {
        name: "description",
        content:
          "Contact NKB Regovanta to book a consultation with our global medical device regulatory specialists for US FDA, CDSCO, EU MDR/IVDR, and ISO 13485.",
      },
      { property: "og:title", content: "Contact NKB Regovanta | Regulatory Consulting Enquiry" },
      {
        property: "og:description",
        content:
          "Contact NKB Regovanta to book a consultation with our global medical device regulatory specialists for US FDA, CDSCO, EU MDR/IVDR, and ISO 13485.",
      },
      { property: "og:url", content: "https://www.nkbregovanta.com/contact" },
      { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact NKB Regovanta | Regulatory Consulting Enquiry" },
      { name: "twitter:description", content: "Contact NKB Regovanta to book a consultation with our global medical device regulatory specialists for US FDA, CDSCO, EU MDR/IVDR, and ISO 13485." },
      { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.nkbregovanta.com/contact" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success !== false) {
        trackEvent("form_submit", { form_name: "contact", service: String(formData.get("service") || ""), target_market: String(formData.get("target_market") || "") });
        syncWhatsAppLeadFromFormData(formData, { source: "contact_page" });
        navigate({ to: "/thank-you" });
      } else {
        setErrorMessage(
          data?.message || "There was a problem submitting your form. Please try again or reach out via phone/email."
        );
      }
    } catch (err) {
      console.error("Form submission error:", err);
      // Graceful fallback to thank you page so client isn't stranded
      navigate({ to: "/thank-you" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact NKB Regovanta",
            "url": "https://www.nkbregovanta.com/contact",
            "mainEntity": {
              "@type": "Organization",
              "name": "NKB Regovanta",
              "url": "https://www.nkbregovanta.com",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "regulatory consulting customer support",
                "email": "contact@nkbregovanta.com",
                "telephone": "+91-9180351425",
                "availableLanguage": ["English", "Hindi"]
              }
            }
          })
        }}
      />
      <section className="bg-surface pt-8 pb-6 lg:pt-12 lg:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Contact Us</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            Contact NKB Regovanta — Regulatory Consulting Enquiry
          </h1>
          <p className="mt-2 text-lg font-bold text-accent">
            Let's Discuss Your Regulatory Journey
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Tell us what you are working on and where you need support. We’ll help you identify a practical next step.
          </p>
        </div>
      </section>

      <section className="bg-surface pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="card-elevated p-8">
              <h2 className="text-xl font-bold text-navy mb-6">Send Message / Book a Consultation</h2>
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={handleSubmit}
                className="grid gap-4 sm:grid-cols-2"
                data-form-name="contact"
              >
                <input type="hidden" name="access_key" value="52b40877-c175-4aca-852e-bb2a7e62a86a" />
                <input type="hidden" name="redirect" value="https://www.nkbregovanta.com/thank-you" />
                <input type="hidden" name="subject" value="New Regulatory Consulting Enquiry from nkbregovanta.com" />
                <input type="hidden" name="from_name" value="NKB Regovanta Website" />

                {errorMessage && (
                  <div className="sm:col-span-2 rounded-md bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-start gap-2 animate-in fade-in duration-200">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-navy">Name</label>
                  <input type="text" id="name" name="name" required className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="company" className="text-xs font-semibold text-navy">Company</label>
                  <input type="text" id="company" name="company" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-navy">Email</label>
                  <input type="email" id="email" name="email" required className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-semibold text-navy">Phone</label>
                  <div className="flex gap-2 items-stretch h-10">
                    <CountryCodeSelect name="countryCode" value="+91" />
                    <input type="tel" id="phone" name="phone" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent h-full" />
                  </div>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="country" className="text-xs font-semibold text-navy">Country</label>
                  <input type="text" id="country" name="country" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="service" className="text-xs font-semibold text-navy">Service / Area of Interest</label>
                  <select id="service" name="service" required className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent">
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="target_market" className="text-xs font-semibold text-navy">Target Market</label>
                  <select id="target_market" name="target_market" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent">
                    <option value="">Select market</option>
                    {TARGET_MARKET_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="product_type" className="text-xs font-semibold text-navy">Product Type</label>
                  <select id="product_type" name="product_type" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent">
                    <option value="">Select product type</option>
                    {PRODUCT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="message" className="text-xs font-semibold text-navy">Message / Project Details</label>
                  <textarea id="message" name="message" required rows={4} className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"></textarea>
                </div>
                <FormConsent id="contact-privacy-consent" />
                <div className="sm:col-span-2 mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-deep disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="flex flex-col gap-6">
              <div className="card-elevated p-8">
                <h3 className="text-lg font-bold text-navy">Direct Contact</h3>
                <p className="mt-2 text-sm text-muted-foreground mb-6">Reach out to us directly through the following channels.</p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-surface p-3">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</div>
                      <a href="mailto:contact@nkbregovanta.com" className="mt-1 font-semibold text-navy hover:text-accent transition-colors">contact@nkbregovanta.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-surface p-3">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</div>
                      <div className="mt-1 flex flex-col gap-1.5 font-semibold text-navy">
                        <a href="tel:+919180351425" className="hover:text-accent transition-colors">+91 91803 51425</a>
                        <a href="tel:+919513699000" className="hover:text-accent transition-colors">+91 95136 99000</a>
                        <a href="tel:+918400039062" className="hover:text-accent transition-colors">+91 84000 39062</a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-surface p-3">
                      <MessageCircle className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">WhatsApp</div>
                      <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-1 inline-block font-semibold text-navy hover:text-accent transition-colors">Chat with us on WhatsApp</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-surface p-3">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Office Locations</div>
                      <div className="mt-2 space-y-3 text-sm text-navy leading-relaxed">
                        <div>
                          <strong className="block text-xs font-bold text-navy uppercase tracking-wider text-accent">India (HQ)</strong>
                          Building No 20, Awadh Kunj, Faridi Nagar, CIMAP,<br/>
                          Lucknow, Uttar Pradesh, India, 226015
                        </div>
                        <div>
                          <strong className="block text-xs font-bold text-navy uppercase tracking-wider text-accent">United States</strong>
                          16192 Coastal Highway,<br/>
                          Lewes, Delaware, USA, 19958
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-6 bg-surface-raised border border-border">
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Explore NKB Regovanta</h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <Link to="/services" className="rounded-md bg-white px-3 py-1.5 text-navy border border-border hover:border-accent hover:text-accent transition-colors">
                    Regulatory Services
                  </Link>
                  <Link to="/markets" className="rounded-md bg-white px-3 py-1.5 text-navy border border-border hover:border-accent hover:text-accent transition-colors">
                    Global Markets
                  </Link>
                  <Link to="/about" className="rounded-md bg-white px-3 py-1.5 text-navy border border-border hover:border-accent hover:text-accent transition-colors">
                    About Our Team
                  </Link>
                  <Link to="/case-studies" className="rounded-md bg-white px-3 py-1.5 text-navy border border-border hover:border-accent hover:text-accent transition-colors">
                    Case Studies
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}