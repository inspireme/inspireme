import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mockMediaItems } from "./mock-content";

export const mediaTypes = ["interview", "podcast", "article", "social"] as const;
export type MediaType = (typeof mediaTypes)[number];

export type MediaItem = {
  id: string;
  title: string;
  type: MediaType | null;
  url: string;
  thumbnail_url: string | null;
  published: boolean | null;
  sort_order: number | null;
  created_at: string | null;
};

export async function getMediaItems(): Promise<MediaItem[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("media_items")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.warn(`Using sample media items because Supabase returned an error: ${error.message}`);
    return mockMediaItems.filter((item) => item.published);
  }

  return data?.length
    ? (data as MediaItem[])
    : mockMediaItems.filter((item) => item.published);
}
