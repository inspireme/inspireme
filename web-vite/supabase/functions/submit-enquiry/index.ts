import { createClient } from 'npm:@supabase/supabase-js@2'
import { z } from 'npm:zod@4'
import { notifyOwner } from './notify.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const commonFields = {
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().min(5).max(50),
  website: z.string().max(0).optional(),
  source_page: z.string().trim().max(500).regex(/^\/(?!\/)[^\r\n]*$/).optional(),
}

const submissionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('consultation'),
    ...commonFields,
    program: z.string().trim().min(1).max(200),
    message: z.string().trim().min(10).max(5000),
  }),
  z.object({
    type: z.literal('speaking'),
    ...commonFields,
    organisation: z.string().trim().min(2).max(200),
    event_date: z.iso.date(),
    audience_size: z.string().trim().min(1).max(50),
    topic: z.string().trim().min(1).max(200),
    message: z.string().trim().min(10).max(5000),
  }),
  z.object({
    type: z.literal('contact'),
    ...commonFields,
    message: z.string().trim().min(10).max(5000),
  }),
])

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

// Prefers the new secret key. The legacy service_role key is only a fallback,
// because Supabase is retiring it.
function getServerKey(): string | undefined {
  const secretKeys = Deno.env.get('SUPABASE_SECRET_KEYS')
  if (secretKeys) {
    try {
      const key: unknown = JSON.parse(secretKeys)?.default
      if (typeof key === 'string' && key) return key
    } catch {
      // Never log the value or the parse error: both can contain the key.
      console.error('SUPABASE_SECRET_KEYS is not valid JSON.')
    }
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
}

async function hashIp(ip: string, secret: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(ip))
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ ok: false, error: 'The request body must be valid JSON.' }, 400)
  }

  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'Please check your details and try again.' }, 400)
  }
  if (parsed.data.website) {
    return jsonResponse({ ok: false, error: 'Unable to submit this enquiry.' }, 400)
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serverKey = getServerKey()
  const rateLimitSecret = Deno.env.get('ENQUIRY_RATE_LIMIT_SECRET')
  if (!supabaseUrl || !serverKey || !rateLimitSecret) {
    console.error('Enquiry function is missing required Supabase or rate-limit configuration.')
    return jsonResponse({ ok: false, error: 'The enquiry service is not configured.' }, 503)
  }

  const forwardedIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const clientIp = request.headers.get('cf-connecting-ip')?.trim()
    || request.headers.get('x-real-ip')?.trim()
    || forwardedIp
    || 'unknown'

  try {
    const supabase = createClient(supabaseUrl, serverKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    const ipHash = await hashIp(clientIp, rateLimitSecret)
    const { data: allowed, error: rateLimitError } = await supabase.rpc(
      'consume_enquiry_rate_limit',
      { p_ip_hash: ipHash, p_window_seconds: 60, p_max_requests: 5 },
    )
    if (rateLimitError) {
      console.error('Could not check enquiry rate limit:', rateLimitError.message)
      return jsonResponse({ ok: false, error: 'The enquiry service is temporarily unavailable.' }, 503)
    }
    if (!allowed) {
      return jsonResponse({ ok: false, error: 'Too many enquiries. Please wait a minute and try again.' }, 429)
    }

    const data = parsed.data
    let insertError: { message: string } | null = null
    if (data.type === 'consultation') {
      const { error } = await supabase.from('enquiries').insert({
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone,
        program: data.program,
        message: data.message,
        source_page: data.source_page ?? '/contact',
      })
      insertError = error
    } else if (data.type === 'speaking') {
      const { error } = await supabase.from('enquiries').insert({
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone,
        organisation: data.organisation,
        event_date: data.event_date,
        audience_size: data.audience_size,
        topic: data.topic,
        message: data.message,
        source_page: data.source_page ?? '/contact',
      })
      insertError = error
    } else {
      const { error } = await supabase.from('enquiries').insert({
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        source_page: data.source_page ?? '/contact',
      })
      insertError = error
    }

    if (insertError) {
      console.error('Could not save enquiry:', insertError.message)
      return jsonResponse({ ok: false, error: 'We couldn’t send your enquiry right now. Please try again.' }, 500)
    }
    // Runs after the response, so a slow or failed email never affects the visitor.
    EdgeRuntime.waitUntil(notifyOwner(data, new Date(), Deno.env.get('RESEND_API_KEY')))
    return jsonResponse({ ok: true }, 201)
  } catch (error) {
    console.error('Enquiry function failed:', error)
    return jsonResponse({ ok: false, error: 'We couldn’t send your enquiry right now. Please try again.' }, 500)
  }
})
