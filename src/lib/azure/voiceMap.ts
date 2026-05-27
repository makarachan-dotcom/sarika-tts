import type { Emotion, VoiceProfile } from "@/lib/voices";

export type AzureVoice = {
  name: string;
  locale: "km-KH";
  style?: string;
  styleDegree?: number;
};

export const AZURE_VOICES: Record<string, AzureVoice> = {
  "phnom-penh-anchor": { name: "km-KH-SreymomNeural", locale: "km-KH" },
  "royal-narrator": { name: "km-KH-PisethNeural", locale: "km-KH" },
  "battambang-host": { name: "km-KH-SreymomNeural", locale: "km-KH" },
  "kandal-courtroom": { name: "km-KH-PisethNeural", locale: "km-KH" },
  "kep-storyteller": { name: "km-KH-SreymomNeural", locale: "km-KH" },
  "siem-reap-guide": { name: "km-KH-SreymomNeural", locale: "km-KH" },
};

export function azureVoiceFor(voice: VoiceProfile): AzureVoice {
  return AZURE_VOICES[voice.id] ?? { name: "km-KH-SreymomNeural", locale: "km-KH" };
}

const PCT = (n: number) => `${(n * 100).toFixed(0)}%`;

export function semitonesToHz(_semitones: number, _baseFreq: number): string {
  const direction = _semitones >= 0 ? "+" : "";
  return `${direction}${_semitones.toFixed(0)}st`;
}

export function buildSsml(opts: {
  voice: VoiceProfile;
  text: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
}): string {
  const az = azureVoiceFor(opts.voice);
  const rate = PCT(opts.speed - 1);
  const pitch = `${opts.pitch >= 0 ? "+" : ""}${opts.pitch.toFixed(0)}st`;
  const safeText = escapeXml(opts.text);
  const inner = `<prosody rate="${rate}" pitch="${pitch}">${safeText}</prosody>`;
  return `<speak version="1.0" xml:lang="km-KH" xmlns:mstts="https://www.w3.org/2001/mstts">
  <voice name="${az.name}">${inner}</voice>
</speak>`;
}

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
