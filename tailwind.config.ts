import type { Config } from "tailwindcss";

// Design tokens v3 — "mission control observatory" direction.
// Pure black base, layered neon accents (cyan/violet/blue/emerald),
// brass retained as the "streak/telemetry" signal color.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: {
          950: "#000000",
          900: "#050609",
          850: "#080B11",
          800: "#0C1119",
          700: "#121826",
          600: "#1B2436",
          500: "#2A3650",
        },
        pine: {
          950: "#000000",
          900: "#050609",
          850: "#080B11",
          800: "#0C1119",
          700: "#121826",
          600: "#1B2436",
          500: "#2A3650",
        },
        brass: {
          300: "#F0D68A",
          400: "#E6C25C",
          500: "#D4A73D",
          600: "#B8892A",
          700: "#8C6A1E",
        },
        moss: {
          400: "#5EEAD4",
          500: "#2DD4BF",
          600: "#14B8A6",
        },
        neon: {
          cyan: "#22D3EE",
          violet: "#A78BFA",
          blue: "#38BDF8",
          emerald: "#34D399",
        },
        chalk: {
          50: "#F5F7FA",
          100: "#E4E9F1",
          200: "#C6CEDC",
          300: "#A8B3C7",
          500: "#75839C",
          600: "#57647A",
        },
        coral: {
          500: "#FB7185",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "brass-glow": "0 0 0 1px rgba(212,167,61,0.25), 0 8px 30px -8px rgba(212,167,61,0.35)",
        "cyan-glow": "0 0 0 1px rgba(34,211,238,0.3), 0 8px 40px -8px rgba(34,211,238,0.35)",
        "violet-glow": "0 0 0 1px rgba(167,139,250,0.3), 0 8px 40px -8px rgba(167,139,250,0.35)",
        "moss-glow": "0 0 0 1px rgba(45,212,191,0.25), 0 8px 30px -8px rgba(45,212,191,0.3)",
        "card": "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.8)",
        "card-hover": "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 30px 60px -16px rgba(0,0,0,0.9)",
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(247,248,246,0.045) 1px, transparent 0)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "flicker": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.82" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-reverse-slow": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "orbit": {
          from: { transform: "rotate(0deg) translateX(var(--orbit-radius)) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "flicker": "flicker 3s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "spin-reverse-slow": "spin-reverse-slow 60s linear infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "orbit": "orbit 14s linear infinite",
        "blink": "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
