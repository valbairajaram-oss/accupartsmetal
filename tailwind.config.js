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
        brand: {
          brass: '#15803D',       // Logo Emerald Green (Primary Brand)
          'brass-dark': '#166534',// Logo Deep Green (Hover)
          'brass-light': '#22C55E',// Bright Green Accent
          navy: '#0F172A',        // Dark Slate
          slate: '#1E293B',
        },
      },
      fontFamily: {
        sans: ['"Exo 2"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
