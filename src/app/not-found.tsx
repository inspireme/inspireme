import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-6 py-24 text-center text-foreground">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">Page not found</p>
        <h1 className="mt-5 text-4xl font-normal leading-tight md:text-6xl">
          Even the longest runs have detours.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-foreground/65">
          This page may have moved. Let’s find your way back to the beginning.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
