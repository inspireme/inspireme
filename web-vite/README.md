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
VITE_SITE_URL=https://your-domain.example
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
supabase secrets set RESEND_API_KEY=<resend-sending-key>
```

Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Ensure those secrets are available to `submit-enquiry`, and configure a long random `ENQUIRY_RATE_LIMIT_SECRET`. The health endpoint is `https://<project-ref>.supabase.co/functions/v1/health`.

After an enquiry is saved, `submit-enquiry` emails the owner through Resend (`notify.ts`). The Resend account must belong to the address that receives the emails, unless a domain is verified in Resend. If `RESEND_API_KEY` is missing or Resend fails, the enquiry is still saved and the reason is in the function logs.

The public `robots.txt` and `sitemap.xml` live in `public/`. The build replaces `%VITE_SITE_URL%` in them with the real domain.

## Photos and achievements

Until the owner's photos arrive, the site uses free stock photos from Unsplash in `public/images/`. Each one is shown with an "Illustrative stock photo" caption (`src/components/site/StockPhoto.tsx`, and `Hero.tsx`). When you replace a photo with a real one, remove its caption too.

| File | Unsplash photo |
| --- | --- |
| `stock-running-road.jpg` | `7DCZgKyp8vw` |
| `stock-running-trail.jpg` | `d3YOebhmzkw` |
| `stock-audience.jpg` | `F2KRf_QfCqw` |
| `stock-coaching.jpg` | `W3Jl3jREpDY` |
| `stock-horizon.jpg` | `kH4U4sn3qt4` |
| `stock-notebook.jpg` | `I3znq-nBI50` |

The confirmed 100 km Dubai run is in `src/lib/data/achievements.ts`. An achievement marked as featured in the admin panel replaces it. Upcoming challenges come only from the admin panel.

## Checks

```sh
npm run lint
npm run build
```

`npm run build` stops if a variable is missing or malformed, or if the key is not a publishable or anon key (see `build-env.ts`).

## Deploy to Cloudflare

The site runs on Cloudflare Workers Static Assets, without a Worker script. `wrangler.jsonc` sends unknown paths to `index.html` for React Router, and `public/_headers` sets the security headers. When the site starts to use another external service, add it to the Content-Security-Policy there.

Check locally without deploying:

```sh
npm run build
npx wrangler deploy --dry-run
npx wrangler dev
```

Workers Builds settings for automatic deploys from GitHub:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `web-vite` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Set the three `VITE_` variables under **Settings > Build > Build variables and secrets**. Runtime variables have no effect, because Vite writes the values into the bundle at build time.
