"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
  once?: boolean;
  amount?: number;
};

/**
 * Scroll-driven reveal. Uses transforms only (translate3d + scale) so the
 * browser can composite on the GPU and lock 60 fps even on long pages.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
  className,
  once = true,
  amount = 0.35,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x, scale }}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : { opacity: 0, y, x, scale }}
      transition={{
        duration: 0.7,
        ease: [0.22, 0.61, 0.36, 1],
        delay,
      }}
      className={cn("will-change-transform", className)}
      style={{ transform: "translate3d(0,0,0)" }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger a list of children with a per-item delay. */
export function StaggerChildren({
  children,
  className,
  step = 0.06,
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * step} y={18}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
