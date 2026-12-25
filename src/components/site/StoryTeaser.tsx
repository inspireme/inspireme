import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";

export default function StoryTeaser() {
  return (
    <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">
            My Story
          </p>
          <p className="text-sm leading-[22px] text-background/70">
            Why the work began
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-8">
          <blockquote className="text-3xl font-normal italic leading-[1.15] text-background md:text-[44px] md:leading-[1.15]">
            “I didn’t start running to collect medals. I started to discover who I become when the easy excuses run out.”
          </blockquote>
          <p className="max-w-prose text-lg leading-7 text-background/70">
            Before coaching others, I had to confront my own ceilings—learning how discipline creates freedom, and how small, unglamorous commitments reshape an entire life.
          </p>
          <div className="pt-2">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 rounded-sm border border-secondary px-6 py-4 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Read My Full Story
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}
