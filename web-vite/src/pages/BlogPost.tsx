import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import { formatBlogDate, getBlogPostBySlug, getBlogPosts, getReadingTime, type BlogPost as BlogPostData } from '@/lib/data/blog'
import { siteConfig } from '@/lib/site-config'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const [post, setPost] = useState<BlogPostData | null>(null)
  const [posts, setPosts] = useState<BlogPostData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (post) document.title = `${post.title} | ${siteConfig.name}`
  }, [post])

  useEffect(() => {
    let active = true
    setLoading(true)
    void Promise.all([getBlogPostBySlug(slug), getBlogPosts()]).then(([article, allPosts]) => {
      if (!active) return
      setPost(article)
      setPosts(allPosts)
      setLoading(false)
    })
    return () => { active = false }
  }, [slug])

  if (loading) return <div className="min-h-[60vh]" />
  if (!post) return <main className="mx-auto max-w-4xl px-6 py-24"><h1 className="font-display text-5xl">Article not found</h1><Link className="mt-6 inline-block underline" href="/blog">Return to the blog</Link></main>

  const related = posts.filter((item) => item.id !== post.id).slice(0, 3)
  const paragraphs = (post.content ?? '').split(/\n\s*\n/).map((text) => text.trim()).filter(Boolean)

  return (
    <article className="bg-background">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt ?? undefined,
        image: post.cover_image_url ? [post.cover_image_url] : [`${siteConfig.url}${siteConfig.ogImage}`],
        datePublished: post.published_at || post.created_at || undefined,
        author: { '@type': 'Organization', name: siteConfig.name },
        publisher: { '@type': 'Organization', name: siteConfig.name },
        mainEntityOfPage: `${siteConfig.url}/blog/${encodeURIComponent(post.slug)}`,
      }} />
      <header className="border-b border-border/40 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">{post.category ?? 'Uncategorized'}</p>
          <h1 className="mt-4 font-display text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/60">
            <span>{siteConfig.name}</span><span aria-hidden="true">·</span><span>{formatBlogDate(post)}</span><span aria-hidden="true">·</span><span>{getReadingTime(post.content)}</span>
          </div>
        </div>
      </header>
      {post.cover_image_url && <div className="mx-auto max-w-5xl px-6 py-10"><Image src={post.cover_image_url} alt="" width={1600} height={900} unoptimized loading="lazy" className="aspect-[16/9] w-full rounded-md border border-border/60 object-cover" /></div>}
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-10 border-y border-border/50 py-5"><p className="text-sm font-semibold">By {siteConfig.name}</p></div>
        <div className="space-y-6 text-lg leading-8 text-foreground/80">{paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>)}</div>
      </div>
      {related.length > 0 && <section className="border-t border-border/40 bg-[#EAE5DA]/40 py-16">
        <div className="mx-auto max-w-7xl px-6"><h2 className="font-display text-3xl font-medium">Related Posts</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">{related.map((item) => <Link key={item.id} href={`/blog/${item.slug}`} className="group rounded-md border border-border bg-background p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{item.category}</p><h3 className="mt-3 font-display text-[24px] leading-8">{item.title}</h3>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-primary">Read <ArrowRight className="size-4" /></span>
          </Link>)}</div>
        </div>
      </section>}
    </article>
  )
}
