/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '"Segoe UI"', 'sans-serif'],
        display: ['Dosis', '"Trebuchet MS"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.8125rem', '1.4'],
        sm: ['0.9375rem', '1.45'],
      },
      colors:{
        'sakura': "#FFC8D0",
        'sakura-light': "#FFE6EA",
		    'white': "#f7fbff",
        'dark-color': "#15192c",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  daisyui: {
    themes: [],
  },

  plugins: [
    require('@tailwindcss/typography'),
    require('daisyui'),
  ],
}
