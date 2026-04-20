/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Police principale : Syne pour les titres (géométrique, moderne)
        display: ['Syne', 'sans-serif'],
        // Corps : DM Sans (lisible, épuré)
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Palette Géorisk : Slate profond + accents électriques
        brand: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          500: '#3b6bff',
          600: '#2554f0',
          700: '#1a3fd4',
          900: '#0a1a5c',
        },
        risk: {
          low: '#10b981',    // vert — marchés
          medium: '#f59e0b', // orange — news
          high: '#ef4444',   // rouge — géopolitique
        },
        surface: {
          light: '#f8fafc',
          dark: '#0c0f1a',
          card: '#ffffff',
          'card-dark': '#131726',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { transform: 'translateY(8px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [],
}
