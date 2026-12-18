/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04080B',
          900: '#060B10',
          850: '#0A1218',
          800: '#0C141B',
          700: '#122029',
          600: '#1B2A33',
          500: '#273B46',
        },
        mist: {
          DEFAULT: '#E6F1EE',
          dim: '#8FA8A3',
          faint: '#5C7370',
        },
        emerald: {
          DEFAULT: '#10B981',
          soft: '#34D399',
          deep: '#059669',
        },
        'teal-glow': '#2DD4BF',
        sky2: '#38BDF8',
        amber2: '#F59E0B',
        rose2: '#EF4444',
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        display: ['"Space Grotesk"', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(16, 185, 129, 0.25)',
        'glow-lg': '0 0 60px rgba(16, 185, 129, 0.35)',
        card: '0 8px 32px rgba(0,0,0,0.4)',
      },
      animation: {
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s ease-out both',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
