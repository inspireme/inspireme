import Link from "next/link";
import BlogPostForm from "@/components/admin/cms/BlogPostForm";

export default function NewBlogPostPage() {
  return (
    <div>
      <Link href="/admin/blog" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All posts
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Create blog post</h1>
      <p className="mt-2 text-sm text-[#707064]">Drafts stay private until published.</p>
      <div className="mt-8">
        <BlogPostForm />
      </div>
    </div>
  );
}
