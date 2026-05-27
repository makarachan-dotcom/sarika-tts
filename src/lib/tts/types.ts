import type { Emotion, Formality, VoiceProfile } from "@/lib/voices";

export type ProviderId = "mock" | "azure";

export type StreamProgress =
  | { type: "queued" }
  | { type: "analysing"; progress: number }
  | { type: "compiling"; progress: number }
  | { type: "rendering"; progress: number }
  | { type: "done"; result: SynthResult }
  | { type: "error"; error: string };

export type SynthResult = {
  sampleRate: number;
  duration: number;
  buffer: AudioBuffer;
  peaks: Float32Array;
};

export type StreamRequest = {
  voice: VoiceProfile;
  text: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
  provider?: ProviderId;
  signal?: AbortSignal;
};

export const TARGET_SR = 44100;
