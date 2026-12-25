"use server";

import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { blogPostInputSchema, formBoolean, optionalValue, slugify } from "@/lib/validations/cms";

export type CmsActionResult = { ok?: true; error?: string; id?: string };

function formString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

function blogValues(formData: FormData) {
  const publishedAt = formString(formData, "published_at").trim();
  return {
    id: optionalValue(formString(formData, "id")) ?? undefined,
    title: formString(formData, "title"),
    slug: formString(formData, "slug"),
    category: formString(formData, "category"),
    excerpt: formString(formData, "excerpt"),
    content: formString(formData, "content"),
    cover_image_url: formString(formData, "cover_image_url"),
    published: formBoolean(formData.get("published")),
    published_at: publishedAt
      ? publishedAt.length === 16
        ? `${publishedAt}:00Z`
        : publishedAt
      : "",
  };
}

export async function saveBlogPost(formData: FormData): Promise<CmsActionResult> {
  const parsed = blogPostInputSchema.safeParse(blogValues(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the post details." };
  }

  const { supabase } = await requireAdminUser();
  const { id, ...values } = parsed.data;
  const post = {
    ...values,
    slug: slugify(values.slug?.trim() || values.title),
    category: optionalValue(values.category),
    excerpt: optionalValue(values.excerpt),
    content: optionalValue(values.content),
    cover_image_url: optionalValue(values.cover_image_url),
    published_at: optionalValue(values.published_at),
  };

  if (!post.slug) {
    return { error: "Enter a title that can be used to create a URL slug." };
  }

  let duplicateQuery = supabase
    .from("blog_posts")
    .select("id")
    .eq("slug", post.slug);
  if (id) duplicateQuery = duplicateQuery.neq("id", id);
  const { data: duplicate, error: duplicateError } = await duplicateQuery.maybeSingle();
  if (duplicateError) {
    return { error: `Could not check the post slug: ${duplicateError.message}` };
  }
  if (duplicate) {
    return { error: "That slug is already in use. Choose a different slug." };
  }

  const result = id
    ? await supabase.from("blog_posts").update(post).eq("id", id).select("id").maybeSingle()
    : await supabase.from("blog_posts").insert(post).select("id").maybeSingle();

  if (result.error) {
    if (result.error.code === "23505") {
      return { error: "That slug is already in use. Choose a different slug." };
    }
    return { error: `Could not save this post: ${result.error.message}` };
  }
  if (!result.data) {
    return { error: "This post no longer exists. Refresh the page and try again." };
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath(`/admin/blog/${result.data.id}/edit`);
  return { ok: true, id: result.data.id };
}

export async function deleteBlogPost(formData: FormData): Promise<CmsActionResult> {
  const id = formString(formData, "id");
  const parsedId = blogPostInputSchema.shape.id.safeParse(id);
  if (!parsedId.success) {
    return { error: "Invalid post ID." };
  }

  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    return { error: `Could not delete this post: ${error.message}` };
  }
  if (!data) return { error: "This post no longer exists. Refresh the page and try again." };

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  return { ok: true };
}
