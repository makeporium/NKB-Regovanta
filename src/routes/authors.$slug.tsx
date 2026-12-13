import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { supabase } from "@/lib/supabase";

// DEV-12: author profile page. Every post links its byline here. Authors are managed in the admin area
// (authors table); an author page exists for each active author.

interface AuthorProfile {
  id: string;
  name: string;
  slug: string;
  bio: string | null;
  credentials: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
}

interface AuthorPost {
  slug: string;
  title: string;
  excerpt: string | null;
  publish_date_ist: string | null;
}

const ORIGIN = "https://www.nkbregovanta.com";

export const Route = createFileRoute("/authors/$slug")({
  loader: async ({ params }) => {
    const { data: author } = await supabase
      .from("authors")
      .select("id, name, slug, bio, credentials, photo_url, linkedin_url")
      .eq("slug", params.slug)
      .eq("is_active", true)
      .maybeSingle();
    if (!author) throw notFound();

    // No featured_image here on purpose: keep the payload small.
    const { data: posts } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt, publish_date_ist")
      .eq("author_id", author.id)
      .eq("status", "published")
      .order("publish_date_ist", { ascending: false })
      .limit(60);

    return { author: author as AuthorProfile, posts: (posts || []) as AuthorPost[] };
  },
  head: ({ loaderData, params }) => {
    const author = loaderData?.author;
    const name = author?.name ?? "Author";
    const description =
      (author?.bio && author.bio.slice(0, 155)) ||
      `${name} writes regulatory affairs and quality guidance for medical device and IVD manufacturers at NKB Regovanta.`;
    const url = `${ORIGIN}/authors/${params.slug}`;
    return {
      meta: [
        { title: `${name} | Regulatory Author | NKB Regovanta` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} | NKB Regovanta` },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "profile" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">Author not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        We could not find that author. Browse all <Link to="/insights" className="font-semibold text-accent hover:underline">insights</Link>.
      </p>
    </section>
  ),
  component: AuthorPage,
});

function AuthorPage() {
  const { author, posts } = Route.useLoaderData();
  const url = `${ORIGIN}/authors/${author.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: author.name,
      url,
      ...(author.credentials ? { jobTitle: author.credentials } : {}),
      ...(author.photo_url ? { image: author.photo_url.startsWith("http") ? author.photo_url : `${ORIGIN}${author.photo_url}` } : {}),
      ...(author.linkedin_url ? { sameAs: [author.linkedin_url] } : {}),
      worksFor: { "@id": `${ORIGIN}/#organization` },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-surface pt-5 pb-6 lg:pt-6 lg:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Author</p>
          <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-center">
            {author.photo_url && (
              <img
                src={author.photo_url}
                alt={author.name}
                width={96}
                height={96}
                className="h-24 w-24 rounded-full border border-border bg-white object-contain p-1"
              />
            )}
            <div>
              <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{author.name}</h1>
              {author.credentials && <p className="mt-1 text-sm font-semibold text-accent">{author.credentials}</p>}
              {author.linkedin_url && (
                <a
                  href={author.linkedin_url}
                  target="_blank"
                  rel="noreferrer me"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                </a>
              )}
            </div>
          </div>
          {author.bio && <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{author.bio}</p>}
        </div>
      </section>

      <section className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy">Articles by {author.name}</h2>
          {posts.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">No published articles yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-white">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link to={`/insights/${post.slug}` as "/"} className="block p-4 hover:bg-surface">
                    <span className="block text-sm font-semibold text-navy">{post.title}</span>
                    {post.excerpt && <span className="mt-1 line-clamp-2 block text-xs text-muted-foreground">{post.excerpt}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
