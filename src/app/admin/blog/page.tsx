import { requireAdminUser } from "@/lib/supabase/require-admin";
import BlogManager from "@/components/admin/BlogManager";
import type { BlogPost } from "@/lib/data/blog";

export default async function AdminBlogPage() {
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load blog posts: ${error.message}`);
  }

  return (
    <div>
      <p className="text-sm text-[#707064]">Write and publish community articles</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Blog</h1>
      <BlogManager posts={(data ?? []) as BlogPost[]} />
    </div>
  );
}
