"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import type { Achievement } from "@/lib/data/achievements";
import { saveAchievement } from "@/app/admin/achievements/actions";
import ImageUrlField from "./ImageUrlField";

const fieldClass = "mt-1 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2 text-sm";
const categories = ["speaking", "running", "certificates"] as const;

export default function AchievementForm({
  achievement,
}: {
  achievement?: Achievement;
}) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await saveAchievement(formData);
      if (!result.ok) {
        setMessage(result.error ?? "Could not save this achievement.");
        return;
      }
      setMessage("Achievement saved.");
      if (result.id && !achievement) {
        router.replace(`/admin/achievements/${result.id}/edit`);
      }
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-lg border border-[#D5D1C7] bg-white p-6">
      <input type="hidden" name="id" value={achievement?.id ?? ""} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <label className="text-sm font-medium">
          Category
          <select name="category" required defaultValue={achievement?.category ?? "running"} className={fieldClass}>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">
          Title
          <input name="title" required maxLength={300} defaultValue={achievement?.title ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Subtitle
          <input name="subtitle" maxLength={10000} defaultValue={achievement?.subtitle ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Date label
          <input name="date_label" maxLength={10000} defaultValue={achievement?.date_label ?? ""} className={fieldClass} placeholder="TBD" />
        </label>
        <label className="text-sm font-medium">
          Distance or result
          <input name="distance_or_result" maxLength={10000} defaultValue={achievement?.distance_or_result ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Location
          <input name="location" maxLength={10000} defaultValue={achievement?.location ?? ""} className={fieldClass} />
        </label>
        <div className="md:col-span-2 xl:col-span-3">
          <ImageUrlField name="image_url" label="Image URL" defaultValue={achievement?.image_url ?? ""} />
        </div>
        <label className="text-sm font-medium md:col-span-2 xl:col-span-3">
          Story
          <textarea name="story" rows={4} maxLength={10000} defaultValue={achievement?.story ?? ""} className={fieldClass} />
        </label>
        <label className="text-sm font-medium md:col-span-2 xl:col-span-3">
          Lesson
          <textarea name="lesson" rows={3} maxLength={10000} defaultValue={achievement?.lesson ?? ""} className={fieldClass} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input name="is_upcoming" type="checkbox" defaultChecked={achievement?.is_upcoming ?? false} />
          Upcoming
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input name="is_featured" type="checkbox" defaultChecked={achievement?.is_featured ?? false} />
          Featured
        </label>
        <label className="text-sm font-medium">
          Sort order
          <input name="sort_order" type="number" step={1} defaultValue={achievement?.sort_order ?? 0} className={`${fieldClass} w-28`} />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E] disabled:opacity-60"
        >
          {pending ? "Saving..." : achievement ? "Save changes" : "Create achievement"}
        </button>
        {message && <p role="status" className={`text-sm ${message === "Achievement saved." ? "text-green-800" : "text-red-700"}`}>{message}</p>}
      </div>
    </form>
  );
}
