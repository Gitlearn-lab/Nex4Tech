/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        navy: { DEFAULT: '#0B2D5C', 900: '#07182E', 800: '#0A2448', 700: '#0B2D5C', 600: '#123E7A' },
        brand: { blue: '#007BFF', cyan: '#00C6F0', silver: '#A7B0BC' },
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Khmer"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        khmer: ['"Noto Sans Khmer"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(7,24,46,0.04), 0 8px 24px -8px rgba(7,24,46,0.10)',
        'card-hover': '0 2px 4px rgba(7,24,46,0.06), 0 20px 40px -12px rgba(11,45,92,0.22)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'none' } },
        'pulse-soft': { '0%,100%': { opacity: '0.35' }, '50%': { opacity: '1' } },
        dash: { to: { strokeDashoffset: '0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(.2,.7,.2,1) both',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
