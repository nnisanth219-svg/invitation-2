/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0A0B1E',
        'midnight-mid': '#14152A',
        'midnight-surface': '#1A1B35',
        cyan: '#00D9FF',
        'cyan-light': '#66E7FF',
        'cyan-dim': '#0099CC',
        silver: '#E1E8F0',
        'silver-dim': '#9CA5B8',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'widest-2': '0.25em',
        'widest-3': '0.35em',
      },
      animation: {
        'cyan-pulse': 'cyanPulse 3s ease-in-out infinite',
        'line-expand': 'lineExpand 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
      },
    },
  },
  plugins: [],
};