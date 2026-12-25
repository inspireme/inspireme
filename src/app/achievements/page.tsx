import type { Metadata } from "next";
import { Suspense } from "react";
import AchievementTabs from "../../components/site/achievements/AchievementTabs";
import { getAchievements } from "@/lib/data/achievements";
import { AchievementsSkeleton } from "@/components/motion/ContentSkeletons";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Explore public speaking, running milestones including a 100 km Dubai challenge, and certificates.",
};

export default function AchievementsPage() {
  return (
    <Suspense fallback={<AchievementsSkeleton />}>
      <AchievementsContent />
    </Suspense>
  );
}

async function AchievementsContent() {
  const achievements = await getAchievements();
  return <AchievementTabs achievements={achievements} />;
}
