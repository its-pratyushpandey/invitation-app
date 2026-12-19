/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        maroon: "#8b3a4b",
        wine: "#721022",
        gold: "#c9a05a",
        blush: "#fff4ee",
      },
      fontFamily: {
        bodoni: ['"Bodoni Moda"', "Georgia", "serif"],
        cinzel: ['"Cinzel"', "Georgia", "serif"],
        cormorant: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', "cursive"],
        jost: ['"Jost"', "sans-serif"],
        poppins: ['"Poppins"', "sans-serif"],
        devanagari: ['"Noto Serif Devanagari"', '"Cormorant Garamond"', "serif"],
      },
    },
  },
  plugins: [],
};
