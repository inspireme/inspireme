import { useEffect, useState } from 'react'
import BlogListing, { type PublicBlogPost } from '@/components/site/blog/BlogListing'
import { BlogListingSkeleton } from '@/components/motion/ContentSkeletons'
import { formatBlogDate, getBlogPosts, getReadingTime } from '@/lib/data/blog'

export default function Blog() {
  const [posts, setPosts] = useState<PublicBlogPost[] | null>(null)

  useEffect(() => {
    let active = true
    void getBlogPosts().then((items) => {
      if (!active) return
      setPosts(items.map((post) => ({
        ...post,
        category: post.category ?? 'Uncategorized',
        excerpt: post.excerpt ?? '',
        content: post.content ?? '',
        date: formatBlogDate(post),
        readingTime: getReadingTime(post.content),
      })))
    })
    return () => { active = false }
  }, [])

  return posts ? <BlogListing posts={posts} /> : <BlogListingSkeleton />
}
