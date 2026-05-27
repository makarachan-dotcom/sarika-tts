import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for the Sarika TTS studio and API.",
};

type Plan = {
  name: string;
  nameKm: string;
  price: string;
  blurb: string;
  blurbKm: string;
  features: string[];
  cta: string;
  highlight?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    nameKm: "ឥតគិតថ្លៃ",
    price: "$0",
    blurb: "Try the studio. Render up to 30 minutes a month.",
    blurbKm: "សាកល្បងស្ទូឌីយោ ៣០ នាទីក្នុងមួយខែ។",
    features: [
      "30 minutes per month",
      "All 6 voices",
      "44.1 kHz WAV export",
      "Community support",
    ],
    cta: "Open studio",
  },
  {
    name: "Studio",
    nameKm: "ស្ទូឌីយោ",
    price: "$19",
    blurb: "For creators, podcasters, and small newsrooms.",
    blurbKm: "សម្រាប់អ្នកបង្កើតមាតិកា និងវិទ្យុ។",
    features: [
      "10 hours per month",
      "Streaming API access",
      "Priority compile queue",
      "Commercial license",
      "Email support",
    ],
    cta: "Start trial",
    highlight: true,
  },
  {
    name: "Broadcast",
    nameKm: "ផ្សាយព័ត៌មាន",
    price: "Custom",
    blurb: "For broadcasters and platforms with high throughput.",
    blurbKm: "សម្រាប់ការផ្សាយធំ និងវេទិកាមាតិកា។",
    features: [
      "Unlimited renders",
      "Dedicated voice tuning",
      "SLA & 24/7 support",
      "On-premise deployment",
      "Custom voice cloning",
    ],
    cta: "Talk to sales",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-300">Pricing</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            <span className="text-gradient">Honest pricing.</span> No surprises.
          </h1>
          <p className="mt-4 text-base text-ink-300">
            Built around audio minutes, not seats. Cancel anytime. Concessional rates for educational and
            non-profit work in Cambodia — get in touch.
          </p>
          <p className="mt-2 font-khmer text-sm text-ink-400">
            តម្លៃច្បាស់លាស់ មិនមានភ្ញាក់ផ្អើល។
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06} y={28}>
            <article
              className={`relative h-full overflow-hidden rounded-3xl border p-8 ${
                p.highlight
                  ? "border-transparent bg-gradient-to-b from-royal-600/30 via-royal-800/20 to-transparent shadow-glow ring-1 ring-royal-400/30"
                  : "border-white/[0.06] bg-white/[0.02]"
              }`}
            >
              {p.highlight && (
                <span className="absolute right-6 top-6 chip border-royal-300/30 bg-royal-500/20 text-accent-200">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-xl font-semibold text-ink-50">{p.name}</h2>
              <p className="font-khmer text-xs text-ink-400">{p.nameKm}</p>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold tracking-tight text-white">{p.price}</span>
                {p.price.startsWith("$") && p.price !== "$0" && (
                  <span className="text-sm text-ink-400">/ month</span>
                )}
              </div>

              <p className="mt-4 text-sm text-ink-200">{p.blurb}</p>
              <p className="mt-1 font-khmer text-xs text-ink-400">{p.blurbKm}</p>

              <ul className="mt-6 grid gap-2.5 text-sm text-ink-100">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 text-accent-300">
                      <CheckIcon size={16} />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href={p.price === "Custom" ? "/docs#contact" : "/studio"}>
                  <Button variant={p.highlight ? "primary" : "outline"} size="md" className="w-full">
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center text-sm text-ink-300">
          Working in Khmer education, journalism, or accessibility? Email{" "}
          <a href="mailto:hello@sarika-tts.local" className="text-accent-300 hover:text-white">
            hello@sarika-tts.local
          </a>{" "}
          and we'll match or exceed any reasonable budget.
        </div>
      </Reveal>
    </div>
  );
}
