import Link from "next/link";
import { notFound } from "next/navigation";
import BlogPostForm from "@/components/admin/cms/BlogPostForm";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import type { BlogPost } from "@/lib/data/blog";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load this blog post: ${error.message}`);
  }
  if (!data) notFound();

  const post = data as BlogPost;
  return (
    <div>
      <Link href="/admin/blog" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All posts
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Edit blog post</h1>
      <p className="mt-2 text-sm text-[#707064]">{post.title}</p>
      <div className="mt-8">
        <BlogPostForm key={post.id} post={post} />
      </div>
    </div>
  );
}
