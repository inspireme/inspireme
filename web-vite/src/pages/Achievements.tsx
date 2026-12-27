import { useEffect, useState } from 'react'
import AchievementsView from '@/components/site/achievements/AchievementsView'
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

  return achievements ? <AchievementsView achievements={achievements} /> : <AchievementsSkeleton />
}
