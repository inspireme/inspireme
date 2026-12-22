import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../../../lib/blog-data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const post = blogPosts.find((item) => item.slug === slug);
    return {
      title: post ? `${post.title} | Inspire Me Coaching Community` : "Article",
    } satisfies Metadata;
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="bg-background px-6 py-24 text-center">
        <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-4xl">Article not found</h1>
        <Link href="/blog" className="mt-6 inline-flex border-b border-foreground pb-1 text-sm font-semibold">Return to the journal</Link>
      </section>
    );
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <article className="bg-background">
      <header className="border-b border-border/40 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">{post.category}</p>
          <h1 className="[font-family:var(--font-playfair),Georgia,serif] mt-4 text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/60">
            <span>Inspire Me Coaching Community</span>
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* TODO: replace with the real article hero image */}
        <Image src={post.thumbnail} alt="" width={1600} height={900} className="aspect-[16/9] w-full rounded-md border border-border/60 object-cover" />
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-16">
        <div className="mb-10 border-y border-border/50 py-5">
          <p className="text-sm font-semibold">By Inspire Me Coaching Community</p>
          <p className="mt-1 text-sm text-foreground/60">Human Potential Coach · Public Speaker · Endurance Runner</p>
        </div>
        <div className="space-y-6 text-lg leading-8 text-foreground/80">
          {post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="mt-10 flex items-center gap-3 border-t border-border/50 pt-6 text-sm">
          <span className="font-semibold">Share:</span>
          {/* TODO: replace placeholder share links with real social share URLs */}
          <a href="#" className="hover:text-primary">LinkedIn</a>
          <a href="#" className="hover:text-primary">Instagram</a>
          <a href="#" className="hover:text-primary">YouTube</a>
        </div>
      </div>

      <section className="border-t border-border/40 bg-[#EAE5DA]/40 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl font-medium">Related Posts</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="group rounded-md border border-border bg-background p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{item.category}</p>
                <h3 className="[font-family:var(--font-playfair),Georgia,serif] mt-3 text-[24px] font-medium leading-8">{item.title}</h3>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-primary">Read <ArrowRight className="size-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
