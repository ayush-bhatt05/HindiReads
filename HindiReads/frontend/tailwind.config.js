/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#1A73E8",
        secondary: "#185ABC",
        accent: "#FBBC04",
        success: "#34A853",
        Favorite: "#EA4335",
        ink: "#202124",
        paper: "#F8FAFD",
        blackBG: "#F3F6FB"
      }, 
      fontFamily: {
        'primary' : ["Montserrat", "sans-serif"],
        'secondary' : ["Nunito Sans", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 70px rgba(26, 115, 232, 0.14)",
        "premium-dark": "0 24px 70px rgba(0, 0, 0, 0.35)"
      }
    },
  },
  plugins: [],
}
