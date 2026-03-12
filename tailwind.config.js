/** @type {import('tailwindcss').Config} */
export default {
  content:["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bangers', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brutalYellow: '#FFE600',
        brutalMint: '#00FFA3',
        brutalPink: '#FF90E8',
        brutalWhite: '#F4F4F0',
        brutalBlack: '#1A1A1A',
      },
      boxShadow: {
        'brutal': '8px 8px 0px 0px #1A1A1A',
      },
      borderWidth: { 'brutal': '4px' }
    },
  },
  plugins:[],
}