import type { Config } from "tailwindcss";

// Design tokens for GAL NAILS.
// Keep this file as the single source of truth for brand colors/fonts so
// non-developers editing copy in /content never need to touch these values.
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm ivory background family
        ivory: {
          DEFAULT: "#FBF4EF",
          50: "#FFFDFB",
          100: "#FBF4EF",
          200: "#F5E9E0",
          300: "#EEDCCF",
        },
        // Deep plum / wine — primary brand color (headers, dark sections, text on light)
        plum: {
          50: "#F6ECF1",
          100: "#E9CEDA",
          200: "#D29FB6",
          300: "#B66E90",
          400: "#8C3F63",
          500: "#6B2748",
          600: "#5C1F3B", // primary
          700: "#4A1930",
          800: "#391326",
          900: "#280D1B",
        },
        // Soft nude / blush accent
        blush: {
          50: "#FDF6F3",
          100: "#F9E6DE",
          200: "#F1CBBC",
          300: "#E7B8AC", // primary accent
          400: "#DB9C8C",
          500: "#C97F6C",
          600: "#A9614F",
        },
        // Muted gold for premium accents (badges, dividers, icons)
        gold: {
          50: "#FBF6E9",
          100: "#F0E1B4",
          200: "#DFC583",
          300: "#C7A048", // primary
          400: "#A8842F",
          500: "#846625",
        },
        ink: {
          DEFAULT: "#241C1F",
          soft: "#4A3E42",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(92, 31, 59, 0.25)",
        card: "0 4px 24px -8px rgba(36, 28, 31, 0.12)",
      },
      backgroundImage: {
        "plum-gradient": "linear-gradient(135deg, #5C1F3B 0%, #391326 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        shimmer: "shimmer 1.6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
