import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Loader2 } from "lucide-react";
import { FormConsent } from "@/components/site/FormConsent";
import { trackEvent } from "@/lib/analytics";
import { syncWhatsAppLeadFromFormData } from "@/lib/whatsappLeadSync";

// Same Web3Forms key the contact form already uses.
const WEB3FORMS_ACCESS_KEY = "52b40877-c175-4aca-852e-bb2a7e62a86a";

export const inputClass =
  "w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent";

export function Field({
  id,
  label,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`space-y-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-xs font-semibold text-navy">
        {label}
      </label>
      {children}
    </div>
  );
}

export function EnquiryForm({
  subject,
  submitLabel,
  formName = "enquiry",
  children,
}: {
  subject: string;
  submitLabel: string;
  formName?: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success !== false) {
        trackEvent("form_submit", { form_name: formName });
        syncWhatsAppLeadFromFormData(formData, { source: formName });
        navigate({ to: "/thank-you" });
      } else {
        setErrorMessage(
          data?.message || "There was a problem submitting your form. Please try again or contact us by phone or email.",
        );
      }
    } catch {
      setErrorMessage("We could not send your form. Please check your connection and try again, or email contact@nkbregovanta.com.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} data-form-name={formName} className="relative grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value={subject} />
      <input type="hidden" name="from_name" value="NKB Regovanta Website" />

      {errorMessage && (
        <div className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 sm:col-span-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {children}

      <FormConsent id={`consent-${subject.replace(/\W+/g, "-").toLowerCase()}`} />

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}
