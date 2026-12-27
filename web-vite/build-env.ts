import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

type Env = Record<string, string | undefined>

function httpsOriginProblem(name: string, value: string): string | null {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return `${name} is not a valid URL.`
  }
  if (url.protocol !== 'https:') return `${name} must start with https://.`
  if (url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    return `${name} must be only the origin, for example https://example.com.`
  }
  return null
}

function supabaseUrlProblem(value: string): string | null {
  const problem = httpsOriginProblem('VITE_SUPABASE_URL', value)
  if (problem) return problem
  if (!new URL(value).hostname.endsWith('.supabase.co')) {
    return 'VITE_SUPABASE_URL must be on supabase.co. For a custom domain, also add it to connect-src in public/_headers, or browsers will block it.'
  }
  return null
}

/** Only keys that are known to be public pass, so an unknown kind of key is refused. */
function isPublicSupabaseKey(key: string): boolean {
  if (key.startsWith('sb_publishable_')) return true
  // Legacy Supabase keys are JWTs that carry their role in the payload.
  const parts = key.split('.')
  if (parts.length !== 3) return false
  try {
    const payload = JSON.parse(Buffer.from(parts[1] ?? '', 'base64url').toString('utf8')) as { role?: unknown } | null
    return payload?.role === 'anon'
  } catch {
    return false
  }
}

/** Returns what is wrong with the build variables. Never includes their values. */
export function findBuildEnvProblems(env: Env): string[] {
  const problems: string[] = []
  const supabaseUrl = env.VITE_SUPABASE_URL?.trim()
  const anonKey = env.VITE_SUPABASE_ANON_KEY?.trim()
  const siteUrl = env.VITE_SITE_URL?.trim()

  const urlProblems = [
    supabaseUrl ? supabaseUrlProblem(supabaseUrl) : 'VITE_SUPABASE_URL is missing.',
    siteUrl ? httpsOriginProblem('VITE_SITE_URL', siteUrl) : 'VITE_SITE_URL is missing.',
  ]
  problems.push(...urlProblems.filter((problem) => problem !== null))

  if (!anonKey) {
    problems.push('VITE_SUPABASE_ANON_KEY is missing.')
  } else if (!isPublicSupabaseKey(anonKey)) {
    problems.push('VITE_SUPABASE_ANON_KEY is not a publishable or anon key. Everything in a VITE_ variable is public, so if this is a secret or service_role key that was ever deployed, rotate it.')
  }

  return problems
}

/** Fails the build instead of shipping a site that silently shows sample content. */
export function assertBuildEnv(env: Env): void {
  const problems = findBuildEnvProblems(env)
  if (problems.length === 0) return
  throw new Error([
    'Build stopped: check the environment variables.',
    ...problems.map((problem) => `  - ${problem}`),
    'Locally, set them in web-vite/.env.local. On Cloudflare, set them under Settings > Build > Build variables and secrets.',
  ].join('\n'))
}

/** Vite fills %VITE_SITE_URL% only in index.html, so do the same for these public files. */
export function siteUrlInPublicFiles(siteUrl: string): Plugin {
  let outDir = ''
  return {
    name: 'site-url-in-public-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    // Runs only after a successful write; public files are already in outDir by then.
    async writeBundle() {
      const origin = new URL(siteUrl).origin
      for (const file of ['robots.txt', 'sitemap.xml']) {
        const path = resolve(outDir, file)
        await writeFile(path, (await readFile(path, 'utf8')).replaceAll('%VITE_SITE_URL%', origin))
      }
    },
  }
}
