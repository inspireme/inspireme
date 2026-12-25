import type { Metadata } from "next";
import { Suspense } from "react";
import ContactDetails from "../../components/site/contact/ContactDetails";
import ContactForms from "../../components/site/contact/ContactForms";
import { getMediaItems } from "@/lib/data/media";

export const metadata: Metadata = {
  title: "Media & Contact",
  description:
    "Contact Inspire Me Coaching Community about coaching, speaking, media interviews, and endurance training.",
};

async function ContactPageContent({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const { program } = await searchParams;
  const mediaItems = await getMediaItems();

  return (
    <>
      <header className="border-b border-border/40 bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Media &amp; Contact</p>
            <h1 className="[font-family:var(--font-display),Georgia,serif] mt-4 text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">
              Start a conversation, invite a talk, or listen in.
            </h1>
            <p className="mt-4 text-lg leading-7 text-foreground/60">
              Explore recent interviews and podcasts, connect on social channels, or send a direct message. Enquiries are answered within 24 hours.
            </p>
          </div>
        </div>
      </header>

      <section className="bg-[#EAE5DA]/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-12">
          <ContactDetails mediaItems={mediaItems} />
          <ContactForms program={program} />
        </div>
      </section>
    </>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ContactPageContent searchParams={searchParams} />
    </Suspense>
  );
}
