"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FadeUp from "@/components/motion/FadeUp";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section ref={sectionRef} className="relative flex min-h-[70vh] w-full items-center overflow-hidden md:min-h-[90vh]">
      <motion.div
        className="absolute inset-[-2%]"
        style={{ y: reducedMotion ? 0 : parallaxY }}
        animate={reducedMotion ? undefined : { scale: 1.05 }}
        transition={reducedMotion ? undefined : { duration: 10, ease: "linear" }}
      >
        <Image
          src="/images/stock-running-road.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-left"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[#1E1E1E]/70" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 md:text-left lg:px-8">
        <div className="max-w-3xl md:mx-0">
          <FadeUp as="p" className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:text-sm">
            HUMAN POTENTIAL COACH · PUBLIC SPEAKER · ENDURANCE RUNNER
          </FadeUp>

          <h1 className="mt-5 font-display text-[42px] font-normal leading-[1.05] text-background sm:text-6xl md:text-7xl lg:text-[84px]">
            <FadeUp as="span" className="block" delay={0.04}>Your potential is greater</FadeUp>
            <FadeUp as="span" className="block" delay={0.1}>than your current limitations.</FadeUp>
          </h1>

          <FadeUp as="p" delay={0.12} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-secondary sm:text-lg md:mx-0">
            A practical approach to personal growth through coaching, speaking and endurance.
          </FadeUp>

          <FadeUp as="div" delay={0.2} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
            <Link
              href="/coaching"
              className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              Work With Me
            </Link>
            <Link
              href="/story"
              className="rounded-lg border border-background px-5 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-background/10"
            >
              Explore My Journey
            </Link>
          </FadeUp>
        </div>
      </div>

      <p className="absolute bottom-3 left-4 z-10 text-xs text-background/70 sm:left-6 lg:left-8">Illustrative stock photo</p>
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-background/80">
        <ChevronDown className="size-6 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}
