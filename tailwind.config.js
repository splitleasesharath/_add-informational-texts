/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sl-purple': '#8B91D9',
        'sl-purple-hover': '#7A80C8',
      },
    },
  },
  plugins: [],
}
