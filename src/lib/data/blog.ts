import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mockBlogPosts } from "./mock-content";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  published: boolean | null;
  published_at: string | null;
  created_at: string | null;
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.warn(`Using sample blog content because Supabase returned an error: ${error.message}`);
    return mockBlogPosts.filter((post) => post.published);
  }

  return data?.length ? (data as BlogPost[]) : mockBlogPosts.filter((post) => post.published);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.warn(`Using sample blog content because Supabase returned an error: ${error.message}`);
    return mockBlogPosts.find((post) => post.published && post.slug === slug) ?? null;
  }

  return (data as BlogPost | null) ??
    mockBlogPosts.find((post) => post.published && post.slug === slug) ??
    null;
}

export function formatBlogDate(post: Pick<BlogPost, "published_at" | "created_at">) {
  const date = post.published_at || post.created_at;
  if (!date) return "Date to be confirmed";

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function getReadingTime(content: string | null) {
  const wordCount = (content ?? "").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}
