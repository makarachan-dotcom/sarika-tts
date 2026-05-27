# Sarika TTS

A premium, production-grade web interface for a Khmer-first Text-to-Speech platform — inspired by [Sarika](https://sarika.gov.kh). Ships with two engines side-by-side: a self-contained in-browser **mock** engine (Web Audio formant synth) and a real **Azure Neural** provider behind a rate-limited public API (`/api/v1/tts`).

> **Why this exists.** Most TTS dashboards feel like research demos bolted to a textarea. Sarika TTS treats voice synthesis as a studio product — calm, precise, and unmistakably premium.

## Highlights

- **Studio workspace** — multi-column desktop dashboard with a focused text canvas, voice picker, real-time waveform visualization, and parameter tuners (speed, pitch, emotion, formality).
- **Khmer-first** — typography, examples, voice profiles, and intonation models tuned for Khmer phonetics with first-class Latin fallback.
- **Cinematic motion** — scroll-driven reveals, animated SVG icons, pulsing audio cores, shimmer skeletons. All transforms, all 60 fps.
- **Responsive by design** — fluid desktop dashboard collapses into a thumb-optimized mobile experience with bottom sheets and gesture-friendly controls.
- **Mock TTS engine** — deterministic, voice-specific synthesis (vowel formants, glottal pulses, noise sources, vibrato) so the UI flows exactly as it would against a real streaming API.
- **Azure Neural provider** — swap the studio engine toggle to **Azure** to call `km-KH-PisethNeural` / `km-KH-SreymomNeural` via `/api/v1/tts`.
- **Public API** — `/api/v1/tts` accepts JSON, returns 48 kHz MP3 or 44.1 kHz PCM, rate-limited via Upstash (with an in-memory fallback).
- **Telegram sign-in** — [Telegram Login Widget](https://core.telegram.org/widgets/login) backed by HMAC verification + an HTTP-only session cookie.

## Stack

| Layer        | Choice                                         |
| ------------ | ---------------------------------------------- |
| Framework    | **Next.js 14** (App Router) + **TypeScript**   |
| Styling      | **Tailwind CSS** with a custom design system   |
| Motion       | **Framer Motion** with custom cubic-bezier easings |
| State        | **Zustand** (studio state, persisted history)  |
| Audio        | **Web Audio API** mock synthesis + **Azure Speech** REST proxy |
| Auth         | **Telegram Login Widget** (HMAC-verified)      |
| Rate-limit   | **Upstash Redis** (with in-memory fallback)    |
| Runtime      | **Node.js 22** (Maintenance LTS)               |

## Local development

```bash
pnpm install
cp .env.example .env.local   # fill in TELEGRAM_BOT_TOKEN, AZURE_SPEECH_KEY, etc.
pnpm dev
# open http://localhost:3000
```

```bash
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
pnpm build      # production build
```

## Architecture

```
src/
├── app/                     # Next.js App Router pages
│   ├── (marketing)/         # landing, voices, pricing, docs
│   └── studio/              # the workspace
├── components/
│   ├── ui/                  # primitives: Button, Slider, Card, Tabs, …
│   ├── icons/               # animated SVG icon set
│   ├── motion/              # scroll reveal, parallax wrappers
│   ├── studio/              # studio-specific composite components
│   └── marketing/           # landing-page sections
├── lib/
│   ├── tts/                 # mock synthesis engine + streaming sim
│   ├── voices.ts            # voice catalog
│   └── utils.ts             # cn(), formatters, easings
└── store/                   # zustand stores
```

## The mock TTS engine

`src/lib/tts/synth.ts` builds a small additive/formant synthesizer per voice. Each voice profile defines a fundamental frequency curve, formant frequencies, breathiness, vibrato, and articulation timing. The engine renders to an `AudioBuffer`, then "streams" it back in chunks via an async iterator — so the studio UI receives audio exactly the way it would from a real provider.

Swapping in a real backend (ElevenLabs, Google Cloud TTS, Azure, etc.) is a single-file change in `src/lib/tts/client.ts`.

## License

MIT — for demonstration purposes. Sarika and `sarika.gov.kh` are properties of their respective owners; this project is an independent, non-affiliated tribute.
