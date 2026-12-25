import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mockAchievements } from "./mock-content";

export const achievementCategories = ["speaking", "running", "certificates"] as const;
export type AchievementCategory = (typeof achievementCategories)[number];

export type Achievement = {
  id: string;
  category: AchievementCategory | null;
  title: string;
  subtitle: string | null;
  date_label: string | null;
  distance_or_result: string | null;
  location: string | null;
  story: string | null;
  lesson: string | null;
  image_url: string | null;
  is_upcoming: boolean | null;
  is_featured: boolean | null;
  sort_order: number | null;
  created_at: string | null;
};

export async function getAchievements(category?: AchievementCategory): Promise<Achievement[]> {
  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("achievements")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error) {
    console.warn(`Using sample achievements because Supabase returned an error: ${error.message}`);
    return mockAchievements.filter((item) => !category || item.category === category);
  }

  return data?.length
    ? (data as Achievement[])
    : mockAchievements.filter((item) => !category || item.category === category);
}

export async function getFeaturedAchievement(): Promise<Achievement | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.warn(`Using a sample featured achievement because Supabase returned an error: ${error.message}`);
    return mockAchievements.find((item) => item.is_featured) ?? null;
  }

  return (data as Achievement | null) ??
    mockAchievements.find((item) => item.is_featured) ??
    null;
}

export async function getUpcomingAchievements(): Promise<Achievement[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .eq("is_upcoming", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.warn(`Using sample upcoming achievements because Supabase returned an error: ${error.message}`);
    return mockAchievements.filter((item) => item.is_upcoming);
  }

  return data?.length
    ? (data as Achievement[])
    : mockAchievements.filter((item) => item.is_upcoming);
}
