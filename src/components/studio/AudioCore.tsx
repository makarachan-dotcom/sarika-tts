"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Decorative "audio core" — three concentric pulsing rings around a centre orb.
 * Lives next to the play button when audio is compiling, signalling that work
 * is in flight without resorting to a generic spinner.
 */
export function AudioCore({
  active,
  hue = "#5DDDFF",
  size = 88,
  className,
}: {
  active: boolean;
  hue?: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Pulsing rings */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border"
          style={{
            width: size,
            height: size,
            borderColor: `${hue}66`,
          }}
          animate={
            active
              ? {
                  scale: [0.8, 1.4],
                  opacity: [0.6, 0],
                }
              : { scale: 1, opacity: 0.35 }
          }
          transition={{
            duration: 2.2,
            ease: [0.16, 0.84, 0.36, 1],
            repeat: active ? Infinity : 0,
            delay: i * 0.55,
          }}
        />
      ))}

      {/* Core orb */}
      <motion.span
        className="relative grid place-items-center rounded-full"
        style={{
          width: size * 0.55,
          height: size * 0.55,
          background: `radial-gradient(circle at 30% 30%, #ffffff, ${hue} 60%, #1a2f6a 100%)`,
          boxShadow: `0 12px 40px -4px ${hue}99, inset 0 0 24px ${hue}55`,
        }}
        animate={{ scale: active ? [1, 1.06, 1] : 1 }}
        transition={{ duration: 1.8, ease: "easeInOut", repeat: active ? Infinity : 0 }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
      </motion.span>
    </div>
  );
}
