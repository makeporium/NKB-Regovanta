-- Small indexes for the queries the public site runs most. Slug, url_path and target_url lookups are already
-- indexed in schema.sql; these cover the Insights listing/sitemap (status + date) and the author pages.
-- Safe to run any time and to re-run.

CREATE INDEX IF NOT EXISTS idx_blog_posts_status_publish_date
  ON public.blog_posts (status, publish_date_ist DESC);

CREATE INDEX IF NOT EXISTS idx_blog_posts_author_id
  ON public.blog_posts (author_id);

CREATE INDEX IF NOT EXISTS idx_authors_slug
  ON public.authors (slug);

ANALYZE public.blog_posts;
