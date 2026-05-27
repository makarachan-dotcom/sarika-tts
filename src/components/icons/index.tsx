"use client";

import { motion, type SVGMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

const baseProps: SVGMotionProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function sizeProps(size?: number) {
  return { width: size ?? 20, height: size ?? 20 };
}

/* ----------------------------- Brand ----------------------------- */

export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5DDDFF" />
          <stop offset="100%" stopColor="#3A68FF" />
        </linearGradient>
      </defs>
      <motion.rect
        width="40"
        height="40"
        rx="10"
        fill="#0b132b"
        stroke="rgba(255,255,255,.08)"
      />
      <motion.path
        d="M9 23 C 9 16, 14 12, 20 12 C 26 12, 31 16, 31 23"
        stroke="url(#logo-g)"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
      />
      <motion.circle
        cx="20"
        cy="28"
        r="3"
        fill="url(#logo-g)"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 16 }}
      />
    </svg>
  );
}

/* ------------------------ Animated state icons ------------------------ */

export function PlayPauseIcon({
  playing,
  className,
  size = 22,
}: {
  playing: boolean;
  className?: string;
  size?: number;
}) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={cn(className)}
      aria-hidden="true"
    >
      {/* Play triangle morphs into two pause bars via clip-style toggle */}
      <motion.path
        d="M8 5 L8 19 L19 12 Z"
        fill="currentColor"
        stroke="none"
        animate={{
          opacity: playing ? 0 : 1,
          scale: playing ? 0.4 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
        style={{ transformOrigin: "12px 12px" }}
      />
      <motion.g
        animate={{ opacity: playing ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      >
        <motion.rect
          x="7"
          y="5"
          width="3.5"
          height="14"
          rx="1"
          fill="currentColor"
          stroke="none"
          animate={{ scaleY: playing ? 1 : 0.3 }}
          style={{ transformOrigin: "8.75px 12px" }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
        />
        <motion.rect
          x="13.5"
          y="5"
          width="3.5"
          height="14"
          rx="1"
          fill="currentColor"
          stroke="none"
          animate={{ scaleY: playing ? 1 : 0.3 }}
          style={{ transformOrigin: "15.25px 12px" }}
          transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.04 }}
        />
      </motion.g>
    </motion.svg>
  );
}

export function MicIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      aria-hidden="true"
    >
      <motion.rect x="9" y="3" width="6" height="11" rx="3" />
      <motion.path d="M6 11 a6 6 0 0 0 12 0" />
      <motion.path d="M12 17 L12 21" />
      <motion.path d="M8 21 L16 21" />
    </motion.svg>
  );
}

export function DownloadIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileHover={{ y: 1 }}
      whileTap={{ y: 2 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      aria-hidden="true"
    >
      <motion.path d="M12 3 L12 14" />
      <motion.path d="M7 10 L12 15 L17 10" />
      <motion.path d="M5 20 L19 20" />
    </motion.svg>
  );
}

export function VolumeIcon({ muted, className, size }: IconProps & { muted?: boolean }) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileHover={{ scale: 1.05 }}
      aria-hidden="true"
    >
      <motion.path d="M4 9 L4 15 L8 15 L13 19 L13 5 L8 9 Z" />
      <motion.path
        d="M16 8 C 18 10, 18 14, 16 16"
        animate={{ opacity: muted ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.path
        d="M18.5 5.5 C 22 9, 22 15, 18.5 18.5"
        animate={{ opacity: muted ? 0 : 1 }}
        transition={{ duration: 0.15, delay: 0.03 }}
      />
      <motion.path
        d="M16 8 L22 14 M22 8 L16 14"
        animate={{ opacity: muted ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </motion.svg>
  );
}

export function SettingsIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileHover={{ rotate: 35 }}
      transition={{ type: "spring", stiffness: 220, damping: 14 }}
      aria-hidden="true"
    >
      <motion.path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      <motion.circle cx="12" cy="12" r="3" />
    </motion.svg>
  );
}

export function SparkleIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M12 3 L13.6 9.4 L20 11 L13.6 12.6 L12 19 L10.4 12.6 L4 11 L10.4 9.4 Z"
        fill="currentColor"
        stroke="none"
        initial={{ rotate: 0 }}
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "12px 12px" }}
      />
    </motion.svg>
  );
}

export function WaveformIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      aria-hidden="true"
    >
      {[3, 7, 11, 15, 19].map((x, i) => (
        <motion.line
          key={x}
          x1={x}
          y1={12 - 3}
          x2={x}
          y2={12 + 3}
          animate={{ y1: [12 - 2, 12 - (3 + i), 12 - 2], y2: [12 + 2, 12 + (3 + i), 12 + 2] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
        />
      ))}
    </motion.svg>
  );
}

export function ArrowRightIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileHover={{ x: 2 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      aria-hidden="true"
    >
      <path d="M5 12 L19 12" />
      <path d="M13 6 L19 12 L13 18" />
    </motion.svg>
  );
}

export function CheckIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M5 12.5 L10 17.5 L19 7"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
      />
    </motion.svg>
  );
}

export function CopyIcon({ className, size }: IconProps) {
  return (
    <motion.svg
      {...baseProps}
      {...sizeProps(size)}
      className={className}
      whileTap={{ scale: 0.92 }}
      aria-hidden="true"
    >
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8 V6 a2 2 0 0 0 -2 -2 H6 a2 2 0 0 0 -2 2 v8 a2 2 0 0 0 2 2 h2" />
    </motion.svg>
  );
}

export function GlobeIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12 H21" />
      <path d="M12 3 C 8 7, 8 17, 12 21 C 16 17, 16 7, 12 3" />
    </motion.svg>
  );
}

export function ChevronDownIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <path d="M6 9 L12 15 L18 9" />
    </motion.svg>
  );
}

export function MenuIcon({ className, size, open }: IconProps & { open?: boolean }) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <motion.path
        d="M4 6 L20 6"
        animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
        style={{ originX: "12px", originY: "6px" }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      />
      <motion.path
        d="M4 12 L20 12"
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.path
        d="M4 18 L20 18"
        animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
        style={{ originX: "12px", originY: "18px" }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      />
    </motion.svg>
  );
}

export function ShieldIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <path d="M12 3 L4 6 V12 C 4 17, 8 20, 12 21 C 16 20, 20 17, 20 12 V6 Z" />
      <path d="M9 12 L11 14 L15 10" />
    </motion.svg>
  );
}

export function BoltIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" fill="currentColor" stroke="none" />
    </motion.svg>
  );
}

export function CloseIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} whileTap={{ scale: 0.85 }} aria-hidden="true">
      <path d="M6 6 L18 18" />
      <path d="M18 6 L6 18" />
    </motion.svg>
  );
}

export function HistoryIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <path d="M3 12 a9 9 0 1 0 3 -6.7" />
      <path d="M3 4 V8 H7" />
      <path d="M12 7 V12 L15 14" />
    </motion.svg>
  );
}

export function LayersIcon({ className, size }: IconProps) {
  return (
    <motion.svg {...baseProps} {...sizeProps(size)} className={className} aria-hidden="true">
      <path d="M12 3 L21 8 L12 13 L3 8 Z" />
      <path d="M3 12 L12 17 L21 12" />
      <path d="M3 16 L12 21 L21 16" />
    </motion.svg>
  );
}
