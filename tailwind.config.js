/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dark Emerald Green - primary brand color.
        brand: {
          DEFAULT: '#0f6a47',
          50: '#effaf3',
          100: '#d8f2e0',
          200: '#b2e4c2',
          300: '#83d0a0',
          400: '#4fb47b',
          500: '#2a9560',
          600: '#1a784d',
          700: '#155e3e',
          800: '#104a31',
          900: '#0a2f20',
          950: '#062a1c',
        },
        // Saffron Gold - accent / highlight / CTA color.
        saffron: {
          DEFAULT: '#e3a008',
          50: '#fffaeb',
          100: '#fff1c6',
          200: '#ffe188',
          300: '#ffca4a',
          400: '#ffb120',
          500: '#e3a008',
          600: '#c47803',
          700: '#9b5607',
          800: '#7f440e',
          900: '#6b3812',
          950: '#3f1d05',
        },
        // Off-white / cream - background + surface tones.
        cream: {
          DEFAULT: '#fdfbf6',
          50: '#fefdfa',
          100: '#fdfbf6',
          200: '#f6f0e0',
          300: '#ece2c6',
          400: '#ddcea4',
          500: '#c9b57f',
          600: '#a8935f',
          700: '#84734a',
          800: '#5a4e33',
          900: '#3a3220',
        },
      },
      fontFamily: {
        // Elegant display serif for headings - premium grocery vibe.
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // Clean, highly legible sans for body copy and UI.
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 18px -6px rgba(15, 106, 71, 0.18)',
        'card-hover': '0 10px 30px -8px rgba(15, 106, 71, 0.28)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
