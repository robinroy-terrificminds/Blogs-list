/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./*.js"],
  theme: {
    extend: {
      colors: {
        bgPrimary: "#000000",
        writeWhite: "#ffffff",
      },
      fontFamily: {
        roboto: ["Roboto", "sans-serif", "Graphik"],
      },
      screens: {
        xs: "480px", 
      },
      spacing: {
      
        '128': '32rem',
        '144': '36rem',
        '160': '40rem',
      },
    },
  },
  plugins: [],
};
