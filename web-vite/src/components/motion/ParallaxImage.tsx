"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export default function ParallaxImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <div ref={ref} className="relative aspect-[4/3] overflow-hidden">
      <motion.div
        className="absolute inset-[-4%]"
        style={{ y: reducedMotion ? 0 : y, scale: reducedMotion ? 1 : undefined }}
        animate={reducedMotion ? undefined : { scale: 1.05 }}
        transition={reducedMotion ? undefined : { duration: 10, ease: "linear" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className={className}
        />
      </motion.div>
    </div>
  );
}
