import type { Config } from "tailwindcss";

// Public site: light "sky" theme (canvas, brand blue, pastels).
// Dashboard: dark ink surfaces with ivory type and a gold accent.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1200px" } },
    extend: {
      // Desktop screens that are short (e.g. 1366×768 laptops): sections are
      // tightened so each one still fits in a single view.
      screens: { short: { raw: "(min-width: 1024px) and (max-height: 820px)" } },
      colors: {
        canvas: { DEFAULT: "#E3EEFC", deep: "#CFE1FA" },
        brand: { DEFAULT: "#0B6BF2", dark: "#0852C2", soft: "#E6F0FE" },
        // Lead-generating buttons only (one CTA colour per page), with white
        // semibold text. Kept a little deep so white text stays readable.
        accent: { DEFAULT: "#F26A0A", dark: "#DC5A00", soft: "#FFF1E6" },
        navy: "#0A2A66",
        text: { DEFAULT: "#0B1220", muted: "#556070", faint: "#8B95A5" },
        line: "#E4E9F0",
        pastel: {
          lime: "#D9EE8F",
          lavender: "#BEB9FB",
          mint: "#AEE7DE",
          yellow: "#FBE46E",
          sky: "#86BDF6",
          orange: "#FF8B33",
        },
        ink: {
          950: "#07080B",
          900: "#0B0D12",
          850: "#0F1117",
          800: "#13161D",
          700: "#1A1E27",
          600: "#252A35",
        },
        ivory: { DEFAULT: "#F4EFE6", muted: "#A9A397", faint: "#6E6A62" },
        gold: {
          DEFAULT: "#D4AF6A",
          light: "#EAD3A2",
          deep: "#B08A47",
        },
        ok: "#6FCF97",
        warn: "#F2C94C",
        bad: "#EB7A6E",
        info: "#7FB2F0",
        // Chart series, validated for colour-blind separation on ink-850.
        series: { sent: "#BE8E35", reply: "#4A8BE0" },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      borderColor: { hair: "rgba(244, 239, 230, 0.08)" },
      backgroundImage: {
        "gold-grad": "linear-gradient(120deg, #B08A47 0%, #EAD3A2 45%, #D4AF6A 100%)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-y": { from: { transform: "translateY(0)" }, to: { transform: "translateY(-50%)" } },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-y": "marquee-y 60s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
