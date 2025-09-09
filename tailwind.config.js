/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 1s ease-in-out 2',
      },
      colors: {
        'tree-node': {
          'default': '#3b82f6',
          'visited': '#10b981',
          'current': '#f59e0b',
          'unvisited': '#6b7280'
        }
      }
    },
  },
  plugins: [],
}