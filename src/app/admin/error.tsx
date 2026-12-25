"use client";

import Link from "next/link";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F1E8] px-6 py-16 text-[#1E1E1E]">
      <section className="w-full max-w-xl rounded-lg border border-[#B8B8B0] bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#707064]">Admin Panel</p>
        <h1 className="mt-3 font-serif text-3xl font-medium">The admin page could not be loaded.</h1>
        <p className="mt-3 text-sm leading-6 text-[#707064]">
          Please try again. If the problem continues, verify the Vercel environment variables and Supabase setup.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-[#A3A380] px-4 py-2.5 text-sm font-semibold text-[#1E1E1E]"
          >
            Try again
          </button>
          <Link
            href="/admin/login"
            className="rounded-md border border-[#B8B8B0] px-4 py-2.5 text-sm font-semibold"
          >
            Back to login
          </Link>
        </div>
      </section>
    </main>
  );
}
