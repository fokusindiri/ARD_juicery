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
        cream: {
          50: "#FDFBF7",
          100: "#F9F5EE",
          200: "#F2EAE0",
        },
        beige: {
          100: "#EFE6D8",
          200: "#E4D5BF",
          300: "#D5C0A3",
          400: "#C2A683",
          500: "#AE8E68",
        },
        cocoa: {
          700: "#5C4033",
          800: "#473026",
          900: "#332119",
        },
        stonegray: {
          500: "#78716C",
          600: "#57534E",
          700: "#44403C",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 10px 35px -10px rgba(71, 48, 38, 0.08)",
        "soft-lg": "0 20px 45px -12px rgba(71, 48, 38, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
