-- Storage bucket for images uploaded from the admin blog editor.
-- Until now the editor saved every uploaded image as base64 text inside the database. After this script,
-- uploads go to a public file bucket and the database stores only the image URL.
-- Run once in the Supabase SQL editor (any time; the admin editor falls back to the old behaviour until then).
--
-- SECURITY NOTE: the admin area uses its own login table (not Supabase Auth), so, like the other tables in this
-- project ("App full access ..." policies), uploads are allowed with the public (anon) key. Tighten this if the
-- admin login is ever moved to Supabase Auth.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('blog-images', 'blog-images', true, 5242880, ARRAY['image/webp', 'image/png', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE
  SET public = true,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read blog images" ON storage.objects;
CREATE POLICY "Public read blog images" ON storage.objects
  FOR SELECT USING (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "Upload blog images" ON storage.objects;
CREATE POLICY "Upload blog images" ON storage.objects
  FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'blog-images');
