/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0c6db6",
        "primary-light": "#1a7ecf",
        "primary-dark": "#084fa3",
        accent: "#ed1e26",
        "accent-light": "#f53a3f",
        "accent-dark": "#c01419",
        cream: "#f8f5ee",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Lato'", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [],
};
