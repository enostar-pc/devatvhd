/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          navy: '#0B1A4A',
          royalBlue: '#1B3A8C',
          royalLight: '#244cae',
          forestGreen: '#0B3D2E',
          emerald: '#116149',
          emeraldLight: '#188665',
          gold: '#F59E0B',
          goldLight: '#FBBF24',
          goldStar: '#FFD700',
        },
        brand: {
          navy: '#0B1A4A',
          darkNavy: '#071030',
          slate: '#1e293b',
          gold: '#f59e0b',
          goldLight: '#fbbf24',
          goldDark: '#d97706',
          forest: '#0B3D2E',
          emerald: '#116149'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        heading: ['Outfit', 'sans-serif']
      }
    },
  },
  plugins: [],
}
