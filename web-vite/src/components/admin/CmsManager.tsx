import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { z } from 'zod'
import type { Achievement } from '@/lib/data/achievements'
import { achievementInputSchema, blogPostInputSchema, mediaItemInputSchema, slugify } from '@/lib/validations/cms'
import type { BlogPost } from '@/lib/data/blog'
import type { MediaItem } from '@/lib/data/media'
import { getSupabaseBrowserClient } from '@/lib/supabase'

type Resource = 'blog' | 'achievements' | 'media'
type CmsRecord = BlogPost | Achievement | MediaItem

const tableByResource = {
  blog: 'blog_posts',
  achievements: 'achievements',
  media: 'media_items',
} as const

const baseInput = 'mt-1 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2 text-sm'
const labelClass = 'block text-sm font-medium'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className={labelClass}>{label}{children}</label>
}

function TextInput({ label, name, value = '', type = 'text', required = false }: {
  label: string
  name: string
  value?: string | number
  type?: string
  required?: boolean
}) {
  return <Field label={label}><input className={baseInput} name={name} type={type} defaultValue={value} required={required} /></Field>
}

function TextArea({ label, name, value = '', rows = 4 }: {
  label: string
  name: string
  value?: string
  rows?: number
}) {
  return <Field label={label}><textarea className={baseInput} name={name} defaultValue={value} rows={rows} /></Field>
}

function CheckField({ label, name, checked = false }: { label: string; name: string; checked?: boolean }) {
  return <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" name={name} defaultChecked={checked} />{label}</label>
}

export default function CmsManager({ resource }: { resource: Resource }) {
  const { pathname } = useLocation()
  const { id } = useParams()
  const navigate = useNavigate()
  const creating = pathname.endsWith('/new')
  const [records, setRecords] = useState<CmsRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const selected = useMemo(() => records.find((item) => item.id === id), [id, records])
  const table = tableByResource[resource]
  const title = resource === 'blog' ? 'Blog' : resource === 'achievements' ? 'Achievements' : 'Media'
  const singular = resource === 'blog' ? 'post' : resource === 'achievements' ? 'achievement' : 'media item'
  const newPath = `/admin/${resource === 'blog' ? 'blog' : resource}`

  useEffect(() => {
    let active = true
    setLoading(true)
    void (async () => {
      try {
        const { data, error: queryError } = await getSupabaseBrowserClient()
          .from(table)
          .select('*')
          .order('created_at', { ascending: false })
        if (queryError) throw queryError
        if (!active) return
        setRecords((data ?? []) as CmsRecord[])
        setError(null)
        setLoading(false)
      } catch (reason) {
        if (!active) return
        setError(reason instanceof Error ? reason.message : `Could not load ${title.toLowerCase()}.`)
        setLoading(false)
      }
    })()
    return () => { active = false }
  }, [table, title])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setMessage(null)
    const form = new FormData(event.currentTarget)
    try {
      const supabase = getSupabaseBrowserClient()
      if (resource === 'blog') {
        const titleValue = String(form.get('title') ?? '')
        const localDate = String(form.get('published_at') ?? '')
        const parsed = blogPostInputSchema.safeParse({
          id,
          title: titleValue,
          slug: String(form.get('slug') ?? '') || slugify(titleValue),
          category: String(form.get('category') ?? ''),
          excerpt: String(form.get('excerpt') ?? ''),
          content: String(form.get('content') ?? ''),
          cover_image_url: String(form.get('cover_image_url') ?? ''),
          published: form.get('published') === 'on',
          published_at: localDate ? new Date(localDate).toISOString() : '',
        })
        if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? 'Please check the post details.')
        const { id: recordId, ...parsedFields } = parsed.data
        const fields = {
          ...parsedFields,
          category: parsedFields.category || null,
          excerpt: parsedFields.excerpt || null,
          content: parsedFields.content || null,
          cover_image_url: parsedFields.cover_image_url || null,
          published_at: parsedFields.published_at || null,
        }
        const result = recordId
          ? await supabase.from('blog_posts').update(fields).eq('id', recordId)
          : await supabase.from('blog_posts').insert(fields)
        if (result.error) throw result.error
      } else if (resource === 'achievements') {
        const parsed = achievementInputSchema.safeParse({
          id,
          category: form.get('category'),
          title: form.get('title'),
          subtitle: form.get('subtitle') ?? '',
          date_label: form.get('date_label') ?? '',
          distance_or_result: form.get('distance_or_result') ?? '',
          location: form.get('location') ?? '',
          story: form.get('story') ?? '',
          lesson: form.get('lesson') ?? '',
          image_url: form.get('image_url') ?? '',
          is_upcoming: form.get('is_upcoming') === 'on',
          is_featured: form.get('is_featured') === 'on',
          sort_order: Number(form.get('sort_order') ?? 0),
        })
        if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? 'Please check the achievement details.')
        const { id: recordId, ...parsedFields } = parsed.data
        const fields = {
          ...parsedFields,
          subtitle: parsedFields.subtitle || null,
          date_label: parsedFields.date_label || null,
          distance_or_result: parsedFields.distance_or_result || null,
          location: parsedFields.location || null,
          story: parsedFields.story || null,
          lesson: parsedFields.lesson || null,
          image_url: parsedFields.image_url || null,
        }
        const result = recordId
          ? await supabase.from('achievements').update(fields).eq('id', recordId)
          : await supabase.from('achievements').insert(fields)
        if (result.error) throw result.error
      } else {
        const parsed = mediaItemInputSchema.safeParse({
          id,
          title: form.get('title'),
          type: form.get('type'),
          url: form.get('url'),
          thumbnail_url: form.get('thumbnail_url') ?? '',
          published: form.get('published') === 'on',
          sort_order: Number(form.get('sort_order') ?? 0),
        })
        if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? 'Please check the media details.')
        const { id: recordId, ...parsedFields } = parsed.data
        const fields = {
          ...parsedFields,
          thumbnail_url: parsedFields.thumbnail_url || null,
        }
        const result = recordId
          ? await supabase.from('media_items').update(fields).eq('id', recordId)
          : await supabase.from('media_items').insert(fields)
        if (result.error) throw result.error
      }
      setMessage(`${title} saved.`)
      navigate(newPath, { replace: true })
      const { data } = await supabase.from(table).select('*').order('created_at', { ascending: false })
      setRecords((data ?? []) as CmsRecord[])
    } catch (reason) {
      setMessage(reason instanceof z.ZodError ? reason.issues[0]?.message ?? 'Please check the form.' : reason instanceof Error ? reason.message : `Could not save ${title.toLowerCase()}.`)
    } finally {
      setSaving(false)
    }
  }

  async function remove(record: CmsRecord) {
    if (!window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return
    const { error: deleteError } = await getSupabaseBrowserClient().from(table).delete().eq('id', record.id)
    if (deleteError) {
      setError(`Could not delete this item: ${deleteError.message}`)
      return
    }
    setRecords((items) => items.filter((item) => item.id !== record.id))
  }

  const editing = Boolean(id)
  if (loading) return <p className="text-sm text-[#707064]">Loading {title.toLowerCase()}...</p>
  if (error) return <p role="alert" className="rounded-lg border border-red-300 bg-white p-5 text-sm text-red-800">{error}</p>
  if ((creating || editing) && editing && !selected) return <p role="alert" className="text-sm text-red-700">This item could not be found.</p>

  if (creating || editing) {
    const record = selected
    return <div>
      <Link to={newPath} className="text-sm underline underline-offset-4">← Back to {title.toLowerCase()}</Link>
      <h1 className="mb-6 mt-3 font-display text-3xl">{editing ? `Edit ${singular}` : `Create ${singular}`}</h1>
      <form onSubmit={(event) => void submit(event)} className="grid gap-5 rounded-lg border border-[#D5D1C7] bg-white p-6">
        {resource === 'blog' && <>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="Title" name="title" value={(record as BlogPost | undefined)?.title} required />
            <TextInput label="Slug" name="slug" value={(record as BlogPost | undefined)?.slug} />
            <TextInput label="Category" name="category" value={(record as BlogPost | undefined)?.category ?? ''} />
            <TextInput label="Cover image URL" name="cover_image_url" type="url" value={(record as BlogPost | undefined)?.cover_image_url ?? ''} />
          </div>
          <TextArea label="Excerpt" name="excerpt" value={(record as BlogPost | undefined)?.excerpt ?? ''} rows={3} />
          <TextArea label="Content" name="content" value={(record as BlogPost | undefined)?.content ?? ''} rows={12} />
          <div className="flex flex-wrap items-end gap-5">
            <TextInput label="Publication date and time (UTC)" name="published_at" type="datetime-local" value={(record as BlogPost | undefined)?.published_at?.slice(0, 16) ?? ''} />
            <CheckField label="Published" name="published" checked={(record as BlogPost | undefined)?.published ?? false} />
          </div>
        </>}
        {resource === 'achievements' && <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Category"><select name="category" defaultValue={(record as Achievement | undefined)?.category ?? 'running'} className={baseInput}><option value="speaking">Speaking</option><option value="running">Running</option><option value="certificates">Certificates</option></select></Field>
            <TextInput label="Title" name="title" value={(record as Achievement | undefined)?.title} required />
            <TextInput label="Subtitle" name="subtitle" value={(record as Achievement | undefined)?.subtitle ?? ''} />
            <TextInput label="Date label" name="date_label" value={(record as Achievement | undefined)?.date_label ?? ''} />
            <TextInput label="Distance or result" name="distance_or_result" value={(record as Achievement | undefined)?.distance_or_result ?? ''} />
            <TextInput label="Location" name="location" value={(record as Achievement | undefined)?.location ?? ''} />
            <TextInput label="Image URL" name="image_url" type="url" value={(record as Achievement | undefined)?.image_url ?? ''} />
            <TextInput label="Sort order" name="sort_order" type="number" value={(record as Achievement | undefined)?.sort_order ?? 0} />
          </div>
          <TextArea label="Story" name="story" value={(record as Achievement | undefined)?.story ?? ''} />
          <TextArea label="Lesson" name="lesson" value={(record as Achievement | undefined)?.lesson ?? ''} rows={3} />
          <div className="flex flex-wrap gap-6"><CheckField label="Upcoming" name="is_upcoming" checked={(record as Achievement | undefined)?.is_upcoming ?? false} /><CheckField label="Featured" name="is_featured" checked={(record as Achievement | undefined)?.is_featured ?? false} /></div>
        </>}
        {resource === 'media' && <>
          <div className="grid gap-4 md:grid-cols-2">
            <TextInput label="Title" name="title" value={(record as MediaItem | undefined)?.title} required />
            <Field label="Type"><select name="type" defaultValue={(record as MediaItem | undefined)?.type ?? 'interview'} className={baseInput}><option value="interview">Interview</option><option value="podcast">Podcast</option><option value="article">Article</option><option value="social">Social</option></select></Field>
            <TextInput label="URL" name="url" type="url" value={(record as MediaItem | undefined)?.url} required />
            <TextInput label="Thumbnail URL" name="thumbnail_url" type="url" value={(record as MediaItem | undefined)?.thumbnail_url ?? ''} />
            <TextInput label="Sort order" name="sort_order" type="number" value={(record as MediaItem | undefined)?.sort_order ?? 0} />
          </div>
          <CheckField label="Published" name="published" checked={(record as MediaItem | undefined)?.published ?? true} />
        </>}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={saving} className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E] disabled:opacity-60">{saving ? 'Saving...' : editing ? 'Save changes' : `Create ${singular}`}</button>
          {message && <p role="status" className="text-sm">{message}</p>}
        </div>
      </form>
    </div>
  }

  return <section className="mt-1 overflow-hidden rounded-lg border border-[#D5D1C7] bg-white">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2D9] px-5 py-4">
      <div><p className="text-sm text-[#707064]">{resource === 'blog' ? 'Write and publish community articles' : resource === 'achievements' ? 'Manage verified milestones and planned challenges' : 'Manage interviews, podcasts, articles, and social links'}</p><h1 className="mt-1 font-display text-3xl font-medium">{title}</h1><p className="mt-1 text-sm text-[#707064]">{title} ({records.length})</p></div>
      <Link to={`${newPath}/new`} className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E]">Create {singular}</Link>
    </div>
    <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm">
      <thead className="bg-[#F5F1E8] text-xs uppercase tracking-wide text-[#707064]"><tr><th className="px-5 py-3 font-semibold">Title</th><th className="px-5 py-3 font-semibold">Status / Category</th><th className="px-5 py-3 font-semibold">Created</th><th className="px-5 py-3 font-semibold">Actions</th></tr></thead>
      <tbody className="divide-y divide-[#E6E2D9]">{records.map((record) => {
        const editPath = `${newPath}/${record.id}/edit`
        const category = resource === 'blog' ? (record as BlogPost).category ?? 'Uncategorized' : resource === 'achievements' ? (record as Achievement).category ?? '' : (record as MediaItem).type ?? ''
        const isPublished = resource === 'blog' ? (record as BlogPost).published : resource === 'media' ? (record as MediaItem).published : true
        const created = record.created_at ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(record.created_at)) : '—'
        return <tr key={record.id}><td className="px-5 py-4"><p className="font-medium">{record.title}</p>{resource === 'blog' && <p className="mt-1 text-xs text-[#707064]">/{(record as BlogPost).slug}</p>}</td>
          <td className="px-5 py-4"><span className="capitalize">{category}</span><span className={`ml-2 text-xs font-semibold ${isPublished ? 'text-green-800' : 'text-[#707064]'}`}>{isPublished ? 'Published' : 'Draft'}</span>{resource === 'achievements' && (record as Achievement).is_upcoming && <span className="ml-2 text-xs text-blue-800">Upcoming</span>}</td>
          <td className="whitespace-nowrap px-5 py-4 text-[#707064]">{created}</td>
          <td className="px-5 py-4"><div className="flex items-center gap-3"><Link to={editPath} className="font-semibold underline underline-offset-2 hover:text-[#77775B]">Edit</Link><button type="button" onClick={() => void remove(record)} className="rounded-md border border-red-300 px-3 py-2 text-xs font-medium text-red-800">Delete</button></div></td>
        </tr>
      })}{records.length === 0 && <tr><td colSpan={4} className="px-5 py-10 text-center text-[#707064]">No {title.toLowerCase()} yet.</td></tr>}</tbody>
    </table></div>
  </section>
}
