/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4f8',
          100: '#d5e4ee',
          200: '#adc9dd',
          300: '#7aa6c4',
          400: '#4d82a6',
          500: '#356789',
          600: '#2a516e',
          700: '#24435b',
          800: '#21394c',
          900: '#1f313f',
          950: '#141f29',
        },
        surface: {
          DEFAULT: '#f4f6f8',
          muted: '#e8ecf0',
          card: '#ffffff',
        },
        ink: {
          DEFAULT: '#1a2330',
          soft: '#3d4a5c',
          muted: '#5c6b7e',
        },
        gold: {
          400: '#c9a227',
          500: '#b8921f',
          600: '#967818',
        },
      },
      fontFamily: {
        heebo: ['var(--font-heebo)', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
