/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D9488', // A professional teal
          light: '#2DD4BF',
          dark: '#0F766E',
        },
        secondary: {
          DEFAULT: '#F1F5F9', // A soft, clean background gray
          dark: '#E2E8F0',
        },
        accent: {
          DEFAULT: '#F59E0B', // A welcoming, warm amber for CTAs
          hover: '#D97706',
        },
        text: {
          primary: '#1F2937',   // Dark gray for main text
          secondary: '#6B7281', // Lighter gray for secondary text
        }
      }
    },
  },
  plugins: [],
}

