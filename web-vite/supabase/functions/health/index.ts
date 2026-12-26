const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve((request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  const supabaseConfigured = Boolean(
    Deno.env.get('SUPABASE_URL')?.trim()
    && Deno.env.get('SUPABASE_ANON_KEY')?.trim(),
  )
  return new Response(JSON.stringify({ ok: true, supabaseConfigured }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
