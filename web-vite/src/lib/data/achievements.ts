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

export async function getFeaturedAchievement(): Promise<Achievement | null> {
  try {
    const supabase = getSupabaseBrowserClient()
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .limit(1)
      .maybeSingle()
    if (error) throw error
    return (data as Achievement | null) ?? null
  } catch (error) {
    console.warn('Could not load the featured achievement:', error)
    return null
  }
}
