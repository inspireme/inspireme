import { requireAdminUser } from "@/lib/supabase/require-admin";

export default async function AdminAchievementsPage() {
  await requireAdminUser();
  // TODO: Add authenticated CMS CRUD for achievements.
  return (
    <div className="rounded-lg border border-[#D5D1C7] bg-white p-8">
      <p className="text-sm text-[#707064]">Admin Panel</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Achievements</h1>
      <p className="mt-4 text-[#55554D]">Coming soon. Content management tools will be added here.</p>
    </div>
  );
}
