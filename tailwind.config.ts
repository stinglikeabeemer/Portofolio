import type { Config } from "tailwindcss";

const config: Config = {
  // Light-only design; "class" keeps leftover dark: utilities from ever switching on.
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
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#111114",
          2: "#3a3a42",
        },
        muted: "#6e6e78",
        mist: "#f5f5f7",
        line: "#e8e8ec",
        pop: {
          blue: "#2f6bff",
          coral: "#ff5a3d",
          mint: "#12b76a",
          sun: "#f5a623",
          violet: "#7a5af8",
          pink: "#ee46bc",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,17,20,0.04), 0 12px 32px -12px rgba(17,17,20,0.12)",
        lift: "0 2px 4px rgba(17,17,20,0.04), 0 28px 60px -20px rgba(17,17,20,0.22)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
