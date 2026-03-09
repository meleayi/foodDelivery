/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FE8C00",
        white: {
          default: "#FFFFFF",
          100: "#fafafa",
          200: "#fe8500",

        },
        gray: {
          100: "#878787",
          200: "#878787",
        },
        dark: {
          100: "#181c2E"
        },
        error: "#F14141",
        success: "#2f9b65",
      },
      fontFamily: {
        quicksand: ["Quicksand-Regular", "sans-serif"],
        "quicksand-bold": ["QuickSand-Bold", "sans-serif"],
        "quicksand-semibold": ["QuickSand-SemiBold", "sans-serif"],
        "quicksand-light": ["QuickSand-Light", "sans-serif"],
        "quicksand-medium": ["QuickSand-Medium", "sans-serif"],
      },
    },
  },
  plugins: [],
}