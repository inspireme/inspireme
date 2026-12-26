import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/60">
        Inspire Me Coaching Community
      </p>
      <h1 className="mt-4 font-display text-6xl">Page not found</h1>
      <Link className="mt-6 text-sm font-semibold underline underline-offset-4" to="/">
        Return home
      </Link>
    </main>
  )
}
