import FadeUp from "@/components/motion/FadeUp";
import Marquee from "@/components/motion/Marquee";
import Reveal from "@/components/motion/Reveal";

export default function Philosophy() {
  const values = ["Growth", "Discipline", "Courage", "Integrity", "Resilience"];

  return (
    <FadeUp as="section" className="border-t border-border/40 bg-[#EAE5DA]/50 py-12 text-foreground md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Core Philosophy</p>
        <Reveal className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 py-4" staggerChildren={0.08}>
          {values.map((value, index) => (
            <div key={value} className="flex items-center gap-6">
              <span className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">{value}</span>
              {index < values.length - 1 && (
                <span className="[font-family:var(--font-display),Georgia,serif] text-[28px] text-primary" aria-hidden="true">·</span>
              )}
            </div>
          ))}
        </Reveal>
        <Marquee className="w-full border-y border-foreground/10 py-4 text-foreground/70">
          <span className="px-8 text-sm font-medium uppercase tracking-[0.18em]">
            Discipline · Courage · Resilience · Growth · Integrity · Love &amp; Peace ·
          </span>
        </Marquee>
        <p className="max-w-xl text-base leading-[26px] text-foreground/60">
          Five principles that connect the coaching, the speaking and the running.
        </p>
      </div>
    </FadeUp>
  );
}
