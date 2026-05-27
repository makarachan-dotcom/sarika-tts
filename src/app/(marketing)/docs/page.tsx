import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Architecture, streaming API, and integration notes for Sarika TTS.",
};

export default function DocsPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:px-8">
      <aside className="hidden lg:block">
        <nav className="sticky top-24 grid gap-1 text-sm text-ink-300">
          {[
            ["overview", "Overview"],
            ["quickstart", "Quickstart"],
            ["streaming", "Streaming API"],
            ["api", "Public API"],
            ["auth", "Telegram sign-in"],
            ["voices", "Voice profiles"],
            ["status", "Status"],
            ["about", "About"],
            ["press", "Newsroom"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg px-3 py-1.5 text-ink-200 hover:bg-white/[0.04] hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <article className="prose prose-invert max-w-none">
        <Reveal>
          <section id="overview">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">Documentation</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
              Build with <span className="text-gradient">Sarika TTS</span>.
            </h1>
            <p className="mt-3 text-base text-ink-300">
              Sarika TTS is a front-end studio plus a single typed client. Today, the engine
              renders entirely in the browser; swap one file to point at any real provider.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section id="quickstart" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Quickstart</h2>
            <CodeBlock
              code={`pnpm install
pnpm dev
# open http://localhost:3000`}
            />
            <p className="mt-3 text-sm text-ink-300">
              The studio lives at <code className="font-mono text-accent-200">/studio</code>. The
              landing page is built from the components in{" "}
              <code className="font-mono text-accent-200">src/components/marketing</code>.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section id="streaming" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Streaming API</h2>
            <p className="mt-2 text-ink-300">
              Synthesis is exposed as an async iterator yielding typed progress events. Backend
              swaps are local to <code className="font-mono text-accent-200">src/lib/tts/client.ts</code>.
            </p>
            <CodeBlock
              code={`import { streamSynthesis } from "@/lib/tts/client";

for await (const ev of streamSynthesis({
  voice: VOICE_BY_ID["phnom-penh-anchor"],
  text,
  speed: 1.02,
  pitch: 0,
  emotion: "newsroom",
  formality: "standard",
})) {
  switch (ev.type) {
    case "analysing":
    case "compiling":
    case "rendering":
      setProgress(ev.progress);
      break;
    case "done":
      playBuffer(ev.result.buffer);
      break;
    case "error":
      reportError(ev.error);
      break;
  }
}`}
            />

            <h3 className="mt-8 font-display text-base font-semibold text-ink-50">Event types</h3>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                ["queued", "Pipeline accepted."],
                ["analysing", "Phoneme + prosody pass."],
                ["compiling", "Formant + envelope scheduling."],
                ["rendering", "Audio buffer being filled."],
                ["done", "AudioBuffer + 512-bin peak array ready."],
                ["error", "Aborted, network, or model error."],
              ].map(([id, body]) => (
                <li key={id} className="flex gap-3">
                  <code className="shrink-0 rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 font-mono text-[12px] text-accent-200">
                    {id}
                  </code>
                  <span className="text-ink-300">{body}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section id="api" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">
              Public API <span className="ml-2 align-middle text-xs uppercase tracking-[0.2em] text-accent-300">preview</span>
            </h2>
            <p className="mt-2 text-ink-300">
              When the studio is set to the <strong>Azure</strong> engine it calls
              <code className="mx-1 font-mono text-accent-200">/api/v1/tts</code>, which proxies
              Microsoft Azure&apos;s neural Khmer voices behind a rate limit. The same endpoint is
              opening to third-party use in <strong>July</strong>.
            </p>

            <h3 className="mt-6 font-display text-base font-semibold text-ink-50">POST /api/v1/tts</h3>
            <CodeBlock
              code={`curl https://sakira.vercel.app/api/v1/tts \\
  -H "content-type: application/json" \\
  -d '{
    "text": "សូមស្វា​គមន់ តើអ្នកសុខសប្បាយ​ទេ​· Welcome.",
    "voice": "phnom-penh-anchor",
    "speed": 1.02,
    "pitch": 0,
    "emotion": "newsroom",
    "format": "audio-48khz-192kbitrate-mono-mp3"
  }' --output sarika.mp3`}
            />

            <h3 className="mt-6 font-display text-base font-semibold text-ink-50">Body</h3>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                ["text", "required", "UTF-8 string, ≤ 4 000 chars. Khmer + Latin OK."],
                ["voice", "optional", "Voice id (see Voice profiles). Defaults to phnom-penh-anchor."],
                ["speed", "optional", "0.5–1.8. Defaults to 1."],
                ["pitch", "optional", "-6 to +6 semitones. Defaults to 0."],
                ["emotion", "optional", "neutral, warm, newsroom, intimate, energetic."],
                ["format", "optional", "audio-48khz-192kbitrate-mono-mp3 (default), audio-24khz-160kbitrate-mono-mp3, riff-44100hz-16bit-mono-pcm."],
              ].map(([id, req, body]) => (
                <li key={id} className="flex gap-3">
                  <code className="shrink-0 rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 font-mono text-[12px] text-accent-200">
                    {id}
                  </code>
                  <span className="text-ink-400">[{req}]</span>
                  <span className="text-ink-300">{body}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-display text-base font-semibold text-ink-50">Errors</h3>
            <p className="mt-2 text-sm text-ink-300">
              All errors return JSON like
              <code className="mx-1 font-mono text-accent-200">{`{ "error": { "code": "…", "message": "…" } }`}</code>.
            </p>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                ["400", "missing_text / invalid_json / unknown_voice"],
                ["413", "text_too_long (> 4 000 chars)"],
                ["429", "rate_limited (sliding window, 20 req / minute / IP)."],
                ["502", "provider_error (auth / quota at Azure)."],
                ["503", "provider_unavailable (Azure key not configured)."],
              ].map(([code, body]) => (
                <li key={code} className="flex gap-3">
                  <code className="shrink-0 rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 font-mono text-[12px] text-accent-200">
                    {code}
                  </code>
                  <span className="text-ink-300">{body}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section id="auth" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Telegram sign-in</h2>
            <p className="mt-2 text-ink-300">
              Sarika uses Telegram&apos;s Login Widget. The flow runs entirely client-side, then posts
              the signed payload to <code className="font-mono text-accent-200">/api/auth/telegram</code>,
              which verifies the HMAC against your bot token and sets an HTTP-only session cookie.
            </p>
            <ul className="mt-3 grid gap-2 text-sm text-ink-300">
              <li>· Identity claims (id, first_name, username, photo_url) are checked with a SHA-256 HMAC.</li>
              <li>· The widget&apos;s <code className="font-mono text-accent-200">auth_date</code> is rejected after 24 hours.</li>
              <li>· The session cookie is <code className="font-mono text-accent-200">httpOnly</code>, <code className="font-mono text-accent-200">sameSite=lax</code>, signed with the bot token.</li>
              <li>· No Telegram messages are read — only login claims.</li>
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section id="voices" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Voice profiles</h2>
            <p className="mt-2 text-ink-300">
              Voice profiles are plain typed objects in <code className="font-mono text-accent-200">src/lib/voices.ts</code>.
              Each profile carries a base frequency, articulation pace, breathiness, warmth,
              brightness, and vibrato — the parameters the mock engine maps into a formant
              synthesizer. Replace those with provider IDs when wiring a real backend.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section id="status" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Status</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Pill label="Studio" status="ok" />
              <Pill label="Streaming engine" status="ok" />
              <Pill label="Voice profiles" status="ok" />
              <Pill label="Mock provider" status="ok" />
              <Pill label="Azure provider" status="ok" />
              <Pill label="Telegram sign-in" status="ok" />
              <Pill label="Public API (preview)" status="ok" />
              <Pill label="Rate limiting (Upstash)" status="ok" />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="about" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">About</h2>
            <p className="mt-2 text-ink-300">
              Sarika TTS is an independent, fan-built front-end inspired by the Khmer
              natural-voice platform <a className="text-accent-300" href="https://sarika.gov.kh" rel="noopener noreferrer" target="_blank">sarika.gov.kh</a>. It is not affiliated with any
              government body. Every voice you hear is synthesised locally in your browser.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section id="press" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Newsroom</h2>
            <p className="mt-2 text-ink-300">Press kit, logo lockups, and screenshots are available on request.</p>
          </section>
        </Reveal>

        <Reveal>
          <section id="contact" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink-50">Contact</h2>
            <p className="mt-2 text-ink-300">
              <a href="mailto:hello@sarika-tts.local" className="text-accent-300 hover:text-white">
                hello@sarika-tts.local
              </a>
            </p>
          </section>
        </Reveal>
      </article>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 text-[12.5px] leading-relaxed text-ink-100">
      <code className="font-mono">{code}</code>
    </pre>
  );
}

function Pill({ label, status }: { label: string; status: "ok" | "planned" | "degraded" }) {
  const color =
    status === "ok"
      ? "text-emerald-300 bg-emerald-500/10 border-emerald-500/20"
      : status === "planned"
      ? "text-amber-200 bg-amber-500/10 border-amber-500/20"
      : "text-rose-300 bg-rose-500/10 border-rose-500/20";
  const dot =
    status === "ok"
      ? "bg-emerald-400"
      : status === "planned"
      ? "bg-amber-300"
      : "bg-rose-400";
  return (
    <div className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${color}`}>
      <span className="flex items-center gap-2 text-ink-100">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {label}
      </span>
      <span className="text-xs uppercase tracking-wider">{status}</span>
    </div>
  );
}
