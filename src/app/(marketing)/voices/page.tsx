import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { VOICES } from "@/lib/voices";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, WaveformIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Voices",
  description: "Browse Sarika's Khmer-tuned voice profiles — broadcast, narrative, studio, expressive.",
};

const TIER_DESC: Record<string, string> = {
  studio: "Versatile, dependable. The everyday choice.",
  broadcast: "Engineered for newsroom clarity and authority.",
  narrative: "Long-form storytelling and documentary work.",
  expressive: "Soft, emotional, intimate delivery.",
};

export default function VoicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">Voice library</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="text-gradient">Voices</span>, tuned for Khmer.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-300">
          Six hand-engineered profiles covering newsroom delivery, long-form narration, friendly
          daytime hosting, and intimate storytelling. Every profile carries its own pitch curve,
          formant character, and articulation timing.
        </p>
        <p className="mt-1 max-w-2xl font-khmer text-base text-ink-400">
          សំឡេង ៦ ដែលរៀបចំសម្រាប់ភាសាខ្មែរ — ផ្សាយព័ត៌មាន ការនិទាន ការសម្ភាសន៍ និងរឿងស្និទ្ធស្នាល។
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {VOICES.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.06} y={28}>
            <article className="surface-strong relative h-full overflow-hidden p-8">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
                style={{ background: v.hue }}
              />
              <header className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-2xl text-white"
                    style={{
                      background: `linear-gradient(135deg, ${v.hue}, #1d2e82)`,
                      boxShadow: `0 12px 32px -10px ${v.hue}99`,
                    }}
                  >
                    <span className="font-display text-xl font-semibold">{v.romanized[0]}</span>
                  </span>
                  <div>
                    <h2 className="font-khmer text-2xl font-semibold text-ink-50">{v.name}</h2>
                    <p className="text-sm text-ink-300">{v.romanized} · {v.accent}</p>
                  </div>
                </div>
                <span className="chip border-white/[0.06] bg-white/[0.04] text-[10px] font-medium uppercase tracking-wider text-ink-200">
                  {v.tier}
                </span>
              </header>

              <p className="relative mt-5 text-sm text-ink-200">{v.tagline}</p>
              <p className="relative mt-1 font-khmer text-sm text-ink-400">{v.taglineKm}</p>
              <p className="relative mt-3 text-xs italic text-ink-400">{TIER_DESC[v.tier]}</p>

              <div className="relative mt-6 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
                <Param label="f₀" value={`${v.baseFreq} Hz`} />
                <Param label="Pace" value={`${v.pace.toFixed(2)}×`} />
                <Param label="Breath" value={`${Math.round(v.breath * 100)}%`} />
                <Param label="Warmth" value={`${Math.round(v.warmth * 100)}%`} />
              </div>

              <blockquote className="relative mt-6 rounded-xl border border-white/[0.05] bg-white/[0.02] p-4">
                <p className="font-khmer text-base text-ink-100">"{v.sampleKm}"</p>
                <p className="mt-1 text-sm text-ink-300">"{v.sample}"</p>
              </blockquote>

              <div className="relative mt-6">
                <Link href="/studio">
                  <Button variant="secondary" size="md" rightIcon={<ArrowRightIcon />} leftIcon={<WaveformIcon size={16} />}>
                    Open in studio
                  </Button>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Param({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2">
      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-400">{label}</div>
      <div className="mt-0.5 text-sm text-ink-100">{value}</div>
    </div>
  );
}
