import type { Metadata } from "next";
import { Suspense } from "react";
import BlogListing from "../../components/site/blog/BlogListing";
import { formatBlogDate, getBlogPosts, getReadingTime } from "@/lib/data/blog";
import { BlogListingSkeleton } from "@/components/motion/ContentSkeletons";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Ideas and reflections on human potential, discipline, resilience, personal growth, and endurance.",
};

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogListingSkeleton />}>
      <BlogPageContent />
    </Suspense>
  );
}

async function BlogPageContent() {
  const posts = await getBlogPosts();
  const publicPosts = posts.map((post) => ({
    ...post,
    category: post.category ?? "Uncategorized",
    excerpt: post.excerpt ?? "",
    content: post.content ?? "",
    date: formatBlogDate(post),
    readingTime: getReadingTime(post.content),
  }));
  return <BlogListing posts={publicPosts} />;
}
