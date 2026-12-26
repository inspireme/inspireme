import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { enquiryStatuses, type Enquiry, type EnquiryStatus } from '@/lib/enquiries'
import { getEnquiry, updateEnquiry } from '@/lib/admin-data'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' }).format(new Date(value))
}

export default function EnquiryDetail() {
  const { id = '' } = useParams()
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const [status, setStatus] = useState<EnquiryStatus>('new')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    let active = true
    void getEnquiry(id).then((item) => {
      if (!active) return
      setEnquiry(item)
      if (item) { setStatus(item.status); setNotes(item.internal_notes ?? '') }
    }).catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Could not load this enquiry.') })
    return () => { active = false }
  }, [id])

  async function save() {
    setSaving(true); setMessage(null)
    try { await updateEnquiry(id, status, notes); setMessage('Changes saved.') }
    catch (reason) { setMessage(reason instanceof Error ? reason.message : 'Could not save changes.') }
    finally { setSaving(false) }
  }

  if (error) return <p role="alert" className="text-red-700">{error}</p>
  if (!enquiry) return <p className="text-sm text-[#707064]">Loading enquiry...</p>
  const details: [string, string | null][] = [
    ['Name', enquiry.name], ['Email', enquiry.email], ['Phone', enquiry.phone],
    ['Type', enquiry.type], ['Program', enquiry.program], ['Organisation', enquiry.organisation],
    ['Event date', enquiry.event_date], ['Audience size', enquiry.audience_size],
    ['Topic', enquiry.topic], ['Source page', enquiry.source_page],
    ['Created at', formatDate(enquiry.created_at)],
  ]
  return <div>
    <Link to="/admin/enquiries" className="text-sm font-medium text-[#55554D] underline underline-offset-4">← Back to enquiries</Link>
    <div className="mt-5"><p className="text-sm capitalize text-[#707064]">{enquiry.type} enquiry</p><h1 className="mt-1 font-display text-3xl font-medium">{enquiry.name}</h1></div>
    <div className="mt-7 grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">
      <section className="rounded-lg border border-[#D5D1C7] bg-white p-5"><h2 className="font-display text-xl font-medium">Enquiry details</h2><dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {details.map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-wide text-[#707064]">{label}</dt><dd className="mt-1 break-words text-sm">{value || '—'}</dd></div>)}
        <div className="sm:col-span-2"><dt className="text-xs font-semibold uppercase tracking-wide text-[#707064]">Message</dt><dd className="mt-2 whitespace-pre-wrap text-sm leading-6">{enquiry.message}</dd></div>
      </dl></section>
      <section className="rounded-lg border border-[#D5D1C7] bg-white p-5"><h2 className="font-display text-xl font-medium">Follow-up</h2>
        <label className="mt-5 block text-sm font-medium">Status<select value={status} onChange={(event) => setStatus(event.target.value as EnquiryStatus)} className="mt-2 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2.5">{enquiryStatuses.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
        <label className="mt-5 block text-sm font-medium">Internal notes<textarea rows={7} maxLength={10000} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add private notes for your team..." className="mt-2 w-full resize-y rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2.5" /></label>
        <div className="mt-4 flex flex-wrap items-center gap-4"><button type="button" disabled={saving} onClick={() => void save()} className="rounded-md bg-[#1E1E1E] px-4 py-2.5 text-sm font-medium text-[#F5F1E8] disabled:opacity-60">{saving ? 'Saving...' : 'Save changes'}</button>{message && <p role="status" className="text-sm">{message}</p>}</div>
      </section>
    </div>
  </div>
}
