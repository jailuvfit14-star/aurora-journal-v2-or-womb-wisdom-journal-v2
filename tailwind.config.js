/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Soft earth-tone palette
        sand: {
          50: '#faf8f5',
          100: '#f5f1ea',
          200: '#ebe3d5',
          300: '#ddd0ba',
          400: '#c9b89a',
          500: '#b39f7f',
          600: '#9d8667',
          700: '#7d6b53',
          800: '#5f5340',
          900: '#4a4132',
        },
        rose: {
          50: '#fdf7f7',
          100: '#fbeeed',
          200: '#f7ddd9',
          300: '#f0c1bd',
          400: '#e59d97',
          500: '#d77972',
          600: '#c25a54',
          700: '#a04741',
          800: '#7f3a36',
          900: '#66302d',
        },
        sage: {
          50: '#f6f7f4',
          100: '#edeee8',
          200: '#d9dcd0',
          300: '#bdc3b0',
          400: '#9da58b',
          500: '#7f896d',
          600: '#646d56',
          700: '#4f5745',
          800: '#3f4639',
          900: '#333930',
        },
        cream: {
          50: '#fdfcfb',
          100: '#faf8f6',
          200: '#f5f1ed',
          300: '#ede7df',
          400: '#e3d8ca',
          500: '#d5c4b0',
          600: '#c2aa91',
          700: '#a98e73',
          800: '#8c7560',
          900: '#72604f',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
