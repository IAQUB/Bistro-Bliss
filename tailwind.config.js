/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif']
      },
      
      colors: {
        // You can use descriptive names like 'dark-background', 'light-background', and 'primary-text'
        'primaryBg': '#474747',
        'secondaryBg': '#f9f9f7',
        'fontColor': '#ad343e', 
        // Note: Tailwind expects the hex codes to be prefixed with '#'
      }
    },
  },
  plugins: [
    daisyui,
  ],
}