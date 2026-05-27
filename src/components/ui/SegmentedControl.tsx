"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { cn } from "@/lib/utils";

export type SegmentOption<T extends string> = {
  value: T;
  label: string;
  hint?: string;
};

export type SegmentedControlProps<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  options: SegmentOption<T>[];
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
};

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  size = "md",
  className,
  ariaLabel,
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const activeIndex = options.findIndex((o) => o.value === value);

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-grid w-full rounded-2xl border border-white/[0.06] bg-white/[0.03] p-1",
        size === "sm" ? "text-xs" : "text-sm",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {/* Sliding pill */}
      <motion.span
        className="absolute inset-y-1 rounded-xl bg-gradient-to-b from-white/[0.09] to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_8px_24px_-12px_rgba(58,104,255,.4)] ring-1 ring-white/10"
        animate={{ left: `calc(${(activeIndex / options.length) * 100}% + 4px)` }}
        style={{ width: `calc(${100 / options.length}% - 8px)` }}
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
      />
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            id={`${groupId}-${opt.value}`}
            role="radio"
            aria-checked={active}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl font-medium transition-colors duration-200",
              size === "sm" ? "h-8 px-2.5" : "h-9 px-3",
              active ? "text-white" : "text-ink-300 hover:text-ink-100",
            )}
            title={opt.hint}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
