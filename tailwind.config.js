/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          black: "#0A0A0A",
          red: "#E10600",
          line: "#EEEEEE",
          light: "#F7F7F7"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(10,10,10,0.08)",
        hover: "0 16px 40px rgba(10,10,10,0.14)"
      }
    }
  },
  plugins: []
};
