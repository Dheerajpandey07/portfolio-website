import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      colors: {
        background: "#020617",
        foreground: "#e5f2ff",
        primary: {
          DEFAULT: "#22d3ee",
          foreground: "#020617"
        },
        muted: {
          DEFAULT: "#020617",
          foreground: "#9ca3af"
        },
        card: {
          DEFAULT: "rgba(15, 23, 42, 0.85)",
          foreground: "#e5f2ff"
        },
        border: "rgba(148, 163, 184, 0.4)"
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at top, rgba(56, 189, 248, 0.25), transparent 50%), radial-gradient(circle at center, rgba(37, 99, 235, 0.18), transparent 55%)",
        "hero-radial":
          "radial-gradient(circle at 0% 0%, rgba(56, 189, 248,0.35), transparent 55%), radial-gradient(circle at 100% 0%, rgba(59,130,246,0.25), transparent 55%)"
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem"
      },
      boxShadow: {
        "glass-soft":
          "0 0 0 1px rgba(148, 163, 184, 0.35), 0 18px 45px rgba(15, 23, 42, 0.9)",
        "neon-cyan":
          "0 0 0 1px rgba(34, 211, 238, 0.4), 0 0 25px rgba(34, 211, 238, 0.45)",
        "inner-glow":
          "inset 0 0 0 1px rgba(148, 163, 184, 0.4), 0 18px 40px rgba(15, 23, 42, 1)"
      },
      animation: {
        "slow-pulse": "slow-pulse 6s ease-in-out infinite",
        "float-lg": "float-lg 10s ease-in-out infinite",
        "float-md": "float-md 12s ease-in-out infinite",
        "float-sm": "float-sm 8s ease-in-out infinite"
      },
      keyframes: {
        "slow-pulse": {
          "0%, 100%": { opacity: 0.25, transform: "scale(1)" },
          "50%": { opacity: 0.9, transform: "scale(1.04)" }
        },
        "float-lg": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(20px, -20px, 0)" }
        },
        "float-md": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-16px, 16px, 0)" }
        },
        "float-sm": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(10px, -10px, 0)" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;

