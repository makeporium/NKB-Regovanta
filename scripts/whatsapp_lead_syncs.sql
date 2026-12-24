-- NKB Regovanta Native WhatsApp Marketing Suite (Serverless Vercel + Supabase)
-- Run in Supabase SQL Editor (safe to re-run; creates tables and fixes RLS permissions).

-- 1. Website lead & WhatsApp popup query log
create table if not exists public.whatsapp_lead_syncs (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  phone_e164 text not null,
  company text,
  country text,
  product_interest text,
  target_market text,
  source text not null default 'website',
  page_path text,
  opted_in boolean not null default false,
  consent_text text,
  sync_status text not null default 'saved',
  engine_contact_id bigint,
  last_error text,
  created_at timestamptz not null default now(),
  synced_at timestamptz
);

create index if not exists whatsapp_lead_syncs_status_idx
  on public.whatsapp_lead_syncs (sync_status, created_at desc);

-- 2. CRM Contacts with provable opt-in consent & suppression list
create table if not exists public.whatsapp_contacts (
  id uuid primary key default gen_random_uuid(),
  phone_e164 text not null unique,
  name text,
  email text,
  company text,
  country text,
  product_interest text,
  target_market text,
  source text not null default 'manual',
  opted_in boolean not null default false,
  consent_text text,
  consent_source text,
  consent_at timestamptz,
  suppressed boolean not null default false,
  suppression_reason text,
  last_inbound_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists whatsapp_contacts_filter_idx
  on public.whatsapp_contacts (opted_in, suppressed, created_at desc);

-- 3. Campaigns & delivery rollup counters
create table if not exists public.whatsapp_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  template_name text not null,
  template_language text not null default 'en',
  template_category text not null default 'UTILITY',
  body_preview text,
  segment_filter jsonb not null default '{}'::jsonb,
  total_recipients integer not null default 0,
  sent_count integer not null default 0,
  delivered_count integer not null default 0,
  read_count integer not null default 0,
  failed_count integer not null default 0,
  status text not null default 'completed',
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

-- 4. Individual outbound & inbound WhatsApp messages + Meta status tracking
create table if not exists public.whatsapp_messages (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.whatsapp_campaigns(id) on delete set null,
  contact_id uuid references public.whatsapp_contacts(id) on delete set null,
  phone_e164 text not null,
  direction text not null default 'outbound',
  message_type text not null default 'template',
  template_name text,
  body_text text,
  wamid text unique,
  status text not null default 'queued',
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists whatsapp_messages_contact_idx
  on public.whatsapp_messages (phone_e164, created_at desc);

-- 5. Row Level Security policies (matches supabase/schema.sql so public forms & Admin API can write/read)
alter table public.whatsapp_lead_syncs enable row level security;
alter table public.whatsapp_contacts enable row level security;
alter table public.whatsapp_campaigns enable row level security;
alter table public.whatsapp_messages enable row level security;

drop policy if exists "App full access to whatsapp_lead_syncs" on public.whatsapp_lead_syncs;
create policy "App full access to whatsapp_lead_syncs" on public.whatsapp_lead_syncs
  for all using (true) with check (true);

drop policy if exists "App full access to whatsapp_contacts" on public.whatsapp_contacts;
create policy "App full access to whatsapp_contacts" on public.whatsapp_contacts
  for all using (true) with check (true);

drop policy if exists "App full access to whatsapp_campaigns" on public.whatsapp_campaigns;
create policy "App full access to whatsapp_campaigns" on public.whatsapp_campaigns
  for all using (true) with check (true);

drop policy if exists "App full access to whatsapp_messages" on public.whatsapp_messages;
create policy "App full access to whatsapp_messages" on public.whatsapp_messages
  for all using (true) with check (true);
