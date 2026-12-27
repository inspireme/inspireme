import FadeUp from "@/components/motion/FadeUp";
import StockPhoto from "@/components/site/StockPhoto";

const formats = [
  { title: "Keynote", text: "One clear idea for the whole room, for conferences, company events and communities." },
  { title: "Workshop", text: "A smaller, interactive session where people reflect and apply the ideas to their own goals." },
];

const takeaways = [
  "Practical ideas they can use the same week",
  "Honest lessons from endurance, without exaggeration",
  "A clear first step towards a goal that matters to them",
];

export default function SpeakingFormats() {
  return (
    <FadeUp as="section" className="border-t border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <StockPhoto
            src="/images/achievement-speaking.jpg"
            alt="A microphone on a stand in front of a blurred room"
            aspect="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>
        <div className="grid gap-10 lg:col-span-7">
          <div>
            <h2 className="font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">Formats</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {formats.map((format) => (
                <div key={format.title} className="border-t border-foreground/30 pt-4">
                  <dt className="font-display text-2xl">{format.title}</dt>
                  <dd className="mt-2 text-base leading-[26px] text-foreground/60">{format.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">What your audience takes away</h2>
            <ul className="mt-6 space-y-3 text-base leading-[26px] text-foreground/80">
              {takeaways.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-foreground/60" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}
