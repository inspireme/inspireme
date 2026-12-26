# Inspire Me Coaching Community — Vite

Independent React 19, TypeScript, Vite, React Router, and Tailwind CSS v4 frontend. Public pages and CMS content are ported from the former Next.js frontend; admin and content access use a browser Supabase client.

## Start locally

```sh
npm install
npm run dev
```

Create or update `.env.local` with the browser-safe Supabase project values:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

The browser client is created lazily by `src/lib/supabase.ts` and requires both variables when first used. Only the anon/publishable key belongs in this client. Never put a Supabase service-role key in a `VITE_` variable or browser code.

## Data access and admin

Database reads and writes must be protected by Supabase Row Level Security. Admin operations use the authenticated user's browser session and policies granted to the `authenticated` role; the client-side route guard is not an authorization boundary. The schema and policies are in `supabase/migrations/`.

Public enquiries are sent to the `submit-enquiry` Supabase Edge Function. It validates requests, rate-limits by a keyed IP hash, and writes with a server-only service-role key. Migration `003_server_enquiry_submission.sql` removes direct public insert privileges and limits the rate-limit RPC to `service_role`. Never add the service-role key to `.env.local` or a `VITE_` variable.

Apply migrations and deploy the functions:

```sh
supabase db push
supabase functions deploy submit-enquiry
supabase functions deploy health
supabase secrets set ENQUIRY_RATE_LIMIT_SECRET=<long-random-secret>
```

Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Ensure those secrets are available to `submit-enquiry`, and configure a long random `ENQUIRY_RATE_LIMIT_SECRET`. The health endpoint is `https://<project-ref>.supabase.co/functions/v1/health`.

The public `robots.txt` and `sitemap.xml` live in `public/`; update the canonical domain in the sitemap when deploying to a different production domain.

## Checks

```sh
npm run lint
npm run build
```

Configure the static host to fall back to `index.html` for application routes so React Router routes also load on direct navigation. Exclude real files such as `/robots.txt`, `/sitemap.xml`, and assets from that fallback.
