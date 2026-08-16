import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#EDEBE2",     // cool paper, not warm cream
        ink: "#151A2D",       // near-black navy ink
        rule: "#A13D2B",      // muted brick-red, ledger rule accent
        faint: "#8A8778",     // muted stamp gray
        line: "#C9C5B6",      // hairline rule color
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
