import { supabase } from "@/lib/supabase";
import { allArticles, type StaticInsight } from "@/content/insightsStatic";
import localImages from "@/content/insight-images.json";
import vercelRedirectedInsights from "@/generated/redirected-insights.json";
import { versionAssetUrl } from "@/lib/postImage";

// DEV-11: data + helpers for the paginated Insights hub and its category pages.
// The listing is built on the server (route loader) so every post is a plain <a href> in the HTML.

export const PAGE_SIZE = 12;
const DEFAULT_IMAGE = "/assets/insights/digital_health_tablet.jpg";
const CACHE_TTL_MS = 60 * 1000;
const FETCH_TIMEOUT_MS = 4000;

export interface InsightCard extends StaticInsight {
  slug: string;
}

interface DbPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  blog_categories: { name: string } | null;
}

export interface InsightsIndexData {
  posts: DbPost[];
  /** slug -> image URL, only for posts whose database image is a normal URL (never base64). */
  urlImages: Record<string, string>;
  /** Insight paths that the admin redirect manager points elsewhere: never listed or linked. */
  redirected: string[];
}

export const CATEGORY_DEFS = [
  { slug: "us-fda", label: "US FDA", description: "US FDA 510(k), De Novo, QMSR and inspection guidance for medical device manufacturers.", match: (t: string) => t.includes("FDA") || t.includes("510(K)") || t.includes("QMSR") },
  { slug: "eu-mdr-ivdr", label: "EU MDR & IVDR", description: "EU MDR and IVDR technical documentation, CE marking, notified body and EUDAMED guidance.", match: (t: string) => t.includes("EU") || t.includes("MDR") || t.includes("IVDR") || t.includes("CE MARKING") },
  { slug: "cdsco-india", label: "CDSCO INDIA", description: "CDSCO medical device and IVD registration, import and manufacturing licence guidance for India.", match: (t: string) => t.includes("CDSCO") || t.includes("INDIA") },
  { slug: "ai-samd", label: "AI & SAMD", description: "Software as a Medical Device, AI-enabled device regulation and cybersecurity guidance.", match: (t: string) => t.includes("AI") || t.includes("SAMD") || t.includes("SOFTWARE") || t.includes("CONNECTED") },
  { slug: "quality-audit", label: "QUALITY & AUDIT", description: "ISO 13485 QMS, CAPA, audit readiness and quality documentation guidance.", match: (t: string) => t.includes("QUALITY") || t.includes("AUDIT") || t.includes("CAPA") || t.includes("DOCUMENTATION") || t.includes("ISO 13485") },
] as const;

export type CategoryDef = (typeof CATEGORY_DEFS)[number];

export function inCategory(card: InsightCard, def: CategoryDef): boolean {
  return def.match(`${card.category} ${card.title}`.toUpperCase());
}

let cache: { value: InsightsIndexData; at: number } | null = null;

async function load(): Promise<InsightsIndexData> {
  const publicFilter = `status.eq.published,and(status.eq.scheduled,publish_date_ist.lte.${new Date().toISOString()})`;
  const [list, images, redirects] = await Promise.all([
    supabase
      .from("blog_posts")
      .select("id, title, slug, excerpt, blog_categories(name)")
      .or(publicFilter)
      .order("publish_date_ist", { ascending: false }),
    // Only URL-style images: base64 values would add ~12 MB to this response.
    supabase
      .from("blog_posts")
      .select("slug, featured_image")
      .or(publicFilter)
      .or("featured_image.like./*,featured_image.like.http*"),
    supabase.from("redirects").select("old_path").eq("is_active", true).like("old_path", "/insights/*"),
  ]);
  const urlImages: Record<string, string> = {};
  for (const row of images.data || []) {
    if (row.featured_image) urlImages[row.slug] = row.featured_image;
  }
  return {
    posts: (list.data || []) as unknown as DbPost[],
    urlImages,
    redirected: (redirects.data || []).map((r) => r.old_path),
  };
}

/** Route loader. Never throws or blocks for long: on failure the static article list still renders. */
export async function fetchInsightsIndex(): Promise<InsightsIndexData> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.value;
  try {
    const value = await Promise.race([
      load(),
      new Promise<InsightsIndexData>((resolve) => setTimeout(() => resolve({ posts: [], urlImages: {}, redirected: [] }), FETCH_TIMEOUT_MS)),
    ]);
    if (value.posts.length > 0) cache = { value, at: Date.now() };
    return value;
  } catch {
    return { posts: [], urlImages: {}, redirected: [] };
  }
}

export function mergeArticles(data: InsightsIndexData): InsightCard[] {
  const images = localImages as Record<string, string>;
  const bySlug = new Map(data.posts.map((p) => [p.slug, p]));
  const pickImage = (slug: string, fallback: string) =>
    versionAssetUrl(data.urlImages[slug] || images[slug] || fallback) ?? fallback;

  const staticCards: InsightCard[] = allArticles.map((art) => {
    const slug = art.route.replace(/^\/insights\//, "");
    const post = bySlug.get(slug);
    if (!post) return { ...art, slug };
    return {
      ...art,
      slug,
      title: post.title || art.title,
      desc: post.excerpt || art.desc,
      img: pickImage(slug, art.img),
      category: post.blog_categories?.name?.toUpperCase() || art.category,
    };
  });

  const staticSlugs = new Set(staticCards.map((c) => c.slug));
  const brandNew: InsightCard[] = data.posts
    .filter((p) => !staticSlugs.has(p.slug))
    .map((p) => ({
      id: `db-${p.id}`,
      slug: p.slug,
      category: p.blog_categories?.name?.toUpperCase() || "REGULATORY INSIGHT",
      title: p.title,
      desc: p.excerpt || "",
      img: pickImage(p.slug, DEFAULT_IMAGE),
      route: `/insights/${p.slug}`,
    }));

  const redirected = new Set([...data.redirected, ...(vercelRedirectedInsights as string[])]);
  return [...brandNew, ...staticCards].filter((card) => !redirected.has(card.route));
}
