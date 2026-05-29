import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0F0F0F",
        "bg-card": "#161616",
        muted: "#D0D0D0",
        soft: "#B3B3B3",
        pink: "#E4638C",
        "pink-glow": "#FF8FB4",
        gold: "#E0C68A",
      },
      fontFamily: {
        display: ['var(--f-display)', "serif"],
        sans: ['var(--f-sans)', "sans-serif"],
        accent: ['var(--f-accent)', "sans-serif"],
        mono: ['var(--f-mono)', "sans-serif"],
      },
      maxWidth: {
        container: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
