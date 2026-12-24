import { createFileRoute } from "@tanstack/react-router";
import {
  getMetaCloudConfig,
  isOptOutText,
  MESSAGE_STATUS_RANK,
  serverSupabase,
  verifyMetaSignature,
} from "@/lib/server/whatsappCloud";

type MetaWebhookPayload = {
  entry?: Array<{
    changes?: Array<{
      value?: {
        contacts?: Array<{ wa_id?: string; profile?: { name?: string } }>;
        messages?: Array<{
          id?: string;
          from?: string;
          type?: string;
          text?: { body?: string };
          timestamp?: string;
        }>;
        statuses?: Array<{
          id?: string;
          status?: string;
          recipient_id?: string;
          errors?: Array<{ code?: number; title?: string; message?: string }>;
        }>;
      };
    }>;
  }>;
};

function toE164(raw?: string): string {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits ? `+${digits}` : "";
}

async function recalculateCampaignRollup(
  supabase: ReturnType<typeof serverSupabase>,
  campaignId: string,
) {
  const { data: rows } = await supabase
    .from("whatsapp_messages")
    .select("status")
    .eq("campaign_id", campaignId);

  if (!rows) return;
  let sent = 0;
  let delivered = 0;
  let read = 0;
  let failed = 0;

  for (const r of rows) {
    if (r.status === "sent") sent++;
    else if (r.status === "delivered") {
      sent++;
      delivered++;
    } else if (r.status === "read") {
      sent++;
      delivered++;
      read++;
    } else if (r.status === "failed") {
      failed++;
    }
  }

  await supabase
    .from("whatsapp_campaigns")
    .update({
      sent_count: sent,
      delivered_count: delivered,
      read_count: read,
      failed_count: failed,
    })
    .eq("id", campaignId);
}

export const Route = createFileRoute("/api/whatsapp/webhook")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const mode = url.searchParams.get("hub.mode");
        const token = url.searchParams.get("hub.verify_token");
        const challenge = url.searchParams.get("hub.challenge");
        const config = getMetaCloudConfig();

        if (
          mode === "subscribe" &&
          config.verifyToken &&
          token === config.verifyToken &&
          challenge !== null
        ) {
          return new Response(challenge, {
            status: 200,
            headers: { "Content-Type": "text/plain" },
          });
        }
        return new Response("Forbidden", { status: 403 });
      },

      POST: async ({ request }) => {
        const rawBody = await request.text();
        const config = getMetaCloudConfig();
        const signature = request.headers.get("X-Hub-Signature-256");

        if (!verifyMetaSignature(rawBody, signature, config.appSecret)) {
          return new Response("Invalid signature", { status: 401 });
        }

        let payload: MetaWebhookPayload;
        try {
          payload = JSON.parse(rawBody) as MetaWebhookPayload;
        } catch {
          return new Response("Bad payload", { status: 400 });
        }

        const supabase = serverSupabase();
        const now = new Date().toISOString();
        const touchedCampaigns = new Set<string>();

        for (const entry of payload.entry ?? []) {
          for (const change of entry.changes ?? []) {
            const val = change.value;
            if (!val) continue;

            const contactNames = new Map<string, string>();
            for (const c of val.contacts ?? []) {
              const phone = toE164(c.wa_id);
              if (phone && c.profile?.name) contactNames.set(phone, c.profile.name);
            }

            // 1. Handle delivery/read/fail status updates
            for (const st of val.statuses ?? []) {
              const wamid = st.id;
              const nextStatus = st.status;
              if (!wamid || !nextStatus) continue;

              const { data: msgRow } = await supabase
                .from("whatsapp_messages")
                .select("id, status, campaign_id")
                .eq("wamid", wamid)
                .maybeSingle();

              if (!msgRow) continue;

              const currentRank = MESSAGE_STATUS_RANK[String(msgRow.status)] ?? 0;
              const nextRank = MESSAGE_STATUS_RANK[nextStatus] ?? 0;
              if (nextRank <= currentRank) continue;

              const errDetail = st.errors?.[0]
                ? `${st.errors[0].code ?? ""} ${st.errors[0].title || st.errors[0].message || ""}`.trim()
                : null;

              await supabase
                .from("whatsapp_messages")
                .update({
                  status: nextStatus,
                  error_message: nextStatus === "failed" ? errDetail || "Delivery failed" : null,
                  updated_at: now,
                })
                .eq("id", msgRow.id);

              if (msgRow.campaign_id) touchedCampaigns.add(String(msgRow.campaign_id));
            }

            // 2. Handle inbound messages + automatic opt-out keyword detection
            for (const msg of val.messages ?? []) {
              const phone = toE164(msg.from);
              if (!phone) continue;

              const bodyText =
                msg.text?.body || `[${msg.type || "message"} received]`;

              const { data: existingContact } = await supabase
                .from("whatsapp_contacts")
                .select("id, name")
                .eq("phone_e164", phone)
                .maybeSingle();

              let contactId = existingContact?.id ?? null;
              const optOut = msg.type === "text" && isOptOutText(bodyText);

              if (!contactId) {
                const { data: created } = await supabase
                  .from("whatsapp_contacts")
                  .insert({
                    phone_e164: phone,
                    name: contactNames.get(phone) || null,
                    source: "whatsapp_inbound",
                    opted_in: !optOut,
                    consent_source: "whatsapp_inbound",
                    consent_text: optOut ? null : "Inbound WhatsApp chat initiated by user",
                    consent_at: optOut ? null : now,
                    suppressed: optOut,
                    suppression_reason: optOut ? "opt_out" : null,
                    last_inbound_at: now,
                    created_at: now,
                    updated_at: now,
                  })
                  .select("id")
                  .maybeSingle();
                contactId = created?.id ?? null;
              } else {
                await supabase
                  .from("whatsapp_contacts")
                  .update({
                    ...(contactNames.get(phone) && !existingContact?.name
                      ? { name: contactNames.get(phone) }
                      : {}),
                    last_inbound_at: now,
                    ...(optOut
                      ? { opted_in: false, suppressed: true, suppression_reason: "opt_out" }
                      : {}),
                    updated_at: now,
                  })
                  .eq("id", contactId);
              }

              await supabase.from("whatsapp_messages").upsert(
                {
                  contact_id: contactId,
                  phone_e164: phone,
                  direction: "inbound",
                  message_type: msg.type || "text",
                  body_text: bodyText,
                  wamid: msg.id || `inbound.${crypto.randomUUID()}`,
                  status: "received",
                  created_at: now,
                  updated_at: now,
                },
                { onConflict: "wamid" },
              );
            }
          }
        }

        for (const campaignId of touchedCampaigns) {
          await recalculateCampaignRollup(supabase, campaignId);
        }

        return new Response("EVENT_RECEIVED", { status: 200 });
      },
    },
  },
});
