import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#061634",
          deep: "#020B1F",
          accent: "#1769FF"
        },
        secondary: "#4A4A4A",
        subtle: "#F7F8FA"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(10, 22, 40, 0.10)",
        soft: "0 16px 50px rgba(10, 22, 40, 0.08)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-16deg)" },
          "100%": { transform: "translateX(220%) skewX(-16deg)" }
        },
        pulseRing: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(10, 22, 40, 0.22)" },
          "50%": { boxShadow: "0 0 0 14px rgba(10, 22, 40, 0)" }
        },
        gridDrift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-48px, -48px, 0)" }
        },
        logoScroll: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" }
        }
      },
      animation: {
        pulseRing: "pulseRing 2.8s ease-in-out infinite",
        gridDrift: "gridDrift 42s linear infinite",
        logoScroll: "logoScroll 26s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
