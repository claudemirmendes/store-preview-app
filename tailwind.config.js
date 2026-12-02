/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F9F9FB',
        ink: {
          DEFAULT: '#272C35',
          soft: '#555E6D',
          muted: '#828B9A',
        },
        slateBlue: {
          50: '#F1F5F8',
          100: '#E2EBF2',
          200: '#C7D8E6',
          300: '#9FBBD2',
          400: '#789BB9',
          500: '#5C7D99',
          600: '#4A6984',
          700: '#3D566D',
          800: '#34495C',
        },
        peach: {
          50: '#FFF8F4',
          100: '#FDEEE5',
          200: '#FADCCE',
          300: '#F5C3AD',
          400: '#EBA285',
        },
        blush: {
          50: '#FDF4F5',
          100: '#FAE6E9',
          200: '#F4CFD6',
          300: '#E8AEB9',
          400: '#D18291',
          500: '#B86676',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', ' Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(45, 55, 72, 0.07)',
        embrace: '0 16px 40px -12px rgba(184, 102, 118, 0.14)',
        card: '0 4px 20px -4px rgba(39, 44, 53, 0.05)',
      },
      animation: {
        'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
      keyframes: {
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.72' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
};
