# Vercel deployment checklist

## Environment variables

Add these variables in Vercel under **Settings → Environment Variables** for both **Production** and **Preview**:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable client key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key; server-only secret |
| `NEXT_PUBLIC_SITE_URL` | Public base URL for this deployment |

The app also accepts `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as an alias for `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Do not add a `NEXT_PUBLIC_` prefix to the service-role key. Current admin CRUD uses the authenticated server client and RLS; the service-role client is reserved for server-only operations that explicitly require it.

Use the production domain for Production. For Preview, set the intended preview/base URL or the applicable Vercel deployment URL. Never commit `.env.local`; it is ignored by `.gitignore`.

## Supabase setup

Run the migrations in the same Supabase project selected by `NEXT_PUBLIC_SUPABASE_URL`, in order:

1. `supabase/migrations/001_init.sql`
2. `supabase/migrations/002_content_cms.sql`

Optional sample rows are in `supabase/seeds/001_content_cms_seed.sql`. Review the clearly marked sample/TBD records before publishing them.

Create the first admin account in the Supabase Dashboard under **Authentication → Users → Add user**. Use an account controlled by the site owner and set/confirm its password there. There is no public signup flow. Authenticated users receive the CRUD permissions defined by the CMS RLS policies, so only create trusted accounts.

## Deploy and diagnose

After adding or changing any Vercel environment variable, trigger a **Redeploy**; existing deployments do not receive updated values.

Check `https://<your-domain>/api/health` for a JSON response containing `supabaseConfigured`. This only verifies required configuration is present; it does not expose values or prove the database is reachable.

For runtime failures, open **Vercel → Project → Deployments → select the deployment → Runtime Logs**. Filter for `/admin` or the `/api/enquiries` route and inspect the server-side message. The application returns generic client-facing errors and does not send stack traces or credentials in API responses.

Enquiry submission has a small in-memory per-function-instance rate limit. It is best-effort and resets with function instances; use a shared store if stronger distributed rate limiting is needed.

## Build checks

The project keeps TypeScript strict and does not ignore build errors. Scripts are `npm run dev`, `npm run lint`, `npm run build`, and `npm run start`.

Current CMS image fields use unoptimized remote images, so no remote image-domain allowlist is needed. If image optimization is enabled for remote CMS URLs later, add narrowly scoped Supabase storage hosts to `images.remotePatterns` in `next.config.ts`.
