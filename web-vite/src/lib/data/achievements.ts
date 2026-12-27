import { getSupabaseBrowserClient } from '../supabase'

export const achievementCategories = ['speaking', 'running', 'certificates'] as const
export type AchievementCategory = (typeof achievementCategories)[number]

export type Achievement = {
  id: string
  category: AchievementCategory | null
  title: string
  subtitle: string | null
  date_label: string | null
  distance_or_result: string | null
  location: string | null
  story: string | null
  lesson: string | null
  image_url: string | null
  is_upcoming: boolean | null
  is_featured: boolean | null
  sort_order: number | null
  created_at: string | null
}

export async function getAchievements(
  category?: AchievementCategory,
): Promise<Achievement[]> {
  try {
    let query = getSupabaseBrowserClient()
      .from('achievements')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (category) {
      query = query.eq('category', category)
    }

    const { data, error } = await query
    if (error) throw error
    return (data ?? []) as Achievement[]
  } catch (error) {
    console.warn('Could not load achievements:', error)
    return []
  }
}

const emptyDetails = {
  date_label: null, story: null, lesson: null, image_url: null, sort_order: null, created_at: null,
}

// Confirmed by the site owner. Add the date, route and duration only after they are
// verified: create the achievement in the admin panel and mark it as featured, and
// that entry replaces this one.
const confirmedRun: Achievement = {
  ...emptyDetails,
  id: 'confirmed-dubai-100-km',
  category: 'running',
  title: '100 km self-supported run in Dubai',
  subtitle: 'A self-supported 100 km run, completed in challenging heat.',
  distance_or_result: '100 km',
  location: 'Dubai',
  lesson: 'Long-distance running demonstrates consistency, preparation and mental resilience.',
  is_upcoming: false,
  is_featured: true,
}

export function groupAchievements(items: Achievement[]) {
  const completed = items.filter((item) => !item.is_upcoming)
  const featured = completed.find((item) => item.is_featured) ?? confirmedRun

  return {
    featured,
    history: completed.filter((item) => item.id !== featured.id),
    upcoming: items.filter((item) => item.is_upcoming),
  }
}

export async function getFeaturedAchievement(): Promise<Achievement> {
  return groupAchievements(await getAchievements()).featured
}
