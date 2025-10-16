/** @type {import('tailwindcss').Config} */
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class', // 'media' or 'class'
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#1e40af', // example for light mode
          dark: '#3b82f6',  // example for dark mode
        },
      },
    },
  },
  plugins: [],
};
