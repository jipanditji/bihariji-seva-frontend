/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        peacock: '#16213E',
        gold: '#C79A3D',
        tulsi: '#4B6B47',
        kesar: '#D97A2B',
        sandal: '#F7F1E4',
        maroon: '#7A1F2B',
      },
      fontFamily: {
        display: ['Cormorant', 'Tiro Devanagari Hindi', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      backgroundImage: {
        'peacock-gradient': 'linear-gradient(180deg, rgba(22,33,62,0) 0%, rgba(22,33,62,0.92) 85%)',
      },
    },
  },
  plugins: [],
};
