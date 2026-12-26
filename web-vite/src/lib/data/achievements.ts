import { getSupabaseBrowserClient } from '../supabase'
import { mockAchievements } from './mock-content'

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
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return mockAchievements.filter((item) => !category || item.category === category)
  }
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
    return data?.length
      ? (data as Achievement[])
      : mockAchievements.filter((item) => !category || item.category === category)
  } catch (error) {
    console.warn('Using sample achievements because Supabase is unavailable:', error)
    return mockAchievements.filter((item) => !category || item.category === category)
  }
}

export async function getFeaturedAchievement(): Promise<Achievement | null> {
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return mockAchievements.find((item) => item.is_featured) ?? null
  }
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
    return (data as Achievement | null) ?? mockAchievements.find((item) => item.is_featured) ?? null
  } catch (error) {
    console.warn('Using sample featured achievement because Supabase is unavailable:', error)
    return mockAchievements.find((item) => item.is_featured) ?? null
  }
}
