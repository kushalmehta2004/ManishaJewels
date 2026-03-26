import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        rose: {
          DEFAULT: "#7D1A35",
          dark: "#4A0E1E",
        },
        gold: {
          DEFAULT: "#C9956A",
          light: "#E8C19A",
          pale: "#F5E8D8",
        },
        blush: "#FAF0F3",
        petal: {
          DEFAULT: "#F2D4DC",
          mid: "#E8B8C6",
        },
        // Text Colors
        "text-dark": "#2D1A20",
        "text-mid": "#6B3A4A",
        "text-light": "#9E6070",
        // UI
        border: "#E8B8C6",
        error: "#C0392B",
        // Legacy compatibility
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "Jost", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-2": ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-3": ["clamp(1.375rem, 3vw, 1.75rem)", { lineHeight: "1.2" }],
        "body": ["15px", { lineHeight: "1.7" }],
        "nav": ["11px", { lineHeight: "1.5", letterSpacing: "0.12em" }],
        "label": ["11px", { lineHeight: "1.5", letterSpacing: "0.15em" }],
        "micro": ["10px", { lineHeight: "1.5", letterSpacing: "0.2em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      transitionTimingFunction: {
        "out": "cubic-bezier(0.4, 0, 0.2, 1)",
        "expo": "cubic-bezier(0.19, 1, 0.22, 1)",
        "power3": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "slide-up": "slideUp 0.8s cubic-bezier(0.77, 0, 0.175, 1) forwards",
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
      },
      borderRadius: {
        "luxury": "2px",
      },
      boxShadow: {
        "luxury": "0 16px 40px rgba(125, 26, 53, 0.08)",
        "luxury-hover": "0 20px 50px rgba(125, 26, 53, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
