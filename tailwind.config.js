/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './app/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#121212',
          secondary: '#1e1e1e',
          tertiary: '#2c2c2c',
        },

        surface: {
          glass: 'rgba(30,30,30,0.7)',
        },

        accent: {
          primary: '#ffffff',
          secondary: '#e0e0e0',
        },

        text: {
          primary: '#ffffff',
          secondary: '#b3b3b3',
        },

        border: {
          primary: '#333333',
        },

        status: {
          neutral: '#b8b8b8',
        },
      },
    },
  },
  plugins: [],
};
