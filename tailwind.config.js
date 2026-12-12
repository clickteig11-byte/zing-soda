/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        tangerine: '#FF4D1C',
        cream: '#FFF9ED',
        butter: '#FFD43B',
        ink: '#111111',
      },
    },
  },
  plugins: [],
};
