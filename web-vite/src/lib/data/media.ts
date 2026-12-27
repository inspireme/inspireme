import { getSupabaseBrowserClient } from '../supabase'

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
  try {
    const { data, error } = await getSupabaseBrowserClient()
      .from('media_items')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data ?? []) as MediaItem[]
  } catch (error) {
    console.warn('Could not load media items:', error)
    return []
  }
}

export async function getMediaItems(): Promise<MediaItem[]> {
  return getPublishedMediaItems()
}
