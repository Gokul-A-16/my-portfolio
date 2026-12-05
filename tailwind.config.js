/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        studio: {
          950: '#07080B',
          900: '#0C0E14',
          850: '#11141D',
          800: '#171B26',
          750: '#1E2332',
          700: '#282F42',
          600: '#3D465F',
          500: '#5A6585',
          400: '#8A94B0',
          300: '#B4BCCF',
          200: '#D9DEE9',
          100: '#F0F3F8',
        },
        cinema: {
          amber: '#F5A623',
          'amber-glow': 'rgba(245, 166, 35, 0.25)',
          gold: '#FFC857',
          cyan: '#00E5FF',
          rec: '#FF334B',
          emerald: '#10B981',
          purple: '#9D4EDD',
          blue: '#3A86FF',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        display: ['"Cinzel"', '"Cabinet Grotesk"', '"Syne"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'playhead-sweep': 'sweep 4s ease-in-out infinite alternate',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}

