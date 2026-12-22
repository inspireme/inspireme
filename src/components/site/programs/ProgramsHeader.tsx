export default function ProgramsHeader() {
  return (
    <header className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            Programs &amp; Coaching
          </p>
          <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Practical pathways to unleash your potential.
          </h1>
          <p className="max-w-prose text-lg leading-7 text-foreground/60">
            Each program is built around deliberate practice, honest reflection, and sustainable execution—never one-size-fits-all templates.
          </p>
        </div>
      </div>
    </header>
  );
}
