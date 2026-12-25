import { requireAdminUser } from "@/lib/supabase/require-admin";
import AchievementManager from "@/components/admin/AchievementManager";
import type { Achievement } from "@/lib/data/achievements";

export default async function AdminAchievementsPage() {
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load achievements: ${error.message}`);
  }

  return (
    <div>
      <p className="text-sm text-[#707064]">Manage verified milestones and planned challenges</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Achievements</h1>
      <AchievementManager achievements={(data ?? []) as Achievement[]} />
    </div>
  );
}
