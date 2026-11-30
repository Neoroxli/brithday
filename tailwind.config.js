/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Lavender & Lilac Pastel Palette
        lavender: {
          50:  '#FAF5FF',
          100: '#F5F3FF',
          200: '#EDE9FE',
          300: '#DDD6FE',
          400: '#C4B5FD',
          500: '#A78BFA',
          600: '#8B5CF6',
          700: '#7C3AED',
          800: '#6D28D9',
          900: '#4C1D95',
        },
        lilac: {
          light: '#C4B5FD',
          DEFAULT: '#A78BFA',
          medium: '#C084FC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-slide-up': 'fadeSlideUp 0.5s ease-out forwards',
        'candle-flame': 'candleFlame 0.8s ease-in-out infinite alternate',
        'smoke': 'smoke 2s ease-out forwards',
        'confetti-fall': 'confettiFall 2s ease-in forwards',
        'lantern-rise': 'lanternRise 4s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.85)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeSlideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        candleFlame: {
          '0%': { transform: 'scaleX(1) scaleY(1) translateX(0)' },
          '100%': { transform: 'scaleX(0.85) scaleY(1.1) translateX(2px)' },
        },
        smoke: {
          '0%': { opacity: '0.8', transform: 'translateY(0) scaleX(1)' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scaleX(2.5)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-20px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        lanternRise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-120vh) scale(0.4)', opacity: '0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'lavender-gradient': 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 50%, #DDD6FE 100%)',
        'lilac-gradient': 'linear-gradient(135deg, #A78BFA 0%, #C084FC 100%)',
        'soft-gradient': 'linear-gradient(180deg, #FAF5FF 0%, #F5F3FF 40%, #EDE9FE 100%)',
      },
      boxShadow: {
        'lavender': '0 4px 24px rgba(167, 139, 250, 0.25)',
        'lavender-lg': '0 8px 40px rgba(167, 139, 250, 0.35)',
        'card': '0 2px 16px rgba(76, 29, 149, 0.08)',
      },
    },
  },
  plugins: [],
}
