"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 600);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
      className="fixed bottom-20 right-5 z-40 flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md transition-colors hover:bg-primary"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible || reducedMotion ? 0 : 8 }}
      transition={{ duration: reducedMotion ? 0.12 : 0.2 }}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </motion.button>
  );
}
