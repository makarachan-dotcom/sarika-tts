export type VoiceGender = "female" | "male" | "neutral";

export type VoiceTier = "studio" | "broadcast" | "narrative" | "expressive";

export type VoiceProfile = {
  id: string;
  /** Khmer display name */
  name: string;
  /** Latin transliteration */
  romanized: string;
  gender: VoiceGender;
  tier: VoiceTier;
  /** Short marketing tagline (English) */
  tagline: string;
  /** Tagline in Khmer */
  taglineKm: string;
  /** Two-character accent code (KH, KH-PP, KH-BB, etc.) */
  accent: string;
  /** Average fundamental frequency in Hz — drives the mock synth pitch. */
  baseFreq: number;
  /** Articulation speed bias (1 = neutral). */
  pace: number;
  /** Breathiness, 0..1. */
  breath: number;
  /** Warmth, 0..1 (drives formant low-shelf). */
  warmth: number;
  /** Brightness, 0..1 (drives formant high-shelf). */
  bright: number;
  /** Vibrato depth (Hz). */
  vibrato: number;
  /** Sample phrase for previews. */
  sample: string;
  /** Sample phrase in Khmer. */
  sampleKm: string;
  /** Hex color used as the voice's signature accent. */
  hue: string;
};

export const VOICES: VoiceProfile[] = [
  {
    id: "phnom-penh-anchor",
    name: "សុភា",
    romanized: "Sophea",
    gender: "female",
    tier: "broadcast",
    tagline: "Evening newsroom — confident and warm.",
    taglineKm: "សំឡេងផ្សាយព័ត៌មាន — រស់រវើក និងគួរឱ្យទុកចិត្ត។",
    accent: "KH-PP",
    baseFreq: 215,
    pace: 1.0,
    breath: 0.18,
    warmth: 0.62,
    bright: 0.58,
    vibrato: 1.6,
    sample: "Good evening. Here is your nine o'clock briefing.",
    sampleKm: "សួស្ដី។ នេះគឺជាព័ត៌មានសង្ខេបម៉ោងប្រាំបួនយប់។",
    hue: "#5DDDFF",
  },
  {
    id: "royal-narrator",
    name: "វិចិត្រ",
    romanized: "Vichet",
    gender: "male",
    tier: "narrative",
    tagline: "Documentary baritone for long-form narration.",
    taglineKm: "សំឡេងបុរសសម្រាប់ការនិទានរឿងវែង។",
    accent: "KH",
    baseFreq: 118,
    pace: 0.92,
    breath: 0.10,
    warmth: 0.78,
    bright: 0.34,
    vibrato: 0.9,
    sample: "Along the silver bend of the Mekong, a city wakes.",
    sampleKm: "នៅតាមកំណាត់ប្រាក់នៃទន្លេមេគង្គ ទីក្រុងភ្ញាក់ឡើង។",
    hue: "#8BB3FF",
  },
  {
    id: "battambang-host",
    name: "ចន្ទនី",
    romanized: "Chantheny",
    gender: "female",
    tier: "studio",
    tagline: "Friendly daytime radio with Battambang lilt.",
    taglineKm: "សំឡេងវិទ្យុថ្ងៃ ដែលមានសំនៀងបាត់ដំបង។",
    accent: "KH-BB",
    baseFreq: 232,
    pace: 1.04,
    breath: 0.22,
    warmth: 0.54,
    bright: 0.66,
    vibrato: 2.1,
    sample: "Welcome back — thanks for tuning in this afternoon.",
    sampleKm: "សូមស្វាគមន៍ត្រឡប់មកវិញ — អរគុណដែលបានស្ដាប់រសៀលនេះ។",
    hue: "#39C8FF",
  },
  {
    id: "kandal-courtroom",
    name: "សុធា",
    romanized: "Sothea",
    gender: "male",
    tier: "broadcast",
    tagline: "Formal courtroom delivery, even cadence.",
    taglineKm: "សំឡេងផ្លូវការ មានចង្វាក់ស្ងប់ស្ងាត់។",
    accent: "KH",
    baseFreq: 132,
    pace: 0.88,
    breath: 0.08,
    warmth: 0.66,
    bright: 0.40,
    vibrato: 0.5,
    sample: "The court is now in session. All rise.",
    sampleKm: "តុលាការកំពុងបើកសវនាការ។ សូមអញ្ជើញឈរ។",
    hue: "#3A68FF",
  },
  {
    id: "kep-storyteller",
    name: "បូផល្លា",
    romanized: "Bopha",
    gender: "female",
    tier: "expressive",
    tagline: "Soft, expressive — bedtime stories and meditation.",
    taglineKm: "ទន់ភ្លន់ មានអារម្មណ៍ — សម្រាប់រឿងនិទាន។",
    accent: "KH",
    baseFreq: 198,
    pace: 0.86,
    breath: 0.34,
    warmth: 0.82,
    bright: 0.46,
    vibrato: 1.2,
    sample: "Close your eyes, and let the night fold around you.",
    sampleKm: "បិទភ្នែករបស់អ្នកចុះ ហើយអនុញ្ញាតឲ្យយប់ឱបអ្នក។",
    hue: "#22C5F7",
  },
  {
    id: "siem-reap-guide",
    name: "ដារ៉ា",
    romanized: "Dara",
    gender: "neutral",
    tier: "studio",
    tagline: "Crisp neutral voice for product UX and IVR.",
    taglineKm: "សំឡេងស្ដង់ដារសម្រាប់ផលិតផល និងប្រព័ន្ធ IVR។",
    accent: "KH",
    baseFreq: 168,
    pace: 1.06,
    breath: 0.12,
    warmth: 0.50,
    bright: 0.60,
    vibrato: 0.7,
    sample: "Press one to continue. Press two to repeat.",
    sampleKm: "ចុចលេខ ១ ដើម្បីបន្ត។ ចុចលេខ ២ ដើម្បីស្ដាប់ឡើងវិញ។",
    hue: "#A6B8D1",
  },
];

export const VOICE_BY_ID = Object.fromEntries(VOICES.map((v) => [v.id, v]));

export type Emotion = "neutral" | "warm" | "newsroom" | "intimate" | "energetic";

export const EMOTIONS: { id: Emotion; label: string; labelKm: string; description: string }[] = [
  { id: "neutral", label: "Neutral", labelKm: "ធម្មតា", description: "Balanced delivery, no affect." },
  { id: "warm", label: "Warm", labelKm: "ស្រស់ស្រាយ", description: "Softer, more open vowels." },
  { id: "newsroom", label: "Newsroom", labelKm: "ផ្សាយព័ត៌មាន", description: "Crisp, even cadence with confident stress." },
  { id: "intimate", label: "Intimate", labelKm: "ស្និទ្ធស្នាល", description: "Close-mic breathiness, slower pace." },
  { id: "energetic", label: "Energetic", labelKm: "រស់រវើក", description: "Higher pitch range, brighter formants." },
];

export type Formality = "casual" | "standard" | "formal";

export const FORMALITY: { id: Formality; label: string; labelKm: string }[] = [
  { id: "casual", label: "Casual", labelKm: "មិនផ្លូវការ" },
  { id: "standard", label: "Standard", labelKm: "ស្ដង់ដារ" },
  { id: "formal", label: "Formal", labelKm: "ផ្លូវការ" },
];
