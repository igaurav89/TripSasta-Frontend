/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        appleBg: "#f5f5f7",
        appleText: "#1d1d1f",
        appleSub: "#6e6e73",
        appleBlue: "#0071e3",
        appleOrange: "#ff5a00",
      },
      borderRadius: {
        apple: "32px",
      },
      boxShadow: {
        apple: "0 8px 30px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};