export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Premium dark palette
        background: '#0a0a0a',
        surface: '#141414',
        surface2: '#1a1a1a',
        border: '#2a2a2a',
        border2: '#333333',
        text: '#e5e5e5',
        text2: '#a3a3a3',
        text3: '#737373',
        accent: '#d4a574', // Sophisticated gold/amber
        accent2: '#c99a6a',
        accent3: '#be8f60',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
