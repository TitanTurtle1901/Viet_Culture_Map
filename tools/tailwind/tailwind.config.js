/* Cấu hình Tailwind dùng khi BUILD css/tailwind.css (thay cho Tailwind CDN). */
const path = require('path');
const root = path.resolve(__dirname, '../..');
module.exports = {
  content: [root + '/*.html', root + '/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        forest: { 100: '#d9ead0', 600: '#2f6a3f', 700: '#26553a', 800: '#1d4030' },
        deep: { 600: '#1d4a5e', 700: '#143a4b', 800: '#0f2e3c' },
        cream: { DEFAULT: '#fbf6ea', 200: '#eadfc2' },
        ochre: { 100: '#f6e7c6', 400: '#d8a73e', 600: '#a8761f' },
        crimson: { 50: '#f9ecec', 600: '#8e2b2b', 700: '#722121' },
        ink: '#1f2a24'
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif']
      },
      boxShadow: { card: '0 6px 24px -8px rgba(20,58,75,.25)' }
    }
  }
};
