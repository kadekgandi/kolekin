/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          gold: '#fbb601',
          amber: '#f2b94a',
          sand: '#e8bb72',
          wheat: '#dabe96',
          stone: '#c7c1b9',
          mist: '#afc4dc',
          sky: '#8ac8ff',
          cream: '#fff8e1',
          espresso: '#3d2e00',
          espressoDark: '#261c00',
          navy: '#0c2340',
          navyDeep: '#091a30',
          blueMid: '#1e4f87',
          blueBright: '#3b82d6',
          ice: '#eef6ff',
        },
      },
    },
  },
  plugins: [],
}
