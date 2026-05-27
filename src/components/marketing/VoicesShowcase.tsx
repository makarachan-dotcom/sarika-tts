"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { VOICES } from "@/lib/voices";
import { WaveformIcon } from "@/components/icons";
import Link from "next/link";

export function VoicesShowcase() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">Voices</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Six profiles, each tuned by hand.
            </h2>
            <p className="mt-2 font-khmer text-base text-ink-300">សំឡេងប្រាំមួយ ដែលរៀបចំដោយដៃ។</p>
          </div>
          <Link
            href="/voices"
            className="text-sm font-medium text-accent-300 transition-colors hover:text-white"
          >
            View all →
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {VOICES.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.05} y={24}>
            <Link
              href="/studio"
              className="surface group relative block h-full overflow-hidden p-6 transition-transform duration-300 ease-organic hover:-translate-y-1"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-50"
                style={{ background: v.hue }}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className="grid h-12 w-12 place-items-center rounded-2xl text-white"
                  style={{
                    background: `linear-gradient(135deg, ${v.hue}, #1d2e82)`,
                    boxShadow: `0 12px 32px -10px ${v.hue}99`,
                  }}
                >
                  <span className="font-display text-lg font-semibold">{v.romanized[0]}</span>
                </span>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-khmer text-lg font-semibold text-ink-50">{v.name}</h3>
                    <span className="text-xs text-ink-400">{v.romanized}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-ink-400">
                    {v.tier} · {v.accent}
                  </p>
                </div>
              </div>
              <p className="relative mt-4 text-sm text-ink-200">{v.tagline}</p>
              <p className="relative mt-1 font-khmer text-xs text-ink-400">{v.taglineKm}</p>

              <div className="relative mt-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-400">
                  f₀ {v.baseFreq} Hz
                </span>
                <motion.span
                  className="inline-flex items-center gap-1.5 text-xs text-accent-300 opacity-0 group-hover:opacity-100"
                  initial={{ x: -6 }}
                  whileHover={{ x: 0 }}
                  animate={{ x: 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                >
                  <WaveformIcon size={14} />
                  Try in studio
                </motion.span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
