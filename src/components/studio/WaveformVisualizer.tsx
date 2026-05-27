"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type WaveformVisualizerProps = {
  peaks: Float32Array | null;
  progress: number; // 0..1
  active: boolean;
  className?: string;
  bins?: number;
  /** Brand hue for active bars */
  hue?: string;
};

/**
 * Real-time(-feeling) waveform visualiser. Pure SVG so it stays crisp at any
 * DPR, and uses transform: scaleY on the GPU so the whole thing animates at
 * 60 fps even with 96+ bars on a low-end phone.
 */
export function WaveformVisualizer({
  peaks,
  progress,
  active,
  className,
  bins = 96,
  hue = "#5DDDFF",
}: WaveformVisualizerProps) {
  const [tick, setTick] = useState(0);
  const raf = useRef<number | null>(null);

  // Idle "breathing" animation when there's no audio yet
  useEffect(() => {
    if (peaks) return;
    let last = performance.now();
    const loop = (now: number) => {
      if (now - last > 1000 / 30) {
        setTick((t) => t + 1);
        last = now;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [peaks]);

  // Build bar heights
  const bars = new Array(bins).fill(0).map((_, i) => {
    if (peaks && peaks.length) {
      const idx = Math.floor((i / bins) * peaks.length);
      return Math.max(0.04, peaks[idx] ?? 0);
    }
    // Idle: gentle sine-driven motion
    const phase = (i / bins) * Math.PI * 4 + tick * 0.18;
    const a = (Math.sin(phase) + 1) / 2;
    const b = (Math.sin(phase * 0.4 + 1.2) + 1) / 2;
    return 0.06 + a * 0.3 + b * 0.12;
  });

  const activeIndex = Math.floor(progress * bins);

  return (
    <div className={cn("relative w-full", className)}>
      {/* Soft glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-60 blur-2xl"
        style={{
          background: `radial-gradient(60% 70% at 50% 50%, ${hue}33 0%, transparent 70%)`,
        }}
      />

      <svg
        viewBox={`0 0 ${bins * 4} 100`}
        preserveAspectRatio="none"
        className="relative h-32 w-full sm:h-40"
      >
        <defs>
          <linearGradient id="wf-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={hue} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3A68FF" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="wf-grad-dim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A6B8D1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#A6B8D1" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {bars.map((h, i) => {
          const x = i * 4 + 1;
          const height = Math.max(2, h * 90);
          const y = 50 - height / 2;
          const isPlayed = i <= activeIndex && active && peaks;
          return (
            <motion.rect
              key={i}
              x={x}
              y={y}
              width={2}
              height={height}
              rx={1}
              fill={isPlayed ? "url(#wf-grad)" : "url(#wf-grad-dim)"}
              initial={false}
              animate={{ scaleY: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              style={{ transformOrigin: `${x + 1}px 50px`, willChange: "transform" }}
            />
          );
        })}
      </svg>

      {/* Playhead */}
      {peaks && (
        <motion.div
          className="pointer-events-none absolute top-0 h-full w-px bg-white/70 shadow-[0_0_12px_rgba(255,255,255,.5)]"
          animate={{ left: `${progress * 100}%` }}
          transition={{ ease: "linear", duration: 0.08 }}
        />
      )}
    </div>
  );
}
