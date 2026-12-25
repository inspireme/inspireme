import Link from "next/link";
import FadeUp from "@/components/motion/FadeUp";
import Reveal from "@/components/motion/Reveal";

export default function MissionValues() {
  const values = ["Growth", "Discipline", "Courage", "Integrity", "Resilience", "Love & Peace"];

  return (
    <>
      <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
        <Reveal className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2" staggerChildren={0.1}>
          <div className="flex flex-col gap-4 rounded-md border border-background/20 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">Our Mission</p>
            <h2 className="text-3xl font-normal italic leading-tight text-background md:text-4xl">
              “Inspire people to unlock their highest potential through self-awareness, discipline, courage and intentional action.”
            </h2>
          </div>
          <div className="flex flex-col gap-4 rounded-md border border-background/20 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">Our Vision</p>
            <h2 className="text-3xl font-normal italic leading-tight text-background md:text-4xl">
              “A world where people recognise their capabilities, pursue meaningful ambitions and positively impact others.”
            </h2>
          </div>
        </Reveal>
      </FadeUp>

      <section className="border-b border-border/40 bg-[#EAE5DA]/50 py-12 text-foreground md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Core Values</p>
          <Reveal className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4" staggerChildren={0.06}>
            {values.map((value, index) => (
              <div key={value} className="flex items-center gap-6">
                <span className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">
                  {value}
                </span>
                {index < values.length - 1 && (
                  <span className="[font-family:var(--font-display),Georgia,serif] text-[28px] text-primary" aria-hidden="true">·</span>
                )}
                </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FadeUp as="section" className="bg-background py-16 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            Ready to begin your own chapter?
          </h2>
          <p className="text-lg leading-7 text-foreground/60">
            Start with a grounded, 15-minute conversation to explore coaching, speaking, or endurance mentorship.
          </p>
          <Link
            href="/contact#consultation"
            className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
          >
            Book a 15-Minute Free Consultation
          </Link>
        </div>
      </FadeUp>
    </>
  );
}
