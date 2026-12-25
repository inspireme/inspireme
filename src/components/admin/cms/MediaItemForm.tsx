"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import type { MediaItem } from "@/lib/data/media";
import { saveMediaItem } from "@/app/admin/media/actions";
import ImageUrlField from "./ImageUrlField";

const fieldClass = "mt-1 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2 text-sm";
const mediaTypes = ["interview", "podcast", "article", "social"] as const;

export default function MediaItemForm({ item }: { item?: MediaItem }) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await saveMediaItem(formData);
      if (!result.ok) {
        setMessage(result.error ?? "Could not save this media item.");
        return;
      }
      setMessage("Media item saved.");
      if (result.id && !item) {
        router.replace(`/admin/media/${result.id}/edit`);
      }
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-lg border border-[#D5D1C7] bg-white p-6">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium">
          Title
          <input name="title" required maxLength={300} defaultValue={item?.title ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Type
          <select name="type" required defaultValue={item?.type ?? "interview"} className={fieldClass}>
            {mediaTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">
          URL
          <input name="url" type="url" required defaultValue={item?.url ?? ""} className={fieldClass} />
        </label>
        <ImageUrlField
          name="thumbnail_url"
          label="Thumbnail URL"
          defaultValue={item?.thumbnail_url ?? ""}
        />
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input name="published" type="checkbox" defaultChecked={item?.published ?? true} />
          Published
        </label>
        <label className="text-sm font-medium">
          Sort order
          <input name="sort_order" type="number" step={1} defaultValue={item?.sort_order ?? 0} className={`${fieldClass} w-28`} />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E] disabled:opacity-60"
        >
          {pending ? "Saving..." : item ? "Save changes" : "Create media item"}
        </button>
        {message && <p role="status" className={`text-sm ${message === "Media item saved." ? "text-green-800" : "text-red-700"}`}>{message}</p>}
      </div>
    </form>
  );
}
