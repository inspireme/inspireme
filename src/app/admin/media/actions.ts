"use server";

import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { formBoolean, mediaItemInputSchema, optionalValue } from "@/lib/validations/cms";

export type CmsActionResult = { ok?: true; error?: string; id?: string };

function formString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

export async function saveMediaItem(formData: FormData): Promise<CmsActionResult> {
  const parsed = mediaItemInputSchema.safeParse({
    id: optionalValue(formString(formData, "id")) ?? undefined,
    title: formString(formData, "title"),
    type: formString(formData, "type"),
    url: formString(formData, "url"),
    thumbnail_url: formString(formData, "thumbnail_url"),
    published: formBoolean(formData.get("published")),
    sort_order: Number(formData.get("sort_order") ?? 0),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the media details." };
  }

  const { supabase } = await requireAdminUser();
  const { id, ...values } = parsed.data;
  const mediaItem = {
    ...values,
    url: optionalValue(values.url),
    thumbnail_url: optionalValue(values.thumbnail_url),
  };
  const result = id
    ? await supabase.from("media_items").update(mediaItem).eq("id", id).select("id").maybeSingle()
    : await supabase.from("media_items").insert(mediaItem).select("id").maybeSingle();

  if (result.error) {
    return { error: `Could not save this media item: ${result.error.message}` };
  }
  if (!result.data) {
    return { error: "This media item no longer exists. Refresh the page and try again." };
  }

  revalidatePath("/admin/media");
  revalidatePath("/contact");
  revalidatePath(`/admin/media/${result.data.id}/edit`);
  return { ok: true, id: result.data.id };
}

export async function deleteMediaItem(formData: FormData): Promise<CmsActionResult> {
  const id = formString(formData, "id");
  const parsedId = mediaItemInputSchema.shape.id.safeParse(id);
  if (!parsedId.success) {
    return { error: "Invalid media item ID." };
  }

  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("media_items")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    return { error: `Could not delete this media item: ${error.message}` };
  }
  if (!data) return { error: "This media item no longer exists. Refresh the page and try again." };

  revalidatePath("/admin/media");
  revalidatePath("/contact");
  return { ok: true };
}
