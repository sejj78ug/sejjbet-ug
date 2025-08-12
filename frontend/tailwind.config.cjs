/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pawaGreen: '#27ae60',   // Accent buttons and highlights
        pawaGray: '#1d1f20',    // Main dark background
        lightGray: '#a0a0a0',   // Borders, hints, muted text
        jackpotGold: '#f4b400', // Jackpot counters or headers
      },
      keyframes: {
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': {
            opacity: '1',
            textShadow: '0 0 5px #fff, 0 0 10px #fff, 0 0 20px #fff, 0 0 40px #ff00ff, 0 0 80px #ff00ff',
          },
          '20%, 24%, 55%': {
            opacity: '0.4',
            textShadow: 'none',
          },
        },
      },
      animation: {
        flicker: 'flicker 1.5s infinite',
      },
      dropShadow: {
        neonRed: '0 0 10px #ff4d4d',
        neonBlue: '0 0 10px #33ccff',
        neonYellow: '0 0 10px #ffcc00',
        neonGreen: '0 0 15px #00ff99',
      },
    },
  },
  plugins: [],
};