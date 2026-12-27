import FadeUp from "@/components/motion/FadeUp";

// Only facts from the presentation. Replace with the author's own words once provided.
const chapters: { chapter: string; title: string; primary: string; secondary?: string }[] = [
  {
    chapter: "Chapter I",
    title: "Where It Starts",
    primary: "Everything here starts with one belief: your potential is greater than your current limitations.",
    secondary: "It connects the three parts of my work: human potential coaching, public speaking and endurance running.",
  },
  {
    chapter: "Chapter II",
    title: "The Challenge",
    primary: "Endurance puts that belief to the test. I completed a self-supported 100 km run in Dubai, in challenging heat.",
    secondary: "A distance like that calls for consistency, preparation and mental resilience.",
  },
  {
    chapter: "Chapter III",
    title: "What Creates Change",
    primary: "Change begins with understanding yourself, challenging limiting beliefs and taking intentional action.",
  },
  {
    chapter: "Chapter IV",
    title: "The Lessons",
    primary: "Discipline, preparation, patience and resilience.",
    secondary: "These are the lessons of long-distance running, and they apply to any meaningful ambition.",
  },
  {
    chapter: "Chapter V",
    title: "How I Help Others",
    primary: "I share these lessons through one-to-one coaching and public speaking, to help people unlock their highest potential.",
  },
];

export default function StoryArc() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6">
        {chapters.map((item, index) => (
          <div key={item.chapter}>
            {index === 2 && (
              <FadeUp as="aside" className="mb-12 rounded-md border border-border/60 bg-[#EAE5DA]/60 p-8">
                <blockquote className="text-3xl font-normal italic leading-tight text-foreground md:text-4xl">
                  “Your potential is greater than your current limitations.”
                </blockquote>
              </FadeUp>
            )}
            <FadeUp as="article" direction={index % 2 === 0 ? "left" : "right"} className="grid grid-cols-1 gap-6 border-b border-border/50 pb-12 md:grid-cols-12">
              <header className="flex flex-col gap-1 md:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
                  {item.chapter}
                </p>
                <h2 className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">
                  {item.title}
                </h2>
              </header>
              <div className="flex max-w-prose flex-col gap-4 md:col-span-8">
                <p className="text-lg leading-7 text-foreground">{item.primary}</p>
                {item.secondary && (
                  <p className="text-base leading-[26px] text-foreground/60">{item.secondary}</p>
                )}
              </div>
            </FadeUp>
          </div>
        ))}
      </div>
    </section>
  );
}
