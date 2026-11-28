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
          primary: "#1565C0",       // SK Mobile Blue Primary (Dominant)
          hover: "#0D47A1",         // SK Mobile Dark Blue Hover
          secondary: "#171717",     // SK Mobile Black Structural (Secondary)
          accentGreen: "#16A34A",   // SK Mobile Supporting Accent Green (WhatsApp, Positive)
          accentOrange: "#F97316",  // SK Mobile Supporting Accent Orange (Discounts, Deals)
          muted: "#6B6B6B",
          light: "#F3F4F6",
          footer: "#171717",        // SK Mobile Structural Black Footer
          sale: "#F97316",          // Discount badge orange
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
