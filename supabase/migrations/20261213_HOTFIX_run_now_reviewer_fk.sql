-- HOTFIX - RUN THIS NOW. Restores the live blog immediately; no deploy needed.
--
-- Cause: 20261211_reviewer_fields.sql linked blog_posts.reviewer_id to the authors table. blog_posts then had two
-- links to authors (author_id and reviewer_id), so every query asking for "the post's author" became ambiguous
-- and the database rejected it (error PGRST201). The site treats that as "Insight Not Found".
--
-- Fix: remove the extra link. The reviewer_id / reviewed_at columns stay (the new site code reads the reviewer
-- with a separate lookup, so it does not need the link). Safe to re-run.

ALTER TABLE public.blog_posts DROP CONSTRAINT IF EXISTS blog_posts_reviewer_id_fkey;

-- Make the API notice the change straight away.
NOTIFY pgrst, 'reload schema';
