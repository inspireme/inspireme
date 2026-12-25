"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import type { BlogPost } from "@/lib/data/blog";
import { saveBlogPost } from "@/app/admin/blog/actions";
import ImageUrlField from "./ImageUrlField";

const fieldClass = "mt-1 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2 text-sm";

function makeSlug(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function BlogPostForm({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(post?.slug));
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await saveBlogPost(formData);
      if (!result.ok) {
        setMessage(result.error ?? "Could not save this post.");
        return;
      }

      setMessage("Post saved.");
      if (result.id && !post) {
        router.replace(`/admin/blog/${result.id}/edit`);
      }
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-lg border border-[#D5D1C7] bg-white p-6">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium">
          Title
          <input
            name="title"
            required
            maxLength={300}
            defaultValue={post?.title ?? ""}
            className={fieldClass}
            onChange={(event) => {
              if (!slugEdited) setSlug(makeSlug(event.currentTarget.value));
            }}
          />
        </label>
        <label className="text-sm font-medium">
          Slug
          <input
            name="slug"
            maxLength={300}
            value={slug}
            onChange={(event) => {
              setSlugEdited(true);
              setSlug(event.currentTarget.value);
            }}
            className={fieldClass}
            placeholder="Generated from the title if blank"
          />
        </label>
        <label className="text-sm font-medium">
          Category
          <input name="category" maxLength={100} defaultValue={post?.category ?? ""} className={fieldClass} />
        </label>
        <ImageUrlField
          name="cover_image_url"
          label="Cover image URL"
          defaultValue={post?.cover_image_url ?? ""}
        />
      </div>
      <label className="text-sm font-medium">
        Excerpt
        <textarea name="excerpt" maxLength={2000} rows={3} defaultValue={post?.excerpt ?? ""} className={fieldClass} />
      </label>
      <label className="text-sm font-medium">
        Content
        <textarea name="content" maxLength={100000} rows={12} defaultValue={post?.content ?? ""} className={fieldClass} />
      </label>
      <div className="flex flex-wrap items-end gap-5">
        <label className="text-sm font-medium">
          Publication date and time (UTC)
          <input
            name="published_at"
            type="datetime-local"
            defaultValue={post?.published_at?.slice(0, 16) ?? ""}
            className={fieldClass}
          />
        </label>
        <label className="flex items-center gap-2 pb-2 text-sm font-medium">
          <input name="published" type="checkbox" defaultChecked={post?.published ?? false} />
          Published
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E] disabled:opacity-60"
        >
          {pending ? "Saving..." : post ? "Save changes" : "Create post"}
        </button>
        {message && <p role="status" className={`text-sm ${message === "Post saved." ? "text-green-800" : "text-red-700"}`}>{message}</p>}
      </div>
    </form>
  );
}
