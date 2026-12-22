import Image from "next/image";

export default function StoryHero() {
  return (
    <section className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            My Story &amp; Mission
          </p>
          <h1 className="[font-family:var(--font-playfair),Georgia,serif] text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            I didn’t find my potential in comfort. I built it one honest mile at a time.
          </h1>
          <p className="max-w-prose text-lg leading-7 text-foreground/60">
            Everything I teach as a Human Potential Coach and Public Speaker was tested first on my own doubts, my own setbacks, and long stretches of quiet road where nobody was watching.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-md border border-border/60 bg-secondary/20">
            {/* TODO: replace with the real editorial portrait */}
            <Image
              src="/images/story-portrait.jpg"
              alt="Editorial portrait of the Inspire Me Coaching Community founder"
              width={900}
              height={1200}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
