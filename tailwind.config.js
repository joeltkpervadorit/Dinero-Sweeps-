/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  // Preflight is off so Tailwind does not reset the existing landing CSS.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#00e87a',
          light: '#00ff88',
        },
        casino: {
          dark: '#05060f',
          panel: '#111628',
        },
        v2: {
          ink: '#05060f',
          red: '#ff3355',
          em: '#00e87a',
          rim: '#242d4a',
          pale: '#8a96c0',
          text: '#d8dffb',
        },
      },
      keyframes: {
        popIn: { from: { opacity: '0', transform: 'scale(.94)' }, to: { opacity: '1', transform: 'scale(1)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        rise: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        dealIn: { from: { opacity: '0', transform: 'var(--fan) translateY(30px)' }, to: { opacity: '1', transform: 'var(--fan)' } },
        hotGlow: { '0%,100%': { textShadow: '0 0 22px rgba(255,106,61,.4)' }, '50%': { textShadow: '0 0 22px rgba(255,106,61,.8)' } },
        badgePulse: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.06)' } },
        t5fill: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        kenBurns: { from: { transform: 'scale(1.14)' }, to: { transform: 'scale(1)' } },
        slideX: { from: { opacity: '0', transform: 'translateX(14px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideSwap: { from: { opacity: '0', transform: 'translateX(24px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        ringPulse: { '0%': { boxShadow: '0 0 0 0 rgba(255,207,90,.7)' }, '100%': { boxShadow: '0 0 0 14px rgba(255,207,90,0)' } },
      },
      animation: {
        'pop-float': 'popIn .9s cubic-bezier(.2,.8,.2,1) backwards, float 5s ease-in-out .9s infinite',
        float: 'float 5s ease-in-out infinite',
        bob: 'bob 4s ease-in-out infinite',
        rise: 'rise .6s cubic-bezier(.2,.8,.2,1) backwards',
        'deal-in': 'dealIn .6s cubic-bezier(.2,.8,.2,1) backwards',
        'hot-glow': 'hotGlow 2.4s ease-in-out infinite',
        'badge-pulse': 'badgePulse 1.8s ease-in-out infinite',
        t5fill: 't5fill 5.4s linear both',
        'ken-burns': 'kenBurns 5.6s ease-out both',
        'slide-x': 'slideX .5s cubic-bezier(.2,.8,.2,1) backwards',
        'slide-swap': 'slideSwap .4s ease-out',
        'ring-pulse': 'ringPulse 1.2s ease-out 2',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        condensed: ['var(--font-condensed)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
