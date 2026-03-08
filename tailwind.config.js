/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'], // Body
        display: ['"Outfit"', 'sans-serif'], // Structural/Geometric Headings
        mono: ['"Space Mono"', 'monospace'], // Brand accents
      },
      colors: {
        background: '#FAF8F5', // Warm architectural off-white
        foreground: '#1A2421', // Deep forest green/almost black for text
        primary: {
          DEFAULT: '#6E876B', // Client requested earthy green
          hover: '#5A7357',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#EAE6E0', // Slightly darker warm grey for borders/accents
          foreground: '#7A7A7A',
        },
        border: '#DEDBD5',
      },
      height: {
        'screen-dvh': '100dvh',
      }
    },
  },
  plugins: [],
}
