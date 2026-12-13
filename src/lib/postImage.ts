import localImages from "@/content/insight-images.json";

// 67 posts stored their featured image inside the database as a base64 data: URI (up to ~400 KB each), which
// made every article query and page heavy. Those images were exported to /assets/insights/<slug>.<ext>
// (src/content/insight-images.json); this returns the file path for them and passes real URLs through.
export function resolveFeaturedImage(slug: string, value: string | null | undefined): string | undefined {
  if (!value) return (localImages as Record<string, string>)[slug];
  if (value.startsWith("data:")) return (localImages as Record<string, string>)[slug];
  return value;
}

/** PostgREST filter value that matches only non-base64 images, so base64 is never downloaded. */
export const NOT_DATA_URI = "data:*";
