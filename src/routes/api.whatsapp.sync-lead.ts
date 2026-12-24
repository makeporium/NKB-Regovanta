import { createFileRoute } from "@tanstack/react-router";
import { combinePhoneForSync, type WhatsAppLeadPayload } from "@/lib/whatsappLeadSync";
import { serverSupabase } from "@/lib/server/whatsappCloud";

export const Route = createFileRoute("/api/whatsapp/sync-lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => null)) as WhatsAppLeadPayload | null;
        if (!body) {
          return Response.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
        }

        const phoneE164 = body.phone ? combinePhoneForSync(body.phone, body.countryCode) : "";
        const phoneDigits = phoneE164.replace(/\D/g, "").length;
        const hasValidPhone = phoneDigits >= 8 && phoneDigits <= 15;

        if (!hasValidPhone) {
          return Response.json(
            { ok: false, error: "Valid WhatsApp / phone number (8–15 digits) is required." },
            { status: 400 },
          );
        }

        if (body.source === "whatsapp_widget" && (!body.name || body.name.trim().length < 2)) {
          return Response.json(
            { ok: false, error: "Your name is required before starting WhatsApp chat." },
            { status: 400 },
          );
        }

        const supabase = serverSupabase();
        const interest = [body.service_interest, body.product_type].filter(Boolean).join(" — ") || null;
        const source = body.source || "website";
        const now = new Date().toISOString();
        let crmSynced = false;
        let lastError: string | null = null;

        // 1. Upsert into native CRM table `whatsapp_contacts` when a valid phone number exists
        if (hasValidPhone) {
          const { data: existing, error: selectErr } = await supabase
            .from("whatsapp_contacts")
            .select("id, opted_in, suppressed, suppression_reason, consent_text, consent_source, consent_at")
            .eq("phone_e164", phoneE164)
            .maybeSingle();

          if (selectErr) {
            lastError = selectErr.message;
          } else {
            const optedIn = Boolean(body.opted_in);
            const preserveOptIn = existing ? Boolean(existing.opted_in) || optedIn : optedIn;
            const keepSuppressed =
              existing?.suppressed && existing.suppression_reason !== "opt_out"
                ? true
                : optedIn
                  ? false
                  : Boolean(existing?.suppressed);

            const contactRecord = {
              phone_e164: phoneE164,
              name: body.name || null,
              email: body.email || null,
              company: body.company || null,
              country: body.country || null,
              product_interest: interest,
              target_market: body.target_market || null,
              source,
              opted_in: preserveOptIn,
              consent_text: optedIn ? body.consent_text || null : existing?.consent_text ?? null,
              consent_source: optedIn ? source : existing?.consent_source ?? null,
              consent_at: optedIn ? now : existing?.consent_at ?? null,
              suppressed: keepSuppressed,
              suppression_reason: keepSuppressed ? existing?.suppression_reason ?? null : null,
              updated_at: now,
            };

            const { error: upsertErr } = existing
              ? await supabase.from("whatsapp_contacts").update(contactRecord).eq("id", existing.id)
              : await supabase.from("whatsapp_contacts").insert({ ...contactRecord, created_at: now });

            if (upsertErr) lastError = upsertErr.message;
            else crmSynced = true;
          }
        }

        // 2. Always record query / lead in `whatsapp_lead_syncs` so widget chats & enquiries appear in Admin
        const auditText = body.opted_in
          ? body.consent_text || null
          : body.message
            ? `Query: ${body.message}`
            : null;

        const { error: logErr } = await supabase.from("whatsapp_lead_syncs").insert({
          name: body.name || null,
          email: body.email || null,
          phone_e164: hasValidPhone ? phoneE164 : "Direct WhatsApp Chat",
          company: body.company || null,
          country: body.country || null,
          product_interest: interest,
          target_market: body.target_market || null,
          source,
          page_path: body.page_path || "/",
          opted_in: hasValidPhone ? Boolean(body.opted_in) : false,
          consent_text: auditText,
          sync_status: crmSynced ? "synced" : hasValidPhone ? "failed" : "chat_query",
          last_error: lastError,
          synced_at: crmSynced ? now : null,
        });

        if (logErr) {
          return Response.json(
            { ok: false, error: logErr.message, crmError: lastError },
            { status: 500 },
          );
        }

        return Response.json({
          ok: true,
          status: crmSynced ? "synced" : hasValidPhone ? "queued" : "chat_query",
          phone_e164: hasValidPhone ? phoneE164 : null,
        });
      },
    },
  },
});
