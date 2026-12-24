import { createFileRoute } from "@tanstack/react-router";
import { combinePhoneForSync } from "@/lib/whatsappLeadSync";
import {
  extractTemplateBody,
  fetchMetaTemplates,
  getMetaCloudConfig,
  sendMetaTemplateMessage,
  sendMetaTextMessage,
  serverSupabase,
} from "@/lib/server/whatsappCloud";

type ImportRowInput = {
  phone: string;
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  product_interest?: string;
  target_market?: string;
  opted_in?: boolean;
};

function interpolatePreview(bodyText: string, params: string[]): string {
  let out = bodyText;
  params.forEach((val, idx) => {
    out = out.replaceAll(`{{${idx + 1}}}`, val || `{{${idx + 1}}}`);
  });
  return out;
}

type EnginePostBody = {
  action?: string;
  contacts?: ImportRowInput[];
  contactId?: string;
  leadId?: string;
  leadStatus?: string;
  suppressed?: boolean;
  optedIn?: boolean;
  toPhone?: string;
  templateName?: string;
  languageCode?: string;
  category?: string;
  templateBody?: string;
  bodyParams?: unknown[];
  campaignName?: string;
  filterInterest?: string;
  filterMarket?: string;
  phoneE164?: string;
  text?: string;
};

export const Route = createFileRoute("/api/whatsapp/engine")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const action = url.searchParams.get("action") || "overview";
        const config = getMetaCloudConfig();

        if (action === "templates") {
          const result = await fetchMetaTemplates(config);
          return Response.json(result);
        }

        const supabase = serverSupabase();
        const [contactsRes, campaignsRes, messagesRes, leadsRes] = await Promise.all([
          supabase
            .from("whatsapp_contacts")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(200),
          supabase
            .from("whatsapp_campaigns")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(50),
          supabase
            .from("whatsapp_messages")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(200),
          supabase
            .from("whatsapp_lead_syncs")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(100),
        ]);

        return Response.json({
          contacts: contactsRes.data ?? [],
          campaigns: campaignsRes.data ?? [],
          messages: messagesRes.data ?? [],
          leads: leadsRes.data ?? [],
          tablesReady: {
            contacts: !contactsRes.error,
            campaigns: !campaignsRes.error,
            messages: !messagesRes.error,
            leads: !leadsRes.error,
          },
          metaConfig: {
            hasToken: Boolean(config.token),
            hasPhoneNumberId: Boolean(config.phoneNumberId),
            hasWabaId: Boolean(config.wabaId),
            hasVerifyToken: Boolean(config.verifyToken),
            hasAppSecret: Boolean(config.appSecret),
            graphVersion: config.graphVersion,
            mockMode: config.mockMode,
            excludeUsMarketing: config.excludeUsMarketing,
          },
        });
      },

      POST: async ({ request }) => {
        const body = (await request.json().catch(() => ({}))) as EnginePostBody;
        const action = String(body.action || "");
        const supabase = serverSupabase();
        const config = getMetaCloudConfig();
        const now = new Date().toISOString();

        if (action === "import_contacts") {
          const rows = Array.isArray(body.contacts) ? (body.contacts as ImportRowInput[]) : [];
          if (rows.length === 0) {
            return Response.json({ ok: false, error: "No contacts provided." }, { status: 400 });
          }

          let imported = 0;
          let skipped = 0;
          const upserts = [];

          for (const row of rows.slice(0, 500)) {
            const phoneE164 = combinePhoneForSync(String(row.phone || ""));
            if (!phoneE164 || phoneE164.length < 8) {
              skipped++;
              continue;
            }
            imported++;
            upserts.push({
              phone_e164: phoneE164,
              name: row.name?.trim() || null,
              email: row.email?.trim() || null,
              company: row.company?.trim() || null,
              country: row.country?.trim() || null,
              product_interest: row.product_interest?.trim() || null,
              target_market: row.target_market?.trim() || null,
              source: "csv_import",
              opted_in: Boolean(row.opted_in),
              consent_source: row.opted_in ? "admin_import" : null,
              consent_text: row.opted_in ? "Imported with verified opt-in consent by administrator" : null,
              consent_at: row.opted_in ? now : null,
              updated_at: now,
            });
          }

          if (upserts.length > 0) {
            const { error } = await supabase
              .from("whatsapp_contacts")
              .upsert(upserts, { onConflict: "phone_e164" });
            if (error) {
              return Response.json({ ok: false, error: error.message }, { status: 500 });
            }
          }

          return Response.json({ ok: true, imported, skipped });
        }

        if (action === "sync_leads_to_contacts") {
          const { data: leads, error } = await supabase
            .from("whatsapp_lead_syncs")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(200);

          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });

          let synced = 0;
          for (const lead of leads ?? []) {
            if (!lead.phone_e164 || lead.phone_e164.replace(/\D/g, "").length < 8) {
              continue;
            }
            const { data: existing } = await supabase
              .from("whatsapp_contacts")
              .select("id, opted_in")
              .eq("phone_e164", lead.phone_e164)
              .maybeSingle();

            if (!existing) {
              await supabase.from("whatsapp_contacts").insert({
                phone_e164: lead.phone_e164,
                name: lead.name,
                email: lead.email,
                company: lead.company,
                country: lead.country,
                product_interest: lead.product_interest,
                target_market: lead.target_market,
                source: lead.source || "website",
                opted_in: Boolean(lead.opted_in),
                consent_text: lead.consent_text,
                consent_source: lead.opted_in ? lead.source || "website" : null,
                consent_at: lead.opted_in ? lead.created_at : null,
                created_at: now,
                updated_at: now,
              });
              synced++;
            } else if (lead.opted_in && !existing.opted_in) {
              await supabase
                .from("whatsapp_contacts")
                .update({
                  opted_in: true,
                  consent_text: lead.consent_text,
                  consent_source: lead.source || "website",
                  consent_at: lead.created_at,
                  updated_at: now,
                })
                .eq("id", existing.id);
              synced++;
            }

            await supabase
              .from("whatsapp_lead_syncs")
              .update({ sync_status: "synced", synced_at: now })
              .eq("id", lead.id);
          }

          return Response.json({ ok: true, synced });
        }

        if (action === "toggle_suppression") {
          const id = String(body.contactId || "");
          const suppressed = Boolean(body.suppressed);
          if (!id) return Response.json({ ok: false, error: "contactId required" }, { status: 400 });

          const { error } = await supabase
            .from("whatsapp_contacts")
            .update({
              suppressed,
              suppression_reason: suppressed ? "manual_admin" : null,
              ...(suppressed ? { opted_in: false } : {}),
              updated_at: now,
            })
            .eq("id", id);

          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
          return Response.json({ ok: true });
        }

        if (action === "toggle_opt_in") {
          const id = String(body.contactId || "");
          const optedIn = Boolean(body.optedIn);
          if (!id) return Response.json({ ok: false, error: "contactId required" }, { status: 400 });

          const { error } = await supabase
            .from("whatsapp_contacts")
            .update({
              opted_in: optedIn,
              ...(optedIn
                ? {
                    suppressed: false,
                    suppression_reason: null,
                    consent_source: "admin_manual",
                    consent_text: "Confirmed opt-in updated by administrator",
                    consent_at: now,
                  }
                : {}),
              updated_at: now,
            })
            .eq("id", id);

          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
          return Response.json({ ok: true });
        }

        if (action === "update_lead_status") {
          const leadId = String(body.leadId || "");
          const leadStatus = String(body.leadStatus || "").trim();
          if (!leadId || !leadStatus) {
            return Response.json({ ok: false, error: "leadId and leadStatus required" }, { status: 400 });
          }
          const { error } = await supabase
            .from("whatsapp_lead_syncs")
            .update({ sync_status: leadStatus })
            .eq("id", leadId);
          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
          return Response.json({ ok: true });
        }

        if (action === "delete_lead") {
          const leadId = String(body.leadId || "");
          if (!leadId) return Response.json({ ok: false, error: "leadId required" }, { status: 400 });
          const { error } = await supabase.from("whatsapp_lead_syncs").delete().eq("id", leadId);
          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
          return Response.json({ ok: true });
        }

        if (action === "delete_contact") {
          const contactId = String(body.contactId || "");
          if (!contactId) return Response.json({ ok: false, error: "contactId required" }, { status: 400 });
          const { error } = await supabase.from("whatsapp_contacts").delete().eq("id", contactId);
          if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
          return Response.json({ ok: true });
        }

        if (action === "send_test") {
          const toPhone = combinePhoneForSync(String(body.toPhone || ""));
          const templateName = String(body.templateName || "").trim();
          const languageCode = String(body.languageCode || "en").trim();
          const bodyParams = Array.isArray(body.bodyParams)
            ? body.bodyParams.map((p) => String(p ?? ""))
            : [];

          if (!toPhone || !templateName) {
            return Response.json(
              { ok: false, error: "Test phone number and approved template name are required." },
              { status: 400 },
            );
          }

          const sendRes = await sendMetaTemplateMessage(config, {
            toPhoneE164: toPhone,
            templateName,
            languageCode,
            bodyParams,
          });

          if (!sendRes.ok) {
            return Response.json({ ok: false, error: sendRes.error }, { status: 502 });
          }

          await supabase.from("whatsapp_messages").insert({
            phone_e164: toPhone,
            direction: "outbound",
            message_type: "template",
            template_name: templateName,
            body_text: `[Test] ${templateName}`,
            wamid: sendRes.wamid || `test.${crypto.randomUUID()}`,
            status: "sent",
            created_at: now,
            updated_at: now,
          });

          return Response.json({ ok: true, wamid: sendRes.wamid });
        }

        if (action === "launch_campaign") {
          const campaignName = String(body.campaignName || "").trim();
          const templateName = String(body.templateName || "").trim();
          const languageCode = String(body.languageCode || "en").trim();
          const category = String(body.category || "UTILITY").toUpperCase();
          const templateBody = String(body.templateBody || "");
          const bodyParamsTemplate = Array.isArray(body.bodyParams)
            ? body.bodyParams.map((p) => String(p ?? ""))
            : [];
          const filterInterest = String(body.filterInterest || "").trim();
          const filterMarket = String(body.filterMarket || "").trim();

          if (!campaignName || !templateName) {
            return Response.json(
              { ok: false, error: "Campaign name and approved template are required." },
              { status: 400 },
            );
          }

          // Audience selection: strictly opted_in=true AND suppressed=false
          let query = supabase
            .from("whatsapp_contacts")
            .select("id, phone_e164, name, product_interest, target_market")
            .eq("opted_in", true)
            .eq("suppressed", false);

          if (filterInterest) {
            query = query.ilike("product_interest", `%${filterInterest}%`);
          }
          if (filterMarket) {
            query = query.ilike("target_market", `%${filterMarket}%`);
          }

          const { data: audienceRows, error: audErr } = await query.limit(500);
          if (audErr) {
            return Response.json({ ok: false, error: audErr.message }, { status: 500 });
          }

          // Respect Meta's +1 US MARKETING pause (unless disabled via WHATSAPP_EXCLUDE_US_MARKETING=false)
          let skippedUsMarketing = 0;
          const recipients = (audienceRows ?? []).filter((c) => {
            if (
              category === "MARKETING" &&
              config.excludeUsMarketing &&
              String(c.phone_e164 || "").startsWith("+1")
            ) {
              skippedUsMarketing++;
              return false;
            }
            return true;
          });

          if (recipients.length === 0) {
            return Response.json(
              {
                ok: false,
                error:
                  skippedUsMarketing > 0
                    ? `All ${skippedUsMarketing} matching contacts are +1 (US) numbers, which Meta excludes for MARKETING templates.`
                    : "No eligible opted-in, non-suppressed contacts match this segment.",
              },
              { status: 400 },
            );
          }

          const { data: campaign, error: campErr } = await supabase
            .from("whatsapp_campaigns")
            .insert({
              name: campaignName,
              template_name: templateName,
              template_language: languageCode,
              template_category: category,
              body_preview: templateBody || null,
              segment_filter: { filterInterest, filterMarket },
              total_recipients: recipients.length,
              status: "sending",
              created_at: now,
            })
            .select("id")
            .single();

          if (campErr || !campaign) {
            return Response.json(
              { ok: false, error: campErr?.message || "Could not create campaign record." },
              { status: 500 },
            );
          }

          let sentCount = 0;
          let failedCount = 0;
          const messageLogs: Array<Record<string, unknown>> = [];

          // Process in parallel batches of 10 to stay fast within Vercel serverless limits
          for (let i = 0; i < recipients.length; i += 10) {
            const batch = recipients.slice(i, i + 10);
            const results = await Promise.all(
              batch.map(async (recipient) => {
                const resolvedParams = bodyParamsTemplate.map((p) =>
                  p
                    .replaceAll("{{name}}", recipient.name || "Partner")
                    .replaceAll("{{service}}", recipient.product_interest || "Regulatory Compliance"),
                );

                const res = await sendMetaTemplateMessage(config, {
                  toPhoneE164: recipient.phone_e164,
                  templateName,
                  languageCode,
                  bodyParams: resolvedParams,
                });

                const renderedText = templateBody
                  ? interpolatePreview(templateBody, resolvedParams)
                  : `[Template] ${templateName}`;

                return { recipient, res, renderedText };
              }),
            );

            for (const item of results) {
              if (item.res.ok) sentCount++;
              else failedCount++;

              messageLogs.push({
                campaign_id: campaign.id,
                contact_id: item.recipient.id,
                phone_e164: item.recipient.phone_e164,
                direction: "outbound",
                message_type: "template",
                template_name: templateName,
                body_text: item.renderedText,
                wamid: item.res.wamid || `err.${crypto.randomUUID()}`,
                status: item.res.ok ? "sent" : "failed",
                error_message: item.res.ok ? null : item.res.error || "Send failed",
                created_at: now,
                updated_at: now,
              });
            }
          }

          if (messageLogs.length > 0) {
            await supabase.from("whatsapp_messages").insert(messageLogs);
          }

          await supabase
            .from("whatsapp_campaigns")
            .update({
              sent_count: sentCount,
              failed_count: failedCount,
              status: failedCount === recipients.length ? "failed" : "completed",
              completed_at: new Date().toISOString(),
            })
            .eq("id", campaign.id);

          return Response.json({
            ok: true,
            campaignId: campaign.id,
            totalRecipients: recipients.length,
            sentCount,
            failedCount,
            skippedUsMarketing,
          });
        }

        if (action === "reply_inbox") {
          const toPhone = combinePhoneForSync(String(body.phoneE164 || ""));
          const contactId = body.contactId ? String(body.contactId) : null;
          const text = String(body.text || "").trim();

          if (!toPhone || !text) {
            return Response.json({ ok: false, error: "Phone and reply message are required." }, { status: 400 });
          }

          const sendRes = await sendMetaTextMessage(config, { toPhoneE164: toPhone, text });
          if (!sendRes.ok) {
            return Response.json({ ok: false, error: sendRes.error }, { status: 502 });
          }

          await supabase.from("whatsapp_messages").insert({
            contact_id: contactId,
            phone_e164: toPhone,
            direction: "outbound",
            message_type: "text",
            body_text: text,
            wamid: sendRes.wamid || `reply.${crypto.randomUUID()}`,
            status: "sent",
            created_at: now,
            updated_at: now,
          });

          return Response.json({ ok: true, wamid: sendRes.wamid });
        }

        return Response.json({ ok: false, error: "Unsupported action" }, { status: 400 });
      },
    },
  },
});

export { extractTemplateBody };
