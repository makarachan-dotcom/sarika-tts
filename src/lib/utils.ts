import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Custom organic easings used throughout the app. */
export const ease = {
  organic: [0.22, 0.61, 0.36, 1] as const,
  glide: [0.16, 0.84, 0.36, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  power: [0.65, 0, 0.35, 1] as const,
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatDuration(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Simple deterministic string hash → unsigned 32-bit int. */
export function hash32(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

/** Seeded pseudo-random number generator (mulberry32). */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Count graphemes-ish for Khmer (which has lots of combining marks). */
export function countCharacters(text: string): number {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    try {
      const seg = new (Intl as unknown as { Segmenter: new (l: string, o: { granularity: string }) => { segment(s: string): Iterable<unknown> } }).Segmenter("km", {
        granularity: "grapheme",
      });
      let n = 0;
      for (const _seg of seg.segment(text)) {
        void _seg;
        n++;
      }
      return n;
    } catch {
      // fall through
    }
  }
  return [...text].length;
}

export function countWords(text: string): number {
  // Khmer doesn't use spaces, so we approximate by joining runs of letters.
  const trimmed = text.trim();
  if (!trimmed) return 0;
  // Treat each cluster of 4 Khmer codepoints as ~1 word; latin words split by whitespace.
  const khmer = trimmed.match(/[\u1780-\u17FF]+/g) ?? [];
  const latin = trimmed.replace(/[\u1780-\u17FF]+/g, " ").trim();
  const latinWords = latin ? latin.split(/\s+/).length : 0;
  const khmerWords = khmer.reduce((sum, run) => sum + Math.max(1, Math.round(run.length / 4)), 0);
  return latinWords + khmerWords;
}

/** Estimated speech duration in seconds, given words and speed multiplier. */
export function estimateDuration(text: string, speed = 1, wordsPerMinute = 160): number {
  const words = countWords(text);
  return (words / Math.max(0.4, wordsPerMinute * speed)) * 60;
}
