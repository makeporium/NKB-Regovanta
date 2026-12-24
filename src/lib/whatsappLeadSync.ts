export interface WhatsAppLeadPayload {
  name?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  countryCode?: string | undefined;
  company?: string | undefined;
  country?: string | undefined;
  service_interest?: string | undefined;
  target_market?: string | undefined;
  product_type?: string | undefined;
  message?: string | undefined;
  source: string;
  page_path: string;
  opted_in: boolean;
  consent_text?: string | undefined;
}

export interface WhatsAppLeadSyncRow {
  id: string;
  name: string | null;
  email: string | null;
  phone_e164: string;
  company: string | null;
  country: string | null;
  product_interest: string | null;
  target_market: string | null;
  source: string;
  page_path: string | null;
  opted_in: boolean;
  consent_text: string | null;
  sync_status: "pending_vps" | "synced" | "failed" | "skipped_no_phone";
  engine_contact_id: number | null;
  last_error: string | null;
  created_at: string;
  synced_at: string | null;
}

export const WHATSAPP_OPT_IN_TEXT =
  "I agree to receive regulatory updates and enquiry follow-ups from NKB Regovanta on WhatsApp.";

export function combinePhoneForSync(rawPhone: string, countryCode?: string): string {
  const cleaned = rawPhone.trim();
  if (!cleaned) return "";
  if (cleaned.startsWith("+")) return `+${cleaned.slice(1).replace(/\D/g, "")}`;
  const digits = cleaned.replace(/\D/g, "");
  if (!digits) return "";
  if (countryCode && countryCode.trim()) {
    const prefix = countryCode.replace(/\D/g, "");
    if (prefix && !digits.startsWith(prefix)) {
      return `+${prefix}${digits.replace(/^0+/, "")}`;
    }
  }
  return digits.length === 10 ? `+91${digits}` : `+${digits}`;
}

export function extractLeadFromFormData(
  formData: FormData,
  options: { source: string; pagePath?: string },
): WhatsAppLeadPayload | null {
  const rawPhone = String(formData.get("phone") || "").trim();
  if (!rawPhone) return null;

  const countryCode = String(formData.get("countryCode") || "").trim();
  const optedIn = Boolean(formData.get("whatsapp_opt_in"));

  return {
    name: String(formData.get("name") || "").trim() || undefined,
    email: String(formData.get("email") || "").trim() || undefined,
    phone: rawPhone,
    countryCode: countryCode || undefined,
    company: String(formData.get("company") || "").trim() || undefined,
    country: String(formData.get("country") || "").trim() || undefined,
    service_interest: String(formData.get("service") || "").trim() || undefined,
    target_market: String(formData.get("target_market") || "").trim() || undefined,
    product_type: String(formData.get("product_type") || "").trim() || undefined,
    message: String(formData.get("message") || "").trim() || undefined,
    source: options.source,
    page_path: options.pagePath || (typeof window !== "undefined" ? window.location.pathname : "/"),
    opted_in: optedIn,
    consent_text: optedIn ? WHATSAPP_OPT_IN_TEXT : undefined,
  };
}

/**
 * Non-blocking post-submit sync to `/api/whatsapp/sync-lead`.
 * Uses `keepalive: true` so immediate navigation to `/thank-you` does not cancel it.
 */
export function syncWhatsAppLeadFromFormData(
  formData: FormData,
  options: { source: string; pagePath?: string },
): void {
  if (typeof window === "undefined") return;
  const payload = extractLeadFromFormData(formData, options);
  if (!payload) return;

  void fetch("/api/whatsapp/sync-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Non-blocking: never fail a user enquiry because WhatsApp engine sync is offline.
  });
}

export function syncWhatsAppLeadPayload(payload: WhatsAppLeadPayload): Promise<Response> {
  return fetch("/api/whatsapp/sync-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  });
}

const csvCell = (val: unknown) => `"${String(val ?? "").replace(/"/g, '""')}"`;

/** Formats captured leads into a CSV directly uploadable in whatsappmart's Contacts Import Wizard. */
export function buildWhatsAppContactsCsv(rows: WhatsAppLeadSyncRow[]): string {
  const header = [
    "phone",
    "name",
    "email",
    "company",
    "country",
    "product_interest",
    "source",
    "whatsapp_opted_in",
    "page_path",
    "created_at",
  ];
  const lines = rows.map((r) =>
    [
      r.phone_e164,
      r.name || "",
      r.email || "",
      r.company || "",
      r.country || "",
      r.product_interest || "",
      r.source,
      r.opted_in ? "yes" : "no",
      r.page_path || "",
      r.created_at,
    ]
      .map(csvCell)
      .join(","),
  );
  return [header.join(","), ...lines].join("\r\n");
}
