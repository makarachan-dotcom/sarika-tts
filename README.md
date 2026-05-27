# Sarika TTS

A premium, production-grade web interface for a Khmer-first Text-to-Speech platform — inspired by [Sarika](https://sarika.gov.kh). Built as a front-end showcase: every voice you hear is generated in your browser by a Web Audio mock engine, so the app runs entirely offline with zero backend.

> **Why this exists.** Most TTS dashboards feel like research demos bolted to a textarea. Sarika TTS treats voice synthesis as a studio product — calm, precise, and unmistakably premium.

## Highlights

- **Studio workspace** — multi-column desktop dashboard with a focused text canvas, voice picker, real-time waveform visualization, and parameter tuners (speed, pitch, emotion, formality).
- **Khmer-first** — typography, examples, voice profiles, and intonation models tuned for Khmer phonetics with first-class Latin fallback.
- **Cinematic motion** — scroll-driven reveals, animated SVG icons, pulsing audio cores, shimmer skeletons. All transforms, all 60 fps.
- **Responsive by design** — fluid desktop dashboard collapses into a thumb-optimized mobile experience with bottom sheets and gesture-friendly controls.
- **Mock TTS engine** — deterministic, voice-specific synthesis (vowel formants, glottal pulses, noise sources, vibrato) so the UI flows exactly as it would against a real streaming API.

## Stack

| Layer        | Choice                                         |
| ------------ | ---------------------------------------------- |
| Framework    | **Next.js 14** (App Router) + **TypeScript**   |
| Styling      | **Tailwind CSS** with a custom design system   |
| Motion       | **Framer Motion** with custom cubic-bezier easings |
| State        | **Zustand** (studio state, persisted history)  |
| Audio        | **Web Audio API** mock synthesis engine        |

## Local development

```bash
pnpm install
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
