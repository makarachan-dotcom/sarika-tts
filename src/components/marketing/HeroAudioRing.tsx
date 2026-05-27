"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Hero centrepiece — a glowing audio ring with animated bars and orbiting nodes.
 * Pure SVG + framer-motion, all GPU transforms. Loops indefinitely at 60 fps.
 */
export function HeroAudioRing() {
  const [tick, setTick] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      if (now - last > 1000 / 30) {
        setTick((t) => (t + 1) % 100000);
        last = now;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const bars = 64;

  return (
    <div className="relative grid h-full w-full place-items-center">
      {/* Outer glow */}
      <motion.div
        aria-hidden
        className="absolute h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, #3a68ff 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outer ring */}
      <motion.div
        className="absolute h-[24rem] w-[24rem] rounded-full border border-white/[0.06]"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: "linear", repeat: Infinity }}
      >
        {/* Orbit dots */}
        {[0, 90, 180, 270].map((angle) => (
          <span
            key={angle}
            className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-300 shadow-[0_0_18px_rgba(93,221,255,.8)]"
            style={{ transform: `rotate(${angle}deg) translateY(-1px)` }}
          />
        ))}
      </motion.div>

      {/* Inner SVG with bars */}
      <svg viewBox="0 0 320 320" className="relative h-[20rem] w-[20rem]">
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5DDDFF" />
            <stop offset="100%" stopColor="#3A68FF" />
          </linearGradient>
          <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#5DDDFF" />
            <stop offset="100%" stopColor="#1d2e82" />
          </radialGradient>
        </defs>

        {/* Bars */}
        {Array.from({ length: bars }).map((_, i) => {
          const a = (i / bars) * Math.PI * 2;
          const phase = tick * 0.1 + i * 0.18;
          const amp = 8 + (Math.sin(phase) + 1) * 14 + (Math.sin(phase * 0.5 + 1.2) + 1) * 10;
          const r1 = 110;
          const r2 = 110 + amp;
          const x1 = 160 + Math.cos(a) * r1;
          const y1 = 160 + Math.sin(a) * r1;
          const x2 = 160 + Math.cos(a) * r2;
          const y2 = 160 + Math.sin(a) * r2;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#ring-grad)"
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.85}
            />
          );
        })}

        {/* Centre core */}
        <circle cx="160" cy="160" r="62" fill="url(#core-grad)" opacity="0.95" />
        <circle cx="160" cy="160" r="62" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1" />
        <text
          x="160"
          y="166"
          textAnchor="middle"
          className="font-display"
          fill="white"
          fontSize="22"
          fontWeight="600"
          style={{ letterSpacing: "0.04em" }}
        >
          Sarika
        </text>
      </svg>

      {/* Floating chips */}
      <FloatingChip
        text="newsroom"
        textKm="ផ្សាយព័ត៌មាន"
        className="left-[8%] top-[14%]"
        delay={0}
      />
      <FloatingChip
        text="44.1 kHz"
        textKm="គុណភាពខ្ពស់"
        className="right-[6%] top-[28%]"
        delay={0.4}
      />
      <FloatingChip
        text="streaming"
        textKm="ផ្ទាល់"
        className="left-[6%] bottom-[18%]"
        delay={0.8}
      />
      <FloatingChip
        text="6 voices"
        textKm="សំឡេង ៦"
        className="right-[10%] bottom-[10%]"
        delay={1.2}
      />
    </div>
  );
}

function FloatingChip({
  text,
  textKm,
  className,
  delay = 0,
}: {
  text: string;
  textKm: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6 + delay, duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        className="surface-glass flex flex-col rounded-2xl px-3 py-2 text-[10px] uppercase tracking-wider text-ink-200"
      >
        <span className="font-mono">{text}</span>
        <span className="font-khmer text-[11px] normal-case tracking-normal text-ink-400">{textKm}</span>
      </motion.div>
    </motion.div>
  );
}
