import localImages from "@/content/insight-images.json";

// 67 posts stored their featured image inside the database as a base64 data: URI (up to ~400 KB each), which
// made every article query and page heavy. Those images were exported to /assets/insights/<slug>.<ext>
// (src/content/insight-images.json); this returns the file path for them and passes real URLs through.
export function resolveFeaturedImage(slug: string, value: string | null | undefined): string | undefined {
  if (!value || value.startsWith("data:")) return versionAssetUrl((localImages as Record<string, string>)[slug]);
  return versionAssetUrl(value);
}

/**
 * Cache-busting version for the post images in /assets/insights/. The database pointed at these files a few
 * minutes before they were deployed, and Vercel sends even a 404 under /assets/ with "cache for 1 year, immutable",
 * so browsers that saw the 404 keep showing a broken image. A new query string makes every browser fetch them again.
 * Bump this if the files under /assets/insights/ are ever replaced in place.
 */
export const ASSET_IMAGE_VERSION = "2";

export function versionAssetUrl(url: string | undefined): string | undefined {
  if (!url || !url.startsWith("/assets/insights/") || url.includes("?")) return url;
  return `${url}?v=${ASSET_IMAGE_VERSION}`;
}

/** PostgREST filter value that matches only non-base64 images, so base64 is never downloaded. */
export const NOT_DATA_URI = "data:*";
