"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const elements = {
  aside: motion.aside,
  article: motion.article,
  blockquote: motion.blockquote,
  div: motion.div,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  span: motion.span,
};

type FadeUpProps = {
  as?: keyof typeof elements;
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  role?: string;
};

export default function FadeUp({
  as = "div",
  children,
  className,
  delay = 0,
  direction = "up",
  role,
}: FadeUpProps) {
  const reducedMotion = useReducedMotion();
  const Element = elements[as];
  const offset = reducedMotion ? 0 : 24;
  const x = direction === "left" ? -offset : direction === "right" ? offset : 0;
  const y = direction === "up" ? offset : 0;

  return (
    <Element
      className={className}
      role={role}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Element>
  );
}
