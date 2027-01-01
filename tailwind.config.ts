/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#070b14",
        surface: "#0d1424",
        "surface-hover": "#111a2e",
        border: {
          subtle: "rgba(148, 163, 184, 0.12)",
          strong: "rgba(110, 155, 255, 0.35)",
        },
        accent: {
          DEFAULT: "#6e9bff",
          bright: "#8cb1ff",
          soft: "rgba(110, 155, 255, 0.12)",
          glow: "rgba(110, 155, 255, 0.22)",
        },
        ink: {
          primary: "#f1f5ff",
          secondary: "#b8c4db",
          muted: "#7e8da8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 0 0 1px rgba(148, 163, 184, 0.08), 0 18px 40px -24px rgba(0, 0, 0, 0.7)",
        "card-hover":
          "0 0 0 1px rgba(110, 155, 255, 0.38), 0 22px 50px -20px rgba(72, 118, 255, 0.28)",
        button: "0 8px 24px -8px rgba(110, 155, 255, 0.55)",
      },
      backgroundImage: {
        "card-sheen":
          "linear-gradient(180deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0) 45%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
