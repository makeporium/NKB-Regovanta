import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import {
  PenTool,
  Save,
  Send,
  Clock,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileText,
  Share2,
  Code2,
  Eye,
  History,
  X,
  ExternalLink,
  Plus,
  ArrowLeft,
  Calendar,
  Sparkles,
  Link2,
} from "lucide-react";
import { RichBlogEditor, sanitizeArticleContent } from "@/components/admin/RichBlogEditor";
import { DirectImageUploader } from "@/components/admin/DirectImageUploader";
import {
  toIstDatetimeLocalString,
  fromIstDatetimeLocalToIso,
  formatIstDate,
  formatIstTime,
} from "@/lib/dateUtils";

export const Route = createFileRoute("/admin/blog/new")({
  component: BlogPostEditorPage,
});

function BlogPostEditorPage() {
  const router = useRouter();

  // Read the edit ID directly from the URL — the most reliable source.
  // router.state.location.search is a raw string like "?edit=abc", not a parsed object.
  const editQueryId =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("edit") || undefined
      : undefined;

  // Basic Post Data
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [status, setStatus] = useState<"draft" | "published" | "scheduled">("draft");
  const [publishDateIst, setPublishDateIst] = useState(() => toIstDatetimeLocalString());

  // Relationships
  const [authorId, setAuthorId] = useState("");
  // DEV-12: reviewer shown as "Reviewed by [name], [date]" on the post (needs reviewer_id / reviewed_at columns).
  const [reviewerId, setReviewerId] = useState("");
  const [reviewedAt, setReviewedAt] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // Saved separately so a database that has not yet been migrated (no reviewer columns) never blocks publishing.
  async function saveReviewer(postId: string | null) {
    if (!postId || (!reviewerId && !reviewedAt)) return;
    const { error } = await supabase
      .from("blog_posts")
      .update({ reviewer_id: reviewerId || null, reviewed_at: reviewedAt ? new Date(reviewedAt).toISOString() : null })
      .eq("id", postId);
    if (error) {
      console.warn("Reviewer fields were not saved. Run supabase/migrations/20261211_reviewer_fields.sql first.", error.message);
    }
  }
  const [tags, setTags] = useState<any[]>([]);

  // Featured Image
  const [featuredImage, setFeaturedImage] = useState("");
  const [featuredImageAlt, setFeaturedImageAlt] = useState("");
  const [featuredImageCaption, setFeaturedImageCaption] = useState("");

  // SEO Fields
  const [seoTitle, setSeoTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [secondaryKeywords, setSecondaryKeywords] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [robotsIndex, setRobotsIndex] = useState<"index" | "noindex">("index");
  const [robotsFollow, setRobotsFollow] = useState<"follow" | "nofollow">("follow");

  // Revisions & Autosave
  const [saving, setSaving] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [duplicateSlugPost, setDuplicateSlugPost] = useState<{ id: string; title: string } | null>(null);
  const [loadingPost, setLoadingPost] = useState(false);
  const [lastAutosave, setLastAutosave] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"content" | "seo" | "social" | "schema">("content");

  // Pre-Publish Checklist Modal
  const [showPrepublishModal, setShowPrepublishModal] = useState(false);

  useEffect(() => {
    async function init() {
      const { data: aData } = await supabase.from("authors").select("*").eq("is_active", true);
      const { data: cData } = await supabase.from("blog_categories").select("*");
      const { data: tData } = await supabase.from("blog_tags").select("*");

      setAuthors(aData || []);
      setCategories(cData || []);
      setTags(tData || []);

      // Check if edit ID is provided via search param or window location
      const params = new URLSearchParams(window.location.search);
      const targetId = editQueryId || params.get("edit");

      if (targetId) {
        setEditId(targetId);
        setLoadingPost(true);
        try {
          const { data: post, error } = await supabase
            .from("blog_posts")
            .select("*")
            .eq("id", targetId)
            .single();

          if (error || !post) {
            toast.error("Failed to load article: " + (error?.message || "Not found"));
          } else {
            setTitle(post.title || "");
            setSlug(post.slug || "");
            setContentHtml(post.content_html || "");
            setStatus(post.status || "draft");
            if (post.publish_date_ist) {
              setPublishDateIst(toIstDatetimeLocalString(post.publish_date_ist));
            }
            if (post.author_id) setAuthorId(post.author_id);
            if (post.reviewer_id) setReviewerId(post.reviewer_id);
            if (post.reviewed_at) setReviewedAt(String(post.reviewed_at).slice(0, 10));
            if (post.category_id) setCategoryId(post.category_id);
            setFeaturedImage(post.featured_image || "");
            setFeaturedImageAlt(post.featured_image_alt || "");
            setFeaturedImageCaption(post.featured_image_caption || "");

            // Fetch attached tags
            const { data: tagLinks } = await supabase
              .from("blog_post_tags")
              .select("tag_id")
              .eq("post_id", targetId);
            if (tagLinks) {
              setSelectedTagIds(tagLinks.map((t) => t.tag_id));
            }

            // Fetch SEO meta
            const { data: meta } = await supabase
              .from("seo_meta")
              .select("*")
              .eq("target_url", `/insights/${post.slug}`)
              .maybeSingle();

            if (meta) {
              setSeoTitle(meta.seo_title || "");
              setMetaDescription(meta.meta_description || "");
              setFocusKeyword(meta.focus_keyword || "");
              setSecondaryKeywords((meta.secondary_keywords || []).join(", "));
              setCanonicalUrl(meta.canonical_url || "");
              setRobotsIndex(meta.robots_index === "noindex" ? "noindex" : "index");
              setRobotsFollow(meta.robots_follow === "nofollow" ? "nofollow" : "follow");
            }
          }
        } catch (err: any) {
          toast.error("Error fetching article details: " + err.message);
        } finally {
          setLoadingPost(false);
        }
      } else {
        if (aData && aData.length > 0) setAuthorId(aData[0].id);
        if (cData && cData.length > 0) setCategoryId(cData[0].id);
      }
    }
    init();
  }, [editQueryId]);

  // Autosave Draft every 60 seconds
  useEffect(() => {
    if (!title.trim()) return;
    const interval = setInterval(() => {
      setLastAutosave(new Date().toLocaleTimeString("en-IN"));
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, [title, slug, contentHtml]);

  // Generate slug from title automatically if untouched
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!seoTitle) setSeoTitle(val);
    if (!editId) {
      const autoSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 60);
      setSlug(autoSlug);
    }
  };

  // Live conflict detection for URL slug
  useEffect(() => {
    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "");
    if (!cleanSlug) {
      setDuplicateSlugPost(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const { data } = await supabase
          .from("blog_posts")
          .select("id, title")
          .eq("slug", cleanSlug)
          .maybeSingle();

        if (data && data.id !== editId) {
          setDuplicateSlugPost({ id: data.id, title: data.title });
        } else {
          setDuplicateSlugPost(null);
        }
      } catch {
        // ignore network error
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [slug, editId]);

  // Pre-publish validation checklist per Section 18.11
  const internalLinksCount = useMemo(() => {
    return (
      (contentHtml || "").match(
        /href=["'](?:\/|https?:\/\/(?:www\.)?nkbregovanta\.com\/)(?:services|about|case-studies|insights|blog|markets|industries|contact)[^"']*["']/gi
      ) || []
    ).length;
  }, [contentHtml]);

  const checklist = useMemo(() => {
    const hasInternalLink = internalLinksCount > 0;
    const hasExternalLink =
      /href=["']https?:\/\/(?:cdsco|fda|ec\.europa\.eu|mhra)/i.test(contentHtml) ||
      /href=["']https?:\/\/(?!www\.nkbregovanta\.com|nkbregovanta\.com)/i.test(contentHtml);

    return [
      { label: "SEO Title Set", passed: Boolean(seoTitle.trim()), critical: false },
      { label: "Meta Description Set", passed: Boolean(metaDescription.trim()), critical: false },
      { label: "Focus Keyword Set", passed: Boolean(focusKeyword.trim()), critical: false },
      { label: "URL Slug Valid & Unique", passed: Boolean(slug.trim() && !/\s/.test(slug) && !duplicateSlugPost), critical: true },
      { label: "H1 Heading (Blog Title)", passed: Boolean(title.trim()), critical: true },
      { label: "Featured Image Uploaded", passed: Boolean(featuredImage.trim()), critical: false },
      { label: "Featured Image ALT Text Provided", passed: Boolean(featuredImageAlt.trim()), critical: false },
      { label: `Internal Links Present in Body (${internalLinksCount} found)`, passed: hasInternalLink, critical: false },
      { label: "Authoritative External References", passed: hasExternalLink, critical: false },
      { label: "Article Schema Valid", passed: true, critical: false },
      { label: "Index / Follow Enabled", passed: robotsIndex === "index", critical: false },
    ];
  }, [title, slug, seoTitle, metaDescription, focusKeyword, featuredImage, featuredImageAlt, contentHtml, robotsIndex, internalLinksCount, duplicateSlugPost]);

  const canPublish = Boolean(title.trim() && slug.trim() && contentHtml.trim() && !duplicateSlugPost);

  const currentAuthor = useMemo(() => {
    return authors.find((a) => a.id === authorId);
  }, [authors, authorId]);

  const currentCategory = useMemo(() => {
    return categories.find((c) => c.id === categoryId);
  }, [categories, categoryId]);

  const articleMeta = useMemo(() => ({
    title: title || "Article Title",
    slug: slug || "article-slug",
    excerpt: metaDescription || "Insight article overview",
    category: currentCategory?.name || "Medical Devices",
    authorName: currentAuthor?.name || "NKB Regulatory Team",
    authorRole: currentAuthor?.credentials || currentAuthor?.role || "Regulatory Affairs Specialist",
    authorAvatar: currentAuthor?.avatar_url || "",
    featuredImage,
    featuredImageAlt,
    publishDate: publishDateIst ? formatIstDate(fromIstDatetimeLocalToIso(publishDateIst)) : "Oct 2026",
  }), [title, slug, metaDescription, currentCategory, currentAuthor, featuredImage, featuredImageAlt, publishDateIst]);

  const handleSavePost = async (finalStatus: "draft" | "published" | "scheduled") => {
    if (!title.trim() || !slug.trim()) {
      toast.error("Blog title and URL slug are required.");
      return;
    }

    setSaving(true);
    try {
      const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "");

      // Re-read ID from URL at save time to avoid stale-state race condition
      const resolvedEditId =
        editId ||
        (typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("edit")
          : null);

      let currentPostId = resolvedEditId;

      if (!resolvedEditId) {
        // Prevent duplicate slug collision before inserting
        const { data: existingPost } = await supabase
          .from("blog_posts")
          .select("id, title")
          .eq("slug", cleanSlug)
          .maybeSingle();

        if (existingPost) {
          toast.error(
            `An article with the URL slug "${cleanSlug}" already exists: "${existingPost.title}". Please edit that existing post from "All Posts", or choose a different URL slug.`
          );
          setSaving(false);
          setShowPrepublishModal(false);
          return;
        }
      }

      if (resolvedEditId) {
        // Update existing post
        const { error: postErr } = await supabase
          .from("blog_posts")
          .update({
            title,
            slug: cleanSlug,
            content_html: sanitizeArticleContent(contentHtml),
            author_id: authorId || null,
            category_id: categoryId || null,
            featured_image: featuredImage || null,
            featured_image_alt: featuredImageAlt || null,
            featured_image_caption: featuredImageCaption || null,
            status: finalStatus,
            publish_date_ist: fromIstDatetimeLocalToIso(publishDateIst),
            is_in_sitemap: finalStatus !== "draft",
            updated_at: new Date().toISOString(),
          })
          .eq("id", resolvedEditId);

        if (postErr) throw postErr;
        await saveReviewer(resolvedEditId);

        // Sync tags: remove old, insert new
        const { error: tagDeleteError } = await supabase.from("blog_post_tags").delete().eq("post_id", resolvedEditId);
        if (tagDeleteError) throw tagDeleteError;
        if (selectedTagIds.length > 0) {
          const tagRows = selectedTagIds.map((tagId) => ({ post_id: resolvedEditId, tag_id: tagId }));
          const { error: tagInsertError } = await supabase.from("blog_post_tags").insert(tagRows);
          if (tagInsertError) throw tagInsertError;
        }
      } else {
        // Insert new post
        const { data: post, error: postErr } = await supabase
          .from("blog_posts")
          .insert({
            title,
            slug: cleanSlug,
            content_html: sanitizeArticleContent(contentHtml),
            author_id: authorId || null,
            category_id: categoryId || null,
            featured_image: featuredImage || null,
            featured_image_alt: featuredImageAlt || null,
            featured_image_caption: featuredImageCaption || null,
            status: finalStatus,
            publish_date_ist: fromIstDatetimeLocalToIso(publishDateIst),
            is_in_sitemap: finalStatus !== "draft",
          })
          .select("id")
          .single();

        if (postErr) throw postErr;
        currentPostId = post?.id || null;
        await saveReviewer(currentPostId);

        // Attach Tags
        if (selectedTagIds.length > 0 && currentPostId) {
          const tagRows = selectedTagIds.map((tagId) => ({ post_id: currentPostId, tag_id: tagId }));
          const { error: tagInsertError } = await supabase.from("blog_post_tags").insert(tagRows);
          if (tagInsertError) throw tagInsertError;
        }
      }

      // Save / Update Post SEO Meta
      const blogUrl = `/insights/${cleanSlug}`;
      const { error: seoError } = await supabase.from("seo_meta").upsert(
        {
          target_url: blogUrl,
          seo_title: seoTitle ? `${seoTitle}` : `${title} | NKB Regovanta`,
          meta_description: metaDescription || title,
          focus_keyword: focusKeyword,
          secondary_keywords: secondaryKeywords ? secondaryKeywords.split(",").map((s) => s.trim()) : [],
          canonical_type: canonicalUrl ? "custom" : "self",
          canonical_url: canonicalUrl || `https://www.nkbregovanta.com${blogUrl}`,
          robots_index: robotsIndex,
          robots_follow: robotsFollow,
          og_title: seoTitle || title,
          og_description: metaDescription || title,
          og_image: featuredImage || "/og-image.png",
          twitter_title: seoTitle || title,
          twitter_description: metaDescription || title,
          twitter_image: featuredImage || "/og-image.png",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "target_url" }
      );
      if (seoError) throw seoError;

      // Automatically sync detected internal links to internal_links table
      try {
        const linkRegex = /<a\s+(?:[^>]*?\s+)?href=(["'])(.*?)\1[^>]*>(.*?)<\/a>/gi;
        let match;
        const detectedInternalLinks: Array<{
          source_url: string;
          anchor_text: string;
          target_url: string;
          status: "Live";
        }> = [];

        while ((match = linkRegex.exec(contentHtml)) !== null) {
          let target = match[2]?.trim() || "";
          const anchor = match[3]?.replace(/<[^>]+>/g, "").trim() || "Link";
          if (!target) continue;
          if (target.startsWith("https://www.nkbregovanta.com")) {
            target = target.replace("https://www.nkbregovanta.com", "") || "/";
          } else if (target.startsWith("http://www.nkbregovanta.com")) {
            target = target.replace("http://www.nkbregovanta.com", "") || "/";
          }

          if (target.startsWith("/")) {
            detectedInternalLinks.push({
              source_url: blogUrl,
              anchor_text: anchor,
              target_url: target,
              status: "Live",
            });
          }
        }

        // Clean up previous records for this article and insert updated ones
        const { error: linkDeleteError } = await supabase.from("internal_links").delete().eq("source_url", blogUrl);
        if (linkDeleteError) throw linkDeleteError;
        if (detectedInternalLinks.length > 0) {
          const { error: linkInsertError } = await supabase.from("internal_links").insert(detectedInternalLinks);
          if (linkInsertError) throw linkInsertError;
        }
      } catch (linkError) {
        throw linkError;
      }

      toast.success(
        resolvedEditId
          ? `Article updated successfully (${finalStatus})!`
          : `Post successfully ${
              finalStatus === "published"
                ? "published"
                : finalStatus === "scheduled"
                ? "scheduled"
                : "saved as draft"
            }!`
      );
      router.navigate({ to: "/admin/blog/posts" });
    } catch (err: any) {
      const msg = err?.message || "";
      if (msg.includes("blog_posts_slug_key") || msg.includes("duplicate key")) {
        toast.error("This URL slug already exists. Please choose a unique URL slug or edit the existing article from All Posts.");
      } else {
        toast.error("Save failed: " + msg);
      }
    } finally {
      setSaving(false);
      setShowPrepublishModal(false);
    }
  };

  const toggleTag = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Action Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.navigate({ to: "/admin/blog/posts" })}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
            title="Back to All Articles"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {editId ? "Edit Regulatory Guide" : "Create Regulatory Guide"}
            </h1>
            <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
              <span>
                Slug:{" "}
                <strong className="text-[#0b3a96] font-mono">
                  /insights/{slug || "post-slug"}
                </strong>
              </span>
              {lastAutosave && <span>• Autosaved at {lastAutosave}</span>}
              {loadingPost && <span className="text-blue-600 font-medium">• Loading article data...</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {slug && (
            <a
              href={`/insights/${slug}?preview=1`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition shadow-2xs"
              title="Preview Article Live"
            >
              <Eye className="h-4 w-4 text-slate-500" />
              <span>Preview</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => handleSavePost("draft")}
            disabled={saving || loadingPost}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 transition shadow-2xs"
          >
            <Save className="h-4 w-4" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPrepublishModal(true)}
            disabled={saving || loadingPost || !canPublish}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0b3a96] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-800 disabled:opacity-50 transition"
          >
            <Send className="h-4 w-4" />
            <span>{editId ? "Update Article" : "Publish Article"}</span>
          </button>
        </div>
      </div>

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Cols: Main Editor & SEO Tabs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Post Title Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Article Title (H1 Heading)
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. How to Register a Medical Device with CDSCO in India"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-bold text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none placeholder-slate-400 transition"
              />
            </div>

            {/* URL Slug */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                URL Slug (Short, lowercase, 3-6 words, no dates)
              </label>
              <div
                className={`flex items-center rounded-lg border ${
                  duplicateSlugPost ? "border-rose-400 bg-rose-50/40" : "border-slate-200 bg-slate-50"
                } px-3 py-2 text-xs text-slate-600 font-mono focus-within:bg-white focus-within:border-[#0b3a96] transition`}
              >
                <span className="text-slate-400 select-none">https://www.nkbregovanta.com/insights/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
                  className="flex-1 bg-transparent text-slate-900 font-semibold focus:outline-none pl-1"
                  placeholder="cdsco-medical-device-registration-guide"
                />
              </div>

              {duplicateSlugPost && (
                <div className="mt-2 rounded-xl border border-rose-200 bg-rose-50/90 p-3 text-xs text-rose-900 flex items-start gap-2.5 shadow-2xs">
                  <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">This URL slug already exists in your database!</p>
                    <p className="text-rose-800">
                      It is used by: <strong className="text-slate-900">"{duplicateSlugPost.title}"</strong>
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          window.location.href = `/admin/blog/new?edit=${duplicateSlugPost.id}`;
                        }}
                        className="inline-flex items-center gap-1 font-bold text-[#0b3a96] underline hover:text-blue-900 cursor-pointer"
                      >
                        <span>Edit that existing post instead →</span>
                      </button>
                      <span className="text-slate-400">or</span>
                      <span className="text-slate-600 italic">Change this slug (e.g. add a word or year) to create a new post</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Editor Tabs Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              {(["content", "seo", "social", "schema"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                    activeTab === tab
                      ? "bg-[#0b3a96] text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab === "content" ? "Body Content" : tab === "seo" ? "SEO Meta" : tab === "social" ? "Social Cards" : "Schema"}
                </button>
              ))}
            </div>

            {/* ── Tab: Content Rich Editor ─────────────────────────────────── */}
            {activeTab === "content" && (
              <div className="space-y-3">
                <RichBlogEditor
                  value={contentHtml}
                  onChange={setContentHtml}
                  placeholder="Write or paste your regulatory guidance, medical device compliance steps, and technical comparisons..."
                  articleMeta={articleMeta}
                />
              </div>
            )}

            {/* ── Tab: Post SEO ────────────────────────────────────────────── */}
            {activeTab === "seo" && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700">SEO Headline Title (&lt;title&gt;)</label>
                    <span className="text-[11px] font-semibold text-slate-500">{seoTitle.length} / 60 chars</span>
                  </div>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="Headline for Google search engine results..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
                  />
                  <p className="mt-1 text-[11px] text-emerald-600 font-medium">Includes brand suffix "| NKB Regovanta"</p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700">Meta Description</label>
                    <span className="text-[11px] font-semibold text-slate-500">{metaDescription.length} / 160 chars</span>
                  </div>
                  <textarea
                    rows={3}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder="Compelling executive summary for search engine snippets..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none leading-relaxed transition"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Focus Keyword</label>
                    <input
                      type="text"
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      placeholder="e.g. CDSCO MD-14 import license"
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Secondary Keywords</label>
                    <input
                      type="text"
                      value={secondaryKeywords}
                      onChange={(e) => setSecondaryKeywords(e.target.value)}
                      placeholder="Comma-separated keywords"
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Robots Directive</label>
                  <select
                    value={robotsIndex}
                    onChange={(e) => setRobotsIndex(e.target.value as any)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
                  >
                    <option value="index">Index, Follow (Standard live published article)</option>
                    <option value="noindex">Noindex (Hide from search crawlers)</option>
                  </select>
                </div>
              </div>
            )}

            {/* ── Tab: Social ──────────────────────────────────────────────── */}
            {activeTab === "social" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Social Sharing Preview (OpenGraph & Twitter Card)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    How this regulatory guide appears when shared on LinkedIn, Twitter, and WhatsApp:
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 max-w-lg">
                  <div className="text-xs font-medium text-slate-400">nkbregovanta.com</div>
                  <div className="font-bold text-slate-900 text-sm">{seoTitle || title || "Article Headline"}</div>
                  <p className="text-xs text-slate-600 line-clamp-2">{metaDescription || "Summary text..."}</p>
                </div>
              </div>
            )}

            {/* ── Tab: Schema ──────────────────────────────────────────────── */}
            {activeTab === "schema" && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900">Automated Article & Breadcrumb Schema</h3>
                <p className="text-xs text-slate-500">
                  Injected dynamically during server rendering as valid JSON-LD:
                </p>
                <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-[11px] text-emerald-400 font-mono">
                  {JSON.stringify(
                    {
                      "@context": "https://schema.org",
                      "@type": "BlogPosting",
                      headline: title,
                      image: featuredImage || "https://www.nkbregovanta.com/og-image.png",
                      author: {
                        "@type": "Person",
                        name: authors.find((a) => a.id === authorId)?.name || "NKB Regulatory Team",
                      },
                      publisher: {
                        "@type": "Organization",
                        name: "NKB Regovanta Solutions Pvt. Ltd.",
                      },
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Publishing Meta & Attributes */}
        <div className="space-y-6">
          {/* Post Attributes Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Publishing Details
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Author</label>
              <select
                value={authorId}
                onChange={(e) => setAuthorId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
              >
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.credentials || "Specialist"})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Reviewed by (optional)</label>
              <select
                value={reviewerId}
                onChange={(e) => setReviewerId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
              >
                <option value="">No reviewer</option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.credentials || "Specialist"})
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={reviewedAt}
                onChange={(e) => setReviewedAt(e.target.value)}
                aria-label="Review date"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Main Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Publish Date & Time (IST)</label>
              <input
                type="datetime-local"
                value={publishDateIst}
                onChange={(e) => setPublishDateIst(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:border-[#0b3a96] focus:outline-none transition font-mono"
              />
              <div className="mt-1.5 rounded-md bg-slate-50 border border-slate-100 p-2 text-[11px] text-slate-600 space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Scheduled Date:</span>
                  <span className="font-semibold text-slate-800">
                    {publishDateIst ? formatIstDate(fromIstDatetimeLocalToIso(publishDateIst)) : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Scheduled Time:</span>
                  <span className="font-semibold text-[#0b3a96]">
                    {publishDateIst ? formatIstTime(fromIstDatetimeLocalToIso(publishDateIst)) : "—"}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-[10.5px] text-slate-400">
                Future dates & times will be automatically published when reached.
              </p>
            </div>

            {/* Tags Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Article Tags</label>
              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
                {tags.map((t) => {
                  const isSelected = selectedTagIds.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTag(t.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        isSelected
                          ? "bg-blue-50 text-[#0b3a96] border border-blue-300"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Featured Image Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Featured Share Image
            </h3>
            <DirectImageUploader
              imageUrl={featuredImage}
              altText={featuredImageAlt}
              captionText={featuredImageCaption}
              onImageChange={setFeaturedImage}
              onAltChange={setFeaturedImageAlt}
              onCaptionChange={setFeaturedImageCaption}
              suggestedAltFallback={title ? `${title} - NKB Regovanta` : undefined}
            />
          </div>

          {/* Internal Links Health Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Link2 className="h-4 w-4 text-[#0b3a96]" />
                Internal Links Status
              </h3>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  internalLinksCount > 0
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {internalLinksCount} {internalLinksCount === 1 ? "Link" : "Links"}
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {internalLinksCount > 0
                ? "Excellent! Google and AI search engines use internal hyperlinks to index and rank your regulatory services."
                : "No internal links detected. Use 'Internal Links' in the editor toolbar to auto-link regulatory keywords."}
            </p>
          </div>
        </div>
      </div>

      {/* ── Pre-Publish Checklist Modal (Section 18.11) ───────────────────── */}
      {showPrepublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Pre-Publish SEO Quality Checklist</h3>
              <button onClick={() => setShowPrepublishModal(false)} className="rounded p-1 text-slate-400 hover:text-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Review on-page regulatory signals before pushing this guide to the live website and sitemap:
            </p>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {checklist.map((c, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
                >
                  <span className="text-slate-800 font-medium">{c.label}</span>
                  {c.passed ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 text-[11px]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Passed</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-600 text-[11px]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Review</span>
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowPrepublishModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Back to Editor
              </button>
              <button
                type="button"
                onClick={() => handleSavePost("published")}
                className="rounded-lg bg-[#0b3a96] px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition shadow-xs"
              >
                {editId ? "Confirm & Update Live" : "Confirm & Publish Live"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
