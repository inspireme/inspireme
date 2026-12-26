import { useEffect, useState } from 'react'
import AchievementTabs from '@/components/site/achievements/AchievementTabs'
import { AchievementsSkeleton } from '@/components/motion/ContentSkeletons'
import { getAchievements, type Achievement } from '@/lib/data/achievements'

export default function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[] | null>(null)

  useEffect(() => {
    let active = true
    void getAchievements().then((items) => {
      if (active) setAchievements(items)
    })
    return () => { active = false }
  }, [])

  return achievements ? <AchievementTabs achievements={achievements} /> : <AchievementsSkeleton />
}
