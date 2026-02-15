import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.tsx'
  ],
  theme: {
    extend: {
      colors: {
        shell: {
          bg: '#f5f2ee',
          card: '#ffffff',
          accent: '#0b6cf6',
          warn: '#f59e0b'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', '"Pretendard"', 'system-ui', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 240ms ease-out',
        'lift-in': 'liftIn 260ms ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        liftIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
