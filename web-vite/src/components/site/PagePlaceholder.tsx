type PagePlaceholderProps = {
  title: string
  eyebrow?: string
}

export default function PagePlaceholder({
  title,
  eyebrow = 'Inspire Me Coaching Community',
}: PagePlaceholderProps) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-20 md:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/60">
        {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-charcoal/70">
        This page is ready for its content pass.
      </p>
    </main>
  )
}
