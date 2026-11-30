import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Docker Blue rework palette
        docker: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#b9ddfd",
          300: "#7cc2fb",
          400: "#36a3f7",
          500: "#0066FF", // Docker Primary Blue
          600: "#0052CC", // Docker Deep Blue
          700: "#0043a8",
          800: "#033887",
          900: "#08306e",
          950: "#051f47",
        },
        // High-contrast graphite darks
        slateDark: {
          900: "#0F172A", // Deep graphite
          950: "#0B0F19",
        },
        brand: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#b9ddfd",
          300: "#7cc2fb",
          400: "#36a3f7",
          500: "#0066FF",
          600: "#0052CC",
          700: "#0043a8",
          800: "#033887",
          900: "#08306e",
          950: "#051f47",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        // Slightly scaled up for maximum legibility and presence (~1.08x - 1.15x)
        xs: ["0.8125rem", { lineHeight: "1.25rem" }],   // 13px
        sm: ["0.9375rem", { lineHeight: "1.45rem" }],   // 15px
        base: ["1.0625rem", { lineHeight: "1.65rem" }], // 17px base desktop
        lg: ["1.1875rem", { lineHeight: "1.8rem" }],    // 19px
        xl: ["1.3125rem", { lineHeight: "1.9rem" }],    // 21px
        "2xl": ["1.625rem", { lineHeight: "2.15rem" }], // 26px
        "3xl": ["2rem", { lineHeight: "2.5rem" }],       // 32px
        "4xl": ["2.5rem", { lineHeight: "2.85rem" }],    // 40px
        "5xl": ["3.25rem", { lineHeight: "1.15" }],      // 52px
        "6xl": ["4.125rem", { lineHeight: "1.1" }],      // 66px
        "7xl": ["5rem", { lineHeight: "1.05" }],         // 80px
      },
      boxShadow: {
        "subtle": "0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)",
        "card": "0 4px 6px -1px rgba(15, 23, 42, 0.07), 0 2px 4px -2px rgba(15, 23, 42, 0.05)",
        "card-hover": "0 12px 24px -4px rgba(0, 102, 255, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.06)",
        "docker-glow": "0 0 25px -3px rgba(0, 102, 255, 0.25)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "marquee": "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
      },
      keyframes: {
        shimmer: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
