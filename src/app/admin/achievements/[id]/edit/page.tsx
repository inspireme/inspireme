import Link from "next/link";
import { notFound } from "next/navigation";
import AchievementForm from "@/components/admin/cms/AchievementForm";
import type { Achievement } from "@/lib/data/achievements";
import { requireAdminUser } from "@/lib/supabase/require-admin";

export default async function EditAchievementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load this achievement: ${error.message}`);
  }
  if (!data) notFound();

  const achievement = data as Achievement;
  return (
    <div>
      <Link href="/admin/achievements" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All achievements
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Edit achievement</h1>
      <p className="mt-2 text-sm text-[#707064]">{achievement.title}</p>
      <div className="mt-8">
        <AchievementForm key={achievement.id} achievement={achievement} />
      </div>
    </div>
  );
}
