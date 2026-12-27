import Link from "next/link";
import StockPhoto from "@/components/site/StockPhoto";

export default function CoachingHeader() {
  return (
    <header className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Coaching</p>
          <h1 className="font-display text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
            Unleash your potential.
          </h1>
          <p className="max-w-prose text-lg leading-7 text-foreground/60">
            One-to-one coaching to help you understand yourself, challenge limiting beliefs and take intentional action.
          </p>
          <div>
            <Link
              href="/coaching#enquiry"
              className="inline-block rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
            >
              Enquire About Coaching
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <StockPhoto
            src="/images/stock-coaching.jpg"
            alt="Two people in conversation at a table by a bright window"
            aspect="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </header>
  );
}
