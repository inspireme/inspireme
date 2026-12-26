import { getSupabaseBrowserClient } from './supabase'
import { enquirySubmissionSchema } from './validations/enquiry'

export async function submitEnquiry(input: unknown): Promise<void> {
  const parsed = enquirySubmissionSchema.safeParse(input)
  if (!parsed.success) {
    throw new Error('Please check your details and try again.')
  }
  if (parsed.data.website) {
    throw new Error('Unable to submit this enquiry.')
  }

  const data = parsed.data
  const supabase = getSupabaseBrowserClient()
  const { error } = await supabase.functions.invoke('submit-enquiry', { body: data })
  if (error) {
    throw new Error(error.message || 'We couldn’t send your enquiry right now. Please try again.', {
      cause: error,
    })
  }
}
