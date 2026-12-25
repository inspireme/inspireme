import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { formatBlogDate, getBlogPostBySlug, getBlogPosts, getReadingTime } from "@/lib/data/blog";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";

type BlogParams = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: BlogParams }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: "Article",
    };
  }

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: {
      canonical: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.published_at ?? undefined,
      images: [post.cover_image_url ?? siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt ?? undefined,
      images: [post.cover_image_url ?? siteConfig.ogImage],
    },
  };
}

export default function BlogArticlePage({ params }: { params: BlogParams }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: { params: BlogParams }) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getBlogPostBySlug(slug), getBlogPosts()]);

  if (!post) notFound();

  const related = posts.filter((item) => item.id !== post.id).slice(0, 3);
  const paragraphs = (post.content ?? "").split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);

  return (
    <article className="bg-background">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt ?? undefined,
          image: post.cover_image_url
            ? [post.cover_image_url]
            : [`${siteConfig.url}${siteConfig.ogImage}`],
          datePublished: post.published_at || post.created_at || undefined,
          dateModified: post.published_at || post.created_at || undefined,
          author: {
            "@type": "Organization",
            name: siteConfig.name,
          },
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
          },
          mainEntityOfPage: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
        }}
      />
      <header className="border-b border-border/40 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">{post.category ?? "Uncategorized"}</p>
          <h1 className="[font-family:var(--font-display),Georgia,serif] mt-4 text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/60">
            <span>Inspire Me Coaching Community</span>
            <span aria-hidden="true">·</span>
            <span>{formatBlogDate(post)}</span>
            <span aria-hidden="true">·</span>
            <span>{getReadingTime(post.content)}</span>
          </div>
        </div>
      </header>

      {post.cover_image_url && (
        <div className="mx-auto max-w-5xl px-6 py-10">
          <Image src={post.cover_image_url} alt="" width={1600} height={900} unoptimized loading="lazy" className="aspect-[16/9] w-full rounded-md border border-border/60 object-cover" />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-10 border-y border-border/50 py-5">
          <p className="text-sm font-semibold">By Inspire Me Coaching Community</p>
        </div>
        <div className="space-y-6 text-lg leading-8 text-foreground/80">
          {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>)}
        </div>
        <div className="mt-10 flex items-center gap-3 border-t border-border/50 pt-6 text-sm">
          <span className="font-semibold">Share:</span>
          {/* TODO: replace placeholder share links with real social share URLs */}
          <a href="#" className="hover:text-primary">LinkedIn</a>
          <a href="#" className="hover:text-primary">Instagram</a>
          <a href="#" className="hover:text-primary">YouTube</a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border/40 bg-[#EAE5DA]/40 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium">Related Posts</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/blog/${item.slug}`} className="group rounded-md border border-border bg-background p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{item.category}</p>
                  <h3 className="[font-family:var(--font-display),Georgia,serif] mt-3 text-[24px] font-medium leading-8">{item.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-primary">Read <ArrowRight className="size-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
