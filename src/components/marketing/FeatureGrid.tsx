"use client";

import { Reveal } from "@/components/motion/Reveal";
import { BoltIcon, GlobeIcon, LayersIcon, ShieldIcon, SparkleIcon, WaveformIcon } from "@/components/icons";

const FEATURES = [
  {
    icon: <WaveformIcon size={20} />,
    title: "Newsroom-grade voices",
    titleKm: "សំឡេងស្ដង់ដារផ្សាយព័ត៌មាន",
    body: "Six profiles tuned for Khmer phonetics — anchors, narrators, hosts. Crystal-clear at 44.1 kHz.",
  },
  {
    icon: <BoltIcon size={18} />,
    title: "Near-zero latency",
    titleKm: "ស្ទើរតែគ្មានពេលរង់ចាំ",
    body: "Streaming-ready architecture. First audio frame in well under a second, no matter the length.",
  },
  {
    icon: <GlobeIcon size={20} />,
    title: "Khmer-first, bilingual",
    titleKm: "ខ្មែរជាមូលដ្ឋាន ប៊ីលីង្គ័ល",
    body: "First-class Khmer typography and phonetics, with seamless code-switching into English.",
  },
  {
    icon: <SparkleIcon size={20} />,
    title: "Expressive control",
    titleKm: "ការគ្រប់គ្រងអារម្មណ៍",
    body: "Tune speed, pitch, emotion, and formality. Slide from newsroom crispness to intimate warmth.",
  },
  {
    icon: <ShieldIcon size={20} />,
    title: "Runs locally",
    titleKm: "ដំណើរការក្នុងឧបករណ៍",
    body: "This demo synthesises every sample entirely in your browser. Your script never leaves the tab.",
  },
  {
    icon: <LayersIcon size={20} />,
    title: "Built for products",
    titleKm: "បង្កើតសម្រាប់ផលិតផល",
    body: "Drop-in client. Swap our mock engine for ElevenLabs, Google, Azure, or your own model.",
  },
];

export function FeatureGrid() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">
          What's inside
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          A studio that respects the language — and the listener.
        </h2>
        <p className="mt-2 max-w-2xl font-khmer text-base text-ink-300">
          ស្ទូឌីយោដែលគោរពភាសា និងគោរពអ្នកស្ដាប់។
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05} y={20}>
            <div className="surface group h-full p-6 transition-transform duration-300 ease-organic hover:-translate-y-1">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04] text-accent-300 transition-colors group-hover:bg-white/[0.08]">
                {f.icon}
              </div>
              <h3 className="mt-5 font-display text-base font-semibold text-ink-50">{f.title}</h3>
              <p className="mt-1 font-khmer text-xs text-ink-400">{f.titleKm}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
