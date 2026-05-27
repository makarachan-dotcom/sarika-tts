"use client";

import { Reveal } from "@/components/motion/Reveal";
import { CopyIcon } from "@/components/icons";
import { useState } from "react";
import { motion } from "framer-motion";

const SAMPLE = `import { streamSynthesis } from "@sarika/tts";

for await (const ev of streamSynthesis({
  voice: "phnom-penh-anchor",
  text: "សួស្ដី — Good evening, Phnom Penh.",
  speed: 1.02,
  pitch: 0,
  emotion: "newsroom",
})) {
  if (ev.type === "done") audio.src = ev.url;
}`;

export function CodeShowcase() {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">
            Developer experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            One client. Any backend.
          </h2>
          <p className="mt-3 text-base text-ink-300">
            The studio is just a UI over a single typed async iterator. Swap our mock engine for a
            real provider with a one-line change in <code className="font-mono text-accent-200">tts/client.ts</code>.
          </p>
          <p className="mt-2 font-khmer text-sm text-ink-400">
            អតិថិជនមួយ ដែលដាក់បានជាមួយម៉ាស៊ីនមេណាមួយ។
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-ink-200">
            <li className="flex gap-2"><span className="text-accent-300">▸</span> Async-iterator streaming — works with any transport.</li>
            <li className="flex gap-2"><span className="text-accent-300">▸</span> Typed events: <code className="font-mono text-accent-200">analysing</code>, <code className="font-mono text-accent-200">compiling</code>, <code className="font-mono text-accent-200">rendering</code>, <code className="font-mono text-accent-200">done</code>.</li>
            <li className="flex gap-2"><span className="text-accent-300">▸</span> Abortable. Cancellable. Backpressure-aware.</li>
          </ul>
        </Reveal>

        <Reveal y={32} delay={0.05}>
          <div className="relative">
            <div className="absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br from-royal-500/30 via-sky-500/20 to-transparent blur-xl" />
            <div className="surface-strong overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-ink-400">
                    tts.ts
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-1 text-[11px] text-ink-200 transition-colors hover:bg-white/[0.08]"
                >
                  <CopyIcon size={12} />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="overflow-x-auto px-5 py-5 text-[12.5px] leading-relaxed text-ink-100">
                <code className="font-mono">
                  <Code text={SAMPLE} />
                </code>
              </pre>

              {/* Output preview */}
              <div className="border-t border-white/[0.05] px-5 py-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-400">
                  → Stream
                </div>
                <div className="mt-3 grid gap-2 text-[12px]">
                  {["queued", "analysing 0.3", "compiling 0.6", "rendering 1.0", "done · 2.74s"].map(
                    (e, i) => (
                      <motion.div
                        key={e}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: i * 0.12, duration: 0.4 }}
                        className="flex items-center gap-3 font-mono text-ink-200"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-300" />
                        <span>{e}</span>
                      </motion.div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Lightweight token colouriser — keeps the snippet self-contained. */
function Code({ text }: { text: string }) {
  const tokens = text.split(/(\bimport\b|\bfor\b|\bawait\b|\bof\b|\bconst\b|\bif\b|".*?"|`.*?`|\/\/.*|[A-Za-z_]+(?=\s*\())/g);
  return (
    <>
      {tokens.map((t, i) => {
        if (!t) return null;
        if (/^(import|for|await|of|const|if)$/.test(t)) {
          return <span key={i} className="text-royal-300">{t}</span>;
        }
        if (/^".*"$|^`.*`$/.test(t)) {
          return <span key={i} className="text-accent-300">{t}</span>;
        }
        if (/^\/\//.test(t)) {
          return <span key={i} className="text-ink-400">{t}</span>;
        }
        if (/^[A-Za-z_]+$/.test(t)) {
          return <span key={i} className="text-amber-200">{t}</span>;
        }
        return <span key={i}>{t}</span>;
      })}
    </>
  );
}
