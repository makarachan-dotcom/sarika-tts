"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRightIcon, BoltIcon, SparkleIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { HeroAudioRing } from "@/components/marketing/HeroAudioRing";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Aurora backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-radial-spotlight opacity-90" />
        <motion.div
          className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "conic-gradient(from 220deg at 50% 50%, #3a68ff, #22c5f7, #1d2e82, #3a68ff)",
            y,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 80, ease: "linear", repeat: Infinity }}
        />
        <div className="absolute inset-0 grid-overlay opacity-60" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid max-w-7xl gap-16 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-32 lg:pt-32"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="chip"
          >
            <SparkleIcon size={12} className="text-accent-300" />
            Khmer-first · newsroom-grade
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 0.05 }}
            className="mt-5 font-display text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="text-gradient">A voice for</span>
            <br />
            <span className="text-gradient-brand">every word in Khmer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 0.15 }}
            className="mt-5 max-w-xl text-balance text-base text-ink-200 sm:text-lg"
          >
            A premium text-to-speech studio engineered for Khmer phonetics — crystal-clear
            broadcast voices, expressive emotion control, and instant streaming. Designed for
            newsrooms, schools, and storytellers.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 0.22 }}
            className="mt-3 max-w-xl font-khmer text-base text-ink-300"
          >
            ប្រព័ន្ធបំលែងអក្សរទៅជាសំឡេងខ្មែរដែលច្បាស់លាស់ មានសំនៀងធម្មជាតិ និងស្ដង់ដារផ្សាយព័ត៌មាន។
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/studio">
              <Button variant="primary" size="lg" rightIcon={<ArrowRightIcon />}>
                Open the studio
              </Button>
            </Link>
            <Link href="/voices">
              <Button variant="outline" size="lg" leftIcon={<BoltIcon className="text-accent-300" />}>
                Browse voices
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-10 flex items-center gap-6 text-[11px] uppercase tracking-wider text-ink-400"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.06]">44.1</span>
              kHz fidelity
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.06]">~0</span>
              latency stream
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.06]">6+</span>
              voice profiles
            </div>
          </motion.div>
        </div>

        <div className="relative h-[26rem] sm:h-[32rem]">
          <HeroAudioRing />
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  );
}
