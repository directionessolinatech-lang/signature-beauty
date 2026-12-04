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
        obsidian: {
          DEFAULT: "#080808",
          surface: "#0F0F0F",
          elevated: "#141414",
          card: "#111111",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E6C76A",
          dark: "#9E7E2E",
          muted: "rgba(201, 168, 76, 0.18)",
          subtle: "rgba(201, 168, 76, 0.12)",
        },
        ivory: {
          DEFAULT: "#F5F1E8",
          muted: "#D4CEC2",
        },
        ash: {
          DEFAULT: "#9A9A9A",
          dim: "#666666",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Montserrat", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 168, 76, 0.45)" },
          "50%": { boxShadow: "0 0 0 14px rgba(201, 168, 76, 0)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s ease-in-out infinite",
        scrollLine: "scrollLine 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        pulseGold: "pulseGold 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
