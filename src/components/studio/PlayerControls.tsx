"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { PlayPauseIcon, DownloadIcon, VolumeIcon, SparkleIcon } from "@/components/icons";
import { cn, formatDuration } from "@/lib/utils";

export type PlayerControlsProps = {
  playing: boolean;
  loading: boolean;
  hasAudio: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  status: string;
  onPlayPause: () => void;
  onScrub: (time: number) => void;
  onVolume: (v: number) => void;
  onDownload: () => void;
  onSynthesize: () => void;
  className?: string;
  hue?: string;
};

export function PlayerControls({
  playing,
  loading,
  hasAudio,
  currentTime,
  duration,
  volume,
  status,
  onPlayPause,
  onScrub,
  onVolume,
  onDownload,
  onSynthesize,
  className,
  hue = "#5DDDFF",
}: PlayerControlsProps) {
  const pct = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Transport */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Synthesize CTA — primary action */}
        <Button
          variant="primary"
          size="lg"
          onClick={onSynthesize}
          loading={loading}
          leftIcon={<SparkleIcon />}
          className="flex-1 sm:flex-none"
        >
          {loading ? "Compiling…" : hasAudio ? "Resynthesize" : "Synthesize"}
        </Button>

        {/* Play / Pause */}
        <motion.button
          type="button"
          onClick={onPlayPause}
          disabled={!hasAudio}
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className={cn(
            "relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition-colors",
            hasAudio
              ? "border-transparent bg-white text-ink-950 shadow-[0_12px_32px_-8px_rgba(255,255,255,.35)]"
              : "border-white/[0.06] bg-white/[0.04] text-ink-400",
          )}
          aria-label={playing ? "Pause" : "Play"}
        >
          <PlayPauseIcon playing={playing} size={20} />
          {loading && (
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-2xl border"
              style={{ borderColor: hue }}
              animate={{ scale: [1, 1.18], opacity: [0.7, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </motion.button>

        {/* Download */}
        <Button
          variant="outline"
          size="icon"
          onClick={onDownload}
          disabled={!hasAudio}
          aria-label="Download WAV"
        >
          <DownloadIcon size={18} />
        </Button>
      </div>

      {/* Progress + volume */}
      <div className="grid gap-4 sm:grid-cols-[1fr_220px] sm:items-center">
        <div className="flex items-center gap-3">
          <span className="w-10 shrink-0 font-mono text-[11px] text-ink-300 tabular-nums">
            {formatDuration(currentTime)}
          </span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-royal-500 via-sky-500 to-accent-300"
              style={{ width: `${pct}%` }}
              transition={{ ease: "linear", duration: 0.08 }}
            />
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.01}
              value={currentTime}
              onChange={(e) => onScrub(parseFloat(e.target.value))}
              disabled={!hasAudio}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0"
              aria-label="Seek"
            />
          </div>
          <span className="w-10 shrink-0 text-right font-mono text-[11px] text-ink-300 tabular-nums">
            {formatDuration(duration)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <VolumeIcon muted={volume === 0} size={18} className="text-ink-300" />
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-ink-100 to-white"
              style={{ width: `${volume * 100}%` }}
            />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => onVolume(parseFloat(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0"
              aria-label="Volume"
            />
          </div>
        </div>
      </div>

      <p className="text-[11px] uppercase tracking-wider text-ink-400" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
