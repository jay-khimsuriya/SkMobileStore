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
          primary: "#FF5A00",       // Poojara signature vibrant orange
          hover: "#E04F00",
          secondary: "#111827",     // Charcoal near-black
          muted: "#6B6B6B",
          light: "#F3F4F6",
          footer: "#001926",        // Deep dark slate
          sale: "#E7422B",          // Discount badge red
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
