import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/data/blog";
import { siteConfig } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const routes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/story`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/programs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/achievements`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  return [
    ...routes,
    ...posts.map((post) => {
      const lastModified = post.published_at || post.created_at;
      return {
        url: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      };
    }),
  ];
}
