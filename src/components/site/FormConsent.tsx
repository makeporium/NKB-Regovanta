/**
 * Privacy consent checkbox + Web3Forms honeypot, shared by every form that submits personal data.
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
      <div className="flex items-start gap-2.5 sm:col-span-2">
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
    </>
  );
}
