/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Trebuchet MS"', 'Verdana', 'sans-serif'],
      },
      boxShadow: {
        pixel: '0 8px 0 rgba(20, 36, 50, 0.28)',
      },
    },
  },
  plugins: [],
};
