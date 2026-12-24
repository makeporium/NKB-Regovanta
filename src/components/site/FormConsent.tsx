import { WHATSAPP_OPT_IN_TEXT } from "@/lib/whatsappLeadSync";

/**
 * Privacy consent checkbox + optional WhatsApp updates opt-in + Web3Forms honeypot,
 * shared by every form that submits personal data.
 * `botcheck` is the Web3Forms spam-protection field: it must stay hidden and unchecked.
 */
export function FormConsent({ id = "privacy-consent" }: { id?: string }) {
  return (
    <>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <div className="space-y-2 sm:col-span-2">
        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            id={id}
            name="privacy_consent"
            value="Agreed to Privacy Policy"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#0b3a96]"
          />
          <label htmlFor={id} className="text-xs leading-relaxed text-muted-foreground">
            I agree that NKB Regovanta may use the details I provide to respond to my enquiry, as described in the{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent hover:underline"
            >
              Privacy Policy
            </a>
            .
          </label>
        </div>

        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            id={`${id}-whatsapp`}
            name="whatsapp_opt_in"
            value="Agreed to WhatsApp Updates"
            className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
          />
          <label htmlFor={`${id}-whatsapp`} className="text-xs leading-relaxed text-muted-foreground">
            {WHATSAPP_OPT_IN_TEXT} <span className="text-muted-foreground/70">(Optional)</span>
          </label>
        </div>
      </div>
    </>
  );
}
