import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        khmer: ["var(--font-khmer)", "Noto Sans Khmer", "Khmer OS", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Executive palette: Deep Trustworthy Blues, Clean Whites, Premium Grays, Dynamic Accents
        ink: {
          50: "#f6f8fb",
          100: "#eaf0f7",
          200: "#cdd9e8",
          300: "#a6b8d1",
          400: "#7892b6",
          500: "#516f9b",
          600: "#3b557d",
          700: "#2c4264",
          800: "#1d2d47",
          900: "#101a2e",
          950: "#070d1a",
        },
        royal: {
          50: "#eef4ff",
          100: "#d9e6ff",
          200: "#b8d1ff",
          300: "#8bb3ff",
          400: "#5d8dff",
          500: "#3a68ff",
          600: "#2548f5",
          700: "#1d36d1",
          800: "#1c2fa5",
          900: "#1d2e82",
          950: "#121a4d",
        },
        sky: {
          400: "#39c8ff",
          500: "#14a8e8",
          600: "#0689c6",
        },
        accent: {
          50: "#f0fdff",
          100: "#d6f6ff",
          200: "#9eedff",
          300: "#5dddff",
          400: "#22c5f7",
          500: "#06a3dc",
          600: "#0682b2",
          700: "#0b678e",
          800: "#125475",
          900: "#144763",
        },
        gold: {
          400: "#f8c84a",
          500: "#e6a91d",
          600: "#b88410",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(58,104,255,.18), 0 18px 50px -12px rgba(58,104,255,.35)",
        soft: "0 10px 40px -16px rgba(16,26,46,.35)",
        ring: "0 0 0 4px rgba(58,104,255,.18)",
        chip: "inset 0 0 0 1px rgba(255,255,255,.06), 0 1px 0 rgba(255,255,255,.04)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(148,163,184,.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,.07) 1px, transparent 1px)",
        "radial-spotlight":
          "radial-gradient(60% 60% at 50% 0%, rgba(58,104,255,.25) 0%, rgba(7,13,26,0) 70%)",
        "aurora":
          "conic-gradient(from 220deg at 50% 50%, #3a68ff, #22c5f7, #1d2e82, #3a68ff)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        breathe: {
          "0%,100%": { opacity: ".6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        sweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.4s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        breathe: "breathe 3.6s ease-in-out infinite",
        spinSlow: "spinSlow 12s linear infinite",
        sweep: "sweep 2.6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(.22,.61,.36,1)",
        spring: "cubic-bezier(.34,1.56,.64,1)",
        glide: "cubic-bezier(.16,.84,.36,1)",
      },
    },
  },
  plugins: [],
};

export default config;
