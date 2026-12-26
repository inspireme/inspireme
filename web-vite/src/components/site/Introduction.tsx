import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";

export default function Introduction() {
  return (
    <FadeUp as="section" className="bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-md border border-border/60 bg-secondary/20">
            <Image
              src="/images/introduction.jpg"
              alt="Stock portrait illustrating the coaching journey"
              width={900}
              height={1200}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex max-w-prose flex-col gap-6 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            Unleash Your Potential
          </p>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] text-foreground md:text-[40px] md:leading-[48px]">
            A practical, human approach to lasting personal growth.
          </h2>
          <p className="text-lg leading-7 text-foreground/60">
            Growth rarely arrives in dramatic overnight breakthroughs. It is built in how you meet resistance on an ordinary Tuesday—and how you keep moving when the finish line is still out of sight.
          </p>
          <p className="text-base leading-[26px] text-foreground/60">
            Through Inspire Me Coaching Community, I work with founders, leaders, and everyday athletes to strip away noise, clarify what matters, and translate quiet conviction into consistent action.
          </p>
          <div className="pt-2">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Meet the Coach
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}
