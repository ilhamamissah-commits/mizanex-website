import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05070A",
        graphite: "#0E131A",
        "graphite-2": "#131A23",
        rail: "#1B232D",
        paper: "#EAF0F3",
        mist: "#9AA7B2",
        "mist-dim": "#5C6A75",
        signal: {
          blue: "#2FD1FF",
          green: "#4AF2A1",
          amber: "#FFB25A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-overlay":
          "linear-gradient(rgba(47,209,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(47,209,255,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 40%, rgba(47,209,255,0.10), transparent 60%)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-slower": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(-360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "scan-y": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.4" },
          "94%": { opacity: "1" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 40s linear infinite",
        "spin-slower": "spin-slower 70s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "scan-y": "scan-y 6s ease-in-out infinite",
        flicker: "flicker 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;