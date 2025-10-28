// tailwind.config.js
export default {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#6D4AFF',
          2: '#9b7bff',
        }
      },
      borderRadius: { xl: '14px' },
    }
  },
  plugins: [],
}



