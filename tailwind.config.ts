import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["NightShiftPixel", "var(--font-pixel)", "monospace"],
        serif: ["NightShiftPixel", "var(--font-pixel)", "monospace"],
        pixel: ["NightShiftPixel", "var(--font-pixel)", "monospace"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        // Horror theme: the old green accent scale now renders as stage-light orange,
        // and teal as haunted violet, so every existing class picks up the new palette.
        emerald: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
          950: "#431407",
        },
        teal: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
        brand: {
          emerald: "#F97316",
          teal: "#A855F7",
          cyan: "#06B6D4",
          violet: "#7C3AED",
          gold: "#F59E0B",
        },
        forest: {
          950: "#060409",
          900: "#09060f",
          850: "#0c0814",
          800: "#120c1c",
          700: "#1b1229",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(249, 115, 22, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(249, 115, 22, 0.05) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 35px -5px rgba(249, 115, 22, 0.3)",
        "glow-emerald": "0 0 35px -5px rgba(249, 115, 22, 0.35)",
        "glow-cyan": "0 0 35px -5px rgba(6, 182, 212, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
