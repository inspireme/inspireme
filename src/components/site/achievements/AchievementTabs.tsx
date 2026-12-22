"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Footprints, MicVocal } from "lucide-react";

type Tab = "public-speaking" | "running" | "certificates";

const speakingTopics = [
  ["Signature Keynote", "Leadership & Community", "Unleash Your Potential", "Why potential remains locked behind unexamined habits—and how honest self-awareness opens the door to intentional growth.", "Audiences don’t need louder motivation; they need permission to start honestly from where they stand."],
  ["Corporate Talk", "Founders & Teams", "The Power of Discipline", "Reframing discipline from rigid restriction into a daily structure that creates freedom, trust, and calm under pressure.", "Consistency beats intensity every single time when the stakes are long-term."],
  ["Workshop", "Professionals", "Beyond Your Comfort Zone", "How to step into deliberate discomfort—whether on stage, in leadership, or in personal transition—without waiting for fear to disappear.", "Courage is built in small, repeated acts of showing up before you feel ready."],
  ["Endurance Keynote", "Athletes & Leaders", "Psychology of Endurance", "What 100 kilometers of solo desert running teaches about managing self-talk, pacing energy, and staying steady when results are delayed.", "The mind negotiates long before the body reaches its true limit."],
  ["Interactive Seminar", "Teams & Universities", "From Goals to Achievement", "Bridging the gap between inspiring intentions and daily execution through clear milestones, honest feedback loops, and personal accountability.", "Small, measurable commitments turn ambitious direction into reliable action."],
];

export default function AchievementTabs() {
  const [tab, setTab] = useState<Tab>("running");

  return (
    <section className="bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Achievements &amp; Field Notes</p>
          <h1 className="[font-family:var(--font-playfair),Georgia,serif] mt-4 text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Milestones are not trophies. They are lessons earned in public and on the road.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-foreground/60">
            A documentary record of talks delivered, endurance challenges completed, and credentials earned—alongside the honest reflections behind each one.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-border/60 pb-4" role="tablist" aria-label="Achievement categories">
          {([
            ["public-speaking", "Public Speaking"],
            ["running", "Running"],
            ["certificates", "Certificates"],
          ] as [Tab, string][]).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => setTab(value)}
              className={`rounded-sm px-5 py-2 text-sm font-semibold ${tab === value ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "public-speaking" && (
        <div className="bg-[#EAE5DA]/40 py-16 md:py-24" role="tabpanel">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
            <div className="grid grid-cols-1 items-center gap-8 border-b border-border/50 pb-12 lg:grid-cols-12">
              <div className="overflow-hidden rounded-md border border-border/60 lg:col-span-7">
                {/* TODO: replace with a real speaking image */}
                <Image src="/images/achievement-speaking.jpg" alt="Speaker addressing an audience" width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
              </div>
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Keynotes &amp; Talks</p>
                <h2 className="[font-family:var(--font-playfair),Georgia,serif] mt-3 text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">Speaking to spark practical courage.</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {speakingTopics.map(([audience, format, title, description, lesson]) => (
                <article key={title} className={`rounded-md border border-border bg-background p-8 ${title === "From Goals to Achievement" ? "md:col-span-2" : ""}`}>
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-semibold uppercase tracking-[0.8px] text-foreground/60">{audience}</span>
                    <span className="text-foreground/60">{format}</span>
                  </div>
                  <h3 className="[font-family:var(--font-playfair),Georgia,serif] mt-4 text-[28px] font-medium leading-9">{title}</h3>
                  <p className="mt-4 text-base leading-[26px] text-foreground/60">{description}</p>
                  <div className="mt-5 border-t border-border/40 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Lesson Learned</p>
                    <p className="mt-2 text-sm leading-[22px]">{lesson}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "running" && (
        <div className="bg-[#EAE5DA]/40 py-16 md:py-24" role="tabpanel">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
            <article className="rounded-md border border-border bg-background p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="overflow-hidden rounded-md border border-border/60 lg:col-span-6">
                  {/* TODO: replace with the real 100 km run image */}
                  <Image src="/images/achievement-running.jpg" alt="Self-supported endurance run in Dubai" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="flex flex-col gap-6 lg:col-span-6">
                  <span className="w-fit rounded-sm bg-primary/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.8px]">Featured Milestone · Details TBD</span>
                  <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">100 km Self-Supported Run in Dubai</h2>
                  <div className="grid grid-cols-2 gap-4 border-y border-border/60 py-5 sm:grid-cols-4">
                    {[["100 km", "Distance"], ["TBD", "Time"], ["Dubai", "Location"], ["TBD", "Date"]].map(([value, label]) => (
                      <div key={label}><p className="tabular-nums text-lg font-semibold">{value}</p><p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{label}</p></div>
                    ))}
                  </div>
                  {/* TODO: confirm distance, date, time, and first-person reflection */}
                  <p className="text-base leading-[26px] text-foreground/60">A first-person endurance reflection will be added once the documented result and date are confirmed.</p>
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-6">
              <h3 className="[font-family:var(--font-playfair),Georgia,serif] text-[28px] font-medium">Endurance Timeline</h3>
              <article className="grid grid-cols-1 items-center gap-8 rounded-md border border-background/20 bg-foreground p-8 text-background lg:grid-cols-12">
                <div className="overflow-hidden rounded-md border border-background/20 lg:col-span-5">
                  {/* TODO: replace with Jebel Jais image */}
                  <Image src="/images/achievement-upcoming.jpg" alt="Jebel Jais mountain trail" width={800} height={450} className="aspect-[16/9] w-full object-cover" />
                </div>
                <div className="lg:col-span-7">
                  <span className="rounded-sm border border-primary/40 px-3 py-1 text-xs font-semibold uppercase text-primary">Upcoming · Planned Challenge</span>
                  <h4 className="[font-family:var(--font-playfair),Georgia,serif] mt-4 text-[28px] font-medium">Jebel Jais 100-Mile Ultra</h4>
                  <p className="mt-3 text-sm text-background/70">100 Miles (160 km) · Ras Al Khaimah, UAE · Date TBD</p>
                  {/* TODO: confirm event details and remove placeholder status only after confirmation */}
                </div>
              </article>
            </div>
          </div>
        </div>
      )}

      {tab === "certificates" && (
        <div className="bg-[#EAE5DA]/40 py-16 md:py-24" role="tabpanel">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-3">
            {[
              [Award, "Coaching Credential", "Certified Human Potential & Mindset Coach", "Formal training in behavioral change, reflective inquiry, and practical goal architecture for 1:1 client partnerships.", "Coaching"],
              [Footprints, "Endurance Credential", "Endurance Running & Conditioning Coach", "Structured methodology for aerobic progression, injury-resilient mileage, and hot-weather ultra preparation.", "Endurance"],
              [MicVocal, "Speaking Credential", "Public Speaking & Executive Presence", "Mastery in narrative framing, vocal clarity, and coaching speakers to deliver with calm conviction.", "Speaking"],
            ].map(([Icon, category, title, description, type]) => (
              <article key={String(title)} className="flex min-h-72 flex-col justify-between rounded-md border border-border bg-background p-8">
                <div>
                  <div className="flex size-10 items-center justify-center rounded-sm bg-primary/25"><Icon className="size-5" /></div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{String(category)}</p>
                  <h3 className="[font-family:var(--font-playfair),Georgia,serif] mt-3 text-[28px] font-medium leading-9">{String(title)}</h3>
                  <p className="mt-4 text-sm leading-[22px] text-foreground/60">{String(description)}</p>
                </div>
                {/* TODO: confirm issuer, date, and credential status */}
                <p className="mt-6 border-t border-border/40 pt-4 text-xs uppercase tracking-[0.8px] text-foreground/60">Details TBD · {String(type)}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      <section className="border-t border-border/40 bg-background py-16 text-center md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6">
          <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl font-medium md:text-[40px]">Invite me to speak or train alongside you.</h2>
          <p className="text-lg leading-7 text-foreground/60">Book a 15-minute free consultation to discuss keynotes, workshops, or personal endurance coaching.</p>
          <Link href="/contact#consultation" className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground">Book a 15-Minute Free Consultation</Link>
        </div>
      </section>
    </section>
  );
}
