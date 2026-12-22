export default function Philosophy() {
  const values = ["Growth", "Discipline", "Courage", "Integrity", "Resilience"];

  return (
    <section className="border-t border-border/40 bg-[#EAE5DA]/50 py-12 text-foreground md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
          Core Philosophy
        </p>
        <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 py-4">
          {values.map((value, index) => (
            <div key={value} className="flex items-center gap-6">
              <span className="[font-family:var(--font-playfair),Georgia,serif] text-[28px] font-medium leading-9">
                {value}
              </span>
              {index < values.length - 1 && (
                <span className="[font-family:var(--font-playfair),Georgia,serif] text-[28px] text-primary" aria-hidden="true">
                  ·
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="max-w-xl text-base leading-[26px] text-foreground/60">
          Five principles practiced daily—never as slogans, always as standards.
        </p>
      </div>
    </section>
  );
}
