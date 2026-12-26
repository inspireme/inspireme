import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type ProgramCardProps = {
  number: string;
  duration: string;
  title: string;
  description: string;
  whoFor: string;
  included: string[];
  icon: LucideIcon;
  query: string;
};

export default function ProgramCard({
  number,
  duration,
  title,
  description,
  whoFor,
  included,
  icon: Icon,
  query,
}: ProgramCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-md border border-border bg-background p-8 transition-all duration-300 hover:border-primary hover:shadow-md motion-safe:hover:-translate-y-1">
      <div className="flex flex-col gap-6">
        <header className="flex items-start justify-between gap-4 border-b border-border/50 pb-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
              {number} · {duration}
            </p>
            <h2 className="[font-family:var(--font-display),Georgia,serif] text-[28px] font-medium leading-9">
              {title}
            </h2>
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary/25">
            <Icon className="size-5" aria-hidden="true" />
          </div>
        </header>

        <p className="text-base leading-[26px] text-foreground">{description}</p>

        <div className="rounded-sm border border-border/40 bg-[#EAE5DA]/60 p-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            Who It Is For
          </p>
          <p className="text-sm leading-[22px] text-foreground/60">{whoFor}</p>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            What’s Included
          </p>
          <ul className="space-y-2 text-sm leading-[22px] text-foreground/80">
            {included.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-primary" aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mt-8 border-t border-border/50 pt-5">
        <Link
          href={`/contact?program=${query}#consultation`}
          className="group/cta inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371]"
        >
          Book a 15-Minute Free Consultation
          <ArrowRight className="size-4 transition-transform duration-200 motion-safe:group-hover/cta:translate-x-1" aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}
