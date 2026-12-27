import FadeUp from "@/components/motion/FadeUp";
import StockPhoto from "@/components/site/StockPhoto";

export default function StoryHero() {
  return (
    <FadeUp as="section" className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            My Story &amp; Mission
          </p>
          <h1 className="[font-family:var(--font-display),Georgia,serif] text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Human potential, explored through coaching, speaking and endurance.
          </h1>
          <p className="max-w-prose text-lg leading-7 text-foreground/60">
            I am a human potential coach, public speaker and endurance runner, sharing a practical approach to personal growth.
          </p>
        </div>

        <div className="lg:col-span-5">
          <StockPhoto
            src="/images/stock-horizon.jpg"
            alt="A distant figure on a hill, looking at the horizon at sunset"
            aspect="aspect-[4/5]"
            sizes="(max-width: 1024px) 100vw, 42vw"
            priority
          />
        </div>
      </div>
    </FadeUp>
  );
}
