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
        cream: "#FFFBF0",
        "cream-dark": "#F5F0E3",
        "butter-yellow": "#FEF08A",
        "electric-blue": "#3B82F6",
        "mint-green": "#6EE7B7",
        pitch: "#000000",
        "soft-black": "#1A1A1A",
        "muted-gray": "#6B6B6B",
        // Brand colors
        forest: {
          DEFAULT: "#2D5A3D",
          light: "#3A7350",
          dark: "#1E3D29",
        },
        amber: {
          DEFAULT: "#C8943E",
          light: "#D4A85A",
          dark: "#A87A2E",
        },
        moss: "#7BA67D",
        lavender: "#B4A7D6",
        coral: "#E8A87C",
        "dusty-blue": "#7BA3B5",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        logo: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        "spin-slow": "spin 10s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
