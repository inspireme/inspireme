import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import ParallaxImage from "@/components/motion/ParallaxImage";
import StockPhoto from "@/components/site/StockPhoto";
import { getFeaturedAchievement, type Achievement } from "@/lib/data/achievements";

export default function FeaturedAchievement() {
  const [achievement, setAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    let active = true;
    void getFeaturedAchievement().then((item) => {
      if (active) setAchievement(item);
    });
    return () => { active = false; };
  }, []);

  if (!achievement) return null;

  const summary = achievement.subtitle || achievement.story;
  const facts = [
    { label: "Distance", value: achievement.distance_or_result },
    { label: "Location", value: achievement.location },
    { label: "Date", value: achievement.date_label },
  ].filter((fact) => fact.value);

  return (
    <FadeUp as="section" className="bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 flex flex-col gap-6 lg:col-span-6 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            Featured Achievement
          </p>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            {achievement.title}
          </h2>
          {summary && <p className="text-lg leading-7 text-foreground/60">{summary}</p>}

          {facts.length > 0 && (
            <div className="grid grid-cols-2 gap-4 border-y border-border/60 py-6 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <span className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">{fact.value}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{fact.label}</span>
                </div>
              ))}
            </div>
          )}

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
          {achievement.image_url ? (
            <div className="overflow-hidden rounded-md border border-border/60 bg-secondary/20">
              <ParallaxImage
                src={achievement.image_url}
                alt=""
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : (
            <StockPhoto
              src="/images/stock-running-trail.jpg"
              alt="A runner seen from behind on a red desert trail"
              aspect="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          )}
        </div>
      </div>
    </FadeUp>
  );
}
