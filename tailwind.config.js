/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/index.html',
    './app/src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        wheatopia: {
          blue: '#0B57E8',
          royal: '#0041C2',
          deep: '#06205C',
          sky: '#EFF6FF',
          gold: '#FACC15',
          green: '#15803D',
        },
        festival: {
          orange: '#F97316',
          'orange-dark': '#EA580C',
          'orange-deep': '#0041C2',
          yellow: '#FACC15',
          amber: '#F59E0B',
          red: '#DC2626',
          navy: '#06205C',
          'navy-soft': '#0F327D',
          cream: '#F4F8FF',
          'cream-warm': '#EBF3FF',
          'cream-peach': '#DBEAFE',
          ink: '#06205C',
          muted: '#334E7B',
        },
      },
      fontFamily: {
        display: ['"Alatsi"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Radio Canada Big"', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'monospace'],
      },
      boxShadow: {
        'festival': '0 14px 36px -10px rgba(6, 32, 92, 0.16)',
        'sticker': '4px 4px 0px 0px #06205C',
        'sticker-orange': '5px 5px 0px 0px #0B57E8',
        'sticker-yellow': '5px 5px 0px 0px #FACC15',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
