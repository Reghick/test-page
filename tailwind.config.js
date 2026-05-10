/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0c',
        obsidian: '#121214',
        basalt: '#1d1c1a',
        stone: '#9a9285',
        vellum: '#d8cfbd',
        antique: '#b79b5b',
        silvered: '#a9adb0',
        abyss: '#0d1b2a',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 70px rgba(183,155,91,0.12)',
        blueglow: '0 0 90px rgba(13,27,42,0.75)',
      },
      backgroundImage: {
        'radial-gold': 'radial-gradient(circle at 50% 20%, rgba(183,155,91,0.18), transparent 35%)',
        'radial-blue': 'radial-gradient(circle at 50% 50%, rgba(31,68,103,0.22), transparent 45%)',
      },
    },
  },
  plugins: [],
};
