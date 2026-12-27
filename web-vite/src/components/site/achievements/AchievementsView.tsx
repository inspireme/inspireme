"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/motion/FadeUp";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal from "@/components/motion/Reveal";
import StockPhoto from "@/components/site/StockPhoto";
import { groupAchievements, type Achievement, type AchievementCategory } from "@/lib/data/achievements";

const categories: { value: AchievementCategory; label: string }[] = [
  { value: "running", label: "Running" },
  { value: "speaking", label: "Public Speaking" },
  { value: "certificates", label: "Certificates" },
];

const lessons = [
  { title: "Discipline", text: "Keeping the promise to train on the days when motivation is missing." },
  { title: "Preparation", text: "Hard days are decided long before the start, in the ordinary work nobody sees." },
  { title: "Patience", text: "Long distances reward a steady pace, and so does lasting change." },
  { title: "Resilience", text: "Discomfort passes. Learning to stay calm inside it is the real skill." },
];

function facts(item: Achievement) {
  return [
    { label: item.is_upcoming ? "Goal" : "Distance / result", value: item.distance_or_result },
    { label: "Location", value: item.location },
    { label: item.is_upcoming ? "Planned date" : "Date", value: item.date_label },
  ].filter((fact) => fact.value);
}

function Facts({ item, large = false }: { item: Achievement; large?: boolean }) {
  const items = facts(item);
  if (items.length === 0) return null;

  return (
    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-current/20 py-5 sm:grid-cols-3">
      {items.map((fact) => (
        <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-xs opacity-70">{fact.label}</dt>
          <dd className={large ? "font-display text-[28px] leading-9 md:text-[40px] md:leading-[48px]" : "text-base font-medium"}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Reflection({ item }: { item: Achievement }) {
  return (
    <>
      {item.story && <p className="mt-5 whitespace-pre-wrap text-base leading-[26px] opacity-80">{item.story}</p>}
      {item.lesson && (
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] opacity-70">Lesson learned</p>
          <p className="mt-2 whitespace-pre-wrap font-display text-2xl italic leading-8">{item.lesson}</p>
        </div>
      )}
    </>
  );
}

function HistoryCard({ item }: { item: Achievement }) {
  return (
    <article className="h-full rounded-md border border-border bg-background p-6 sm:p-8">
      {item.image_url && (
        <Image src={item.image_url} alt="" width={1200} height={675} unoptimized loading="lazy" className="mb-6 aspect-[16/9] w-full rounded-md object-cover" />
      )}
      <h3 className="font-display text-[28px] font-medium leading-9">{item.title}</h3>
      {item.subtitle && <p className="mt-2 text-base text-foreground/60">{item.subtitle}</p>}
      <Facts item={item} />
      <Reflection item={item} />
    </article>
  );
}

export default function AchievementsView({ achievements }: { achievements: Achievement[] }) {
  const [category, setCategory] = useState<AchievementCategory | null>(null);
  const { featured, history, upcoming } = groupAchievements(achievements);
  const filters = categories.filter(({ value }) => history.some((item) => item.category === value));
  const visible = category ? history.filter((item) => item.category === category) : history;

  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Achievements</p>
          <h1 className="mt-4 font-display text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Milestones are not trophies. They are lessons earned on the road.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-foreground/60">
            Endurance challenges show commitment, consistency and mental resilience in action. This page tells the story behind each milestone, not just the numbers.
          </p>
        </div>
      </header>

      <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {featured.image_url ? (
              <div className="overflow-hidden rounded-md">
                <ParallaxImage src={featured.image_url} alt="" sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
              </div>
            ) : (
              <StockPhoto
                src="/images/stock-running-trail.jpg"
                alt="A runner seen from behind on a red desert trail"
                aspect="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            )}
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">Featured milestone · Completed</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">{featured.title}</h2>
            {featured.subtitle && <p className="mt-4 text-lg leading-7 text-background/70">{featured.subtitle}</p>}
            <Facts item={featured} large />
            <Reflection item={featured} />
          </div>
        </div>
      </FadeUp>

      <section className="bg-[#EAE5DA]/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Completed</p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">Race and event history</h2>
          {history.length === 0 && (
            <p className="mt-4 max-w-prose text-lg leading-7 text-foreground/60">
              Further completed milestones will appear here once their dates and results are verified.
            </p>
          )}
          {filters.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {[{ value: null, label: "All" }, ...filters].map(({ value, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={category === value}
                  onClick={() => setCategory(value)}
                  className={`rounded-sm px-5 py-2 text-sm font-semibold ${category === value ? "bg-primary text-primary-foreground" : "border border-border text-foreground/70 hover:text-foreground"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {visible.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {visible.map((item) => <HistoryCard key={item.id} item={item} />)}
            </div>
          )}
        </div>
      </section>

      <FadeUp as="section" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">Lessons from the journey</h2>
          <Reveal className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {lessons.map((lesson) => (
              <div key={lesson.title} className="border-t border-foreground/30 pt-5">
                <h3 className="font-display text-[28px] font-medium leading-9">{lesson.title}</h3>
                <p className="mt-2 text-base leading-[26px] text-foreground/60">{lesson.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </FadeUp>

      <FadeUp as="section" className="border-t border-border/40 bg-[#EAE5DA]/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="mb-6 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">What’s next</h2>
            <StockPhoto
              src="/images/achievement-upcoming.jpg"
              alt="An empty road running between red rock hills towards a mountain"
              aspect="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <ul className="flex flex-col gap-6 lg:col-span-7">
            {upcoming.length === 0 && (
              <li className="text-lg leading-7 text-foreground/60">
                Future challenges will be shared here once they are confirmed. They stay marked as upcoming until they are completed.
              </li>
            )}
            {upcoming.map((item) => (
              <li key={item.id} className="rounded-md border border-dashed border-foreground/50 p-6 sm:p-8">
                <p className="inline-block rounded-sm border border-foreground/50 px-3 py-1 text-xs font-semibold">Upcoming, not yet completed</p>
                <h3 className="mt-4 font-display text-[28px] font-medium leading-9">{item.title}</h3>
                {item.subtitle && <p className="mt-2 text-base leading-[26px] text-foreground/60">{item.subtitle}</p>}
                <Facts item={item} />
                {item.story && <p className="mt-5 whitespace-pre-wrap text-base leading-[26px] text-foreground/80">{item.story}</p>}
              </li>
            ))}
          </ul>
        </div>
      </FadeUp>

      <FadeUp as="section" className="border-t border-border/40 py-16 text-center md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6">
          <h2 className="font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">Bring these lessons to your own goal.</h2>
          <p className="text-lg leading-7 text-foreground/60">Work with me one to one, or invite me to share the story with your audience.</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/coaching" className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]">Explore Coaching</Link>
            <Link href="/speaking#enquiry" className="rounded-sm border border-foreground/50 px-8 py-4 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background">Invite Me to Speak</Link>
          </div>
        </div>
      </FadeUp>
    </div>
  );
}
