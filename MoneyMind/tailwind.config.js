/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        brand: {
          950: "#051F14",
          900: "#0A3622",
          800: "#0F4C30",
          700: "#156842",
          600: "#16A34A",
          500: "#22C55E",
          100: "#DCFCE7",
          50: "#F0FDF4",
        },
      },
    },
  },
  plugins: [],
};