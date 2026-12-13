import { supabase } from "@/lib/supabase";
import { NOT_DATA_URI, resolveFeaturedImage } from "@/lib/postImage";

// Route loader for the older /insights articles (static route files that can be overridden from the
// admin editor). Running this in the route loader means the server HTML already contains the final
// article (H1 + body) instead of a spinner that is replaced after JavaScript runs. (DEV-02)

export interface ArticleOverride {
  title: string;
  content_html: string;
  excerpt?: string | undefined;
  featured_image?: string | undefined;
  featured_image_alt?: string | undefined;
  updated_at?: string | undefined;
  status?: string | undefined;
  category_name?: string | undefined;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 4000;
const cache = new Map<string, { value: ArticleOverride | null; at: number }>();

async function query(slug: string): Promise<ArticleOverride | null> {
  // The image is fetched separately and only when it is a real URL: base64 images stored in the database are
  // skipped (they can be ~400 KB each) and replaced by the exported file for that slug.
  const [{ data }, { data: imageRow }] = await Promise.all([
    supabase
      .from("blog_posts")
      .select("title, content_html, excerpt, featured_image_alt, updated_at, status, blog_categories(name)")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle(),
    supabase
      .from("blog_posts")
      .select("featured_image")
      .eq("slug", slug)
      .eq("status", "published")
      .not("featured_image", "like", NOT_DATA_URI)
      .maybeSingle(),
  ]);

  if (!data || !data.content_html || data.content_html.trim().length <= 50) return null;
  return {
    title: data.title,
    content_html: data.content_html,
    excerpt: data.excerpt ?? undefined,
    featured_image: resolveFeaturedImage(slug, imageRow?.featured_image),
    featured_image_alt: data.featured_image_alt ?? undefined,
    updated_at: data.updated_at ?? undefined,
    status: data.status ?? undefined,
    category_name: (data as { blog_categories?: { name?: string } | null }).blog_categories?.name,
  };
}

export async function fetchArticleOverride(slug: string): Promise<{ override: ArticleOverride | null }> {
  const hit = cache.get(slug);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) return { override: hit.value };
  try {
    // Never let a slow database block the page: fall back to the bundled static article.
    const value = await Promise.race([
      query(slug),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), FETCH_TIMEOUT_MS)),
    ]);
    cache.set(slug, { value, at: Date.now() });
    return { override: value };
  } catch {
    return { override: null };
  }
}
