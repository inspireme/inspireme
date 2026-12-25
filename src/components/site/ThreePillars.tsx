import Link from "next/link";
import { ArrowRight, Brain, MicVocal, Footprints } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import Reveal from "@/components/motion/Reveal";

const pillars = [
  {
    title: "Coaching",
    description:
      "One-on-one human potential coaching focused on clarity, self-leadership, and sustainable habits that hold under real-world pressure.",
    icon: Brain,
    href: "/programs",
    linkText: "Explore Programs",
  },
  {
    title: "Speaking",
    description:
      "Keynotes and leadership workshops translating endurance lessons into practical frameworks for resilience, focus, and team culture.",
    icon: MicVocal,
    href: "/contact#speaking",
    linkText: "Invite to Speak",
  },
  {
    title: "Endurance",
    description:
      "Self-supported ultra-distance challenges used as a living laboratory for mental steadiness, pacing, and overcoming perceived limits.",
    icon: Footprints,
    href: "/achievements",
    linkText: "See Milestones",
  },
];

export default function ThreePillars() {
  return (
    <FadeUp as="section" className="border-y border-border/40 bg-[#EAE5DA]/50 py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
              Three Pillars
            </p>
            <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
              Where mindset meets lived endurance.
            </h2>
          </div>
          <p className="max-w-md text-base leading-[26px] text-foreground/60">
            Every engagement—whether one-on-one, on stage, or on the road—rests on the same grounded foundation.
          </p>
        </div>

        <Reveal className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3" staggerChildren={0.08}>
          {pillars.map(({ title, description, icon: Icon, href, linkText }) => (
            <article
              key={title}
              className="group flex h-full flex-col justify-between rounded-md border border-border/60 bg-background p-8 transition-all duration-300 hover:border-primary hover:shadow-md motion-safe:hover:-translate-y-1"
            >
              <div>
                <div className="mb-4 flex flex-col gap-4">
                  <div className="flex size-10 items-center justify-center rounded-sm bg-primary/25">
                    <Icon className="size-5 transition-transform duration-250 motion-safe:group-hover:scale-105" aria-hidden="true" />
                  </div>
                  <h3 className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">
                    {title}
                  </h3>
                </div>
                <p className="text-base leading-[26px] text-foreground/60">{description}</p>
              </div>
              <footer className="mt-8 border-t border-border/40 pt-4">
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary"
                >
                  {linkText}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </footer>
            </article>
          ))}
        </Reveal>
      </div>
    </FadeUp>
  );
}
