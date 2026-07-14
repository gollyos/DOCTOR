import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D9488",
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
        },
        secondary: {
          DEFAULT: "#D4A574",
          50: "#FDF8F1",
          100: "#FAF0E1",
          200: "#F3DABD",
          300: "#ECC398",
          400: "#E3AC74",
          500: "#D4A574",
          600: "#B88646",
          700: "#956833",
          800: "#724E24",
          900: "#503614",
        },
        dark: "#1A1A2E",
        muted: "#64748B",
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        whatsapp: "#25D366",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulse2: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(37, 211, 102, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out forwards",
        slideUp: "slideUp 0.7s ease-out forwards",
        scaleIn: "scaleIn 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        pulse2: "pulse2 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0D9488 0%, #0F766E 50%, #1A1A2E 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #D4A574 0%, #B88646 100%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(13,148,136,0.05) 0%, rgba(13,148,136,0) 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.08)",
        "card-hover": "0 12px 40px rgba(13,148,136,0.15)",
        gold: "0 4px 24px rgba(212,165,116,0.3)",
        teal: "0 4px 24px rgba(13,148,136,0.3)",
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
