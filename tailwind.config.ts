import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef6ff",
          100: "#d9ebff",
          200: "#b8dafb",
          300: "#83bff4",
          600: "#155e9f",
          700: "#0f4a7e",
          800: "#123b63",
          900: "#0b1f33",
          950: "#071523"
        },
        accent: {
          500: "#f97316",
          600: "#ea580c"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(7, 21, 35, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
