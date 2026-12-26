import { getSupabaseBrowserClient } from '../supabase'
import { mockBlogPosts } from './mock-content'

export type BlogPost = {
  id: string
  title: string
  slug: string
  category: string | null
  excerpt: string | null
  content: string | null
  cover_image_url: string | null
  published: boolean | null
  published_at: string | null
  created_at: string | null
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await getSupabaseBrowserClient()
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error('Could not load published blog posts.', { cause: error })
  }

  return (data ?? []) as BlogPost[]
}

export async function getPublishedBlogPost(slug: string): Promise<BlogPost | null> {
  const { data, error } = await getSupabaseBrowserClient()
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle()

  if (error) {
    throw new Error('Could not load the requested blog post.', { cause: error })
  }

  return (data as BlogPost | null) ?? null
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return mockBlogPosts.filter((post) => post.published)
  }
  try {
    return await getPublishedBlogPosts()
  } catch (error) {
    console.warn('Using sample blog content because Supabase is unavailable:', error)
    return mockBlogPosts.filter((post) => post.published)
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return mockBlogPosts.find((post) => post.published && post.slug === slug) ?? null
  }
  try {
    return await getPublishedBlogPost(slug)
  } catch (error) {
    console.warn('Using sample blog content because Supabase is unavailable:', error)
    return mockBlogPosts.find((post) => post.published && post.slug === slug) ?? null
  }
}

export function formatBlogDate(post: Pick<BlogPost, 'published_at' | 'created_at'>): string {
  const date = post.published_at || post.created_at
  if (!date) return 'Date to be confirmed'

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export function getReadingTime(content: string | null): string {
  const wordCount = (content ?? '').trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`
}
