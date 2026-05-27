"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "destructive";
type Size = "sm" | "md" | "lg" | "icon";

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
} & Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-royal-400 to-royal-600 text-white shadow-glow hover:from-royal-300 hover:to-royal-500",
  secondary:
    "bg-white/[0.05] text-ink-50 hover:bg-white/[0.09] border border-white/[0.06]",
  ghost: "bg-transparent text-ink-100 hover:bg-white/[0.05]",
  outline:
    "bg-transparent text-ink-50 border border-white/[0.12] hover:bg-white/[0.04] hover:border-white/[0.2]",
  destructive:
    "bg-gradient-to-b from-rose-500 to-rose-700 text-white shadow-[0_18px_50px_-12px_rgba(244,63,94,.45)]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm rounded-xl gap-1.5",
  md: "h-11 px-4 text-sm rounded-xl gap-2",
  lg: "h-12 px-5 text-base rounded-2xl gap-2",
  icon: "h-10 w-10 rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "secondary", size = "md", loading, leftIcon, rightIcon, children, disabled, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "relative inline-flex items-center justify-center font-medium tracking-tight",
        "transition-colors duration-200 ease-organic",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950",
        "disabled:pointer-events-none disabled:opacity-50",
        sizes[size],
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="absolute inset-0 grid place-items-center">
          <span className="h-4 w-4 animate-spinSlow rounded-full border-2 border-white/60 border-r-transparent" />
        </span>
      )}
      <span className={cn("inline-flex items-center gap-2", loading && "opacity-0")}>
        {leftIcon}
        {children}
        {rightIcon}
      </span>
    </motion.button>
  );
});
