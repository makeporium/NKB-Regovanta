import renames from "@/content/slug-renames.json";

// Hub pages that moved to descriptive URLs (e.g. /services/india -> /services/cdsco-medical-device-registration-india).
// The old URLs are 301-redirected in vercel.json (production) and by the root route (local/dev and as a safety net).
export const SLUG_RENAMES = renames as Record<string, string>;

export function renamedTo(pathname: string): string | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return SLUG_RENAMES[clean];
}
