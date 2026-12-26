import Link from "next/link";
import FadeUp from "@/components/motion/FadeUp";

export default function FinalCTA() {
  return (
    <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">
          Unleash Your Potential
        </p>
        <h2 className="[font-family:var(--font-display),Georgia,serif] text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
          Start a conversation.
        </h2>
        <p className="max-w-xl text-lg leading-7 text-background/70">
          Whether you are navigating a personal transition, leading a team, or preparing for a defining endurance goal, let’s talk about your next step.
        </p>
        <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row">
          <Link
            href="/contact#consultation"
            className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
          >
            Book a 15-Minute Free Consultation
          </Link>
          <Link
            href="/contact#speaking"
            className="rounded-sm border border-secondary px-8 py-4 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Invite Me to Speak
          </Link>
        </div>
      </div>
    </FadeUp>
  );
}
