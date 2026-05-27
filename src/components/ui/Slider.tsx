"use client";

import { useId, useMemo } from "react";
import { motion } from "framer-motion";
import { cn, clamp } from "@/lib/utils";

export type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  format?: (value: number) => string;
  onChange: (value: number) => void;
  marks?: number[];
  className?: string;
};

export function Slider({
  label,
  value,
  min,
  max,
  step = 0.01,
  unit,
  format,
  onChange,
  marks,
  className,
}: SliderProps) {
  const id = useId();
  const pct = useMemo(() => ((value - min) / (max - min)) * 100, [value, min, max]);
  const formatted = format ? format(value) : `${value}${unit ?? ""}`;

  return (
    <div className={cn("group", className)}>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-ink-300">
          {label}
        </label>
        <span className="font-mono text-xs text-ink-100 tabular-nums">{formatted}</span>
      </div>

      <div className="relative h-9">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(clamp(parseFloat(e.target.value), min, max))}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0"
          aria-label={label}
        />

        {/* Track */}
        <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/[0.04]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-royal-500 via-sky-500 to-accent-300"
            style={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          />
        </div>

        {/* Marks */}
        {marks?.map((m) => {
          const mp = ((m - min) / (max - min)) * 100;
          return (
            <span
              key={m}
              className="pointer-events-none absolute top-1/2 h-2 w-px -translate-y-1/2 bg-white/30"
              style={{ left: `${mp}%` }}
            />
          );
        })}

        {/* Thumb */}
        <motion.div
          className={cn(
            "pointer-events-none absolute top-1/2 grid h-5 w-5 -translate-y-1/2 -translate-x-1/2 place-items-center rounded-full",
            "bg-white shadow-[0_8px_20px_-4px_rgba(58,104,255,.6),0_0_0_1px_rgba(58,104,255,.4)]",
          )}
          style={{ left: `${pct}%` }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-royal-500" />
        </motion.div>
      </div>
    </div>
  );
}
