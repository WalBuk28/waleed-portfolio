import type { Config } from "tailwindcss";

/**
 * Design tokens. The 2D site uses one ground, one paper step, one ink, one
 * muted ink and the WalSec green as its single accent and field colour
 * (the same values as the custom properties in app/globals.css).
 *
 * The legacy tier further down is used only by the opt-in 3D journey
 * (experience/), which Phase 5 restyles; the 2D site must not use it.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./experience/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ground: "#0b0f0e", // page ground
        paper: "#151c1a", // one tone step up: cards, folders, sheets
        muted: "#9aa8a2", // secondary text (7.8:1 on ground)
        accent: { DEFAULT: "#33997d", ink: "#0b0f0e" }, // WalSec green (5.5:1 on ground)
        field: { DEFAULT: "#33997d", ink: "#0b0f0e" }, // green section field and its ink

        // ── legacy: 3D journey only ──
        void: "#05080c",
        base: "#090d12",
        surface: "#0f151b",
        raised: "#141c24",
        edge: "rgba(148,163,184,0.14)",
        ink: {
          DEFAULT: "#e8ece9", // shared: main text on the 2D site too
          secondary: "#9fb1c1",
          muted: "#5f7080",
        },
        emerald: {
          glow: "#5eead4",
          accent: "#34d399",
          mark: "#059669",
          deep: "#065f46",
        },
        electric: {
          glow: "#7dd3fc",
          accent: "#38bdf8",
          mark: "#0284c7",
          deep: "#075985",
        },
        threat: {
          warn: "#fbbf24",
          warnMark: "#d97706",
          crit: "#f87171",
          critMark: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial Narrow", "Arial", "sans-serif"],
        display: ["var(--font-sans)", "Arial Narrow", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // the five steps of the 2D site
        small: ["var(--step-small)", { lineHeight: "1.45" }],
        body: ["var(--step-body)", { lineHeight: "1.5" }],
        lead: ["var(--step-lead)", { lineHeight: "1.3" }],
        head: ["var(--step-head)", { lineHeight: "0.9" }],
        // legacy (3D journey)
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      letterSpacing: {
        wider2: "0.18em",
      },
      boxShadow: {
        // legacy (3D journey)
        "glow-emerald": "0 0 24px -6px rgba(52,211,153,0.35)",
        "glow-electric": "0 0 24px -6px rgba(56,189,248,0.35)",
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 32px -12px rgba(0,0,0,0.6)",
      },
      animation: {
        // legacy (3D journey)
        blink: "blink 1.1s step-end infinite",
        "pulse-dot": "pulseDot 2.4s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.82)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
