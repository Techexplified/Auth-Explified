/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#23b5b5",
          light: "#4ddada",
          dark: "#1a8f8f", // A darker shade
        },
        // Modern dark theme palette
        dark: {
          bg: "#0f0f11", // Deepest background
          surface: "#18181b", // Card/Section background
          lighter: "#27272a", // Borders/Highlights
        },
      },
      fontFamily: {
        // Ensure you have a nice sans-serif font imported in your CSS (e.g., Inter or Poppins)
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
