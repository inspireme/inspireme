import { Brain, MicVocal, Footprints, Sprout } from "lucide-react";
import ProgramCard from "./ProgramCard";
import Reveal from "@/components/motion/Reveal";
import FadeUp from "@/components/motion/FadeUp";

const programs = [
  {
    number: "Program 01",
    duration: "3 Months 1:1",
    title: "Human Potential Coaching",
    description:
      "A structured 3-month one-on-one partnership: four focused sessions per month, guided reflection exercises, daily journaling prompts, and regular accountability check-ins.",
    whoFor:
      "Founders, leaders, and individuals at a personal or career inflection point ready to replace hesitation with consistent action.",
    included: [
      "Four focused sessions per month",
      "Guided reflection exercises",
      "Journaling prompts",
      "Regular accountability check-ins",
    ],
    icon: Brain,
    query: "human-potential-coaching",
  },
  {
    number: "Program 02",
    duration: "Individual Coaching",
    title: "1-1 Public Speaking Course",
    description:
      "Individual coaching for confident, authentic speaking—covering message structure, vocal presence, stage composure, and turning nervousness into grounded energy.",
    whoFor:
      "Executives, keynote speakers, and professionals preparing for high-stakes presentations, panels, or leadership talks.",
    included: [
      "Message structure",
      "Vocal presence",
      "Stage composure",
      "Grounded delivery practice",
    ],
    icon: MicVocal,
    query: "public-speaking",
  },
  {
    number: "Program 03",
    duration: "Endurance Guidance",
    title: "Running Training Course",
    description:
      "Practical endurance training guidance combining aerobic base building, pacing discipline, heat adaptation, and the mental steadiness required for long-distance goals.",
    whoFor:
      "Runners preparing for their first marathon, desert ultra, or a personal endurance milestone without burnout.",
    included: [
      "Aerobic base building",
      "Pacing discipline",
      "Heat adaptation guidance",
      "Long-distance mental preparation",
    ],
    icon: Footprints,
    query: "running-training",
  },
  {
    number: "Program 04",
    duration: "Belief & Resilience",
    title: "Mindset Coaching",
    description:
      "Focused work on mindset and limiting beliefs—identifying the invisible stories that keep you playing small and building practical mental habits for resilience.",
    whoFor:
      "Anyone feeling stuck in cycles of self-doubt, perfectionism, or fear of failure who wants grounded tools for lasting clarity.",
    included: [
      "Limiting-belief exploration",
      "Resilience practices",
      "Practical mental habits",
      "Reflection and accountability",
    ],
    icon: Sprout,
    query: "mindset-coaching",
  },
];

export default function ProgramsGrid() {
  return (
    <>
      <section className="bg-[#EAE5DA]/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2" staggerChildren={0.08}>
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </Reveal>
        </div>
      </section>

      <FadeUp as="section" className="bg-foreground py-16 text-background md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">
            Not Sure Where To Start?
          </p>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">
            Let’s find the right fit in 15 minutes.
          </h2>
          <p className="max-w-xl text-lg leading-7 text-background/70">
            No pressure, no sales script—just an honest conversation about your goals and what support would serve you best.
          </p>
          <a
            href="/contact#consultation"
            className="rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
          >
            Book a 15-Minute Free Consultation
          </a>
        </div>
      </FadeUp>
    </>
  );
}
