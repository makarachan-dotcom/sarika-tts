import { synthesize } from "@/lib/tts/synth";
import { getAudioContext } from "@/lib/tts/synth";
import type { ProviderId, StreamProgress, StreamRequest, SynthResult } from "@/lib/tts/types";

export type { ProviderId, StreamProgress, StreamRequest, SynthResult };

export async function* streamSynthesis(
  req: StreamRequest,
): AsyncGenerator<StreamProgress, void, void> {
  const provider: ProviderId = req.provider ?? "mock";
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
    await wait(120);

    for (let p = 0; p <= 1; p += 0.25) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      yield { type: "analysing", progress: p };
      await wait(60);
    }

    for (let p = 0; p <= 1; p += 0.2) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      yield { type: "compiling", progress: p };
      await wait(50);
    }

    yield { type: "rendering", progress: 0.05 };
    let result: SynthResult;
    if (provider === "azure") {
      result = await synthesizeViaApi(req);
    } else {
      result = await synthesize({
        voice: req.voice,
        text: req.text,
        speed: req.speed,
        pitch: req.pitch,
        emotion: req.emotion,
        formality: req.formality,
      });
    }
    yield { type: "rendering", progress: 1 };
    await wait(40);
    yield { type: "done", result };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    yield { type: "error", error: message };
  }
}

async function synthesizeViaApi(req: StreamRequest): Promise<SynthResult> {
  const res = await fetch("/api/v1/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      text: req.text,
      voice: req.voice.id,
      speed: req.speed,
      pitch: req.pitch,
      emotion: req.emotion,
      formality: req.formality,
      format: "audio-48khz-192kbitrate-mono-mp3",
    }),
    signal: req.signal,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    let detail = "";
    try {
      const parsed = JSON.parse(body) as { error?: { message?: string } };
      detail = parsed?.error?.message ?? "";
    } catch {
      detail = body.slice(0, 200);
    }
    throw new Error(`TTS provider responded ${res.status}: ${detail || res.statusText}`);
  }

  const arrayBuf = await res.arrayBuffer();
  const ctx = getAudioContext();
  const buffer = await ctx.decodeAudioData(arrayBuf.slice(0));
  const sampleRate = buffer.sampleRate;
  const duration = buffer.duration;
  const peaks = computePeaks(buffer, 512);
  return { sampleRate, duration, buffer, peaks };
}

function computePeaks(buf: AudioBuffer, bins: number): Float32Array {
  const data = buf.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / bins));
  const peaks = new Float32Array(bins);
  for (let i = 0; i < bins; i++) {
    const start = i * step;
    const end = Math.min(data.length, start + step);
    let max = 0;
    for (let j = start; j < end; j++) {
      const v = Math.abs(data[j]);
      if (v > max) max = v;
    }
    peaks[i] = max;
  }
  return peaks;
}
