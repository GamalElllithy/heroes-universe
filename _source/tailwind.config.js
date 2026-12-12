/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090B10',
        graphite: '#171A22',
        slate: '#0F131B',
        ivory: '#F4F0E8',
        muted: '#8C909C',
        herored: '#E53935',
        heroblue: '#2788E8',
        gold: '#D5A34A'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        ui: ['var(--font-ui)'],
        body: ['var(--font-body)']
      },
      maxWidth: { shell: '1240px' },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(18px)' }, '100%': { opacity: '1', transform: 'none' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        corePulse: { '0%,100%': { opacity: '.55', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.06)' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(400%)' } }
      },
      animation: {
        fadeUp: 'fadeUp .7s cubic-bezier(.2,.7,.3,1) both',
        marquee: 'marquee 42s linear infinite',
        corePulse: 'corePulse 3.4s ease-in-out infinite',
        scan: 'scan 6s linear infinite'
      }
    }
  },
  plugins: []
};
