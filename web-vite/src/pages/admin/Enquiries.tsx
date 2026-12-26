import { useEffect, useState } from 'react'
import EnquiriesTable from '@/components/admin/EnquiriesTable'
import type { Enquiry } from '@/lib/enquiries'
import { getEnquiries } from '@/lib/admin-data'

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    let active = true
    void getEnquiries().then((items) => { if (active) setEnquiries(items) }).catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Could not load enquiries.') })
    return () => { active = false }
  }, [])
  if (error) return <p role="alert" className="text-sm text-red-700">{error}</p>
  return <div><p className="text-sm text-[#707064]">Manage and follow up on incoming messages</p><h1 className="mt-1 font-display text-3xl font-medium">Enquiries</h1><div className="mt-8">{enquiries ? <EnquiriesTable enquiries={enquiries} /> : <p className="text-sm text-[#707064]">Loading enquiries...</p>}</div></div>
}
