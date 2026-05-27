"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Emotion, Formality } from "@/lib/voices";
import { VOICES } from "@/lib/voices";
import type { ProviderId } from "@/lib/tts/types";

export type StudioStatus = "idle" | "queued" | "analysing" | "compiling" | "rendering" | "ready" | "error";

export type HistoryItem = {
  id: string;
  voiceId: string;
  text: string;
  createdAt: number;
  duration: number;
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
};

type StudioState = {
  text: string;
  voiceId: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
  provider: ProviderId;
  status: StudioStatus;
  progress: number;
  error: string | null;
  duration: number;
  history: HistoryItem[];
  setText: (text: string) => void;
  setVoice: (voiceId: string) => void;
  setSpeed: (speed: number) => void;
  setPitch: (pitch: number) => void;
  setEmotion: (emotion: Emotion) => void;
  setFormality: (formality: Formality) => void;
  setProvider: (provider: ProviderId) => void;
  setStatus: (status: StudioStatus, progress?: number) => void;
  setError: (message: string | null) => void;
  pushHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
};

const DEFAULT_TEXT =
  "សូមស្វាគមន៍មកកាន់ Sarika TTS។ Type or paste any text — Khmer or English — and hear it spoken in a voice tuned for newsroom-grade clarity.";

export const useStudio = create<StudioState>()(
  persist(
    (set) => ({
      text: DEFAULT_TEXT,
      voiceId: VOICES[0]!.id,
      speed: 1.0,
      pitch: 0,
      emotion: "neutral",
      formality: "standard",
      provider: "mock",
      status: "idle",
      progress: 0,
      error: null,
      duration: 0,
      history: [],
      setText: (text) => set({ text }),
      setVoice: (voiceId) => set({ voiceId }),
      setSpeed: (speed) => set({ speed }),
      setPitch: (pitch) => set({ pitch }),
      setEmotion: (emotion) => set({ emotion }),
      setFormality: (formality) => set({ formality }),
      setProvider: (provider) => set({ provider }),
      setStatus: (status, progress) =>
        set((s) => ({ status, progress: progress ?? s.progress, error: status === "error" ? s.error : null })),
      setError: (error) => set({ error, status: error ? "error" : "idle" }),
      pushHistory: (item) =>
        set((s) => ({ history: [item, ...s.history].slice(0, 30), duration: item.duration })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: "sarika-studio",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? window.localStorage : (undefined as unknown as Storage))),
      partialize: (s) => ({
        text: s.text,
        voiceId: s.voiceId,
        speed: s.speed,
        pitch: s.pitch,
        emotion: s.emotion,
        formality: s.formality,
        provider: s.provider,
        history: s.history,
      }),
    },
  ),
);
