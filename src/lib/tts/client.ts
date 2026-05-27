/**
 * Streaming TTS client.
 *
 * Internally uses the local mock synth (see `synth.ts`), but exposes the same
 * shape you'd want against a real provider: an async iterator that yields
 * progress events and finally a `SynthResult`. To swap in a real backend,
 * replace the body of `streamSynthesis()` with a fetch + ReadableStream and
 * decode chunks with `decodeAudioData`.
 */

import type { Emotion, Formality, VoiceProfile } from "@/lib/voices";
import { synthesize, type SynthResult } from "@/lib/tts/synth";

export type StreamProgress =
  | { type: "queued" }
  | { type: "analysing"; progress: number }
  | { type: "compiling"; progress: number }
  | { type: "rendering"; progress: number }
  | { type: "done"; result: SynthResult }
  | { type: "error"; error: string };

export type StreamRequest = {
  voice: VoiceProfile;
  text: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
  signal?: AbortSignal;
};

/** Simulated streaming so the UI behaves identically to a real API. */
export async function* streamSynthesis(req: StreamRequest): AsyncGenerator<StreamProgress, void, void> {
  const { signal } = req;
  const wait = (ms: number) =>
    new Promise<void>((resolve, reject) => {
      const t = setTimeout(resolve, ms);
      signal?.addEventListener("abort", () => {
        clearTimeout(t);
        reject(new DOMException("Aborted", "AbortError"));
      });
    });

  try {
    yield { type: "queued" };
    await wait(140);

    for (let p = 0; p <= 1; p += 0.25) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      yield { type: "analysing", progress: p };
      await wait(80);
    }

    for (let p = 0; p <= 1; p += 0.2) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      yield { type: "compiling", progress: p };
      await wait(60);
    }

    yield { type: "rendering", progress: 0.05 };
    const result = await synthesize({
      voice: req.voice,
      text: req.text,
      speed: req.speed,
      pitch: req.pitch,
      emotion: req.emotion,
      formality: req.formality,
    });
    yield { type: "rendering", progress: 1 };
    await wait(60);
    yield { type: "done", result };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    yield { type: "error", error: message };
  }
}
