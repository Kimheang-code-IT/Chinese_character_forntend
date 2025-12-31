/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'khmer': ['Noto Sans Khmer', 'Khmer OS', 'Khmer', 'sans-serif'],
        'chinese': ['FZKai-Z03'],
      },
    },
  },
  plugins: [],
}

