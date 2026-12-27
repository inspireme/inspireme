import Link from "next/link";
import StockPhoto from "@/components/site/StockPhoto";

export default function SpeakingHeader() {
  return (
    <header className="bg-foreground py-16 text-background md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-primary">Public Speaking</p>
          <h1 className="font-display text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Ideas people can use when things get hard.
          </h1>
          <p className="max-w-prose text-lg leading-7 text-background/70">
            Practical talks about discipline, courage, resilience, growth and meaningful achievement.
          </p>
          <div>
            <Link
              href="/speaking#enquiry"
              className="inline-block rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
            >
              Invite Me to Speak
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <StockPhoto
            src="/images/stock-audience.jpg"
            alt="An audience listening in a dark auditorium"
            aspect="aspect-[3/2]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </header>
  );
}
