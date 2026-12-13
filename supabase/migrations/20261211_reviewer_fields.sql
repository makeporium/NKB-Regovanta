-- DEV-12: named reviewer + review date for each article ("Reviewed by [name], [date]").
-- Run once in the Supabase SQL editor. The website works without it (the reviewer line is simply hidden),
-- and the admin editor ignores the reviewer fields until these columns exist.
--
-- NOTE: reviewer_id deliberately has NO foreign key to authors. A second link from blog_posts to authors makes
-- every "post with its author" query ambiguous and breaks the blog (see 20261213_HOTFIX_run_now_reviewer_fk.sql).
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS reviewer_id UUID,
  ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ;
