/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#EAE1CB',
        'rose': '#D18E97',
        'mustard': '#D2A432',
        'sage': '#979E6C',
        'brown': '#5B3B1E',
        'orange': '#BC5727',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'soft': '12px',
        'softer': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-left': 'float-left 8s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-40px) translateX(60px)' },
          '50%': { transform: 'translateY(-60px) translateX(30px)' },
          '75%': { transform: 'translateY(-20px) translateX(80px)' },
        },
        'float-left': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-50px) translateX(40px)' },
          '50%': { transform: 'translateY(-30px) translateX(70px)' },
          '75%': { transform: 'translateY(-60px) translateX(20px)' },
        },
      },
    },
  },
  plugins: [],
}
