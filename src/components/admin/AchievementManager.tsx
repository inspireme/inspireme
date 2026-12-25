import Link from "next/link";
import type { Achievement } from "@/lib/data/achievements";
import { deleteAchievement } from "@/app/admin/achievements/actions";
import DeleteContentButton from "./cms/DeleteContentButton";

function formatCreatedAt(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function AchievementManager({ achievements }: { achievements: Achievement[] }) {
  return (
    <section className="mt-8 overflow-hidden rounded-lg border border-[#D5D1C7] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2D9] px-5 py-4">
        <div>
          <h2 className="font-serif text-xl font-medium">Achievements ({achievements.length})</h2>
          <p className="mt-1 text-sm text-[#707064]">Manage verified milestones and clearly labelled plans.</p>
        </div>
        <Link href="/admin/achievements/new" className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E]">
          Create achievement
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#F5F1E8] text-xs uppercase tracking-wide text-[#707064]">
            <tr>
              <th className="px-5 py-3 font-semibold">Title</th>
              <th className="px-5 py-3 font-semibold">Category / Status</th>
              <th className="px-5 py-3 font-semibold">Created</th>
              <th className="px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E2D9]">
            {achievements.map((achievement) => (
              <tr key={achievement.id}>
                <td className="px-5 py-4">
                  <p className="font-medium">{achievement.title}</p>
                  {achievement.subtitle && <p className="mt-1 text-xs text-[#707064]">{achievement.subtitle}</p>}
                </td>
                <td className="px-5 py-4">
                  <span className="capitalize">{achievement.category}</span>
                  <div className="mt-1 flex flex-wrap gap-2 text-xs font-semibold">
                    {achievement.is_upcoming && <span className="text-blue-800">Upcoming</span>}
                    {achievement.is_featured && <span className="text-[#77775B]">Featured</span>}
                    {!achievement.is_upcoming && !achievement.is_featured && <span className="text-[#707064]">Milestone</span>}
                  </div>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-[#707064]">{formatCreatedAt(achievement.created_at)}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/achievements/${achievement.id}/edit`} className="font-semibold underline underline-offset-2 hover:text-[#77775B]">Edit</Link>
                    <DeleteContentButton id={achievement.id} title={achievement.title} action={deleteAchievement} />
                  </div>
                </td>
              </tr>
            ))}
            {achievements.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-[#707064]">No achievements yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
