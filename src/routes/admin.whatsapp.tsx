import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  MessageCircle,
  RefreshCw,
  Save,
  Download,
  CheckCircle2,
  AlertCircle,
  Send,
  Users,
  BarChart3,
  Inbox,
  FileCode2,
  Settings2,
  Copy,
  ShieldBan,
  UserPlus,
  Upload,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { settingsService } from "@/lib/services/settingsService";
import { buildWhatsAppContactsCsv, type WhatsAppLeadSyncRow } from "@/lib/whatsappLeadSync";

export const Route = createFileRoute("/admin/whatsapp")({
  component: AdminWhatsAppPage,
});

type ContactRow = {
  id: string;
  phone_e164: string;
  name: string | null;
  email: string | null;
  company: string | null;
  country: string | null;
  product_interest: string | null;
  target_market: string | null;
  source: string;
  opted_in: boolean;
  consent_text: string | null;
  suppressed: boolean;
  suppression_reason: string | null;
  last_inbound_at: string | null;
  created_at: string;
};

type CampaignRow = {
  id: string;
  name: string;
  template_name: string;
  template_language: string;
  template_category: string;
  total_recipients: number;
  sent_count: number;
  delivered_count: number;
  read_count: number;
  failed_count: number;
  status: string;
  created_at: string;
};

type MessageRow = {
  id: string;
  campaign_id: string | null;
  contact_id: string | null;
  phone_e164: string;
  direction: "outbound" | "inbound";
  message_type: string;
  template_name: string | null;
  body_text: string | null;
  wamid: string | null;
  status: string;
  error_message: string | null;
  created_at: string;
};

type MetaTemplate = {
  id: string;
  name: string;
  language: string;
  status: string;
  category: string;
  components: Array<{ type: string; text?: string }>;
};

type OverviewResponse = {
  contacts: ContactRow[];
  campaigns: CampaignRow[];
  messages: MessageRow[];
  leads: WhatsAppLeadSyncRow[];
  tablesReady: {
    contacts: boolean;
    campaigns: boolean;
    messages: boolean;
    leads: boolean;
  };
  metaConfig: {
    hasToken: boolean;
    hasPhoneNumberId: boolean;
    hasWabaId: boolean;
    hasVerifyToken: boolean;
    hasAppSecret: boolean;
    graphVersion: string;
    mockMode: boolean;
    excludeUsMarketing: boolean;
  };
};

const SETUP_SQL = `-- Run once in Supabase SQL Editor for NKB Regovanta WhatsApp Marketing
create table if not exists public.whatsapp_lead_syncs (
  id uuid primary key default gen_random_uuid(),
  name text, email text, phone_e164 text not null, company text, country text,
  product_interest text, target_market text, source text not null default 'website',
  page_path text, opted_in boolean not null default false, consent_text text,
  sync_status text not null default 'saved', engine_contact_id bigint, last_error text,
  created_at timestamptz not null default now(), synced_at timestamptz
);

create table if not exists public.whatsapp_contacts (
  id uuid primary key default gen_random_uuid(),
  phone_e164 text not null unique,
  name text, email text, company text, country text,
  product_interest text, target_market text, source text not null default 'manual',
  opted_in boolean not null default false, consent_text text, consent_source text, consent_at timestamptz,
  suppressed boolean not null default false, suppression_reason text, last_inbound_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.whatsapp_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null, template_name text not null,
  template_language text not null default 'en', template_category text not null default 'UTILITY',
  body_preview text, segment_filter jsonb not null default '{}'::jsonb,
  total_recipients integer not null default 0, sent_count integer not null default 0,
  delivered_count integer not null default 0, read_count integer not null default 0,
  failed_count integer not null default 0, status text not null default 'completed',
  created_at timestamptz not null default now(), completed_at timestamptz
);

create table if not exists public.whatsapp_messages (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.whatsapp_campaigns(id) on delete set null,
  contact_id uuid references public.whatsapp_contacts(id) on delete set null,
  phone_e164 text not null, direction text not null default 'outbound',
  message_type text not null default 'template', template_name text, body_text text,
  wamid text unique, status text not null default 'queued', error_message text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

alter table public.whatsapp_lead_syncs enable row level security;
alter table public.whatsapp_contacts enable row level security;
alter table public.whatsapp_campaigns enable row level security;
alter table public.whatsapp_messages enable row level security;

drop policy if exists "App full access to whatsapp_lead_syncs" on public.whatsapp_lead_syncs;
create policy "App full access to whatsapp_lead_syncs" on public.whatsapp_lead_syncs for all using (true) with check (true);
drop policy if exists "App full access to whatsapp_contacts" on public.whatsapp_contacts;
create policy "App full access to whatsapp_contacts" on public.whatsapp_contacts for all using (true) with check (true);
drop policy if exists "App full access to whatsapp_campaigns" on public.whatsapp_campaigns;
create policy "App full access to whatsapp_campaigns" on public.whatsapp_campaigns for all using (true) with check (true);
drop policy if exists "App full access to whatsapp_messages" on public.whatsapp_messages;
create policy "App full access to whatsapp_messages" on public.whatsapp_messages for all using (true) with check (true);`;

function templateBodyText(t?: MetaTemplate): string {
  return t?.components?.find((c) => c.type === "BODY")?.text || "";
}

function templateVarCount(bodyText: string): number {
  const matches = bodyText.match(/\{\{\d+\}\}/g) || [];
  const nums = matches.map((m) => Number(m.replace(/\D/g, ""))).filter((n) => n > 0);
  return nums.length > 0 ? Math.max(...nums) : 0;
}

function AdminWhatsAppPage() {
  const [activeTab, setActiveTab] = useState<"campaigns" | "contacts" | "inbox" | "setup">("campaigns");
  const [loading, setLoading] = useState(true);

  const [contacts, setContacts] = useState<ContactRow[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [leads, setLeads] = useState<WhatsAppLeadSyncRow[]>([]);
  const [tablesReady, setTablesReady] = useState({
    contacts: true,
    campaigns: true,
    messages: true,
    leads: true,
  });
  const [metaConfig, setMetaConfig] = useState<OverviewResponse["metaConfig"]>({
    hasToken: false,
    hasPhoneNumberId: false,
    hasWabaId: false,
    hasVerifyToken: false,
    hasAppSecret: false,
    graphVersion: "v22.0",
    mockMode: false,
    excludeUsMarketing: true,
  });

  // Templates & Campaign composer
  const [templates, setTemplates] = useState<MetaTemplate[]>([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [selectedTemplateKey, setSelectedTemplateKey] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [filterInterest, setFilterInterest] = useState("");
  const [filterMarket, setFilterMarket] = useState("");
  const [varValues, setVarValues] = useState<string[]>([]);
  const [testPhone, setTestPhone] = useState("");
  const [sendingTest, setSendingTest] = useState(false);
  const [launchingCampaign, setLaunchingCampaign] = useState(false);

  // Contacts & CSV
  const [contactSearch, setContactSearch] = useState("");
  const [contactFilter, setContactFilter] = useState<"all" | "opted_in" | "suppressed">("all");
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({
    phone: "",
    name: "",
    email: "",
    company: "",
    product_interest: "",
    opted_in: true,
  });
  const [csvText, setCsvText] = useState("");
  const [showCsvImport, setShowCsvImport] = useState(false);
  const [importingContacts, setImportingContacts] = useState(false);

  // Inbox
  const [selectedInboxPhone, setSelectedInboxPhone] = useState<string>("");
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  // Widget & Settings
  const [widgetEnabled, setWidgetEnabled] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState("+919180351425");
  const [greeting, setGreeting] = useState(
    "Hello! Need help with CDSCO, US FDA, EU MDR/IVDR, or ISO 13485?",
  );
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [showSql, setShowSql] = useState(false);

  const loadOverview = useCallback(async () => {
    try {
      const res = await fetch("/api/whatsapp/engine?action=overview");
      const data = (await res.json()) as OverviewResponse;
      setContacts(data.contacts || []);
      setCampaigns(data.campaigns || []);
      setMessages(data.messages || []);
      setLeads(data.leads || []);
      if (data.tablesReady) setTablesReady(data.tablesReady);
      if (data.metaConfig) setMetaConfig(data.metaConfig);
    } catch {
      toast.error("Could not load WhatsApp workspace data.");
    }
  }, []);

  const loadTemplates = useCallback(async (silent = false) => {
    setLoadingTemplates(true);
    try {
      const res = await fetch("/api/whatsapp/engine?action=templates");
      const data = (await res.json()) as {
        ok: boolean;
        templates: MetaTemplate[];
        error?: string;
      };
      if (data.ok) {
        const list = data.templates || [];
        setTemplates(list);
        const firstApproved = list.find((t) => t.status === "APPROVED") || list[0];
        if (firstApproved && !selectedTemplateKey) {
          setSelectedTemplateKey(`${firstApproved.name}::${firstApproved.language}`);
        }
        if (!silent) toast.success(`Synced ${list.length} Meta template(s).`);
      } else if (!silent) {
        toast.error(data.error || "Could not load Meta templates.");
      }
    } catch {
      if (!silent) toast.error("Failed to fetch templates.");
    } finally {
      setLoadingTemplates(false);
    }
  }, [selectedTemplateKey]);

  useEffect(() => {
    async function init() {
      const [settings] = await Promise.all([
        settingsService.getAll(),
        loadOverview(),
        loadTemplates(true),
      ]);
      setWidgetEnabled(settings.whatsapp_widget_enabled !== "false");
      setWhatsappNumber(settings.whatsapp_number || "+919180351425");
      setGreeting(
        settings.whatsapp_greeting ||
          "Hello! Need help with CDSCO, US FDA, EU MDR/IVDR, or ISO 13485?",
      );
      setAutoSyncEnabled(settings.whatsapp_auto_sync_enabled !== "false");
      setLoading(false);
    }
    void init();
  }, [loadOverview, loadTemplates]);

  const approvedTemplates = useMemo(
    () => templates.filter((t) => t.status === "APPROVED"),
    [templates],
  );

  const selectedTemplate = useMemo(
    () =>
      templates.find((t) => `${t.name}::${t.language}` === selectedTemplateKey) ||
      approvedTemplates[0],
    [templates, approvedTemplates, selectedTemplateKey],
  );

  const selectedBodyText = templateBodyText(selectedTemplate);
  const varCount = templateVarCount(selectedBodyText);

  useEffect(() => {
    setVarValues((prev) => {
      const next = Array.from({ length: varCount }, (_, idx) => prev[idx] ?? (idx === 0 ? "{{name}}" : ""));
      return next;
    });
  }, [varCount, selectedTemplateKey]);

  const eligibleRecipients = useMemo(() => {
    return contacts.filter((c) => {
      if (!c.opted_in || c.suppressed) return false;
      if (
        selectedTemplate?.category === "MARKETING" &&
        metaConfig.excludeUsMarketing &&
        c.phone_e164.startsWith("+1")
      ) {
        return false;
      }
      if (
        filterInterest.trim() &&
        !(c.product_interest || "").toLowerCase().includes(filterInterest.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filterMarket.trim() &&
        !(c.target_market || "").toLowerCase().includes(filterMarket.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [contacts, filterInterest, filterMarket, selectedTemplate?.category, metaConfig.excludeUsMarketing]);

  const filteredContacts = useMemo(() => {
    const q = contactSearch.trim().toLowerCase();
    return contacts.filter((c) => {
      if (contactFilter === "opted_in" && (!c.opted_in || c.suppressed)) return false;
      if (contactFilter === "suppressed" && !c.suppressed) return false;
      if (!q) return true;
      return (
        c.phone_e164.toLowerCase().includes(q) ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.company || "").toLowerCase().includes(q) ||
        (c.product_interest || "").toLowerCase().includes(q)
      );
    });
  }, [contacts, contactSearch, contactFilter]);

  const inboxThreads = useMemo(() => {
    const map = new Map<
      string,
      {
        phone: string;
        name: string;
        contactId: string | null;
        lastInboundAt: string | null;
        lastMessage: MessageRow;
      }
    >();
    const byPhoneContact = new Map(contacts.map((c) => [c.phone_e164, c]));

    for (const msg of messages) {
      if (map.has(msg.phone_e164)) continue;
      const contact = byPhoneContact.get(msg.phone_e164);
      map.set(msg.phone_e164, {
        phone: msg.phone_e164,
        name: contact?.name || msg.phone_e164,
        contactId: contact?.id ?? msg.contact_id ?? null,
        lastInboundAt: contact?.last_inbound_at ?? null,
        lastMessage: msg,
      });
    }
    return Array.from(map.values());
  }, [messages, contacts]);

  const activeThreadPhone = selectedInboxPhone || inboxThreads[0]?.phone || "";
  const activeThreadMessages = useMemo(() => {
    return messages
      .filter((m) => m.phone_e164 === activeThreadPhone)
      .slice()
      .reverse();
  }, [messages, activeThreadPhone]);

  const activeThreadContact = contacts.find((c) => c.phone_e164 === activeThreadPhone);
  const window24hOpen = Boolean(
    activeThreadContact?.last_inbound_at &&
      Date.now() - new Date(activeThreadContact.last_inbound_at).getTime() < 24 * 60 * 60 * 1000,
  );

  const handleSendTest = async () => {
    if (!selectedTemplate || !testPhone.trim()) {
      toast.error("Select an approved template and enter a test phone number.");
      return;
    }
    setSendingTest(true);
    try {
      const res = await fetch("/api/whatsapp/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send_test",
          toPhone: testPhone.trim(),
          templateName: selectedTemplate.name,
          languageCode: selectedTemplate.language,
          bodyParams: varValues,
        }),
      });
      const data = (await res.json()) as { ok: boolean; wamid?: string; error?: string };
      if (data.ok) {
        toast.success(`Test message sent (${data.wamid || "queued"}).`);
        await loadOverview();
      } else {
        toast.error(data.error || "Failed to send test message.");
      }
    } finally {
      setSendingTest(false);
    }
  };

  const handleLaunchCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTemplate || !campaignName.trim()) {
      toast.error("Enter a campaign name and choose an approved template.");
      return;
    }
    setLaunchingCampaign(true);
    try {
      const res = await fetch("/api/whatsapp/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "launch_campaign",
          campaignName: campaignName.trim(),
          templateName: selectedTemplate.name,
          languageCode: selectedTemplate.language,
          category: selectedTemplate.category,
          templateBody: selectedBodyText,
          bodyParams: varValues,
          filterInterest,
          filterMarket,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        sentCount?: number;
        failedCount?: number;
        totalRecipients?: number;
        error?: string;
      };
      if (data.ok) {
        toast.success(
          `Campaign finished: ${data.sentCount ?? 0} sent, ${data.failedCount ?? 0} failed out of ${data.totalRecipients ?? 0}.`,
        );
        setCampaignName("");
        await loadOverview();
      } else {
        toast.error(data.error || "Campaign launch failed.");
      }
    } finally {
      setLaunchingCampaign(false);
    }
  };

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setImportingContacts(true);
    try {
      const res = await fetch("/api/whatsapp/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "import_contacts",
          contacts: [newContact],
        }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        toast.success("Contact saved.");
        setNewContact({ phone: "", name: "", email: "", company: "", product_interest: "", opted_in: true });
        setShowAddContact(false);
        await loadOverview();
      } else {
        toast.error(data.error || "Could not save contact.");
      }
    } finally {
      setImportingContacts(false);
    }
  };

  const handleCsvImport = async () => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      toast.error("Paste at least one contact row (phone,name,email,company,service).");
      return;
    }

    const parsed = lines
      .filter((line, idx) => !(idx === 0 && line.toLowerCase().startsWith("phone")))
      .map((line) => {
        const cols = line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
        return {
          phone: cols[0] || "",
          name: cols[1] || "",
          email: cols[2] || "",
          company: cols[3] || "",
          product_interest: cols[4] || "",
          opted_in: (cols[5] || "yes").toLowerCase() !== "no",
        };
      });

    setImportingContacts(true);
    try {
      const res = await fetch("/api/whatsapp/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "import_contacts", contacts: parsed }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        imported?: number;
        skipped?: number;
        error?: string;
      };
      if (data.ok) {
        toast.success(`Imported ${data.imported ?? 0} contact(s), skipped ${data.skipped ?? 0}.`);
        setCsvText("");
        setShowCsvImport(false);
        await loadOverview();
      } else {
        toast.error(data.error || "CSV import failed.");
      }
    } finally {
      setImportingContacts(false);
    }
  };

  const handleSyncLeads = async () => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sync_leads_to_contacts" }),
    });
    const data = (await res.json()) as { ok: boolean; synced?: number; error?: string };
    if (data.ok) {
      toast.success(`Synced ${data.synced ?? 0} website lead(s) into CRM contacts.`);
      await loadOverview();
    } else {
      toast.error(data.error || "Could not sync leads.");
    }
  };

  const handleToggleSuppression = async (contact: ContactRow) => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_suppression",
        contactId: contact.id,
        suppressed: !contact.suppressed,
      }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      toast.success(contact.suppressed ? "Contact restored." : "Contact suppressed (excluded from campaigns).");
      await loadOverview();
    } else {
      toast.error(data.error || "Update failed.");
    }
  };

  const handleToggleOptIn = async (contact: ContactRow) => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_opt_in",
        contactId: contact.id,
        optedIn: !contact.opted_in,
      }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      toast.success(!contact.opted_in ? "Marked as Opted In." : "Marked as Opted Out.");
      await loadOverview();
    } else {
      toast.error(data.error || "Update failed.");
    }
  };

  const handleUpdateLeadStatus = async (leadId: string, leadStatus: string) => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_lead_status", leadId, leadStatus }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      toast.success(`Query marked as ${leadStatus}.`);
      await loadOverview();
    } else {
      toast.error(data.error || "Could not update status.");
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_lead", leadId }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      toast.success("Query deleted.");
      await loadOverview();
    } else {
      toast.error(data.error || "Delete failed.");
    }
  };

  const handleDeleteContact = async (contactId: string) => {
    const res = await fetch("/api/whatsapp/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_contact", contactId }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      toast.success("Contact removed.");
      await loadOverview();
    } else {
      toast.error(data.error || "Delete failed.");
    }
  };

  const directWhatsAppReplyUrl = (phone: string, name?: string | null, topic?: string | null) => {
    const digits = phone.replace(/\D/g, "");
    const greetingLine = `Hello${name ? ` ${name}` : ""}, thank you for contacting NKB Regovanta${topic ? ` regarding ${topic}` : ""}. How can our regulatory team assist you?`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(greetingLine)}`;
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThreadPhone || !replyText.trim()) return;
    setSendingReply(true);
    try {
      const res = await fetch("/api/whatsapp/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reply_inbox",
          phoneE164: activeThreadPhone,
          contactId: activeThreadContact?.id ?? null,
          text: replyText.trim(),
        }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        setReplyText("");
        toast.success("Reply sent.");
        await loadOverview();
      } else {
        toast.error(data.error || "Failed to send reply.");
      }
    } finally {
      setSendingReply(false);
    }
  };

  const handleSaveWidgetSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    const res = await settingsService.updateMany({
      whatsapp_widget_enabled: widgetEnabled ? "true" : "false",
      whatsapp_number: whatsappNumber.trim() || "+919180351425",
      whatsapp_greeting: greeting.trim(),
      whatsapp_auto_sync_enabled: autoSyncEnabled ? "true" : "false",
    });
    setSavingSettings(false);
    if (res.success) toast.success("WhatsApp widget settings saved.");
    else toast.error(res.error || "Failed to save settings.");
  };

  const handleExportCsv = () => {
    const csv = buildWhatsAppContactsCsv(
      contacts.map((c) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        phone_e164: c.phone_e164,
        company: c.company,
        country: c.country,
        product_interest: c.product_interest,
        target_market: c.target_market,
        source: c.source,
        page_path: null,
        opted_in: c.opted_in,
        consent_text: c.consent_text,
        sync_status: "synced",
        engine_contact_id: null,
        last_error: null,
        created_at: c.created_at,
        synced_at: null,
      })),
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nkb-whatsapp-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-400">
        <span>Loading WhatsApp Marketing Suite...</span>
      </div>
    );
  }

  const allTablesReady =
    tablesReady.contacts && tablesReady.campaigns && tablesReady.messages && tablesReady.leads;
  const metaReady =
    metaConfig.mockMode || (metaConfig.hasToken && metaConfig.hasPhoneNumberId && metaConfig.hasWabaId);

  const optedInTotal = contacts.filter((c) => c.opted_in && !c.suppressed).length;
  const suppressedTotal = contacts.filter((c) => c.suppressed).length;

  return (
    <div className="max-w-6xl space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2.5">
            <MessageCircle className="h-6 w-6 text-emerald-600" />
            WhatsApp Marketing (Meta Cloud API)
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Native serverless WhatsApp CRM, approved template campaigns, 2-way Inbox, and lead opt-in capture on Vercel + Supabase (\$0 hosting).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold border ${
              metaConfig.mockMode
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : metaReady
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                metaConfig.mockMode ? "bg-amber-500" : metaReady ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />
            {metaConfig.mockMode
              ? "Mock Test Mode"
              : metaReady
                ? `Meta API (${metaConfig.graphVersion})`
                : "Meta Env Vars Pending"}
          </span>
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* ── Setup Warning if Supabase Tables Not Created Yet ───────────── */}
      {(!allTablesReady || (contacts.length === 0 && leads.length === 0)) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-bold flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
              {!allTablesReady
                ? "One-Time Setup Required: Create the WhatsApp tables in Supabase"
                : "No records yet — if you already submitted a test query, run the RLS policy SQL in Supabase SQL Editor"}
            </div>
            <button
              type="button"
              onClick={() => setShowSql((v) => !v)}
              className="rounded-md bg-amber-900/10 px-2.5 py-1 font-semibold hover:bg-amber-900/20"
            >
              {showSql ? "Hide SQL" : "Show Setup & RLS SQL"}
            </button>
          </div>
          {showSql && (
            <div className="rounded-lg bg-slate-950 p-3 text-emerald-300 space-y-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(SETUP_SQL);
                    toast.success("SQL copied to clipboard.");
                  }}
                  className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] text-white hover:bg-slate-700"
                >
                  <Copy className="h-3 w-3" /> Copy SQL
                </button>
              </div>
              <pre className="overflow-x-auto text-[11px] font-mono leading-relaxed">{SETUP_SQL}</pre>
            </div>
          )}
        </div>
      )}

      {/* ── Stats Strip ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total Contacts", value: contacts.length },
          { label: "Opted-In Eligible", value: optedInTotal },
          { label: "Suppressed / Opt-Out", value: suppressedTotal },
          { label: "Campaigns Sent", value: campaigns.length },
          { label: "Website Captures", value: leads.length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs">
            <div className="text-[11px] font-semibold text-slate-500">{stat.label}</div>
            <div className="mt-1 text-xl font-bold text-slate-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* ── Tabs ───────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-2">
        {[
          { id: "campaigns", label: "Campaigns & Templates", icon: Send },
          { id: "contacts", label: "Contacts & CSV", icon: Users },
          { id: "inbox", label: `2-Way Inbox (${inboxThreads.length})`, icon: Inbox },
          { id: "setup", label: "Widget & Meta Setup", icon: Settings2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#0b3a96] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: CAMPAIGNS & TEMPLATES ───────────────────────────────── */}
      {activeTab === "campaigns" && (
        <div className="space-y-6">
          <form onSubmit={handleLaunchCampaign} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileCode2 className="h-4 w-4 text-[#0b3a96]" />
                  New WhatsApp Template Campaign
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sends Meta-approved templates only to opted-in, non-suppressed contacts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadTemplates(false)}
                disabled={loadingTemplates}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingTemplates ? "animate-spin" : ""}`} />
                <span>Sync Meta Templates</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Campaign Name</label>
                <input
                  type="text"
                  required
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g. CDSCO Class C/D Deadline Reminder"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-[#0b3a96] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Approved Meta Template</label>
                <select
                  value={selectedTemplateKey}
                  onChange={(e) => setSelectedTemplateKey(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#0b3a96] focus:outline-none"
                >
                  {approvedTemplates.length === 0 && (
                    <option value="">No approved templates found — configure Meta API or enable Mock Mode</option>
                  )}
                  {approvedTemplates.map((t) => (
                    <option key={`${t.name}::${t.language}`} value={`${t.name}::${t.language}`}>
                      {t.name} ({t.language} · {t.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Filter by Product / Service Interest (optional)
                </label>
                <input
                  type="text"
                  value={filterInterest}
                  onChange={(e) => setFilterInterest(e.target.value)}
                  placeholder="e.g. CDSCO, EU MDR, IVD..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-[#0b3a96] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Filter by Target Market (optional)
                </label>
                <input
                  type="text"
                  value={filterMarket}
                  onChange={(e) => setFilterMarket(e.target.value)}
                  placeholder="e.g. India, European Union..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-[#0b3a96] focus:outline-none"
                />
              </div>
            </div>

            {selectedBodyText && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Template Body Preview
                </div>
                <p className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {selectedBodyText}
                </p>

                {varCount > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    {Array.from({ length: varCount }, (_, idx) => (
                      <div key={idx}>
                        <label className="block text-[11px] font-semibold text-slate-600">
                          Variable {`{{${idx + 1}}}`} <span className="text-slate-400">(supports {`{{name}}`} or {`{{service}}`})</span>
                        </label>
                        <input
                          type="text"
                          value={varValues[idx] ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setVarValues((prev) => prev.map((item, i) => (i === idx ? val : item)));
                          }}
                          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <input
                  type="tel"
                  value={testPhone}
                  onChange={(e) => setTestPhone(e.target.value)}
                  placeholder="+919180351425 (Test No.)"
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 w-48"
                />
                <button
                  type="button"
                  onClick={handleSendTest}
                  disabled={sendingTest || !selectedTemplate}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  {sendingTest ? "Sending..." : "Send Test"}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-600">
                  Eligible Recipients: <strong className="text-[#0b3a96]">{eligibleRecipients.length}</strong>
                </span>
                <button
                  type="submit"
                  disabled={launchingCampaign || !selectedTemplate || eligibleRecipients.length === 0}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{launchingCampaign ? "Sending Campaign..." : "Launch Campaign"}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Past Campaigns Table */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <BarChart3 className="h-4 w-4 text-[#0b3a96]" />
              <h2 className="text-base font-bold text-slate-900">Campaign Reports</h2>
            </div>

            {campaigns.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No campaigns launched yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[700px]">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2.5 font-semibold">Campaign</th>
                      <th className="px-3 py-2.5 font-semibold">Template</th>
                      <th className="px-3 py-2.5 font-semibold">Recipients</th>
                      <th className="px-3 py-2.5 font-semibold">Sent</th>
                      <th className="px-3 py-2.5 font-semibold">Delivered</th>
                      <th className="px-3 py-2.5 font-semibold">Read</th>
                      <th className="px-3 py-2.5 font-semibold">Failed</th>
                      <th className="px-3 py-2.5 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {campaigns.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2.5 font-semibold text-slate-900">{c.name}</td>
                        <td className="px-3 py-2.5 font-mono text-[11px] text-slate-600">
                          {c.template_name}
                        </td>
                        <td className="px-3 py-2.5">{c.total_recipients}</td>
                        <td className="px-3 py-2.5 font-semibold text-blue-700">{c.sent_count}</td>
                        <td className="px-3 py-2.5 font-semibold text-emerald-700">{c.delivered_count}</td>
                        <td className="px-3 py-2.5 font-semibold text-indigo-700">{c.read_count}</td>
                        <td className="px-3 py-2.5 font-semibold text-rose-600">{c.failed_count}</td>
                        <td className="px-3 py-2.5 text-[11px] text-slate-500">
                          {new Date(c.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: CONTACTS & CSV ──────────────────────────────────────── */}
      {activeTab === "contacts" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder="Search name, phone, service..."
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900 w-56"
              />
              <select
                value={contactFilter}
                onChange={(e) => setContactFilter(e.target.value as typeof contactFilter)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                <option value="all">All Contacts</option>
                <option value="opted_in">Opted-In Only</option>
                <option value="suppressed">Suppressed / Opted-Out</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {leads.length > 0 && (
                <button
                  type="button"
                  onClick={handleSyncLeads}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Import Website Leads ({leads.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setShowAddContact((v) => !v);
                  setShowCsvImport(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Add Contact</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCsvImport((v) => !v);
                  setShowAddContact(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Bulk CSV</span>
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {showAddContact && (
            <form onSubmit={handleAddContact} className="rounded-lg border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="tel"
                required
                placeholder="Phone (+919180351425)"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder="Full Name"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
              <input
                type="email"
                placeholder="Email"
                value={newContact.email}
                onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder="Company"
                value={newContact.company}
                onChange={(e) => setNewContact({ ...newContact, company: e.target.value })}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder="Service Interest"
                value={newContact.product_interest}
                onChange={(e) => setNewContact({ ...newContact, product_interest: e.target.value })}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-1.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={newContact.opted_in}
                    onChange={(e) => setNewContact({ ...newContact, opted_in: e.target.checked })}
                  />
                  Opted In
                </label>
                <button
                  type="submit"
                  disabled={importingContacts}
                  className="rounded-md bg-[#0b3a96] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {showCsvImport && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <div className="text-xs font-semibold text-slate-700">
                Paste CSV rows (`phone,name,email,company,product_interest,opted_in`)
              </div>
              <textarea
                rows={5}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder={"+919180351425,Ayush,contact@nkbregovanta.com,NKB Regovanta,CDSCO India,yes"}
                className="w-full rounded-md border border-slate-300 bg-white p-2.5 font-mono text-xs"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCsvImport}
                  disabled={importingContacts}
                  className="rounded-md bg-[#0b3a96] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  {importingContacts ? "Importing..." : "Import Contacts"}
                </button>
              </div>
            </div>
          )}

          {filteredContacts.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No contacts match your filter.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[760px]">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Contact</th>
                    <th className="px-3 py-2.5 font-semibold">Phone (E.164)</th>
                    <th className="px-3 py-2.5 font-semibold">Interest / Market</th>
                    <th className="px-3 py-2.5 font-semibold">Source</th>
                    <th className="px-3 py-2.5 font-semibold">Consent</th>
                    <th className="px-3 py-2.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredContacts.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2.5">
                        <div className="font-semibold text-slate-900">{c.name || "—"}</div>
                        <div className="text-[11px] text-slate-500">{c.email || c.company || ""}</div>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-slate-800">{c.phone_e164}</td>
                      <td className="px-3 py-2.5">
                        <div className="text-slate-800 truncate max-w-[200px]">{c.product_interest || "—"}</div>
                        <div className="text-[11px] text-slate-500">{c.target_market || ""}</div>
                      </td>
                      <td className="px-3 py-2.5 text-slate-600">{c.source}</td>
                      <td className="px-3 py-2.5">
                        {c.suppressed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 border border-rose-200">
                            Suppressed ({c.suppression_reason || "opt_out"})
                          </span>
                        ) : c.opted_in ? (
                          <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                            Opted In
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                            Not Opted In
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right whitespace-nowrap space-x-2.5">
                        <a
                          href={directWhatsAppReplyUrl(c.phone_e164, c.name, c.product_interest)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Chat (Free)</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => void handleToggleOptIn(c)}
                          className="text-[11px] font-semibold text-[#0b3a96] hover:underline"
                        >
                          {c.opted_in ? "Set Opt-Out" : "Mark Opt-In"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleSuppression(c)}
                          className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-amber-700 hover:underline"
                        >
                          <ShieldBan className="h-3 w-3" />
                          {c.suppressed ? "Unsuppress" : "Suppress"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteContact(c.id)}
                          title="Delete contact"
                          className="inline-flex items-center text-rose-500 hover:text-rose-700 align-middle"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Recent WhatsApp &amp; Website Queries ({leads.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Reply free on WhatsApp Web/App, track follow-up status, or remove test submissions.
                </p>
              </div>
            </div>
            {leads.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No queries recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[780px]">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Visitor</th>
                      <th className="px-3 py-2 font-semibold">Phone / Channel</th>
                      <th className="px-3 py-2 font-semibold">Topic &amp; Query</th>
                      <th className="px-3 py-2 font-semibold">Follow-Up Status</th>
                      <th className="px-3 py-2 font-semibold">Captured</th>
                      <th className="px-3 py-2 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2">
                          <div className="font-semibold text-slate-900">{l.name || "Visitor"}</div>
                          <div className="text-[11px] text-slate-500">{l.email || l.company || l.source}</div>
                        </td>
                        <td className="px-3 py-2 font-mono text-slate-800">{l.phone_e164}</td>
                        <td className="px-3 py-2 text-slate-700 max-w-[240px] truncate" title={l.product_interest || undefined}>
                          {l.product_interest || l.consent_text || "—"}
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={l.sync_status || "synced"}
                            onChange={(e) => void handleUpdateLeadStatus(l.id, e.target.value)}
                            className="rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700"
                          >
                            <option value="synced">New Lead</option>
                            <option value="contacted">Contacted</option>
                            <option value="qualified">Qualified</option>
                            <option value="converted">Converted</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>
                        <td className="px-3 py-2 text-[11px] text-slate-500">
                          {new Date(l.created_at).toLocaleString()}
                        </td>
                        <td className="px-3 py-2 text-right whitespace-nowrap space-x-2">
                          {l.phone_e164.replace(/\D/g, "").length >= 8 && (
                            <a
                              href={directWhatsAppReplyUrl(l.phone_e164, l.name, l.product_interest)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                            >
                              <MessageCircle className="h-3 w-3" />
                              <span>Reply</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => void handleDeleteLead(l.id)}
                            title="Delete query"
                            className="inline-flex items-center text-rose-500 hover:text-rose-700 align-middle"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 3: 2-WAY INBOX ────────────────────────────────────────── */}
      {activeTab === "inbox" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs min-h-[480px]">
          <div className="lg:col-span-4 border-r border-slate-100 pr-2 space-y-1.5 overflow-y-auto max-h-[500px]">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2 pb-2">
              Conversations ({inboxThreads.length})
            </div>
            {inboxThreads.length === 0 ? (
              <p className="text-xs text-slate-400 px-2 py-6">No WhatsApp messages logged yet.</p>
            ) : (
              inboxThreads.map((t) => {
                const active = t.phone === activeThreadPhone;
                return (
                  <button
                    key={t.phone}
                    type="button"
                    onClick={() => setSelectedInboxPhone(t.phone)}
                    className={`w-full text-left rounded-lg p-3 border transition-colors ${
                      active
                        ? "bg-blue-50 border-blue-200"
                        : "bg-white border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">{t.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(t.lastMessage.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">{t.phone}</div>
                    <div className="text-[11px] text-slate-600 truncate mt-1">
                      {t.lastMessage.body_text || t.lastMessage.template_name}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between pl-1">
            {!activeThreadPhone ? (
              <div className="flex-1 flex items-center justify-center text-xs text-slate-400">
                Select a conversation to view message history.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {activeThreadContact?.name || activeThreadPhone}
                    </div>
                    <div className="text-xs font-mono text-slate-500">{activeThreadPhone}</div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      window24hOpen
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {window24hOpen
                      ? "24h Reply Window Open"
                      : "Outside 24h Window (Use Template)"}
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[340px] pr-2">
                  {activeThreadMessages.map((m) => {
                    const outbound = m.direction === "outbound";
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${outbound ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                            outbound
                              ? "bg-[#0b3a96] text-white rounded-br-none"
                              : "bg-slate-100 text-slate-900 rounded-bl-none"
                          }`}
                        >
                          {m.body_text || m.template_name}
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1">
                          {new Date(m.created_at).toLocaleTimeString()} · {m.status}
                          {m.error_message ? ` (${m.error_message})` : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={handleSendReply} className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={
                      window24hOpen
                        ? "Write a WhatsApp reply..."
                        : "Free-text replies require a customer message within 24h (send anyway or use Campaign Template)"
                    }
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-[#0b3a96] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sendingReply || !replyText.trim()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{sendingReply ? "Sending..." : "Reply"}</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 4: WIDGET & META SETUP ─────────────────────────────────── */}
      {activeTab === "setup" && (
        <div className="space-y-6">
          <form onSubmit={handleSaveWidgetSettings} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">Public Website WhatsApp Widget</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Official WhatsApp Number</label>
                <input
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Widget Greeting</label>
                <input
                  type="text"
                  value={greeting}
                  onChange={(e) => setGreeting(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={widgetEnabled}
                  onChange={(e) => setWidgetEnabled(e.target.checked)}
                />
                Show floating WhatsApp chat widget on website
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSyncEnabled}
                  onChange={(e) => setAutoSyncEnabled(e.target.checked)}
                />
                Save submitted phone enquiries & opt-ins into WhatsApp CRM
              </label>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0b3a96] px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{savingSettings ? "Saving..." : "Save Widget Settings"}</span>
              </button>
            </div>
          </form>

          {/* Meta Cloud API Env Vars + Webhook Setup */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Free Serverless Meta Cloud API Configuration (Vercel Env Vars)
            </h2>
            <p className="text-xs text-slate-600">
              Add these environment variables in <strong>Vercel → Settings → Environment Variables</strong> (or `.env` on localhost). Setting `META_HTTP_FAKE=true` enables safe local testing without sending real WhatsApp messages.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {[
                { key: "META_WHATSAPP_TOKEN", ok: metaConfig.hasToken, hint: "Meta System User permanent token" },
                { key: "META_WHATSAPP_PHONE_NUMBER_ID", ok: metaConfig.hasPhoneNumberId, hint: "WhatsApp Phone Number ID" },
                { key: "META_WHATSAPP_WABA_ID", ok: metaConfig.hasWabaId, hint: "WhatsApp Business Account ID" },
                { key: "META_WHATSAPP_VERIFY_TOKEN", ok: metaConfig.hasVerifyToken, hint: "Random secret for webhook handshake" },
                { key: "META_WHATSAPP_APP_SECRET", ok: metaConfig.hasAppSecret, hint: "Meta App Secret (verifies webhooks)" },
                { key: "META_HTTP_FAKE", ok: metaConfig.mockMode, hint: "true = local dry-run test mode" },
              ].map((item) => (
                <div
                  key={item.key}
                  className={`rounded-lg border p-3 ${
                    item.ok ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold text-slate-900">
                    <span>{item.key}</span>
                    {item.ok ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <span className="text-slate-400">○</span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{item.hint}</div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3.5 text-xs space-y-1">
              <div className="font-bold text-slate-900">Meta Webhook Callback URL:</div>
              <div className="font-mono text-[#0b3a96] select-all">
                https://www.nkbregovanta.com/api/whatsapp/webhook
              </div>
              <div className="text-[11px] text-slate-600">
                Subscribe to `messages` in Meta App Dashboard → WhatsApp → Configuration.
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <span className="text-xs text-slate-600">
                Need to create or repair Supabase tables &amp; RLS policies?
              </span>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(SETUP_SQL);
                  toast.success("Supabase Setup & RLS SQL copied to clipboard.");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Supabase Setup &amp; RLS SQL</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
