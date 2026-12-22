import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden md:min-h-[90vh]">
      {/* TODO: replace with the real hero-running image */}
      <Image
        src="/images/hero-running.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#1E1E1E]/70" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 md:text-left lg:px-8">
        <div className="max-w-3xl md:mx-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:text-sm">
            HUMAN POTENTIAL COACH · PUBLIC SPEAKER · ENDURANCE RUNNER
          </p>

          <h1 className="[font-family:var(--font-playfair),Georgia,serif] mt-5 text-4xl font-bold leading-tight text-background sm:text-5xl md:text-6xl lg:text-7xl">
            Your potential is greater than your current limitations.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-secondary sm:text-lg md:mx-0">
            A practical approach to personal growth through coaching, speaking and endurance.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
            <Link
              href="/contact#consultation"
              className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              Book a 15-Minute Free Consultation
            </Link>
            <Link
              href="/story"
              className="rounded-lg border border-background px-5 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-background/10"
            >
              Explore My Journey
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-background/80">
        <ChevronDown className="size-6 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}
