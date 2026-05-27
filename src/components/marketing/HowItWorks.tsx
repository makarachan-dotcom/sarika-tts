"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Write or paste",
    titleKm: "សរសេរ ឬបិទភ្ជាប់",
    body: "Drop a script in Khmer, English, or both. Live word/character counts and an estimated duration help you plan tightly.",
  },
  {
    n: "02",
    title: "Pick a voice",
    titleKm: "ជ្រើសរើសសំឡេង",
    body: "Six hand-tuned profiles spanning broadcast, narrative, studio, and expressive tiers. Switch instantly, A/B in seconds.",
  },
  {
    n: "03",
    title: "Tune the delivery",
    titleKm: "កែសម្រួលការបញ្ចេញ",
    body: "Drag speed, pitch, emotion, and formality. Every parameter is reflected in the waveform in real time.",
  },
  {
    n: "04",
    title: "Synthesise & ship",
    titleKm: "បង្កើត និងផ្សាយ",
    body: "Streaming render compiles in well under a second. Play, scrub, and download 44.1 kHz WAV — or pipe it through your API.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">How it works</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          From script to broadcast in four steps.
        </h2>
        <p className="mt-2 font-khmer text-base text-ink-300">ពីអក្សរ ទៅជាការផ្សាយ ក្នុង ៤ ជំហាន។</p>
      </Reveal>

      <div ref={ref} className="relative mt-14 grid gap-10 lg:grid-cols-[1fr_3fr]">
        {/* Scroll-progress rail (desktop) */}
        <div className="relative hidden lg:block">
          <div className="sticky top-32">
            <div className="relative h-72 w-px bg-white/[0.06]">
              <motion.div
                className="absolute left-0 top-0 w-px bg-gradient-to-b from-accent-300 via-royal-400 to-royal-700"
                style={{ height: progress }}
              />
            </div>
            <p className="mt-5 max-w-[12rem] text-xs text-ink-400">
              Scroll to follow the pipeline. Each phase reflects an animation in the studio.
            </p>
          </div>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06} y={28}>
              <li className="surface relative h-full overflow-hidden p-6">
                <span className="font-display text-5xl font-bold text-white/5">{s.n}</span>
                <h3 className="-mt-7 font-display text-lg font-semibold text-ink-50">{s.title}</h3>
                <p className="mt-1 font-khmer text-xs text-ink-400">{s.titleKm}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
