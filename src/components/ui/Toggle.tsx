"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
};

export function Toggle({ checked, onChange, label, description, disabled, className }: ToggleProps) {
  return (
    <label className={cn("group flex cursor-pointer items-center gap-3", disabled && "opacity-50", className)}>
      <span
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onChange(!checked);
          }
        }}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border border-white/[0.08] transition-colors duration-300 ease-organic",
          checked ? "bg-gradient-to-r from-royal-500 to-sky-500" : "bg-white/[0.06]",
        )}
      >
        <motion.span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,.35)]"
          animate={{ left: checked ? 22 : 2 }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        />
      </span>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-sm text-ink-100">{label}</span>}
          {description && <span className="text-xs text-ink-300">{description}</span>}
        </span>
      )}
    </label>
  );
}
