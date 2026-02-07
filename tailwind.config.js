/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Custom colors based on the reference image
      colors: {
        'card-yellow': '#FEF3C7',
        'card-green': '#D1FAE5',
        'card-orange': '#FED7AA',
        'card-pink': '#FCE7F3',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'dosis': ['Dosis', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
