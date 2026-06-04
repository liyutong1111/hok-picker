/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game': {
          'dark': '#0a0e17',
          'darker': '#060a10',
          'panel': '#111827',
          'border': '#1e293b',
          'gold': '#c9a84c',
          'gold-light': '#e8d48b',
          'blue-team': '#1e40af',
          'red-team': '#991b1b',
          'text': '#e2e8f0',
          'text-dim': '#94a3b8',
        }
      },
      fontFamily: {
        'game': ['"Microsoft YaHei"', '"PingFang SC"', 'sans-serif'],
      },
      animation: {
        'pulse-gold': 'pulseGold 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(201, 168, 76, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(201, 168, 76, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
