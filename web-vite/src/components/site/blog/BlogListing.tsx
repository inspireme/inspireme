"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import Reveal from "@/components/motion/Reveal";

export type PublicBlogPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  date: string;
  readingTime: string;
};

export default function BlogListing({ posts }: { posts: PublicBlogPost[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(posts.map((post) => post.category))];
  const featured = posts[0];
  const filtered = category === "All"
    ? posts.slice(1)
    : posts.filter((post) => post.category === category);

  return (
    <>
      <header className="border-b border-border/40 bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Journal &amp; Reflections</p>
          <h1 className="[font-family:var(--font-display),Georgia,serif] mt-4 max-w-3xl text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Field notes on discipline, endurance, and human potential.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-foreground/60">
            Practical essays shaped by coaching conversations, long desert miles, and the quiet work of personal growth.
          </p>
          {posts.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-sm px-4 py-2 text-sm font-semibold ${category === item ? "bg-primary text-primary-foreground" : "border border-border text-foreground/60 hover:text-foreground"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {category === "All" && featured && (
        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6">
            <FadeUp as="article" className="rounded-md border border-border bg-[#EAE5DA]/50 p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {featured.cover_image_url && (
                  <div className="overflow-hidden rounded-md border border-border/60 lg:col-span-6">
                    <Image src={featured.cover_image_url} alt="" width={1200} height={900} unoptimized loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </div>
                )}
                <div className={`flex flex-col gap-4 ${featured.cover_image_url ? "lg:col-span-6" : "lg:col-span-12"}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Featured · {featured.category} · {featured.date} · {featured.readingTime}</p>
                  <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">{featured.title}</h2>
                  <p className="text-base leading-[26px] text-foreground/60">{featured.excerpt}</p>
                  <Link href={`/blog/${featured.slug}`} className="mt-2 inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold">
                    Read Article <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>
      )}

      <section className="border-t border-border/40 bg-[#EAE5DA]/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" staggerChildren={0.08}>
            {filtered.map((post) => (
              <article key={post.id} className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-border bg-background transition-colors duration-300 hover:border-primary">
                <div>
                  {post.cover_image_url && (
                    <div className="overflow-hidden">
                      <Image src={post.cover_image_url} alt="" width={800} height={450} unoptimized loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-400 motion-safe:group-hover:scale-[1.03]" />
                    </div>
                  )}
                  <div className="flex flex-col gap-3 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60 transition-colors group-hover:bg-primary/15">{post.category}</span>
                      <span className="text-xs text-foreground/60">{post.readingTime}</span>
                    </div>
                    <h3 className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">{post.title}</h3>
                    <p className="text-sm leading-[22px] text-foreground/60">{post.excerpt}</p>
                  </div>
                </div>
                <footer className="flex items-center justify-between border-t border-border/40 px-6 py-4">
                  <span className="text-sm text-foreground/60">{post.date}</span>
                  <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary">
                    Read <ArrowRight className="size-4" />
                  </Link>
                </footer>
              </article>
            ))}
            {posts.length === 0 && (
              <p className="rounded-md border border-border bg-background p-8 text-sm text-foreground/60 md:col-span-2 lg:col-span-3">
              No articles have been published yet. Please check back soon.
              </p>
            )}
            {posts.length > 0 && category !== "All" && filtered.length === 0 && (
              <p className="rounded-md border border-border bg-background p-8 text-sm text-foreground/60 md:col-span-2 lg:col-span-3">
              No published articles in this category yet.
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
