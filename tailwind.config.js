/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff4f9',
          100: '#ffe7f2',
          200: '#ffcfe5',
          300: '#ffa8ce',
          400: '#ff70ad',
          500: '#f83f91',
          600: '#e83e8c',
          700: '#c82270',
          800: '#a51f5e',
          900: '#8a1e51',
        },
        navy: {
          950: '#071421',
          900: '#0b1b2c',
          850: '#0e2033',
          800: '#132a42',
          700: '#1a3651'
        }
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 22px 70px -32px rgba(15, 23, 42, 0.28)',
        pink: '0 22px 70px -36px rgba(232, 62, 140, 0.55)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 12% 20%, rgba(248,63,145,.18), transparent 30%), radial-gradient(circle at 92% 8%, rgba(255,112,173,.12), transparent 26%)'
      }
    }
  },
  plugins: []
}
