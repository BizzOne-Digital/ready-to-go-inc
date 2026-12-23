"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Position in a group; each step adds a short stagger. */
  index?: number;
}

export function Reveal({ children, className, index = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}
    >
      {children}
    </m.div>
  );
}
