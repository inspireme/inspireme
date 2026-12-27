import { getSupabaseBrowserClient } from '../supabase'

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
  try {
    return await getPublishedBlogPosts()
  } catch (error) {
    console.warn('Could not load blog posts:', error)
    return []
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    return await getPublishedBlogPost(slug)
  } catch (error) {
    console.warn('Could not load the blog post:', error)
    return null
  }
}

export function formatBlogDate(post: Pick<BlogPost, 'published_at' | 'created_at'>): string {
  const date = post.published_at || post.created_at
  if (!date) return 'Undated'

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export function getReadingTime(content: string | null): string {
  const wordCount = (content ?? '').trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`
}
