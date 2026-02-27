import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 12px 45px rgba(57, 55, 119, 0.15)'
      }
    }
  },
  plugins: []
};

export default config;
