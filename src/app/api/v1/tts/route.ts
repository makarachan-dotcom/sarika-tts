import { NextRequest } from "next/server";
import { VOICE_BY_ID, type Emotion, type Formality } from "@/lib/voices";
import { synthesizeWithAzure, AzureSpeechError, type AzureOutputFormat } from "@/lib/azure/synthesize";
import { limitTts, rateLimitHeaders } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = {
  text?: unknown;
  voice?: unknown;
  speed?: unknown;
  pitch?: unknown;
  emotion?: unknown;
  formality?: unknown;
  format?: unknown;
};

const MAX_CHARS = 4000;

const VALID_EMOTIONS: ReadonlyArray<Emotion> = [
  "neutral",
  "warm",
  "newsroom",
  "intimate",
  "energetic",
];

const VALID_FORMALITIES: ReadonlyArray<Formality> = ["casual", "standard", "formal"];

const VALID_FORMATS: ReadonlyArray<AzureOutputFormat> = [
  "audio-24khz-160kbitrate-mono-mp3",
  "audio-48khz-192kbitrate-mono-mp3",
  "riff-44100hz-16bit-mono-pcm",
];

function err(status: number, code: string, message: string, extra?: Record<string, unknown>): Response {
  return Response.json({ error: { code, message, ...extra } }, { status });
}

function clientId(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real;
  return "anonymous";
}

export async function GET() {
  return Response.json({
    name: "sarika-tts",
    version: "1.0.0",
    routes: ["/api/v1/tts"],
    docs: "https://sakira.vercel.app/docs#api",
  });
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return err(400, "invalid_json", "Request body must be valid JSON.");
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    return err(400, "missing_text", "Field `text` is required.");
  }
  if (text.length > MAX_CHARS) {
    return err(413, "text_too_long", `Field \`text\` exceeds ${MAX_CHARS} characters.`);
  }

  const voiceId = typeof body.voice === "string" ? body.voice : "phnom-penh-anchor";
  const voice = VOICE_BY_ID[voiceId];
  if (!voice) {
    return err(400, "unknown_voice", `Voice \`${voiceId}\` is not available.`, {
      availableVoices: Object.keys(VOICE_BY_ID),
    });
  }

  const speed = clampNumber(body.speed, 0.5, 1.8, 1);
  const pitch = clampNumber(body.pitch, -6, 6, 0);
  const emotion = (typeof body.emotion === "string" && VALID_EMOTIONS.includes(body.emotion as Emotion)
    ? body.emotion
    : "neutral") as Emotion;
  const formality = (typeof body.formality === "string" &&
  VALID_FORMALITIES.includes(body.formality as Formality)
    ? body.formality
    : "standard") as Formality;

  const format = (typeof body.format === "string" &&
  VALID_FORMATS.includes(body.format as AzureOutputFormat)
    ? body.format
    : "audio-48khz-192kbitrate-mono-mp3") as AzureOutputFormat;

  const verdict = await limitTts(`tts:${clientId(req)}`);
  if (!verdict.success) {
    return new Response(
      JSON.stringify({
        error: {
          code: "rate_limited",
          message: "Too many requests. Try again shortly.",
          retryAfterMs: Math.max(0, verdict.reset - Date.now()),
        },
      }),
      {
        status: 429,
        headers: {
          "content-type": "application/json",
          ...rateLimitHeaders(verdict),
        },
      },
    );
  }

  try {
    const { audio, contentType } = await synthesizeWithAzure({
      voice,
      text,
      speed,
      pitch,
      emotion,
      outputFormat: format,
      signal: req.signal,
    });
    return new Response(audio, {
      status: 200,
      headers: {
        "content-type": contentType,
        "content-length": String(audio.byteLength),
        "cache-control": "no-store",
        "x-sarika-voice": voice.id,
        "x-sarika-azure-voice": voice.id,
        "x-sarika-format": format,
        ...rateLimitHeaders(verdict),
      },
    });
  } catch (e) {
    if (e instanceof AzureSpeechError) {
      const code = e.status === 503 ? "provider_unavailable" : "provider_error";
      return err(
        e.status === 401 || e.status === 403 ? 502 : e.status,
        code,
        e.message,
      );
    }
    if ((e as Error)?.name === "AbortError") {
      return err(499, "client_aborted", "Request was cancelled by the client.");
    }
    return err(500, "internal_error", "Unable to synthesize.");
  }
}

function clampNumber(v: unknown, lo: number, hi: number, dflt: number): number {
  const n = typeof v === "number" && Number.isFinite(v) ? v : dflt;
  return Math.max(lo, Math.min(hi, n));
}
