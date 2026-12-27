import FadeUp from "@/components/motion/FadeUp";
import { speakingTopics } from "@/lib/speaking-topics";

export default function SpeakingTopics() {
  return (
    <FadeUp as="section" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Proposed Topics</p>
        <h2 className="mt-2 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
          Five talks, one idea: your potential is greater than your current limitations.
        </h2>
        <ol className="mt-10 border-t border-foreground/30">
          {speakingTopics.map((topic, index) => (
            <li key={topic.title} className="grid gap-2 border-b border-border/60 py-6 md:grid-cols-12 md:gap-6">
              <span className="text-sm font-semibold text-foreground/60 md:col-span-1 md:pt-2">0{index + 1}</span>
              <h3 className="font-display text-[28px] font-medium leading-9 md:col-span-5">{topic.title}</h3>
              <p className="max-w-prose text-base leading-[26px] text-foreground/60 md:col-span-6 md:pt-1">{topic.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </FadeUp>
  );
}
