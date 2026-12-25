import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Inspire Me Coaching Community uses and stores information submitted through its enquiry forms.",
};

export default function PrivacyPage() {
  return (
    <article className="bg-background text-foreground">
      <header className="border-b border-border/40 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">
            Privacy
          </p>
          <h1 className="mt-4 text-4xl font-normal leading-tight md:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-5 text-base leading-7 text-foreground/70">
            This page explains how information submitted through our enquiry forms is handled.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-12 md:py-16">
        <section>
          <h2 className="text-2xl font-normal">Information you provide</h2>
          <p className="mt-3 leading-7 text-foreground/70">
            When you contact us, we may collect your name, email address, phone or
            WhatsApp number, message, and any program, organisation, event, or
            audience details you choose to provide.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-normal">How we use it</h2>
          <p className="mt-3 leading-7 text-foreground/70">
            We use the information you submit to review and respond to your
            enquiry and to communicate with you about the request.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-normal">Storage</h2>
          <p className="mt-3 leading-7 text-foreground/70">
            Enquiry information is stored in our Supabase database and is
            accessible to authorised account users for handling enquiries.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-normal">Access or deletion requests</h2>
          <p className="mt-3 leading-7 text-foreground/70">
            To request access to or deletion of information you submitted, email{" "}
            <a className="underline underline-offset-4 hover:text-primary" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>{" "}
            and describe your request.
          </p>
        </section>

        <p className="border-t border-border/50 pt-6 text-sm leading-6 text-foreground/60">
          {/* TODO: Have this policy reviewed for applicable privacy laws before launch. */}
          This policy may be updated as our practices or legal obligations change.
        </p>

        <Link href="/contact" className="inline-flex text-sm font-semibold underline underline-offset-4 hover:text-primary">
          Return to Contact
        </Link>
      </div>
    </article>
  );
}
