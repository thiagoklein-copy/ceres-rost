import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6F0",
        terracotta: "#B5654A",
        sage: "#7A8B6F",
        ink: "#2E2A26",
        sand: "#F3E9DF",
        "sand-dark": "#E8D9C8",
        "ink-muted": "#5C554E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        soft: "24px",
        softer: "32px",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(46, 42, 38, 0.08)",
        card: "0 4px 24px rgba(46, 42, 38, 0.06)",
        lift: "0 12px 40px rgba(46, 42, 38, 0.12)",
      },
      animation: {
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)", boxShadow: "0 0 0 0 rgba(122, 139, 111, 0.4)" },
          "50%": { transform: "scale(1.04)", boxShadow: "0 0 0 12px rgba(122, 139, 111, 0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
