import { z } from "zod";
import { achievementCategories } from "@/lib/data/achievements";
import { mediaTypes } from "@/lib/data/media";

const optionalText = z.string().trim().max(10000);
const optionalUrl = z.string().trim().max(2048).refine(
  (value) => value === "" || z.url().safeParse(value).success,
  "Enter a valid URL.",
);
const requiredUrl = z.string().trim().min(1, "Enter a URL.").max(2048).refine(
  (value) => z.url().safeParse(value).success,
  "Enter a valid URL.",
);

export const blogPostInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(300),
  slug: z.string().trim().max(300).optional(),
  category: z.string().trim().max(100),
  excerpt: z.string().trim().max(2000),
  content: z.string().trim().max(100000),
  cover_image_url: optionalUrl,
  published: z.boolean(),
  published_at: z.string().trim().max(40).refine(
    (value) => value === "" || z.iso.datetime().safeParse(value).success,
    "Enter a valid publication date.",
  ),
});

export const achievementInputSchema = z.object({
  id: z.string().uuid().optional(),
  category: z.enum(achievementCategories),
  title: z.string().trim().min(1).max(300),
  subtitle: optionalText,
  date_label: optionalText,
  distance_or_result: optionalText,
  location: optionalText,
  story: optionalText,
  lesson: optionalText,
  image_url: optionalUrl,
  is_upcoming: z.boolean(),
  is_featured: z.boolean(),
  sort_order: z.number().int().min(-100000).max(100000),
});

export const mediaItemInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(300),
  type: z.enum(mediaTypes),
  url: requiredUrl,
  thumbnail_url: optionalUrl,
  published: z.boolean(),
  sort_order: z.number().int().min(-100000).max(100000),
});

export function slugify(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formBoolean(value: FormDataEntryValue | null) {
  return value === "on" || value === "true";
}

export function optionalValue(value: string) {
  return value.trim() || null;
}
