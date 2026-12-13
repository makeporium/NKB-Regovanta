# Supabase scripts to run (in this order)

Run each file once in the Supabase dashboard > SQL Editor. They are all safe to re-run.
`schema.sql`, `setup_complete.sql` and `seed_*.sql` in the parent folder are the original setup scripts:
**do not run those again** on the live database.

| # | File | When | What it does |
|---|------|------|--------------|
| 0 | `20261213_HOTFIX_run_now_reviewer_fk.sql` | **NOW, first** | Fixes "Insight Not Found" on every article (removes the extra authors link added by #1). |
| 1 | `20261211_reviewer_fields.sql` | already run | Adds reviewer + review date columns (corrected: no foreign key). |
| 2 | `20261213_storage_and_images.sql` | any time | Creates the `blog-images` storage bucket so admin image uploads are files, not base64 text. |
| 3 | `20261213_performance_indexes.sql` | any time | Small indexes for the Insights list and author pages. |
| 4 | `20261211_slug_renames.sql` | **after the new site is deployed** | Moves admin SEO records (titles, meta, schema, page text) to the 24 renamed URLs. |
| 5 | `20261213_featured_images_to_files.sql` | **after the new site is deployed** | Replaces the 67 base64 featured images in `blog_posts` (and ~26 MB of base64 copies in `seo_meta`) with file paths (files ship with the site). |

Also, in the Supabase dashboard: check the project region (Project Settings > General). The site server now runs in
Mumbai (`bom1`); if the database is elsewhere (for example US East), database calls will still be slow.
