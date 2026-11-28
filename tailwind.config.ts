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
        electronics: {
          primary: "#b71c1c",       // SK Mobile signature Brand Crimson Red
          hover: "#991b1b",         // Darker Crimson Hover
          secondary: "#111827",     // Brand Dark Slate Charcoal
          gold: "#b45309",          // SK Mobile Amber Gold Accent
          muted: "#6B6B6B",
          light: "#F3F4F6",
          footer: "#0f172a",        // Deep dark slate
          sale: "#dc2626",          // Discount badge red
          border: "#E5E7EB",
        },
      },
      fontFamily: {
        nunito: ['"Nunito Sans"', "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      screens: {
        xs: "480px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
      maxWidth: {
        container: "1320px",
      },
    },
  },
  plugins: [],
};
export default config;
