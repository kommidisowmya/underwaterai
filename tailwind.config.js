/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scans all JS/JSX/TSX files in src for class names
  ],
  theme: {
    extend: {
      colors: {
        oceanBlue: '#3b82f6',
        deepSea: '#2563eb',
        alertRed: '#ef4444'
      },
      animation: {
        pulseFast: 'pulse 0.8s linear infinite'
      }
    },
  },
  plugins: [],
}
