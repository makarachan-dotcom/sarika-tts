"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, SparkleIcon } from "@/components/icons";

export function CtaBand() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-royal-700 via-royal-800 to-ink-950 p-10 sm:p-14">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "conic-gradient(from 200deg at 70% 30%, #5DDDFF, #3A68FF, #1d2e82, #5DDDFF)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-ink-950/40 backdrop-blur-2xl"
          />
          <div className="relative grid gap-6 sm:grid-cols-[1.4fr_1fr] sm:items-center">
            <div>
              <span className="chip">
                <SparkleIcon size={12} className="text-accent-300" />
                Ready when you are
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                Hear your script in a voice tuned for Khmer. Then build with the same client.
              </h2>
              <p className="mt-3 font-khmer text-base text-ink-200">
                សូមស្ដាប់អក្សររបស់អ្នកដោយសំឡេងដែលរៀបចំសម្រាប់ភាសាខ្មែរ។
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <Link href="/studio">
                <Button variant="primary" size="lg" rightIcon={<ArrowRightIcon />}>
                  Launch studio
                </Button>
              </Link>
              <Link href="/docs">
                <Button variant="outline" size="lg">
                  Read the docs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
