import Link from "next/link";
import type { BlogPost } from "@/lib/data/blog";
import { deleteBlogPost } from "@/app/admin/blog/actions";
import DeleteContentButton from "./cms/DeleteContentButton";

function formatCreatedAt(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function BlogManager({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="mt-8 overflow-hidden rounded-lg border border-[#D5D1C7] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2D9] px-5 py-4">
        <div>
          <h2 className="font-serif text-xl font-medium">Posts ({posts.length})</h2>
          <p className="mt-1 text-sm text-[#707064]">Manage drafts and published articles.</p>
        </div>
        <Link href="/admin/blog/new" className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E]">
          Create post
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#F5F1E8] text-xs uppercase tracking-wide text-[#707064]">
            <tr>
              <th className="px-5 py-3 font-semibold">Title</th>
              <th className="px-5 py-3 font-semibold">Status / Category</th>
              <th className="px-5 py-3 font-semibold">Created</th>
              <th className="px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E2D9]">
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="px-5 py-4">
                  <p className="font-medium">{post.title}</p>
                  <p className="mt-1 text-xs text-[#707064]">/{post.slug}</p>
                </td>
                <td className="px-5 py-4">
                  <span className={`font-semibold ${post.published ? "text-green-800" : "text-[#707064]"}`}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="ml-2 text-[#707064]">{post.category ?? "Uncategorized"}</span>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-[#707064]">{formatCreatedAt(post.created_at)}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/blog/${post.id}/edit`} className="font-semibold underline underline-offset-2 hover:text-[#77775B]">Edit</Link>
                    <DeleteContentButton id={post.id} title={post.title} action={deleteBlogPost} />
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-[#707064]">No posts yet. Create a draft to get started.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
