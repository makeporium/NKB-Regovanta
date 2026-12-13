import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Site-wide listeners for lead events (DEV-14): phone, email and WhatsApp link clicks, and the first
 * interaction with any enquiry form. Form submissions are reported by the forms themselves.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackEvent("phone_click", { link_url: href });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { link_url: href });
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) trackEvent("whatsapp_click", { link_url: href });
    };

    const started = new WeakSet<HTMLFormElement>();
    const onFocus = (event: FocusEvent) => {
      const form = (event.target as Element | null)?.closest?.("form");
      if (!form || started.has(form as HTMLFormElement)) return;
      if (!(form as HTMLFormElement).querySelector('input[name="access_key"]')) return; // enquiry forms only
      started.add(form as HTMLFormElement);
      trackEvent("form_start", { form_name: (form as HTMLFormElement).getAttribute("data-form-name") || "enquiry" });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
