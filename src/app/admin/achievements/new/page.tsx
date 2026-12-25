import Link from "next/link";
import AchievementForm from "@/components/admin/cms/AchievementForm";

export default function NewAchievementPage() {
  return (
    <div>
      <Link href="/admin/achievements" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All achievements
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Create achievement</h1>
      <div className="mt-8">
        <AchievementForm />
      </div>
    </div>
  );
}
