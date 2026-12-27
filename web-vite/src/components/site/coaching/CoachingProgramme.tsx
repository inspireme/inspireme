import { Brain, MicVocal } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import Reveal from "@/components/motion/Reveal";
import ProgramCard from "./ProgramCard";

const approach = [
  { title: "Self-awareness", text: "See clearly what drives you, and which beliefs keep you where you are." },
  { title: "Discipline", text: "Replace waiting for motivation with small commitments you can keep." },
  { title: "Intentional action", text: "Choose the next step on purpose, take it, and learn from what happens." },
];

const facts = [
  { value: "90 days", label: "Programme length" },
  { value: "1:1", label: "Private coaching" },
  { value: "4", label: "Sessions per month" },
];

const included = [
  "Four one-to-one sessions every month",
  "Reflection exercises between sessions",
  "Journaling to track patterns and progress",
  "Regular check-ins to keep you accountable",
];

const steps = [
  { title: "Send an enquiry", text: "Use the short form below and say what you would like to explore." },
  { title: "Talk for 15 minutes", text: "A free consultation to see whether the programme is right for you." },
  { title: "Begin your 90 days", text: "We agree on your focus and schedule four sessions for the first month." },
];

const otherOptions = [
  {
    label: "Individual Coaching",
    title: "1-1 Public Speaking",
    description: "Individual coaching for confident, authentic speaking: message structure, vocal presence and stage composure.",
    icon: MicVocal,
    query: "public-speaking",
  },
  {
    label: "Belief & Resilience",
    title: "Mindset Coaching",
    description: "Focused work on limiting beliefs, with practical mental habits for resilience and lasting clarity.",
    icon: Brain,
    query: "mindset-coaching",
  },
];

export default function CoachingProgramme() {
  return (
    <>
      <FadeUp as="section" className="bg-[#EAE5DA]/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">The Approach</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            Practical, reflective and built around you.
          </h2>
          <Reveal className="mt-10 grid gap-8 md:grid-cols-3">
            {approach.map((item) => (
              <div key={item.title} className="border-t border-foreground/30 pt-5">
                <h3 className="font-display text-[28px] font-medium leading-9">{item.title}</h3>
                <p className="mt-2 text-base leading-[26px] text-foreground/60">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </FadeUp>

      <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">The Programme</p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
              Unleash Your Potential: 90-day 1:1 coaching
            </h2>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-background/20 py-6">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-xs leading-4 text-background/70">{fact.label}</dt>
                  <dd className="font-display text-[28px] leading-9 md:text-[40px] md:leading-[48px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.8px] text-primary">Who it is for</h3>
            <p className="mt-2 max-w-prose text-lg leading-7 text-background/70">
              People at a personal or career turning point who are ready to replace hesitation with consistent action.
            </p>
          </div>
          <div className="rounded-md border border-background/20 p-8 lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">What is included</h3>
            <ul className="mt-5 space-y-4 text-base leading-[26px]">
              {included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-primary" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeUp>

      <FadeUp as="section" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">How It Works</p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            Three clear steps to begin.
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-foreground/30 pt-5">
                <p className="text-sm font-semibold text-foreground/60">Step {index + 1}</p>
                <h3 className="mt-1 font-display text-[28px] font-medium leading-9">{step.title}</h3>
                <p className="mt-2 text-base leading-[26px] text-foreground/60">{step.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-16 font-display text-[28px] font-medium leading-9">Other one-to-one options</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherOptions.map((option) => <ProgramCard key={option.title} {...option} />)}
          </div>
        </div>
      </FadeUp>
    </>
  );
}
