import { getSupabaseBrowserClient } from '../supabase'
import { mockMediaItems } from './mock-content'

export const mediaTypes = ['interview', 'podcast', 'article', 'social'] as const
export type MediaType = (typeof mediaTypes)[number]

export type MediaItem = {
  id: string
  title: string
  type: MediaType | null
  url: string
  thumbnail_url: string | null
  published: boolean | null
  sort_order: number | null
  created_at: string | null
}

export async function getPublishedMediaItems(): Promise<MediaItem[]> {
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return mockMediaItems.filter((item) => item.published)
  }
  try {
    const { data, error } = await getSupabaseBrowserClient()
      .from('media_items')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
    if (error) throw error
    return data?.length
      ? (data as MediaItem[])
      : mockMediaItems.filter((item) => item.published)
  } catch (error) {
    console.warn('Using sample media items because Supabase is unavailable:', error)
    return mockMediaItems.filter((item) => item.published)
  }
}

export async function getMediaItems(): Promise<MediaItem[]> {
  return getPublishedMediaItems()
}
