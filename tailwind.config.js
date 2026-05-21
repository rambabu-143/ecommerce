/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./context/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        navy:  { DEFAULT: '#0f172a', light: '#1e293b', muted: '#475569' },
        gold:  { DEFAULT: '#c9a84c', light: '#e2c46e', muted: '#f8f4e8', border: '#e8d9a0' },
        cream: { DEFAULT: '#f8f7f4', card: '#f2f1ee' },
      },
    },
  },
  plugins: [],
};
