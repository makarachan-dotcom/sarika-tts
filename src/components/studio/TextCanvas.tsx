"use client";

import { useEffect, useRef } from "react";
import { cn, countCharacters, countWords, estimateDuration, formatDuration } from "@/lib/utils";

export type TextCanvasProps = {
  value: string;
  onChange: (value: string) => void;
  speed: number;
  voiceName: string;
  className?: string;
  placeholder?: string;
  maxChars?: number;
};

export function TextCanvas({
  value,
  onChange,
  speed,
  voiceName,
  className,
  placeholder = "Paste your script here — Khmer, English, or both.",
  maxChars = 4000,
}: TextCanvasProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Auto-grow textarea
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.max(220, el.scrollHeight)}px`;
  }, [value]);

  const chars = countCharacters(value);
  const words = countWords(value);
  const seconds = estimateDuration(value, speed);
  const isKhmer = /[\u1780-\u17FF]/.test(value);

  return (
    <div
      className={cn(
        "group relative flex flex-col surface-strong overflow-hidden",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.05] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-ink-400">
            script · {voiceName}
          </span>
        </div>
        <div className="hidden items-center gap-3 text-[11px] text-ink-400 sm:flex">
          <span>~{formatDuration(seconds)} · {speed.toFixed(2)}x</span>
          <span className="font-mono">
            {chars}/{maxChars}
          </span>
        </div>
      </div>

      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxChars))}
        placeholder={placeholder}
        spellCheck={false}
        className={cn(
          "min-h-[260px] flex-1 resize-none bg-transparent px-5 py-5 text-[15px] leading-7 text-ink-50 outline-none placeholder:text-ink-500",
          isKhmer && "font-khmer leading-8 text-[15px]",
        )}
        aria-label="Script"
      />

      <div className="flex items-center justify-between border-t border-white/[0.05] px-5 py-3 text-[11px] text-ink-400 sm:hidden">
        <span>~{formatDuration(seconds)} · {speed.toFixed(2)}x</span>
        <span className="font-mono">
          {chars}/{maxChars}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.05] px-5 py-3">
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider text-ink-400">
          <span>{words} words</span>
          <span>{chars} chars</span>
          <span>~{formatDuration(seconds)}</span>
          {isKhmer && (
            <span className="rounded-full border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink-200">
              KM detected
            </span>
          )}
        </div>
        <div className="hidden items-center gap-2 text-[11px] text-ink-500 sm:flex">
          <kbd className="rounded-md border border-white/[0.06] bg-white/[0.04] px-1.5 py-0.5 font-mono">Ctrl</kbd>
          <span>+</span>
          <kbd className="rounded-md border border-white/[0.06] bg-white/[0.04] px-1.5 py-0.5 font-mono">Enter</kbd>
          <span>to synthesise</span>
        </div>
      </div>
    </div>
  );
}
