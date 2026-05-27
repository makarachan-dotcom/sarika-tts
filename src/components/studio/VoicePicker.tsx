"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { VOICES, type VoiceProfile } from "@/lib/voices";
import { WaveformIcon } from "@/components/icons";

export type VoicePickerProps = {
  selectedId: string;
  onSelect: (voice: VoiceProfile) => void;
  layout?: "grid" | "list";
  className?: string;
};

const TIER_LABEL: Record<VoiceProfile["tier"], string> = {
  studio: "Studio",
  broadcast: "Broadcast",
  narrative: "Narrative",
  expressive: "Expressive",
};

export function VoicePicker({ selectedId, onSelect, layout = "list", className }: VoicePickerProps) {
  return (
    <div
      className={cn(
        layout === "grid"
          ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          : "grid gap-2",
        className,
      )}
    >
      {VOICES.map((v) => {
        const active = v.id === selectedId;
        return (
          <motion.button
            key={v.id}
            type="button"
            onClick={() => onSelect(v)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border p-4 text-left transition-colors",
              active
                ? "border-transparent bg-white/[0.06] shadow-glow ring-1 ring-royal-400/40"
                : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]",
            )}
            aria-pressed={active}
          >
            {/* Hue glow */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-30 blur-3xl transition-opacity",
                active ? "opacity-60" : "group-hover:opacity-50",
              )}
              style={{ background: v.hue }}
            />

            <div className="relative flex items-center gap-3">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                style={{
                  background: `linear-gradient(135deg, ${v.hue}, #1d2e82)`,
                  boxShadow: `0 8px 24px -8px ${v.hue}77`,
                }}
              >
                <span className="font-display text-base font-semibold">
                  {v.romanized[0]}
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-khmer text-base font-semibold text-ink-50">{v.name}</span>
                  <span className="text-xs text-ink-300">· {v.romanized}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-400">
                  <span className="chip border-white/[0.06] bg-white/[0.04] px-1.5 py-0 text-[10px] font-medium uppercase tracking-wider text-ink-200">
                    {TIER_LABEL[v.tier]}
                  </span>
                  <span>{v.accent}</span>
                  <span>·</span>
                  <span className="capitalize">{v.gender}</span>
                </div>
              </div>
              <span
                className={cn(
                  "shrink-0 transition-colors",
                  active ? "text-royal-300" : "text-ink-400 group-hover:text-ink-200",
                )}
              >
                <WaveformIcon size={20} />
              </span>
            </div>

            <p className="relative mt-3 text-sm text-ink-200">{v.tagline}</p>
            <p className="relative mt-1 font-khmer text-xs text-ink-400">{v.taglineKm}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
