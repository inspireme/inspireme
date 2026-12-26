import { getSupabaseBrowserClient } from './supabase'
import type { Enquiry, EnquiryStatus } from './enquiries'

export async function getEnquiries(): Promise<Enquiry[]> {
  const { data, error } = await getSupabaseBrowserClient()
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(`Could not load enquiries: ${error.message}`, { cause: error })
  return (data ?? []) as Enquiry[]
}

export async function getEnquiry(id: string): Promise<Enquiry | null> {
  const { data, error } = await getSupabaseBrowserClient()
    .from('enquiries')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Could not load this enquiry: ${error.message}`, { cause: error })
  return (data as Enquiry | null) ?? null
}

export async function updateEnquiry(
  id: string,
  status: EnquiryStatus,
  internal_notes: string,
): Promise<void> {
  const { error } = await getSupabaseBrowserClient()
    .from('enquiries')
    .update({ status, internal_notes })
    .eq('id', id)
  if (error) throw new Error(`Could not save this enquiry: ${error.message}`, { cause: error })
}
