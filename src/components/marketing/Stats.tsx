"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";

type Stat = { value: number; suffix: string; label: string; labelKm: string };

const STATS: Stat[] = [
  { value: 44.1, suffix: " kHz", label: "Output sample rate", labelKm: "ភាគរយគុណភាព" },
  { value: 6, suffix: "", label: "Hand-tuned voices", labelKm: "សំឡេងរៀបចំដោយដៃ" },
  { value: 240, suffix: " ms", label: "First-frame latency", labelKm: "ល្បឿនបញ្ចេញដំបូង" },
  { value: 60, suffix: " fps", label: "UI lock", labelKm: "ល្បឿនអ៊ីនធើហ្វេស" },
];

export function Stats() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="surface-strong relative overflow-hidden p-8 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(60% 80% at 20% 20%, rgba(58,104,255,.5) 0%, transparent 60%), radial-gradient(60% 80% at 80% 80%, rgba(34,197,247,.5) 0%, transparent 60%)",
            }}
          />
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <StatItem key={s.label} stat={s} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1100;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(stat.value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  const formatted = Number.isInteger(stat.value) ? Math.round(n).toString() : n.toFixed(1);

  return (
    <div ref={ref}>
      <motion.div
        className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {formatted}
        <span className="text-ink-300">{stat.suffix}</span>
      </motion.div>
      <p className="mt-2 text-sm text-ink-200">{stat.label}</p>
      <p className="font-khmer text-xs text-ink-400">{stat.labelKm}</p>
    </div>
  );
}
