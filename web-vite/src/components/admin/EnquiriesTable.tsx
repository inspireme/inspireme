import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { enquiryStatuses, enquiryTypes, type Enquiry, type EnquiryStatus } from '@/lib/enquiries'
import { updateEnquiry } from '@/lib/admin-data'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(value))
}

function EnquiryRow({ enquiry }: { enquiry: Enquiry }) {
  const [status, setStatus] = useState<EnquiryStatus>(enquiry.status)
  const [notes, setNotes] = useState(enquiry.internal_notes ?? '')
  const [message, setMessage] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    setMessage(null)
    try {
      await updateEnquiry(enquiry.id, status, notes)
      setMessage('Saved')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save changes.')
    } finally {
      setSaving(false)
    }
  }

  return <tr className="align-top hover:bg-[#F9F7F1]">
    <td className="px-4 py-4"><Link to={`/admin/enquiries/${enquiry.id}`} className="font-medium hover:underline">{enquiry.name}</Link><p className="mt-1 text-xs text-[#707064]">{enquiry.email}</p></td>
    <td className="px-4 py-4 capitalize">{enquiry.type}</td>
    <td className="whitespace-nowrap px-4 py-4">{formatDate(enquiry.created_at)}</td>
    <td className="px-4 py-4"><span className="inline-flex rounded-full bg-[#A3A380]/25 px-2.5 py-1 text-xs font-medium capitalize">{status}</span><label className="sr-only" htmlFor={`status-${enquiry.id}`}>Status for {enquiry.name}</label><select id={`status-${enquiry.id}`} value={status} onChange={(event) => setStatus(event.target.value as EnquiryStatus)} className="mt-2 block rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-2.5 py-2 text-sm capitalize">{enquiryStatuses.map((option) => <option key={option} value={option}>{option}</option>)}</select></td>
    <td className="px-4 py-4"><label className="sr-only" htmlFor={`notes-${enquiry.id}`}>Internal notes for {enquiry.name}</label><textarea id={`notes-${enquiry.id}`} rows={2} maxLength={10000} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add internal notes..." className="min-w-52 resize-y rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-2.5 py-2 text-sm" /></td>
    <td className="px-4 py-4"><button type="button" disabled={saving} onClick={() => void save()} className="rounded-md bg-[#1E1E1E] px-3 py-2 text-xs font-medium text-[#F5F1E8] disabled:opacity-60">{saving ? 'Saving...' : 'Save'}</button><Link to={`/admin/enquiries/${enquiry.id}`} className="mt-2 block text-xs font-medium underline underline-offset-4">Details</Link>{message && <p role="status" className={`mt-2 max-w-40 text-xs ${message === 'Saved' ? 'text-green-800' : 'text-red-700'}`}>{message}</p>}</td>
  </tr>
}

export default function EnquiriesTable({ enquiries }: { enquiries: Enquiry[] }) {
  const [params, setParams] = useSearchParams()
  const typeValue = params.get('type') ?? ''
  const statusValue = params.get('status') ?? ''
  const type = enquiryTypes.find((option) => option === typeValue) ?? ''
  const status = enquiryStatuses.find((option) => option === statusValue) ?? ''
  const fromDate = params.get('from') ?? ''
  const toDate = params.get('to') ?? ''
  const search = params.get('q') ?? ''

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return enquiries.filter((item) => {
      const created = item.created_at.slice(0, 10)
      return (!type || item.type === type)
        && (!status || item.status === status)
        && (!fromDate || created >= fromDate)
        && (!toDate || created <= toDate)
        && (!query || item.name.toLowerCase().includes(query) || item.email.toLowerCase().includes(query))
    })
  }, [enquiries, type, status, fromDate, toDate, search])

  function exportCsv() {
    const fields: (keyof Enquiry)[] = ['id', 'type', 'name', 'email', 'phone', 'program', 'organisation', 'event_date', 'audience_size', 'topic', 'message', 'source_page', 'status', 'internal_notes', 'created_at']
    const quote = (value: string | null) => `"${(value ?? '').replaceAll('"', '""')}"`
    const csv = [fields.join(','), ...filtered.map((item) => fields.map((field) => quote(String(item[field] ?? ''))).join(','))].join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'inspire-me-enquiries.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const control = 'min-w-0 rounded-md border border-[#D5D1C7] bg-white px-3 py-2 text-sm'
  return <div>
    <div className="grid gap-3 rounded-lg border border-[#D5D1C7] bg-white p-4 sm:grid-cols-2 xl:grid-cols-5">
      <input aria-label="Search by name or email" placeholder="Search name or email" value={search} onChange={(event) => updateFilter('q', event.target.value)} className={control} />
      <select aria-label="Filter by type" value={type} onChange={(event) => updateFilter('type', event.target.value)} className={control}><option value="">All types</option>{enquiryTypes.map((option) => <option key={option} value={option}>{option}</option>)}</select>
      <select aria-label="Filter by status" value={status} onChange={(event) => updateFilter('status', event.target.value)} className={control}><option value="">All statuses</option>{enquiryStatuses.map((option) => <option key={option} value={option}>{option}</option>)}</select>
      <input aria-label="From date" type="date" value={fromDate} onChange={(event) => updateFilter('from', event.target.value)} className={control} />
      <input aria-label="To date" type="date" value={toDate} onChange={(event) => updateFilter('to', event.target.value)} className={control} />
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[#707064]">{filtered.length} {filtered.length === 1 ? 'enquiry' : 'enquiries'}</p><button type="button" onClick={exportCsv} disabled={filtered.length === 0} className="rounded-md border border-[#1E1E1E] px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40">Export CSV</button></div>
    <div className="mt-3 overflow-x-auto rounded-lg border border-[#D5D1C7] bg-white"><table className="w-full min-w-[1050px] text-left text-sm">
      <thead className="bg-[#EAE5DA]/70 text-xs uppercase tracking-wide text-[#65655D]"><tr><th className="px-4 py-3 font-medium">Name</th><th className="px-4 py-3 font-medium">Type</th><th className="px-4 py-3 font-medium">Received</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Internal notes</th><th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th></tr></thead>
      <tbody className="divide-y divide-[#E6E2D9]">{filtered.map((item) => <EnquiryRow key={item.id} enquiry={item} />)}{filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-[#707064]">No enquiries match these filters.</td></tr>}</tbody>
    </table></div>
  </div>
}
