/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pastel: {
          dark: '#130d17',
          deep: '#1a1020',
          panel: 'rgba(30, 18, 38, 0.70)',
          card: 'rgba(255, 225, 238, 0.06)',
          'card-hover': 'rgba(255, 225, 238, 0.11)',
          border: 'rgba(244, 114, 182, 0.20)',
          'border-subtle': 'rgba(255, 255, 255, 0.08)',
          blush: '#fbcfe8',
          pink: '#f472b6',
          rose: '#fb7185',
          softRose: '#fda4af',
          peach: '#fed7aa',
          lavender: '#e9d5ff',
          mauve: '#d8b4fe',
          mint: '#a7f3d0',
        },
        weather: {
          sun: '#fde047',
          rain: '#93c5fd',
          snow: '#e0e7ff',
          cloud: '#fbcfe8',
          thunder: '#d8b4fe',
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
