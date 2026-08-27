/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f7f6f3',
          100: '#eeede8',
          200: '#d9d6cd',
          300: '#b8b3a6',
          400: '#8e8876',
          500: '#6b6657',
          600: '#4a463b',
          700: '#2f2c25',
          800: '#1a1814',
          900: '#0d0c0a',
          950: '#050403',
        },
        ivory: {
          50: '#fdfcf9',
          100: '#f9f7f0',
          200: '#f2efe4',
          300: '#e8e3d3',
          400: '#d4cdb6',
          500: '#b8af92',
        },
        champagne: {
          200: '#e8dcc8',
          300: '#dcc9a8',
          400: '#c9ad82',
          500: '#b8976a',
          600: '#9a7d52',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-2': '0.25em',
        'widest-3': '0.35em',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'fade-up': 'fadeUp 1s ease-out forwards',
        'slow-zoom': 'slowZoom 20s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
