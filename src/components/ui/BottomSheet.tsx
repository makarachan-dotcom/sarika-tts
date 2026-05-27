"use client";

import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export function BottomSheet({ open, onClose, title, description, children, className }: BottomSheetProps) {
  const controls = useDragControls();

  // Lock scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-ink-950/70 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close panel"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onClose();
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-[70] max-h-[88vh] rounded-t-3xl border-t border-white/[0.08] bg-ink-900/95 backdrop-blur-2xl shadow-[0_-24px_80px_-12px_rgba(0,0,0,.6)]",
              "flex flex-col",
              className,
            )}
          >
            <div
              className="flex shrink-0 cursor-grab touch-none flex-col items-center pt-3 active:cursor-grabbing"
              onPointerDown={(e) => controls.start(e)}
            >
              <span className="h-1.5 w-10 rounded-full bg-white/15" />
            </div>

            {(title || description) && (
              <div className="px-5 pt-3 pb-2">
                {title && (
                  <h2 className="font-display text-base font-semibold text-ink-50">{title}</h2>
                )}
                {description && (
                  <p className="mt-0.5 text-xs text-ink-300">{description}</p>
                )}
              </div>
            )}

            <div className="overflow-y-auto px-5 pb-[max(env(safe-area-inset-bottom),20px)] pt-3">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
