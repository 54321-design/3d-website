/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0071e3',
        dark: {
          100: '#86868b',
          200: '#2e2e30',
          300: '#0a0a0a',
        },
        light: {
          100: '#adb5bd',
        },
      },
      fontWeight: {
        regular: '400',
      },
      fontFamily: {
        regular: ['Regular', 'sans-serif'],
        medium: ['Medium', 'sans-serif'],
        semibold: ['SemiBold', 'sans-serif'],
        bold: ['Bold', 'sans-serif'],
      },
      spacing: {
        15: '3.75rem',
      },
      maxWidth: {
        '2xs': '16rem',
      },
      ringWidth: {
        5: '5px',
      },
      width: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
}