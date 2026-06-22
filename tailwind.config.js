/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEFCF7',
          100: '#FDF8EF',
          200: '#FAF0DE',
          300: '#F5E4C8',
          400: '#EFD5A8',
        },
        beige: {
          50: '#F8F5F0',
          100: '#EDE8DE',
          200: '#DDD5C4',
          300: '#C8BB9E',
          400: '#B5A47A',
          500: '#9A8A62',
        },
        sage: {
          50: '#F4F6F2',
          100: '#E8EDE4',
          200: '#D4DDC9',
          300: '#B3C3A4',
          400: '#91A77E',
          500: '#758B63',
          600: '#5C6F4E',
          700: '#4A5A3E',
        },
        warm: {
          white: '#FDFCFA',
          50: '#FAFAF8',
          100: '#F5F3EE',
          200: '#E8E4DC',
        },
        charcoal: '#2C2C2A',
        stone: '#6B6963',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
