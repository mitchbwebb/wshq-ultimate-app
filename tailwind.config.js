/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wshq-gold': '#C8A951',
        'wshq-navy': '#1A1A2E',
        'wshq-white': '#FFFFFF',
        'wshq-light': '#F5F5F5',
        'wshq-dark': '#0F0F1E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'wshq': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'wshq-lg': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
      spacing: {
        'sidebar': '280px',
      }
    },
  },
  plugins: [],
}
