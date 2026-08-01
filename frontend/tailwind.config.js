/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161A1D",
        parchment: "#F7F5F0",
        navy: "#122744",
        brass: "#B8863E",
        sage: "#5C6B57",
        line: "#E4DFD3",
      },
      fontFamily: {
        display: ["'Newsreader'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
