"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TextCanvas } from "@/components/studio/TextCanvas";
import { VoicePicker } from "@/components/studio/VoicePicker";
import { WaveformVisualizer } from "@/components/studio/WaveformVisualizer";
import { AudioCore } from "@/components/studio/AudioCore";
import { PlayerControls } from "@/components/studio/PlayerControls";
import { HistoryPanel } from "@/components/studio/HistoryPanel";
import { Slider } from "@/components/ui/Slider";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BottomSheet } from "@/components/ui/BottomSheet";
import {
  ChevronDownIcon,
  HistoryIcon,
  SettingsIcon,
  WaveformIcon,
} from "@/components/icons";
import { VOICE_BY_ID, EMOTIONS, FORMALITY, type Emotion, type Formality, VOICES } from "@/lib/voices";
import { streamSynthesis } from "@/lib/tts/client";
import { audioBufferToWav, getAudioContext, type SynthResult } from "@/lib/tts/synth";
import type { ProviderId } from "@/lib/tts/types";
import { useStudio } from "@/store/studio";
import { cn, formatDuration } from "@/lib/utils";

type Sheet = null | "voices" | "tuning" | "history";

export function StudioWorkspace() {
  const {
    text,
    voiceId,
    speed,
    pitch,
    emotion,
    formality,
    provider,
    status,
    progress,
    error,
    setText,
    setVoice,
    setSpeed,
    setPitch,
    setEmotion,
    setFormality,
    setProvider,
    setStatus,
    setError,
    pushHistory,
  } = useStudio();

  const voice = VOICE_BY_ID[voiceId] ?? VOICES[0]!;

  const [result, setResult] = useState<SynthResult | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [sheet, setSheet] = useState<Sheet>(null);

  // Lazy refs for playback nodes
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const startedAtRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Track tab visibility to pause animations off-screen
  // (no-op for now; placeholder for performance hook)

  const stopPlayback = useCallback(() => {
    if (sourceRef.current) {
      try {
        sourceRef.current.stop();
      } catch {
        /* already stopped */
      }
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setPlaying(false);
  }, []);

  const startPlayback = useCallback(
    (offset = 0) => {
      if (!result) return;
      const ctx = getAudioContext();
      if (ctx.state === "suspended") void ctx.resume();

      stopPlayback();

      const src = ctx.createBufferSource();
      src.buffer = result.buffer;
      const gain = gainRef.current ?? ctx.createGain();
      gain.gain.value = volume;
      gain.connect(ctx.destination);
      src.connect(gain);
      gainRef.current = gain;

      src.onended = () => {
        if (offsetRef.current >= (result?.duration ?? 0) - 0.05) {
          setCurrentTime(result?.duration ?? 0);
        }
        setPlaying(false);
      };

      src.start(0, offset);
      sourceRef.current = src;
      startedAtRef.current = ctx.currentTime - offset;
      offsetRef.current = offset;
      setPlaying(true);

      const tick = () => {
        const ct = Math.min(result.duration, ctx.currentTime - startedAtRef.current);
        offsetRef.current = ct;
        setCurrentTime(ct);
        if (ct < result.duration && sourceRef.current) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [result, stopPlayback, volume],
  );

  const onPlayPause = () => {
    if (!result) return;
    if (playing) {
      stopPlayback();
    } else {
      const at = currentTime >= result.duration - 0.05 ? 0 : currentTime;
      startPlayback(at);
    }
  };

  const onScrub = (t: number) => {
    if (!result) return;
    setCurrentTime(t);
    offsetRef.current = t;
    if (playing) startPlayback(t);
  };

  const onVolume = (v: number) => {
    setVolume(v);
    if (gainRef.current) gainRef.current.gain.value = v;
  };

  const onDownload = () => {
    if (!result) return;
    const blob = audioBufferToWav(result.buffer);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sarika-${voice.romanized.toLowerCase()}-${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const onSynthesize = useCallback(async () => {
    if (!text.trim()) return;
    stopPlayback();
    setCurrentTime(0);
    setResult(null);

    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    setStatus("queued", 0);

    try {
      for await (const ev of streamSynthesis({
        voice,
        text,
        speed,
        pitch,
        emotion,
        formality,
        provider,
        signal: ac.signal,
      })) {
        if (ev.type === "queued") setStatus("queued", 0);
        if (ev.type === "analysing") setStatus("analysing", ev.progress * 0.3);
        if (ev.type === "compiling") setStatus("compiling", 0.3 + ev.progress * 0.4);
        if (ev.type === "rendering") setStatus("rendering", 0.7 + ev.progress * 0.3);
        if (ev.type === "done") {
          setResult(ev.result);
          setStatus("ready", 1);
          pushHistory({
            id: crypto.randomUUID(),
            voiceId,
            text,
            createdAt: Date.now(),
            duration: ev.result.duration,
            speed,
            pitch,
            emotion,
            formality,
          });
          // Auto-play
          requestAnimationFrame(() => startPlayback(0));
        }
        if (ev.type === "error") {
          setError(ev.error);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg !== "Aborted") setError(msg);
    }
  }, [text, voice, voiceId, speed, pitch, emotion, formality, provider, setStatus, setError, pushHistory, startPlayback, stopPlayback]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      stopPlayback();
    };
  }, [stopPlayback]);

  // Keyboard shortcut: Ctrl/Cmd + Enter
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void onSynthesize();
      }
      if (e.code === "Space" && (e.target as HTMLElement)?.tagName !== "TEXTAREA") {
        e.preventDefault();
        onPlayPause();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, playing, currentTime]);

  const statusLabel = useMemo(() => {
    if (error) return `× ${error}`;
    switch (status) {
      case "idle":
        return result ? `Ready · ${formatDuration(result.duration)} render` : "Awaiting input";
      case "queued":
        return "Queued — preparing pipeline";
      case "analysing":
        return "Analysing phonetics…";
      case "compiling":
        return "Compiling formants & prosody…";
      case "rendering":
        return "Rendering audio buffer…";
      case "ready":
        return `Render complete · ${result ? formatDuration(result.duration) : ""}`;
      case "error":
        return "Error";
    }
  }, [status, error, result]);

  const loading = ["queued", "analysing", "compiling", "rendering"].includes(status);

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[40rem] bg-radial-spotlight opacity-60" />
        <div className="absolute inset-0 grid-overlay opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-32 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="chip">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-400/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span>Studio · Online</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-50 sm:text-3xl">
              <span className="text-gradient">Compose</span> in your voice.
            </h1>
            <p className="mt-1 max-w-xl text-sm text-ink-300">
              Type, tune, and synthesise. Every render happens entirely in your browser — nothing
              ever leaves the device.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSheet("voices")}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-ink-200 lg:hidden"
              aria-label="Open voices"
            >
              <WaveformIcon size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSheet("tuning")}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-ink-200 lg:hidden"
              aria-label="Open tuning"
            >
              <SettingsIcon size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSheet("history")}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-ink-200 lg:hidden"
              aria-label="Open history"
            >
              <HistoryIcon size={18} />
            </button>
          </div>
        </header>

        {/* Workspace grid */}
        <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)_18rem]">
          {/* LEFT: Voice picker (desktop only) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 grid gap-4">
              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-ink-50">Voices</h3>
                  <span className="text-[10px] uppercase tracking-wider text-ink-400">{VOICES.length}</span>
                </div>
                <VoicePicker selectedId={voiceId} onSelect={(v) => setVoice(v.id)} />
              </Card>
            </div>
          </aside>

          {/* CENTER: Text canvas + player */}
          <section className="grid gap-6">
            <TextCanvas
              value={text}
              onChange={setText}
              speed={speed}
              voiceName={voice.romanized}
            />

            <Card variant="strong" className="relative overflow-hidden">
              {/* Compiling overlay aura */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl"
                    style={{
                      background: `radial-gradient(60% 60% at 50% 50%, ${voice.hue}33 0%, transparent 70%)`,
                    }}
                  />
                )}
              </AnimatePresence>

              <div className="relative grid items-center gap-5 sm:grid-cols-[auto_1fr]">
                <AudioCore active={loading} hue={voice.hue} />
                <div className="min-w-0">
                  <WaveformVisualizer
                    peaks={result?.peaks ?? null}
                    progress={result ? currentTime / result.duration : 0}
                    active={playing || loading}
                    hue={voice.hue}
                  />
                </div>
              </div>

              <div className="relative mt-5">
                <PlayerControls
                  playing={playing}
                  loading={loading}
                  hasAudio={!!result}
                  currentTime={currentTime}
                  duration={result?.duration ?? 0}
                  volume={volume}
                  status={statusLabel}
                  onPlayPause={onPlayPause}
                  onScrub={onScrub}
                  onVolume={onVolume}
                  onDownload={onDownload}
                  onSynthesize={onSynthesize}
                  hue={voice.hue}
                />

                {/* Progress sliver while compiling */}
                <AnimatePresence>
                  {loading && (
                    <motion.div
                      key="progress"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.04]"
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-royal-500 via-sky-500 to-accent-300"
                        style={{ width: `${progress * 100}%` }}
                        transition={{ ease: "linear", duration: 0.1 }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>

            <TuningPanel
              provider={provider}
              onProvider={setProvider}
              speed={speed}
              pitch={pitch}
              emotion={emotion}
              formality={formality}
              onSpeed={setSpeed}
              onPitch={setPitch}
              onEmotion={setEmotion}
              onFormality={setFormality}
              className="lg:block"
              compactBreakpoint
            />
          </section>

          {/* RIGHT: History */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 grid gap-4">
              <Card className="h-[36rem]">
                <HistoryPanel />
              </Card>
              <SamplePhrases onPick={setText} />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile bottom action bar */}
      <MobileActionBar onSheet={setSheet} hue={voice.hue} loading={loading} />

      {/* Bottom sheets */}
      <BottomSheet
        open={sheet === "voices"}
        onClose={() => setSheet(null)}
        title="Voices"
        description="Pick a voice profile."
      >
        <VoicePicker
          selectedId={voiceId}
          onSelect={(v) => {
            setVoice(v.id);
            setSheet(null);
          }}
        />
      </BottomSheet>

      <BottomSheet
        open={sheet === "tuning"}
        onClose={() => setSheet(null)}
        title="Tuning"
        description="Adjust speed, pitch, emotion, and formality."
      >
        <TuningPanel
          provider={provider}
          onProvider={setProvider}
          speed={speed}
          pitch={pitch}
          emotion={emotion}
          formality={formality}
          onSpeed={setSpeed}
          onPitch={setPitch}
          onEmotion={setEmotion}
          onFormality={setFormality}
        />
      </BottomSheet>

      <BottomSheet
        open={sheet === "history"}
        onClose={() => setSheet(null)}
        title="Recent renders"
      >
        <HistoryPanel />
      </BottomSheet>
    </div>
  );
}

/* ----------------------------- TuningPanel ----------------------------- */

function TuningPanel({
  speed,
  pitch,
  emotion,
  formality,
  provider,
  onSpeed,
  onPitch,
  onEmotion,
  onFormality,
  onProvider,
  className,
  compactBreakpoint,
}: {
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
  provider: ProviderId;
  onSpeed: (v: number) => void;
  onPitch: (v: number) => void;
  onEmotion: (e: Emotion) => void;
  onFormality: (f: Formality) => void;
  onProvider: (p: ProviderId) => void;
  className?: string;
  compactBreakpoint?: boolean;
}) {
  return (
    <Card className={cn("grid gap-5", className)}>
      <div className="flex items-center gap-2">
        <SettingsIcon size={16} className="text-ink-300" />
        <h3 className="font-display text-sm font-semibold text-ink-50">Tuning</h3>
      </div>

      <div className={cn("grid gap-5", compactBreakpoint && "sm:grid-cols-2")}>
        <Slider
          label="Speed"
          value={speed}
          min={0.5}
          max={1.8}
          step={0.01}
          format={(v) => `${v.toFixed(2)}×`}
          marks={[0.5, 1, 1.5]}
          onChange={onSpeed}
        />
        <Slider
          label="Pitch"
          value={pitch}
          min={-6}
          max={6}
          step={0.1}
          format={(v) => `${v > 0 ? "+" : ""}${v.toFixed(1)} st`}
          marks={[-6, 0, 6]}
          onChange={onPitch}
        />
      </div>

      <div>
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-300">Emotion</div>
        <SegmentedControl
          value={emotion}
          onChange={onEmotion}
          options={EMOTIONS.map((e) => ({ value: e.id, label: e.label, hint: e.description }))}
        />
      </div>

      <div>
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-300">Formality</div>
        <SegmentedControl
          value={formality}
          onChange={onFormality}
          options={FORMALITY.map((f) => ({ value: f.id, label: f.label }))}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-ink-300">
          <span>Engine</span>
          <span className="normal-case text-ink-400">{provider === "azure" ? "Azure Neural" : "In-browser mock"}</span>
        </div>
        <SegmentedControl
          value={provider}
          onChange={onProvider}
          options={[
            { value: "mock", label: "Mock", hint: "Local Web Audio formant synth — zero network, deterministic." },
            { value: "azure", label: "Azure", hint: "Calls /api/v1/tts with Azure km-KH neural voices." },
          ]}
        />
      </div>
    </Card>
  );
}

/* ----------------------------- SamplePhrases ----------------------------- */

const SAMPLES: { label: string; labelKm: string; text: string }[] = [
  {
    label: "Evening news",
    labelKm: "ព័ត៌មានយប់",
    text: "សួស្ដី សូមស្វាគមន៍មកកាន់ព័ត៌មានយប់នេះ។ Tonight, we look at the week ahead in Phnom Penh.",
  },
  {
    label: "Product launch",
    labelKm: "ដាក់ផលិតផល",
    text: "Welcome to the future of Khmer voice. Sarika TTS brings newsroom-grade audio to every device.",
  },
  {
    label: "Bedtime story",
    labelKm: "រឿងនិទាន",
    text: "Once upon a time, beneath the silver moon, a small child listened to the river sing — ស្ងាត់ៗ ហើយទន់ភ្លន់។",
  },
];

function SamplePhrases({ onPick }: { onPick: (text: string) => void }) {
  return (
    <Card>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold text-ink-50">Try a sample</h3>
        <ChevronDownIcon className="text-ink-400" size={16} />
      </div>
      <div className="grid gap-2">
        {SAMPLES.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onPick(s.text)}
            className="group rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 text-left transition-colors hover:border-white/[0.12] hover:bg-white/[0.05]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-100">{s.label}</span>
              <span className="font-khmer text-xs text-ink-400 group-hover:text-ink-200">{s.labelKm}</span>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

/* ----------------------------- Mobile bar ----------------------------- */

function MobileActionBar({
  onSheet,
  hue,
  loading,
}: {
  onSheet: (s: Sheet) => void;
  hue: string;
  loading: boolean;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="pointer-events-auto mx-3 mb-3 rounded-2xl border border-white/[0.06] bg-ink-900/85 backdrop-blur-xl shadow-soft">
        <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
          <button
            type="button"
            onClick={() => onSheet("voices")}
            className="flex h-14 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-ink-200"
          >
            <WaveformIcon size={18} />
            Voices
          </button>
          <button
            type="button"
            onClick={() => onSheet("tuning")}
            className="flex h-14 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-ink-200"
          >
            <span className="relative">
              <SettingsIcon size={18} />
              {loading && (
                <motion.span
                  className="absolute -right-1 -top-1 h-2 w-2 rounded-full"
                  style={{ background: hue }}
                  animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
            </span>
            Tune
          </button>
          <button
            type="button"
            onClick={() => onSheet("history")}
            className="flex h-14 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-ink-200"
          >
            <HistoryIcon size={18} />
            History
          </button>
        </div>
      </div>
    </div>
  );
}

// Avoid unused import warnings — Button is exported via PlayerControls.
void Button;
