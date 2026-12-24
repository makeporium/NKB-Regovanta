import { supabase } from "@/lib/supabase";

export interface SiteSettings {
  site_name: string;
  site_url: string;
  title_suffix: string;
  timezone: string;
  image_size_limit_kb: string;
  session_timeout_minutes: string;
  ga4_measurement_id: string;
  search_console_tag: string;
  gtm_container_id: string;
  logo_url: string;
  default_share_image: string;
  org_legal_name: string;
  org_phone: string;
  org_email: string;
  org_address_street: string;
  org_address_city: string;
  org_address_region: string;
  org_address_postal: string;
  org_address_country: string;
  org_linkedin: string;
  robots_txt: string;
  whatsapp_engine_url: string;
  whatsapp_widget_enabled: string;
  whatsapp_number: string;
  whatsapp_greeting: string;
  whatsapp_auto_sync_enabled: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  site_name: "NKB Regovanta",
  site_url: "https://www.nkbregovanta.com",
  title_suffix: " | NKB Regovanta",
  timezone: "Asia/Kolkata",
  image_size_limit_kb: "200",
  session_timeout_minutes: "30",
  // Fallback so analytics still loads if the database is slow; the admin value (settings table) overrides it.
  ga4_measurement_id: "G-BLQ56M50KG",
  search_console_tag: "",
  gtm_container_id: "",
  logo_url: "/favicon.png",
  default_share_image: "/og-image.png",
  org_legal_name: "NKB Regovanta Solutions Pvt. Ltd.",
  org_phone: "+919180351425",
  org_email: "contact@nkbregovanta.com",
  org_address_street: "Building No 20, Awadh Kunj, Faridi Nagar, CIMAP",
  org_address_city: "Lucknow",
  org_address_region: "Uttar Pradesh",
  org_address_postal: "226015",
  org_address_country: "IN",
  org_linkedin: "https://www.linkedin.com/company/nkb-regovanta-solutions-private-limited/",
  robots_txt: "User-agent: *\nAllow: /\nSitemap: https://www.nkbregovanta.com/sitemap.xml",
  whatsapp_engine_url: "",
  whatsapp_widget_enabled: "true",
  whatsapp_number: "+919180351425",
  whatsapp_greeting: "Hello! Need help with CDSCO, US FDA, EU MDR/IVDR, or ISO 13485?",
  whatsapp_auto_sync_enabled: "true",
};

// In-memory cache for the public site layout. Every page render and every client-side navigation used to wait
// on a Supabase round trip (0.4-4 s) before showing anything; now the layout never waits on the database for long.
const CACHE_TTL_MS = 5 * 60 * 1000;
const FIRST_LOAD_TIMEOUT_MS = 1200;
let settingsCache: { value: SiteSettings; at: number } | null = null;
let inFlight: Promise<SiteSettings> | null = null;

async function fetchSettings(): Promise<SiteSettings> {
  try {
    const { data, error } = await supabase.from("settings").select("key, value");
    if (error || !data) {
      console.warn("Using default settings fallback:", error?.message);
      return { ...DEFAULT_SETTINGS };
    }
    const settingsMap: Record<string, string> = {};
    for (const row of data) {
      settingsMap[row.key] = row.value;
    }
    const value = { ...DEFAULT_SETTINGS, ...settingsMap };
    settingsCache = { value, at: Date.now() };
    return value;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function refreshSettings(): Promise<SiteSettings> {
  if (!inFlight) inFlight = fetchSettings().finally(() => { inFlight = null; });
  return inFlight;
}

export const settingsService = {
  /** Fresh read from the database (used by the admin screens). */
  async getAll(): Promise<SiteSettings> {
    return refreshSettings();
  },

  /**
   * Fast read for the public layout: serves from memory when it can (refreshing in the background once stale),
   * and never waits more than ~1.2 s for the database on a cold start (falls back to the code defaults).
   */
  async getCached(): Promise<SiteSettings> {
    if (settingsCache) {
      if (Date.now() - settingsCache.at > CACHE_TTL_MS) void refreshSettings();
      return settingsCache.value;
    }
    return Promise.race([
      refreshSettings(),
      new Promise<SiteSettings>((resolve) => setTimeout(() => resolve({ ...DEFAULT_SETTINGS }), FIRST_LOAD_TIMEOUT_MS)),
    ]);
  },

  async updateMany(updates: Partial<SiteSettings>): Promise<{ success: boolean; error?: string }> {
    try {
      const rows = Object.entries(updates).map(([key, value]) => ({
        key,
        value: String(value ?? ""),
        updated_at: new Date().toISOString(),
      }));

      const { error } = await supabase.from("settings").upsert(rows, { onConflict: "key" });
      if (error) return { success: false, error: error.message };
      settingsCache = null; // next public read picks up the change
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || "Failed to update settings" };
    }
  },

  async saveRobotsTxt(
    content: string,
    adminName: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      // 1. Update settings table
      const updateResult = await this.updateMany({ robots_txt: content });
      if (!updateResult.success) throw new Error(updateResult.error || "Failed to update robots.txt setting");

      // 2. Save version history
      const { error: historyError } = await supabase.from("robots_versions").insert({
        content,
        created_by_name: adminName,
        created_at: new Date().toISOString(),
      });
      if (historyError) throw historyError;

      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  },

  async getRobotsHistory(): Promise<Array<{ id: string; content: string; created_by_name: string; created_at: string }>> {
    try {
      const { data, error } = await supabase
        .from("robots_versions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (error || !data) return [];
      return data;
    } catch {
      return [];
    }
  },
};
