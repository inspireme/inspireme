import FadeUp from "@/components/motion/FadeUp";

const chapters = [
  {
    chapter: "Chapter I",
    title: "Where I Started",
    primary:
      "For years I measured my life by external expectations—checking the right boxes while quietly feeling disconnected from my own voice. I knew I was capable of more, yet I kept waiting for permission or the “right” moment to begin.",
    secondary:
      "At the time, running felt foreign and speaking in front of a room felt intimidating. Both were mirrors showing me how easily I negotiated with my own limits.",
  },
  {
    chapter: "Chapter II",
    title: "What Challenged Me",
    primary:
      "The hardest barrier was never physical—it was the internal narrative that told me to stop when things grew uncomfortable, uncertain, or lonely.",
    secondary:
      "Early endurance training stripped away every excuse. In the heat of Dubai, with kilometers left and no crowd cheering, I had to face the gap between who I claimed to be and how I responded under pressure.",
  },
  {
    chapter: "Chapter III",
    title: "What Changed",
    primary:
      "Everything shifted when I stopped chasing overnight transformation and committed to daily, measurable honesty—showing up to train, journaling my patterns, and stepping onto small stages before I felt ready.",
    secondary:
      "Completing a self-supported 100 km run in Dubai wasn’t a stunt; it was proof that steady intention, preparation, and calm self-talk can carry us far beyond what we once thought possible.",
  },
  {
    chapter: "Chapter IV",
    title: "What I Learned",
    primary:
      "I learned that potential is rarely blocked by a lack of talent. It is blocked by unexamined beliefs, scattered focus, and the fear of being seen trying.",
    secondary:
      "When you pair self-awareness with deliberate action, confidence stops being a mood—it becomes a byproduct of kept promises.",
  },
  {
    chapter: "Chapter V",
    title: "How I Now Help Others",
    primary:
      "Today, through Inspire Me Coaching Community, I walk alongside individuals, leaders, and speakers as they dismantle limiting stories, build practical discipline, and step into work that feels deeply aligned.",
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
                  “Discipline is not punishment. It is the quiet promise you keep to yourself when motivation disappears.”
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
