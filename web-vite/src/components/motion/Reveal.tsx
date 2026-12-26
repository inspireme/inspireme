"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  staggerChildren?: number;
};

export default function Reveal({
  children,
  className,
  direction = "up",
  staggerChildren = 0.08,
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const offset = reducedMotion ? 0 : 24;
  const x = direction === "left" ? -offset : direction === "right" ? offset : 0;
  const y = direction === "up" ? offset : 0;
  const items = Children.toArray(children);

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reducedMotion ? 0 : staggerChildren } },
      }}
    >
      {items.map((child, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, x, y },
            visible: {
              opacity: 1,
              x: 0,
              y: 0,
              transition: {
                duration: reducedMotion ? 0.2 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
