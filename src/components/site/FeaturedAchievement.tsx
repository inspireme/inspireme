import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedAchievement() {
  return (
    <section className="bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 flex flex-col gap-6 lg:col-span-6 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            Featured Achievement
          </p>
          <h2 className="[font-family:var(--font-playfair),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            Self-Supported 100 km Dubai Run
          </h2>
          <p className="text-lg leading-7 text-foreground/60">
            One hundred kilometers across open Dubai roads—no support crew, no pace car, only deliberate preparation and steady presence through every kilometer.
          </p>

          <div className="grid grid-cols-2 gap-4 border-y border-border/60 py-6 sm:grid-cols-4">
            <div className="flex flex-col gap-1">
              <span className="[font-family:var(--font-playfair),Georgia,serif] tabular-nums text-[28px] font-medium leading-9">
                100 km
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Distance</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="[font-family:var(--font-playfair),Georgia,serif] text-[28px] font-medium leading-9">
                Dubai
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Location</span>
            </div>
            <div className="flex flex-col gap-1">
              {/* TODO: confirm the achievement date */}
              <span className="[font-family:var(--font-playfair),Georgia,serif] text-[28px] font-medium leading-9">TBD</span>
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Date</span>
            </div>
            <div className="flex flex-col gap-1">
              {/* TODO: confirm the completion time */}
              <span className="[font-family:var(--font-playfair),Georgia,serif] tabular-nums text-[28px] font-medium leading-9">TBD</span>
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Time</span>
            </div>
          </div>

          <div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              View All Achievements
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="order-1 lg:col-span-6 lg:order-2">
          <div className="overflow-hidden rounded-md border border-border/60 bg-secondary/20">
            {/* TODO: replace with the real 100 km achievement image */}
            <Image
              src="/images/achievement.jpg"
              alt="Endurance runner on a Dubai road"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
