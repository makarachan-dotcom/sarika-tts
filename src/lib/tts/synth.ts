/**
 * Mock TTS synthesis engine.
 *
 * Produces voice-shaped audio entirely in the browser using the Web Audio API.
 * Each voice profile parameterises a small additive/formant synthesizer:
 *
 *   - glottal pulse train at the voice's base frequency (with vibrato + jitter)
 *   - three formant band-pass resonators shaping the vowel-like timbre
 *   - breath noise summed in proportional to the voice's `breath` value
 *   - per-syllable amplitude envelope so the result feels articulated
 *
 * It will never sound human — but it sounds *voice-shaped*, with distinct
 * timbres per profile, so the studio UI behaves exactly as it would against a
 * real streaming TTS API. Swap `synthesize()` for a real fetch in `client.ts`.
 */

import { EMOTIONS, type Emotion, type Formality, type VoiceProfile } from "@/lib/voices";
import { countWords, hash32, seeded } from "@/lib/utils";

export type SynthOptions = {
  voice: VoiceProfile;
  text: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
  formality: Formality;
  sampleRate?: number;
};

export type SynthResult = {
  sampleRate: number;
  duration: number;
  buffer: AudioBuffer;
  peaks: Float32Array; // pre-computed 512-bin waveform peaks for visualizers
};

const TARGET_SR = 44100;

/** Build (or reuse) an AudioContext only when the browser is available. */
let _ctx: AudioContext | null = null;
export function getAudioContext(): AudioContext {
  if (typeof window === "undefined") {
    throw new Error("AudioContext requested outside the browser");
  }
  if (!_ctx) {
    const Ctor: typeof AudioContext =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    _ctx = new Ctor({ sampleRate: TARGET_SR });
  }
  return _ctx;
}

/** Three-formant target frequencies per vowel-ish slot. */
const FORMANTS: Record<string, [number, number, number]> = {
  ah: [730, 1090, 2440],
  ae: [660, 1720, 2410],
  eh: [530, 1840, 2480],
  ih: [390, 1990, 2550],
  oh: [570, 840, 2410],
  uh: [440, 1020, 2240],
  uu: [300, 870, 2240],
  ee: [270, 2290, 3010],
  schwa: [500, 1500, 2500],
};

const VOWEL_KEYS = Object.keys(FORMANTS) as (keyof typeof FORMANTS & string)[];

type Syllable = {
  vowel: keyof typeof FORMANTS;
  duration: number; // seconds
  stress: number; // 0..1
  voiced: boolean;
};

/** Convert text → a sequence of pseudo-syllables with vowel slots and stress. */
function tokenise(text: string, speed: number): Syllable[] {
  const rng = seeded(hash32(text || " "));
  const syllables: Syllable[] = [];
  const wordCount = countWords(text);
  // 1.6 syllables/word on average — feels right for both Khmer & English
  const targetCount = Math.max(2, Math.round(wordCount * 1.6));

  for (let i = 0; i < targetCount; i++) {
    const r = rng();
    const vowel = VOWEL_KEYS[Math.floor(r * VOWEL_KEYS.length)];
    // Mostly voiced; very occasionally a consonant break (unvoiced burst)
    const voiced = rng() > 0.08;
    const base = 0.18 + rng() * 0.18; // base 180–360ms
    const duration = base / Math.max(0.4, speed);
    // First syllable of "word" gets stress
    const stress = i % 3 === 0 ? 0.9 + rng() * 0.1 : 0.45 + rng() * 0.35;
    syllables.push({ vowel, duration, stress, voiced });
  }

  // Add punctuation-driven pauses if the source text has any.
  const pauses = (text.match(/[.,!?;…—]/g) ?? []).length;
  for (let i = 0; i < pauses && syllables.length > 1; i++) {
    const at = Math.floor(rng() * syllables.length);
    syllables[at]!.duration += 0.25 / Math.max(0.4, speed);
  }
  return syllables;
}

function emotionShape(emotion: Emotion) {
  switch (emotion) {
    case "warm":
      return { pitchShift: -1.0, brightDelta: -0.08, breathDelta: 0.08, paceDelta: -0.04 };
    case "newsroom":
      return { pitchShift: 0.0, brightDelta: 0.06, breathDelta: -0.04, paceDelta: 0.02 };
    case "intimate":
      return { pitchShift: -2.0, brightDelta: -0.12, breathDelta: 0.22, paceDelta: -0.12 };
    case "energetic":
      return { pitchShift: 2.0, brightDelta: 0.12, breathDelta: -0.06, paceDelta: 0.10 };
    case "neutral":
    default:
      return { pitchShift: 0, brightDelta: 0, breathDelta: 0, paceDelta: 0 };
  }
}

function formalityShape(formality: Formality) {
  switch (formality) {
    case "casual":
      return { jitter: 1.4, microPitch: 1.3 };
    case "formal":
      return { jitter: 0.6, microPitch: 0.6 };
    case "standard":
    default:
      return { jitter: 1.0, microPitch: 1.0 };
  }
}

/** Convert semitones → frequency ratio. */
const semis = (n: number) => Math.pow(2, n / 12);

/**
 * Render an OfflineAudioContext → AudioBuffer. Done offline so the UI never
 * blocks and we can compute exact peaks for the visualiser.
 */
export async function synthesize(opts: SynthOptions): Promise<SynthResult> {
  const sampleRate = opts.sampleRate ?? TARGET_SR;
  const { voice, text } = opts;
  const emShape = emotionShape(opts.emotion);
  const fmShape = formalityShape(opts.formality);

  const speed = Math.max(0.5, Math.min(1.8, opts.speed * voice.pace * (1 + emShape.paceDelta)));
  const breath = Math.max(0, Math.min(1, voice.breath + emShape.breathDelta));
  const bright = Math.max(0, Math.min(1, voice.bright + emShape.brightDelta));
  const baseFreq = voice.baseFreq * semis(opts.pitch + emShape.pitchShift);

  const syllables = tokenise(text, speed);
  if (syllables.length === 0) {
    // 250ms of silence so the rest of the pipeline still works
    syllables.push({ vowel: "ah", duration: 0.25, stress: 0.5, voiced: false });
  }
  const totalDuration = syllables.reduce((s, x) => s + x.duration, 0);
  const length = Math.max(1, Math.ceil((totalDuration + 0.4) * sampleRate));

  if (typeof window === "undefined") {
    throw new Error("OfflineAudioContext unavailable outside the browser");
  }
  const Offline: typeof OfflineAudioContext =
    window.OfflineAudioContext ??
    (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  if (!Offline) throw new Error("OfflineAudioContext unavailable");

  const ctx = new Offline(1, length, sampleRate);
  const master = ctx.createGain();
  master.gain.value = 0.85;
  master.connect(ctx.destination);

  // High-pass to clear sub-rumble, then a slight low-shelf for warmth
  const warmth = ctx.createBiquadFilter();
  warmth.type = "lowshelf";
  warmth.frequency.value = 220;
  warmth.gain.value = -2 + voice.warmth * 6;
  warmth.connect(master);

  const sparkle = ctx.createBiquadFilter();
  sparkle.type = "highshelf";
  sparkle.frequency.value = 4200;
  sparkle.gain.value = -3 + bright * 6;
  sparkle.connect(warmth);

  // Glottal source: sawtooth + sine mix gives a richer voiced timbre than either alone
  const glottal = ctx.createOscillator();
  glottal.type = "sawtooth";
  const glottalSine = ctx.createOscillator();
  glottalSine.type = "sine";

  const glottalGain = ctx.createGain();
  glottalGain.gain.value = 0; // we'll envelope below

  glottal.connect(glottalGain);
  glottalSine.connect(glottalGain);

  // Vibrato LFO
  const vib = ctx.createOscillator();
  vib.frequency.value = 5.4;
  const vibGain = ctx.createGain();
  vibGain.gain.value = voice.vibrato;
  vib.connect(vibGain);
  vibGain.connect(glottal.frequency);
  vibGain.connect(glottalSine.frequency);

  // Three formant band-pass resonators in parallel
  const formants = [0, 1, 2].map((i) => {
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 6 + i * 2;
    glottalGain.connect(f);
    f.connect(sparkle);
    return f;
  });

  // Breath noise source (filtered pink-ish noise)
  const noiseBuf = ctx.createBuffer(1, sampleRate * 2, sampleRate);
  const nd = noiseBuf.getChannelData(0);
  const rng = seeded(hash32(voice.id + text));
  let lastN = 0;
  for (let i = 0; i < nd.length; i++) {
    const white = rng() * 2 - 1;
    // simple one-pole low-pass for a softer noise
    lastN = lastN * 0.92 + white * 0.08;
    nd[i] = lastN;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  noise.loop = true;
  const noiseBP = ctx.createBiquadFilter();
  noiseBP.type = "bandpass";
  noiseBP.frequency.value = 1600;
  noiseBP.Q.value = 0.6;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0;
  noise.connect(noiseBP);
  noiseBP.connect(noiseGain);
  noiseGain.connect(sparkle);

  // Schedule per-syllable parameters
  let t = 0.05;
  const baseRng = seeded(hash32(voice.id + ":" + text));

  for (const syl of syllables) {
    const f = FORMANTS[syl.vowel]!;
    const microPitch = (baseRng() - 0.5) * 6 * fmShape.microPitch;
    const jitter = (baseRng() - 0.5) * 2 * fmShape.jitter;
    const f0 = baseFreq + microPitch + (syl.stress - 0.5) * 8 + jitter;

    glottal.frequency.setValueAtTime(Math.max(60, f0), t);
    glottalSine.frequency.setValueAtTime(Math.max(60, f0), t);

    formants.forEach((bp, i) => {
      bp.frequency.setValueAtTime(f[i]!, t);
    });

    // Amplitude envelope: attack — sustain — release
    const peak = (syl.voiced ? 0.5 : 0.05) * (0.6 + syl.stress * 0.6);
    const attack = 0.04;
    const release = 0.06;
    glottalGain.gain.cancelScheduledValues(t);
    glottalGain.gain.setValueAtTime(0.0001, t);
    glottalGain.gain.linearRampToValueAtTime(peak, t + attack);
    glottalGain.gain.linearRampToValueAtTime(0.0001, t + syl.duration);

    // Breath swell follows voiced amplitude
    const nPeak = breath * (syl.voiced ? 0.18 : 0.42);
    noiseGain.gain.cancelScheduledValues(t);
    noiseGain.gain.setValueAtTime(0.0001, t);
    noiseGain.gain.linearRampToValueAtTime(nPeak, t + attack);
    noiseGain.gain.linearRampToValueAtTime(0.0001, t + syl.duration - release);

    t += syl.duration;
  }

  // Tail fadeout
  glottalGain.gain.setValueAtTime(0, t);
  noiseGain.gain.setValueAtTime(0, t);

  glottal.start(0);
  glottalSine.start(0);
  vib.start(0);
  noise.start(0);
  const stopAt = t + 0.4;
  glottal.stop(stopAt);
  glottalSine.stop(stopAt);
  vib.stop(stopAt);
  noise.stop(stopAt);

  const buffer = await ctx.startRendering();
  const peaks = computePeaks(buffer.getChannelData(0), 512);
  return { sampleRate, duration: buffer.duration, buffer, peaks };
}

/** Downsample a raw waveform into N peak bins for visualisation. */
export function computePeaks(data: Float32Array, bins: number): Float32Array {
  const out = new Float32Array(bins);
  const step = data.length / bins;
  for (let i = 0; i < bins; i++) {
    const start = Math.floor(i * step);
    const end = Math.min(data.length, Math.floor((i + 1) * step));
    let peak = 0;
    for (let j = start; j < end; j++) {
      const v = Math.abs(data[j]!);
      if (v > peak) peak = v;
    }
    out[i] = peak;
  }
  // Normalise to 0..1
  let max = 0;
  for (let i = 0; i < bins; i++) max = Math.max(max, out[i]!);
  if (max > 0) for (let i = 0; i < bins; i++) out[i] = out[i]! / max;
  return out;
}

/** Encode an AudioBuffer → 16-bit PCM WAV Blob (for download). */
export function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = buffer.length * blockAlign;
  const bufferSize = 44 + dataSize;
  const out = new ArrayBuffer(bufferSize);
  const view = new DataView(out);

  let off = 0;
  const writeStr = (s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off++, s.charCodeAt(i));
  };
  writeStr("RIFF");
  view.setUint32(off, bufferSize - 8, true); off += 4;
  writeStr("WAVE");
  writeStr("fmt ");
  view.setUint32(off, 16, true); off += 4;
  view.setUint16(off, 1, true); off += 2; // PCM
  view.setUint16(off, numChannels, true); off += 2;
  view.setUint32(off, sampleRate, true); off += 4;
  view.setUint32(off, byteRate, true); off += 4;
  view.setUint16(off, blockAlign, true); off += 2;
  view.setUint16(off, bitsPerSample, true); off += 2;
  writeStr("data");
  view.setUint32(off, dataSize, true); off += 4;

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) channels.push(buffer.getChannelData(c));
  for (let i = 0; i < buffer.length; i++) {
    for (let c = 0; c < numChannels; c++) {
      let s = Math.max(-1, Math.min(1, channels[c]![i]!));
      s = s < 0 ? s * 0x8000 : s * 0x7fff;
      view.setInt16(off, s, true);
      off += 2;
    }
  }
  return new Blob([out], { type: "audio/wav" });
}

/** Re-export emotion labels for convenience. */
export { EMOTIONS };
