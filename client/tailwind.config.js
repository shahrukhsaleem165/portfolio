/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      colors: {
        primary: "#ff014f",
        secondary: "#f4f5f7",
        body: "#ffffff",
        card: "#ffffff",
        input: "#f4f5f7",
        textLight: "#3c3e41",
        lightText: "#c4cfde",
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        shadowOne: "10px 10px 19px #d1d9e6, -10px -10px 19px #ffffff",
      },
    },
  },
  plugins: [],
}
