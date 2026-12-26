"use client";

import type { ReactNode } from "react";

export default function Marquee({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`group overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max min-w-full">
        <div className="flex min-w-full shrink-0 items-center justify-center">{children}</div>
        <div className="flex min-w-full shrink-0 items-center justify-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
