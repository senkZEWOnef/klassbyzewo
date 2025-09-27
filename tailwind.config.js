/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{html,js}", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'haiti-red': '#D71518',
        'haiti-blue': '#00209F',
        'gold': '#FFD700',
      },
      fontFamily: {
        'display': ['Georgia', 'serif'],
      },
      backgroundImage: {
        'haiti-gradient': 'linear-gradient(135deg, #00209F 0%, #000000 50%, #D71518 100%)',
      }
    },
  },
  plugins: [],
}