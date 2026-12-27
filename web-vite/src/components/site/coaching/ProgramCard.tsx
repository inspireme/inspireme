import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type ProgramCardProps = {
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  query: string;
};

export default function ProgramCard({ label, title, description, icon: Icon, query }: ProgramCardProps) {
  return (
    <article className="flex h-full flex-col rounded-md border border-border bg-background p-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{label}</p>
          <h3 className="mt-1 font-display text-[28px] font-medium leading-9">{title}</h3>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary/25">
          <Icon className="size-5" aria-hidden="true" />
        </div>
      </header>
      <p className="mt-4 text-base leading-[26px] text-foreground/60">{description}</p>
      <Link
        href={`/coaching?program=${query}#enquiry`}
        className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold transition-colors hover:text-primary"
      >
        Enquire
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
