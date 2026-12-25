"use server";

import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { achievementInputSchema, formBoolean, optionalValue } from "@/lib/validations/cms";

export type CmsActionResult = { ok?: true; error?: string; id?: string };

function formString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

export async function saveAchievement(formData: FormData): Promise<CmsActionResult> {
  const input = {
    id: optionalValue(formString(formData, "id")) ?? undefined,
    category: formString(formData, "category"),
    title: formString(formData, "title"),
    subtitle: formString(formData, "subtitle"),
    date_label: formString(formData, "date_label"),
    distance_or_result: formString(formData, "distance_or_result"),
    location: formString(formData, "location"),
    story: formString(formData, "story"),
    lesson: formString(formData, "lesson"),
    image_url: formString(formData, "image_url"),
    is_upcoming: formBoolean(formData.get("is_upcoming")),
    is_featured: formBoolean(formData.get("is_featured")),
    sort_order: Number(formData.get("sort_order") ?? 0),
  };
  const parsed = achievementInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the achievement details." };
  }

  const { supabase } = await requireAdminUser();
  const { id, ...values } = parsed.data;
  const achievement = {
    ...values,
    subtitle: optionalValue(values.subtitle),
    date_label: optionalValue(values.date_label),
    distance_or_result: optionalValue(values.distance_or_result),
    location: optionalValue(values.location),
    story: optionalValue(values.story),
    lesson: optionalValue(values.lesson),
    image_url: optionalValue(values.image_url),
  };

  if (achievement.is_featured) {
    let featuredQuery = supabase
      .from("achievements")
      .update({ is_featured: false });
    if (id) featuredQuery = featuredQuery.neq("id", id);
    const { error: clearError } = await featuredQuery;
    if (clearError) {
      return { error: `Could not update the featured achievement: ${clearError.message}` };
    }
  }

  const result = id
    ? await supabase.from("achievements").update(achievement).eq("id", id).select("id").maybeSingle()
    : await supabase.from("achievements").insert(achievement).select("id").maybeSingle();

  if (result.error) {
    return { error: `Could not save this achievement: ${result.error.message}` };
  }
  if (!result.data) {
    return { error: "This achievement no longer exists. Refresh the page and try again." };
  }

  revalidatePath("/admin/achievements");
  revalidatePath("/achievements");
  revalidatePath(`/admin/achievements/${result.data.id}/edit`);
  return { ok: true, id: result.data.id };
}

export async function deleteAchievement(formData: FormData): Promise<CmsActionResult> {
  const id = formString(formData, "id");
  const parsedId = achievementInputSchema.shape.id.safeParse(id);
  if (!parsedId.success) {
    return { error: "Invalid achievement ID." };
  }

  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("achievements")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    return { error: `Could not delete this achievement: ${error.message}` };
  }
  if (!data) return { error: "This achievement no longer exists. Refresh the page and try again." };

  revalidatePath("/admin/achievements");
  revalidatePath("/achievements");
  return { ok: true };
}
