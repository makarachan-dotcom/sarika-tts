import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "strong" | "glass";
  children?: ReactNode;
};

export function Card({ className, variant = "default", children, ...rest }: CardProps) {
  const cls =
    variant === "strong" ? "surface-strong" : variant === "glass" ? "surface-glass" : "surface";
  return (
    <div className={cn(cls, "p-5", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mb-3 flex items-start justify-between gap-3", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn("font-display text-base font-semibold text-ink-50", className)} {...rest}>
      {children}
    </h3>
  );
}

export function CardDescription({ className, children, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("mt-0.5 text-sm text-ink-300", className)} {...rest}>
      {children}
    </p>
  );
}
