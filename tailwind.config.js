/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'qt-primary': '#1a365d',
        'qt-secondary': '#059669', 
        'qt-accent': '#d69e2e',
        'qt-background': '#0f172a',
        'qt-success': '#10b981',
        'qt-warning': '#f59e0b',
        'qt-error': '#ef4444',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}