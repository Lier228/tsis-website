/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#faf9f6',
          100: '#f2f0ea',
          200: '#e4e1d8',
          300: '#cfcaba',
          400: '#a8a289',
        },
        ink: {
          400: '#8a8a8a',
          500: '#5a5a5a',
          600: '#3f3f3f',
          700: '#2b2b2b',
          800: '#1d1d1d',
          900: '#141414',
        },
        accent: {
          DEFAULT: '#c2410c',
          hover: '#9a3412',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
