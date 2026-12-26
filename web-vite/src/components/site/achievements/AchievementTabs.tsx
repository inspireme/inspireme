"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Achievement, AchievementCategory } from "@/lib/data/achievements";
import CountUp from "@/components/motion/CountUp";
import FadeUp from "@/components/motion/FadeUp";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal from "@/components/motion/Reveal";

const tabs: { value: AchievementCategory; label: string }[] = [
  { value: "speaking", label: "Public Speaking" },
  { value: "running", label: "Running" },
  { value: "certificates", label: "Certificates" },
];

function AchievementCard({
  achievement,
  featured = false,
}: {
  achievement: Achievement;
  featured?: boolean;
}) {
  const numericResult = achievement.distance_or_result?.match(/^(\d+(?:\.\d+)?)\s*(km|miles?|sessions?)?$/i);

  return (
    <article className="rounded-md border border-border bg-background p-8">
      {achievement.image_url && (
        <div className="mb-6 overflow-hidden rounded-md border border-border/60">
          {featured ? (
            <ParallaxImage src={achievement.image_url} alt="" sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          ) : (
            <Image src={achievement.image_url} alt="" width={1200} height={675} unoptimized loading="lazy" className="aspect-[16/9] w-full object-cover" />
          )}
        </div>
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
        {achievement.category}
        {achievement.date_label && ` · ${achievement.date_label}`}
      </p>
      <h3 className="[font-family:var(--font-display),Georgia,serif] mt-3 text-[28px] font-medium leading-9">
        {achievement.title}
      </h3>
      {achievement.subtitle && <p className="mt-2 text-sm text-foreground/60">{achievement.subtitle}</p>}
      <dl className="mt-5 grid gap-4 border-y border-border/50 py-4 sm:grid-cols-2">
        {achievement.distance_or_result && (
          <div>
            <dt className="text-xs uppercase tracking-wide text-foreground/60">Result</dt>
            <dd className="mt-1 text-sm">
              {numericResult
                ? <CountUp value={Number(numericResult[1])} suffix={numericResult[2] ? ` ${numericResult[2]}` : ""} />
                : achievement.distance_or_result}
            </dd>
          </div>
        )}
        {achievement.location && (
          <div><dt className="text-xs uppercase tracking-wide text-foreground/60">Location</dt><dd className="mt-1 text-sm">{achievement.location}</dd></div>
        )}
      </dl>
      {achievement.story && <p className="mt-5 whitespace-pre-wrap text-base leading-[26px] text-foreground/70">{achievement.story}</p>}
      {achievement.lesson && (
        <div className="mt-5 border-t border-border/40 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Lesson</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-[22px]">{achievement.lesson}</p>
        </div>
      )}
    </article>
  );
}

export default function AchievementTabs({ achievements }: { achievements: Achievement[] }) {
  const [category, setCategory] = useState<AchievementCategory>("running");
  const reducedMotion = useReducedMotion();
  const matching = achievements.filter((item) => item.category === category);
  const featured = matching.find((item) => item.is_featured && !item.is_upcoming);
  const upcoming = matching.filter((item) => item.is_upcoming);
  const regular = matching.filter((item) => !item.is_upcoming && item.id !== featured?.id);

  return (
    <section className="bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Achievements &amp; Field Notes</p>
          <h1 className="[font-family:var(--font-display),Georgia,serif] mt-4 text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Milestones are not trophies. They are lessons earned in public and on the road.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-foreground/60">
            A record of talks, endurance challenges, and credentials, alongside reflections and lessons.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border/60 pb-4" role="tablist" aria-label="Achievement categories">
          {tabs.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={category === value}
              onClick={() => setCategory(value)}
              className={`rounded-sm px-5 py-2 text-sm font-semibold ${category === value ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#EAE5DA]/40 py-12 md:py-16" role="tabpanel">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          {featured && (
            <FadeUp direction="left">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Featured milestone</p>
              <AchievementCard achievement={featured} featured />
            </FadeUp>
          )}
          {upcoming.length > 0 && (
            <section>
              <h2 className="[font-family:var(--font-display),Georgia,serif] mb-4 text-2xl font-medium">Upcoming</h2>
              <Reveal className="grid gap-6 md:grid-cols-2" direction="right">
                {upcoming.map((item) => (
                  <div key={item.id}>
                    <motion.p
                      className="mb-3 inline-flex rounded-sm border border-primary/40 px-3 py-1 text-xs font-semibold uppercase text-primary"
                      animate={reducedMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
                      transition={reducedMotion ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      Upcoming
                    </motion.p>
                    <AchievementCard achievement={item} />
                  </div>
                ))}
              </Reveal>
            </section>
          )}
          {regular.length > 0 && (
            <section className="grid gap-6 md:grid-cols-2">
              {regular.map((item, index) => (
                <FadeUp key={item.id} direction={index % 2 === 0 ? "left" : "right"}>
                  <AchievementCard achievement={item} />
                </FadeUp>
              ))}
            </section>
          )}
          {matching.length === 0 && (
            <p className="rounded-md border border-border bg-background p-8 text-sm text-foreground/60">
              No {tabs.find((item) => item.value === category)?.label.toLowerCase()} achievements are available yet.
            </p>
          )}
        </div>
      </div>

      <FadeUp as="section" className="border-t border-border/40 bg-background py-16 text-center md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6">
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium md:text-[40px]">Invite me to speak or train alongside you.</h2>
          <p className="text-lg leading-7 text-foreground/60">Book a 15-minute free consultation to discuss keynotes, workshops, or personal endurance coaching.</p>
          <Link href="/contact#consultation" className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground">Book a 15-Minute Free Consultation</Link>
        </div>
      </FadeUp>
    </section>
  );
}
