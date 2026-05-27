import { buildSsml } from "@/lib/azure/voiceMap";
import type { Emotion, VoiceProfile } from "@/lib/voices";

export type AzureSynthesizeOpts = {
  voice: VoiceProfile;
  text: string;
  speed: number;
  pitch: number;
  emotion: Emotion;
  outputFormat?: AzureOutputFormat;
  signal?: AbortSignal;
};

export type AzureOutputFormat =
  | "audio-24khz-160kbitrate-mono-mp3"
  | "audio-48khz-192kbitrate-mono-mp3"
  | "riff-44100hz-16bit-mono-pcm"
  | "raw-44100hz-16bit-mono-pcm";

export class AzureSpeechError extends Error {
  constructor(public status: number, public azureBody: string, message?: string) {
    super(message ?? `Azure Speech error ${status}: ${azureBody.slice(0, 256)}`);
    this.name = "AzureSpeechError";
  }
}

export async function synthesizeWithAzure(opts: AzureSynthesizeOpts): Promise<{
  audio: ArrayBuffer;
  contentType: string;
  format: AzureOutputFormat;
}> {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) {
    throw new AzureSpeechError(503, "missing-credentials", "Azure Speech not configured");
  }

  const format = opts.outputFormat ?? "audio-48khz-192kbitrate-mono-mp3";
  const ssml = buildSsml(opts);

  const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": format,
      "User-Agent": "sarika-tts/0.2",
    },
    body: ssml,
    signal: opts.signal,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await safeText(res);
    throw new AzureSpeechError(res.status, body);
  }

  const audio = await res.arrayBuffer();
  return {
    audio,
    contentType: res.headers.get("content-type") ?? formatContentType(format),
    format,
  };
}

function formatContentType(f: AzureOutputFormat): string {
  if (f.endsWith("-mp3")) return "audio/mpeg";
  return "audio/wav";
}

async function safeText(r: Response): Promise<string> {
  try {
    return await r.text();
  } catch {
    return "";
  }
}
