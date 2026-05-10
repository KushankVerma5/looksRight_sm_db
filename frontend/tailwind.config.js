/** @type {import('tailwindcss').Config} */
export default {

  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {

    extend: {

      colors: {

        primary: "#020339",

        secondary: "#54235D",

        card: "#B7AFBA",

        accent: "#F0B6FF",
      },
    },
  },

  plugins: [],
}